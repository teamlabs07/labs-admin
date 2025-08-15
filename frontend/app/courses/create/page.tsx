"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";
import { v4 as uuidv4 } from "uuid";
import {
  BookOpen,
  ArrowLeft,
  Save,
  Eye,
  Plus,
  X,
  Upload,
  Video,
  FileText,
  Clock,
  DollarSign,
  Target,
  CheckSquare,
  Image as ImageIcon,
  Menu,
  Edit,
  Trash2,
  ChevronDown,
  ChevronRight,
  File,
} from "../../components/icons";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { FileUpload } from "@/components/ui/file-upload";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  courseCreationSchema,
  type CourseCreationFormData,
} from "@/lib/validations";
import axios from "axios";

interface VideoItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  file: File | null;
  isUploaded: boolean;
}

interface CourseSection {
  id: string;
  title: string;
  description: string;
  videos: VideoItem[];
  isExpanded: boolean;
}

export default function CreateCoursePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [tags, setTags] = useState<string[]>([]);
  const [requirements, setRequirements] = useState<string[]>([]);
  const [objectives, setObjectives] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");
  const [newRequirement, setNewRequirement] = useState("");
  const [newObjective, setNewObjective] = useState("");
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [sections, setSections] = useState<CourseSection[]>([]);
  const [newSectionTitle, setNewSectionTitle] = useState("");
  const [newSectionDescription, setNewSectionDescription] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CourseCreationFormData>({
    resolver: zodResolver(courseCreationSchema),

    defaultValues: {
      status: "draft",
      tags: [],
      requirements: [],
      objectives: [],
      price: 0,
      estimatedDuration: 1,
      title: "",
      description: "",
      category: "",
      level: "beginner",
      instructor: "",
    },
  });

  const uploadToS3 = async (
    file: File,
    courseId: string,
    sectionId: string,
    lessonId: string
  ): Promise<string> => {
    try {
      const fileExt = file.name.split(".").pop();
      const key = `courses/${courseId}/sections/${sectionId}/videos/video-${lessonId}.${fileExt}`;

      const res = await axios.post<{
        uploadUrl: string;
        fileUrl: string;
      }>("http://localhost:4000/api/s3/generate-url", {
        key,
        fileType: file.type,
      });

      const { uploadUrl, fileUrl } = res.data;

      const uploadRes = await axios.put(uploadUrl, file, {
        headers: {
          "Content-Type": file.type,
        },
      });

      if (uploadRes.status !== 200) {
        throw new Error("Failed to upload video to S3");
      }

      return fileUrl;
    } catch (err: any) {
      console.error("❌ Failed to upload video:", err);
      throw new Error(`Upload failed for lesson: ${lessonId}`);
    }
  };

  const uploadThumbnailToSupabase = async (file: File) => {
    const fileExt = file.name.split(".").pop();
    const filePath = `thumbnails/${uuidv4()}.${fileExt}`;

    const { error } = await supabase.storage
      .from("course-assets")
      .upload(filePath, file, {
        upsert: true,
      });

    if (error) {
      throw new Error(`Failed to upload thumbnail: ${error.message}`);
    }

    const { data } = supabase.storage
      .from("course-assets")
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const onSubmit = async (data: CourseCreationFormData) => {
    setIsSubmitting(true);

    try {
      const formData = {
        ...data,
        tags,
        requirements,
        objectives,
      };

      const {
        title,
        instructor,
        description,
        price,
        originalPrice,
        category,
        level,
        estimatedDuration,
        status,
      } = formData;

      let thumbnailUrl = "";
      if (
        thumbnail &&
        typeof thumbnail.name === "string" &&
        typeof thumbnail.size === "number"
      ) {
        thumbnailUrl = await uploadThumbnailToSupabase(thumbnail as File);
      } else {
        console.error("Invalid thumbnail:", thumbnail);
      }

      const { data: courseInsert, error: courseError } = await supabase
        .from("courses")
        .insert([
          {
            id: uuidv4(),
            title,
            instructor,
            description,
            price,
            original_price: originalPrice,
            category,
            level,
            estimated_duration: estimatedDuration,
            thumbnail: thumbnailUrl,
            status,
            tags,
            requirements,
            objectives,
          },
        ])
        .select()
        .single();

      if (courseError || !courseInsert) {
        throw courseError ?? new Error("Course creation failed.");
      }

      const courseId = courseInsert.id;

      for (const section of sections) {
        const sectionId = uuidv4();

        const { error: sectionError } = await supabase
          .from("course_sections")
          .insert([
            {
              id: sectionId,
              course_id: courseId,
              title: section.title,
              description: section.description,
              is_expanded: section.isExpanded,
            },
          ]);

        if (sectionError) throw sectionError;

        for (const lesson of section.videos) {
          const lessonId = uuidv4();
          let videoUrl = null;
          console.log("Processing lesson:", lesson);

          try {
            if (lesson.file) {
              console.log("Uploading file to S3:", lesson.file);
              videoUrl = await uploadToS3(
                lesson.file,
                courseId,
                sectionId,
                lessonId
              );
              console.log("Upload success:", videoUrl);
            } else {
              console.warn("No file found for lesson", lesson);
            }
          } catch (uploadErr) {
            console.error("❌ Error during video upload:", uploadErr);
            throw new Error("Upload failed for lesson: " + lesson.title);
          }

          console.log("📦 Inserting lesson:", {
            id: lessonId,
            section_id: sectionId,
            title: lesson.title,
            description: lesson.description,
            duration: lesson.duration,
            video_url: videoUrl,
            is_uploaded: !!videoUrl,
          });

          const { error: lessonError } = await supabase
            .from("course_lessons")
            .insert([
              {
                id: lessonId,
                section_id: sectionId,
                title: lesson.title,
                description: lesson.description,
                duration: lesson.duration,
                video_url: videoUrl,
                is_uploaded: !!videoUrl,
              },
            ]);

          if (lessonError) throw lessonError;
        }
      }

      alert("Course created successfully!");
      router.push("/courses");
    } catch (error: any) {
      console.error("Error creating course:", error);
      alert(`Failed to create course: ${error.message || "Please try again."}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const watchedValues = watch();

  const addTag = () => {
    const trimmedTag = newTag.trim();

    if (trimmedTag && !tags.includes(trimmedTag)) {
      const updatedTags = [...tags, trimmedTag];
      setTags(updatedTags);
      setValue("tags", updatedTags);
      setNewTag("");
    }
  };

  const removeTag = (index: number) => {
    const updatedTags = tags.filter((_, i) => i !== index);
    setTags(updatedTags);
    setValue("tags", updatedTags);
  };

  const addRequirement = () => {
    if (newRequirement.trim()) {
      setRequirements([...requirements, newRequirement.trim()]);
      setNewRequirement("");
    }
  };

  const removeRequirement = (index: number) => {
    setRequirements(requirements.filter((_, i) => i !== index));
  };

  const addObjective = () => {
    const trimmed = newObjective.trim();
    if (trimmed && !objectives.includes(trimmed)) {
      const updatedObjectives = [...objectives, trimmed];
      setObjectives(updatedObjectives);
      setValue("objectives", updatedObjectives);
      setNewObjective("");
    }
  };

  const removeObjective = (index: number) => {
    const updatedObjectives = objectives.filter((_, i) => i !== index);
    setObjectives(updatedObjectives);
    setValue("objectives", updatedObjectives);
  };

  const addSection = () => {
    if (newSectionTitle.trim()) {
      const newSection: CourseSection = {
        id: Date.now().toString(),
        title: newSectionTitle.trim(),
        description: newSectionDescription.trim(),
        videos: [],
        isExpanded: true,
      };
      setSections([...sections, newSection]);
      setNewSectionTitle("");
      setNewSectionDescription("");
    }
  };

  const removeSection = (sectionId: string) => {
    setSections(sections.filter((section) => section.id !== sectionId));
  };

  const toggleSectionExpanded = (sectionId: string) => {
    setSections(
      sections.map((section) =>
        section.id === sectionId
          ? { ...section, isExpanded: !section.isExpanded }
          : section
      )
    );
  };

  const updateSectionTitle = (sectionId: string, title: string) => {
    setSections(
      sections.map((section) =>
        section.id === sectionId ? { ...section, title } : section
      )
    );
  };

  const addVideoToSection = (sectionId: string) => {
    const newVideo: VideoItem = {
      id: Date.now().toString(),
      title: "New Video",
      description: "",
      duration: "00:00",
      file: null,
      isUploaded: false,
    };

    setSections(
      sections.map((section) =>
        section.id === sectionId
          ? { ...section, videos: [...section.videos, newVideo] }
          : section
      )
    );
  };

  const removeVideoFromSection = (sectionId: string, videoId: string) => {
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
    updates: Partial<VideoItem>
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

  const steps = [
    { id: 1, title: "Basic Information", icon: BookOpen },
    { id: 2, title: "Course Curriculum", icon: Video },
    { id: 3, title: "Pricing & Details", icon: DollarSign },
    { id: 4, title: "Requirements & Objectives", icon: Target },
  ];

  const getTotalDuration = () => {
    return sections.reduce((total, section) => {
      return total + section.videos.length;
    }, 0);
  };

  const getTotalVideos = () => {
    return sections.reduce(
      (total, section) => total + section.videos.length,
      0
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="space-y-6 p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/courses")}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Courses
            </Button>
            <div>
              <h1 className="text-3xl font-bold tracking-tight font-heading">
                Create New Course
              </h1>
              <p className="text-muted-foreground">
                Build and launch your course with our comprehensive creation
                tools
              </p>
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors cursor-pointer ${
                      step.id === currentStep
                        ? "border-primary bg-primary text-primary-foreground"
                        : step.id < currentStep
                        ? "border-success bg-success text-success-foreground"
                        : "border-muted bg-background text-muted-foreground"
                    }`}
                    onClick={() => setCurrentStep(step.id)}
                  >
                    <step.icon className="h-5 w-5" />
                  </div>
                  <div className="ml-3">
                    <p
                      className={`text-sm font-medium ${
                        step.id === currentStep
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      Step {step.id}
                    </p>
                    <p
                      className={`text-xs ${
                        step.id === currentStep
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      {step.title}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-16 h-px mx-4 ${
                        step.id < currentStep ? "bg-success" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <form
          onSubmit={handleSubmit(onSubmit, (errors) => {
            console.log("Validation failed:", errors);
          })}
          className="space-y-6"
        >
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      Course Information
                    </CardTitle>
                    <CardDescription>
                      Provide basic information about your course
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormField
                      label="Course Title"
                      required
                      error={errors.title?.message}
                    >
                      <Input
                        {...register("title")}
                        placeholder="Enter course title..."
                        className="text-base"
                      />
                    </FormField>

                    <FormField
                      label="Course Description"
                      required
                      error={errors.description?.message}
                      description="Describe what students will learn in this course"
                    >
                      <Textarea
                        {...register("description")}
                        placeholder="Provide a detailed description of your course..."
                        className="min-h-32 text-base"
                      />
                    </FormField>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        label="Category"
                        required
                        error={errors.category?.message}
                      >
                        <Input
                          {...register("category")}
                          placeholder="Category name..."
                        />
                      </FormField>

                      <FormField
                        label="Difficulty Level"
                        required
                        error={errors.level?.message}
                      >
                        <Select
                          onValueChange={(value) =>
                            setValue(
                              "level",
                              value as "beginner" | "intermediate" | "advanced"
                            )
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="beginner">Beginner</SelectItem>
                            <SelectItem value="intermediate">
                              Intermediate
                            </SelectItem>
                            <SelectItem value="advanced">Advanced</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormField>
                    </div>

                    <FormField
                      label="Instructor Name"
                      required
                      error={errors.instructor?.message}
                    >
                      <Input
                        {...register("instructor")}
                        placeholder="Instructor name..."
                      />
                    </FormField>
                  </CardContent>
                </Card>

                {/* Course Thumbnail */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ImageIcon className="h-5 w-5" />
                      Course Thumbnail
                    </CardTitle>
                    <CardDescription>
                      Upload a compelling thumbnail image for your course
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <FileUpload
                      accept="image/*"
                      maxSize={5}
                      placeholder="Drop your course thumbnail here"
                      description="Recommended: 1280x720px, JPG or PNG, max 5MB"
                      onFilesSelected={(files) => {
                        if (files.length > 0) {
                          setThumbnail(files[0]);
                        }
                      }}
                    />
                  </CardContent>
                </Card>
              </div>

              {/* Preview Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="h-5 w-5" />
                    Course Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                      {thumbnail ? (
                        <img
                          src={URL.createObjectURL(thumbnail)}
                          alt="Course Thumbnail"
                          className="object-cover w-full h-full"
                        />
                      ) : (
                        <ImageIcon className="h-12 w-12 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">
                        {watchedValues.title || "Course Title"}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        by {watchedValues.instructor || "Instructor"}
                      </p>
                      <p className="text-sm mt-2 line-clamp-3">
                        {watchedValues.description ||
                          "Course description will appear here..."}
                      </p>
                    </div>
                    {watchedValues.category && (
                      <Badge variant="secondary">
                        {watchedValues.category}
                      </Badge>
                    )}
                    <div className="text-xs text-muted-foreground space-y-1">
                      <div className="flex items-center gap-2">
                        <Video className="h-3 w-3" />
                        <span>{getTotalVideos()} lessons</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <File className="h-3 w-3" />
                        <span>{sections.length} sections</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 2: Course Curriculum */}
          {currentStep === 2 && (
            <div className="space-y-6">
              {/* Curriculum Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Video className="h-5 w-5" />
                    Course Curriculum
                  </CardTitle>
                  <CardDescription>
                    Organize your course content into sections and upload videos
                    for each lesson
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">
                        {sections.length}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Sections
                      </div>
                    </div>
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">
                        {getTotalVideos()}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Videos
                      </div>
                    </div>
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">
                        {Math.round(getTotalVideos() * 8.5)}m
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Est. Duration
                      </div>
                    </div>
                  </div>

                  {/* Add New Section */}
                  <Card className="border-dashed border-2">
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Plus className="h-5 w-5 text-muted-foreground" />
                          <span className="font-medium">Add New Section</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <Input
                            placeholder="Section title..."
                            value={newSectionTitle}
                            onChange={(e) => setNewSectionTitle(e.target.value)}
                          />
                          <Input
                            placeholder="Section description (optional)..."
                            value={newSectionDescription}
                            onChange={(e) =>
                              setNewSectionDescription(e.target.value)
                            }
                          />
                        </div>
                        <Button
                          type="button"
                          onClick={addSection}
                          disabled={!newSectionTitle.trim()}
                          className="w-full"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Add Section
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>

              {/* Course Sections */}
              <div className="space-y-4">
                {sections.map((section, sectionIndex) => (
                  <Card key={section.id} className="overflow-hidden">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleSectionExpanded(section.id)}
                          >
                            {section.isExpanded ? (
                              <ChevronDown className="h-4 w-4" />
                            ) : (
                              <ChevronRight className="h-4 w-4" />
                            )}
                          </Button>
                          <div className="flex items-center gap-2">
                            <File className="h-5 w-5 text-primary" />
                            <span className="text-sm font-medium text-muted-foreground">
                              Section {sectionIndex + 1}
                            </span>
                          </div>
                          <Input
                            value={section.title}
                            onChange={(e) =>
                              updateSectionTitle(section.id, e.target.value)
                            }
                            className="border-none shadow-none text-lg font-semibold p-0 h-auto bg-transparent"
                            placeholder="Section title..."
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {section.videos.length} videos
                          </Badge>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeSection(section.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      {section.description && (
                        <p className="text-sm text-muted-foreground ml-10">
                          {section.description}
                        </p>
                      )}
                    </CardHeader>

                    {section.isExpanded && (
                      <CardContent className="pt-0">
                        <div className="ml-6 space-y-3 border-l-2 border-muted pl-4">
                          {/* Videos in Section */}
                          {section.videos.map((video, videoIndex) => (
                            <Card key={video.id} className="bg-muted/30">
                              <CardContent className="p-4">
                                <div className="flex items-center gap-3">
                                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Menu className="h-4 w-4" />
                                    <span>{videoIndex + 1}.</span>
                                  </div>
                                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
                                    <Input
                                      placeholder="Video title..."
                                      value={video.title}
                                      onChange={(e) =>
                                        updateVideo(section.id, video.id, {
                                          title: e.target.value,
                                        })
                                      }
                                    />
                                    <Input
                                      placeholder="Description..."
                                      value={video.description}
                                      onChange={(e) =>
                                        updateVideo(section.id, video.id, {
                                          description: e.target.value,
                                        })
                                      }
                                    />
                                    <div className="flex items-center gap-2">
                                      <Input
                                        placeholder="Duration (mm:ss)"
                                        value={video.duration}
                                        disabled
                                        onChange={(e) =>
                                          updateVideo(section.id, video.id, {
                                            duration: e.target.value,
                                          })
                                        }
                                        className="w-24"
                                      />
                                    </div>
                                  </div>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() =>
                                      removeVideoFromSection(
                                        section.id,
                                        video.id
                                      )
                                    }
                                    className="text-destructive hover:text-destructive"
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </div>

                                {/* Video Upload Area */}
                                <div className="mt-3">
                                  <FileUpload
                                    accept="video/*"
                                    maxSize={500}
                                    placeholder="Drop video file here or click to upload"
                                    description="Supported: MP4, MOV, AVI. Max 500MB"
                                    onFilesSelected={(files) => {
                                      if (files.length > 0) {
                                        updateVideo(section.id, video.id, {
                                          file: files[0],
                                          isUploaded: true,
                                        });
                                      }
                                    }}
                                  />
                                </div>
                              </CardContent>
                            </Card>
                          ))}

                          {/* Add Video Button */}
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => addVideoToSection(section.id)}
                            className="w-full border-dashed"
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Add Video to Section
                          </Button>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>

              {sections.length === 0 && (
                <Card className="border-dashed border-2">
                  <CardContent className="p-12 text-center">
                    <Video className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-muted-foreground mb-2">
                      No sections created yet
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Create your first section to start organizing your course
                      content
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Step 3: Pricing & Details */}
          {currentStep === 3 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Pricing Information
                  </CardTitle>
                  <CardDescription>
                    Set the pricing for your course
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    label="Course Price ($)"
                    required
                    error={errors.price?.message}
                    description="Set to 0 for free course"
                  >
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      {...register("price", { valueAsNumber: true })}
                      placeholder="0.00"
                    />
                  </FormField>

                  <FormField
                    label="Original Price ($)"
                    error={errors.originalPrice?.message}
                    description="Optional: Show original price if offering a discount"
                  >
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      {...register("originalPrice", { valueAsNumber: true })}
                      placeholder="0.00"
                    />
                  </FormField>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Course Details
                  </CardTitle>
                  <CardDescription>
                    Additional course information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    label="Estimated Duration (hours)"
                    required
                    error={errors.estimatedDuration?.message}
                    description="Total estimated time to complete the course"
                  >
                    <Input
                      type="number"
                      min="1"
                      {...register("estimatedDuration", {
                        valueAsNumber: true,
                      })}
                      placeholder="10"
                    />
                  </FormField>

                  <FormField
                    label="Tags"
                    description="Add relevant tags to help students find your course"
                  >
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <Input
                          value={newTag}
                          onChange={(e) => setNewTag(e.target.value)}
                          placeholder="Add a tag..."
                          onKeyDown={(e) =>
                            e.key === "Enter" && (e.preventDefault(), addTag())
                          }
                        />
                        <Button
                          type="button"
                          onClick={addTag}
                          variant="outline"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {tags.map((tag, index) => (
                            <Badge
                              key={index}
                              variant="secondary"
                              className="gap-1"
                            >
                              {tag}
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="h-auto p-0 hover:bg-transparent"
                                onClick={() => removeTag(index)}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </FormField>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 4: Requirements & Objectives */}
          {currentStep === 4 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckSquare className="h-5 w-5" />
                    Course Requirements
                  </CardTitle>
                  <CardDescription>
                    What should students know before taking this course?
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={newRequirement}
                      onChange={(e) => setNewRequirement(e.target.value)}
                      placeholder="Add a requirement..."
                      onKeyDown={(e) =>
                        e.key === "Enter" &&
                        (e.preventDefault(), addRequirement())
                      }
                    />
                    <Button
                      type="button"
                      onClick={addRequirement}
                      variant="outline"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  {requirements.length > 0 && (
                    <div className="space-y-2">
                      {requirements.map((requirement, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg"
                        >
                          <CheckSquare className="h-4 w-4 text-primary" />
                          <span className="flex-1">{requirement}</span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeRequirement(index)}
                            className="text-destructive hover:text-destructive"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Learning Objectives
                  </CardTitle>
                  <CardDescription>
                    What will students be able to do after completing this
                    course?
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={newObjective}
                      onChange={(e) => setNewObjective(e.target.value)}
                      placeholder="Add a learning objective..."
                      onKeyDown={(e) =>
                        e.key === "Enter" &&
                        (e.preventDefault(), addObjective())
                      }
                    />
                    <Button
                      type="button"
                      onClick={addObjective}
                      variant="outline"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  {objectives.length > 0 && (
                    <div className="space-y-2">
                      {objectives.map((objective, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg"
                        >
                          <Target className="h-4 w-4 text-primary" />
                          <span className="flex-1">{objective}</span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeObjective(index)}
                            className="text-destructive hover:text-destructive"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between pt-6 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setCurrentStep(Math.max(1, currentStep - 1));
              }}
              disabled={currentStep === 1}
            >
              Previous
            </Button>

            <div className="flex items-center gap-2">
              {currentStep < 4 ? (
                <Button
                  type="button"
                  onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
                >
                  Next
                </Button>
              ) : (
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Creating Course..." : "Create Course"}
                </Button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
