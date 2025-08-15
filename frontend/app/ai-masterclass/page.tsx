"use client";

import { useEffect, useRef, useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import {
  Plus,
  Edit,
  Trash2,
  Video,
  ChevronDown,
  ChevronRight,
  Save,
  Upload,
  Clock,
  Users,
  Target,
} from "../components/icons";
import { Badge } from "../components/ui/badge";
import { supabase } from "@/lib/supabase";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import { FiLoader } from "react-icons/fi";

interface Video {
  id: string;
  title: string;
  description: string;
  duration: string;
  videoFile?: File;
  s3Key?: string; // S3 key for the uploaded video
  videoUrl?: string;
  isUploaded: boolean;
}

interface Section {
  id: string;
  title: string;
  description: string;
  videos: Video[];
  isExpanded: boolean;
}

const AI_COURSE_SLUG = "ai-masterclass";

export default function AIMasterclass() {
  const [sections, setSections] = useState<Section[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadingVideoIdTitle, setUploadingVideoTitle] = useState<
    string | null
  >(null);

  const [uploadingVideoId, setUploadingVideoId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [editingVideo, setEditingVideo] = useState<string | null>(null);

  useEffect(() => {
    fetchSections();
  }, []);

  const fetchSections = async () => {
    const { data: course, error: courseError } = await supabase
      .from("courses")
      .select("id")
      .eq("slug", AI_COURSE_SLUG)
      .single();

    if (courseError || !course) {
      console.error("Error fetching course:", courseError);
      return;
    }

    const courseId = course.id;

    // Step 2: Fetch sections and videos by course ID
    const { data: rawSections, error: sectionError } = await supabase
      .from("sections")
      .select(
        `
          id,
          title,
          description,
          is_expanded,
          videos (
            id,
            title,
            description,
            duration,
            video_url,
            is_uploaded
          )
        `
      )
      .eq("course_id", courseId)
      .order("created_at", { ascending: true });

    if (sectionError) {
      console.error("Error fetching sections:", sectionError);
      return;
    }

    // Step 3: Format result to match Section[]
    const parsedSections: Section[] = rawSections.map((section) => ({
      id: section.id,
      title: section.title,
      description: section.description,
      isExpanded: section.is_expanded ?? false,
      videos: (section.videos || []).map((video: any) => ({
        id: video.id,
        title: video.title,
        description: video.description,
        duration: video.duration,
        videoUrl: video.video_url,
        isUploaded: video.is_uploaded,
      })),
    }));

    setSections(parsedSections);
  };

  const toggleSection = (sectionId: string) => {
    setSections((prev) =>
      prev.map((s) =>
        s.id === sectionId ? { ...s, isExpanded: !s.isExpanded } : s
      )
    );
  };

  const addSection = () => {
    const newSection: Section = {
      id: uuidv4(),
      title: "New Section",
      description: "Section description",
      videos: [],
      isExpanded: true,
    };
    setSections([...sections, newSection]);
    setEditingSection(newSection.id);
  };

  const deleteSection = async (sectionId: string) => {
    const { error } = await supabase
      .from("sections")
      .delete()
      .eq("id", sectionId);

    if (error) {
      console.error("❌ Error deleting section:", error);
      return;
    }

    setSections((prev) => prev.filter((section) => section.id !== sectionId));
  };

  const updateSection = async (
    sectionId: string,
    updates: Partial<Section>
  ) => {
    const { error } = await supabase
      .from("sections")
      .update({
        title: updates.title,
        description: updates.description,
        is_expanded: updates.isExpanded, // optional
      })
      .eq("id", sectionId);

    if (error) {
      console.error("❌ Error updating section:", error);
      return;
    }

    // Update local state
    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId ? { ...section, ...updates } : section
      )
    );
  };

  const handleUploadFile = async (
    videoTitle: string,
    videoId: string,
    file: File
  ) => {
    const section = sections.find((s) =>
      s.videos.some((v) => v.title === videoTitle)
    );

    if (!section) {
      console.error("❌ Section not found for video:", videoTitle);
      return;
    }

    // Find the actual video object
    const video = section.videos.find((v) => v.title === videoTitle);
    if (!video) {
      console.error("❌ Video not found:", videoTitle);
      return;
    }

    const fileExtension = file.name.split(".").pop() || "mp4";

    const sanitizedSectionTitle = section.title.replace(/[^a-zA-Z0-9]/g, "_");
    const sanitizedVideoTitle = videoTitle.replace(/[^a-zA-Z0-9]/g, "_");

    const key = `ai-masterclass/${sanitizedSectionTitle}/${sanitizedVideoTitle}.${fileExtension}`;

    console.log("📤 Upload request payload:", { key, contentType: file.type });

    try {
      setUploadingVideoId(videoId); // set current uploading video
      setIsUploading(true);
      const { data } = await axios.post(
        "http://localhost:4000/api/s3/generate-url",
        {
          key,
          contentType: file.type,
        }
      );

      const { uploadUrl, fileUrl } = data;
      console.log("📥 Received from backend:", { uploadUrl, fileUrl });

      // Upload to S3
      await axios.put(uploadUrl, file, {
        headers: { "Content-Type": file.type },
      });

      console.log("🚀 File uploaded to S3 successfully");
      console.log("🔗 Video URL from S3:", fileUrl);

      // Update local state - use video.id instead of videoTitle
      updateVideo(section.id, video.id, {
        isUploaded: true,
        videoUrl: fileUrl,
        s3Key: key,
      });

      console.log("🔄 Local state updated with video URL:", fileUrl);

      // Also update the database immediately
      const { error } = await supabase
        .from("videos")
        .update({
          video_url: fileUrl,
          is_uploaded: true,
        })
        .eq("id", video.id); // Use video.id instead of videoId parameter

      if (error) {
        console.error("❌ Error updating video URL in database:", error);
      } else {
        console.log("✅ Video URL updated in database successfully");
        console.log("🎯 Updated video ID:", video.id, "with URL:", fileUrl);
      }
    } catch (err) {
      console.error("❌ Upload failed:", err);
      if (
        typeof err === "object" &&
        err !== null &&
        "response" in err &&
        typeof (err as any).response === "object"
      ) {
        const response = (err as any).response;
        console.error("❌ Response data:", response.data);
        console.error("❌ Response status:", response.status);
      }
    } finally {
      setUploadingVideoId(null);
      setIsUploading(false);
    }
  };

  const addVideo = (sectionId: string) => {
    const newVideo: Video = {
      id: uuidv4(),
      title: "New Video",
      description: "Video description",
      duration: "00:00",
      isUploaded: false,
    };
    setSections(
      sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              videos: [...section.videos, newVideo],
              isExpanded: true, // Ensure section is expanded when adding video
            }
          : section
      )
    );
    setEditingVideo(newVideo.id);
  };

  const deleteVideo = async (sectionId: string, videoId: string) => {
    // Find the video to get the S3 key
    const section = sections.find((s) => s.id === sectionId);
    const video = section?.videos.find((v) => v.id === videoId);

    // Delete from S3 if video has a URL/key
    if (video?.videoUrl || video?.s3Key) {
      try {
        let s3Key = video.s3Key;

        // If no s3Key but videoUrl exists, extract key from URL
        if (!s3Key && video.videoUrl) {
          const urlParts = video.videoUrl.split("/");
          const bucketIndex = urlParts.findIndex((part) =>
            part.includes(".amazonaws.com")
          );
          if (bucketIndex !== -1 && bucketIndex < urlParts.length - 1) {
            s3Key = urlParts.slice(bucketIndex + 1).join("/");
          }
        }

        if (s3Key) {
          console.log("🗑️ Deleting file from S3:", s3Key);

          await axios.delete("http://localhost:4000/api/s3/delete-file", {
            data: { key: s3Key },
          });

          console.log("✅ File deleted from S3 successfully");
        }
      } catch (error) {
        console.error("❌ Error deleting file from S3:", error);
      }
    }

    // Delete from Supabase
    const { error } = await supabase.from("videos").delete().eq("id", videoId);

    if (error) {
      console.error("❌ Error deleting video from database:", error);
      return;
    }

    console.log("✅ Video deleted from database successfully");

    // Update local state
    setSections(
      sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              videos: section.videos.filter((v) => v.id !== videoId),
            }
          : section
      )
    );
  };

  const updateVideo = (
    sectionId: string,
    videoId: string,
    updates: Partial<Video>
  ) => {
    setSections(
      sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              videos: section.videos.map((video) =>
                video.id === videoId ? { ...video, ...updates } : video
              ),
            }
          : section
      )
    );
  };

  const saveChanges = async () => {
    const { data: course, error: courseError } = await supabase
      .from("courses")
      .select("id")
      .eq("slug", AI_COURSE_SLUG)
      .single();

    if (courseError || !course) {
      console.error("Course fetch error:", courseError);
      return;
    }

    const courseId = course.id;

    for (const section of sections) {
      // Upsert section
      const { data: sectionResult, error: sectionError } = await supabase
        .from("sections")
        .upsert(
          {
            id: section.id,
            course_id: courseId,
            title: section.title,
            description: section.description,
            is_expanded: section.isExpanded,
          },
          { onConflict: "id" }
        )
        .select("id");

      if (sectionError) {
        console.error("Section upsert error:", sectionError);
        continue;
      }

      const sectionId = sectionResult?.[0]?.id || section.id;

      for (const video of section.videos) {
        const { error: videoError } = await supabase.from("videos").upsert(
          {
            id: video.id,
            section_id: sectionId,
            title: video.title,
            description: video.description,
            duration: video.duration,
            video_url: video.videoUrl,
            is_uploaded: video.isUploaded,
          },
          { onConflict: "id" }
        );

        if (videoError) {
          console.error("Video upsert error:", videoError);
        }
      }
    }

    console.log("✅ All changes saved to Supabase.");
    setIsEditing(false);
    setEditingSection(null);
    setEditingVideo(null);
  };

  const totalVideos = sections.reduce(
    (total, section) => total + section.videos.length,
    0
  );

  const totalDuration = sections.reduce((total, section) => {
    return (
      total +
      section.videos.reduce((sectionTotal, video) => {
        const [minutes, seconds] = video.duration.split(":").map(Number);
        return sectionTotal + minutes * 60 + (seconds || 0);
      }, 0)
    );
  }, 0);

  const formatTotalDuration = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">AI Masterclass Management</h1>
          <p className="text-muted-foreground">
            Manage sections and videos for the AI Masterclass course
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={isEditing ? "secondary" : "default"}
            onClick={() => setIsEditing(!isEditing)}
          >
            <Edit className="h-4 w-4 mr-2" />
            {isEditing ? "Exit Edit Mode" : "Edit Course"}
          </Button>
          {isEditing && (
            <Button onClick={saveChanges}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          )}
        </div>
      </div>

      {/* Course Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Target className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Sections</p>
              <p className="text-2xl font-bold">{sections.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Video className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Videos</p>
              <p className="text-2xl font-bold">{totalVideos}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/10 rounded-lg">
              <Clock className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Duration</p>
              <p className="text-2xl font-bold">
                {formatTotalDuration(totalDuration)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <Users className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Enrolled Students</p>
              <p className="text-2xl font-bold">1</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Sections */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Course Sections</h2>
          {isEditing && (
            <Button onClick={addSection} variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Add Section
            </Button>
          )}
        </div>

        {sections.map((section) => (
          <Card key={section.id} className="overflow-hidden">
            <div className="p-4">
              {/* Section Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleSection(section.id)}
                  >
                    {section.isExpanded ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </Button>

                  {editingSection === section.id ? (
                    <div className="flex-1 space-y-2">
                      <Input
                        value={section.title}
                        onChange={(e) =>
                          updateSection(section.id, { title: e.target.value })
                        }
                        placeholder="Section title"
                      />
                      <Textarea
                        value={section.description}
                        onChange={(e) =>
                          updateSection(section.id, {
                            description: e.target.value,
                          })
                        }
                        placeholder="Section description"
                        rows={2}
                      />
                    </div>
                  ) : (
                    <div className="flex-1">
                      <h3 className="font-semibold">{section.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {section.description}
                      </p>
                    </div>
                  )}

                  <Badge variant="secondary">
                    {section.videos.length} videos
                  </Badge>
                </div>

                {isEditing && (
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        setEditingSection(
                          editingSection === section.id ? null : section.id
                        )
                      }
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteSection(section.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>

              {/* Videos */}
              {section.isExpanded && (
                <div className="mt-4 space-y-3">
                  {isEditing && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => addVideo(section.id)}
                      className="ml-10"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Video
                    </Button>
                  )}

                  {section.videos.map((video) => (
                    <div key={video.id} className="ml-10 p-3 border rounded-lg">
                      {editingVideo === video.id ? (
                        <div className="space-y-3">
                          <Input
                            value={video.title}
                            onChange={(e) =>
                              updateVideo(section.id, video.id, {
                                title: e.target.value,
                              })
                            }
                            placeholder="Video title"
                          />
                          <Textarea
                            value={video.description}
                            onChange={(e) =>
                              updateVideo(section.id, video.id, {
                                description: e.target.value,
                              })
                            }
                            placeholder="Video description"
                            rows={2}
                          />
                          <div className="flex gap-2">
                            <Input
                              value={video.duration}
                              onChange={(e) =>
                                updateVideo(section.id, video.id, {
                                  duration: e.target.value,
                                })
                              }
                              placeholder="Duration (mm:ss)"
                              className="w-32"
                            />

                            <input
                              type="file"
                              accept="video/*"
                              ref={fileInputRef}
                              style={{ display: "none" }}
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file && uploadingVideoIdTitle) {
                                  // Find the video to get its ID
                                  const section = sections.find((s) =>
                                    s.videos.some(
                                      (v) => v.title === uploadingVideoIdTitle
                                    )
                                  );
                                  const video = section?.videos.find(
                                    (v) => v.title === uploadingVideoIdTitle
                                  );

                                  if (video) {
                                    handleUploadFile(
                                      uploadingVideoIdTitle,
                                      video.id,
                                      file
                                    );
                                  }
                                }
                              }}
                            />

                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setUploadingVideoTitle(video.title || "");
                                setUploadingVideoId(video.id);
                                fileInputRef.current?.click();
                              }}
                              disabled={
                                isUploading && uploadingVideoId === video.id
                              }
                            >
                              {isUploading && uploadingVideoId === video.id ? (
                                <>
                                  <FiLoader className="h-4 w-4 mr-2 animate-spin" />
                                  Uploading...
                                </>
                              ) : (
                                <>
                                  <Upload className="h-4 w-4 mr-2" />
                                  Upload Video
                                </>
                              )}
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Video className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <p className="font-medium">{video.title}</p>
                              <p className="text-sm text-muted-foreground">
                                {video.description}
                              </p>
                              {video.videoUrl && (
                                <p className="text-xs text-blue-600 mt-1">
                                  <a
                                    href={video.videoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:underline"
                                  >
                                    {video.videoUrl}
                                  </a>
                                </p>
                              )}
                            </div>
                            <Badge
                              variant={
                                video.isUploaded ? "default" : "secondary"
                              }
                            >
                              {video.duration}
                            </Badge>
                            {video.isUploaded && (
                              <Badge
                                variant="outline"
                                className="text-green-600"
                              >
                                Uploaded
                              </Badge>
                            )}
                          </div>

                          {isEditing && (
                            <div className="flex gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  setEditingVideo(
                                    editingVideo === video.id ? null : video.id
                                  )
                                }
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  deleteVideo(section.id, video.id)
                                }
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
