"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { supabase } from "../../../lib/supabase";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  BookOpen, 
  ArrowLeft,
  ArrowRight,
  Save,
  FileText,
  Image, 
  Plus,
  X, 
} from "../../components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormField } from "@/components/ui/form-field";
import { FileUpload } from "@/components/ui/file-upload";
import { ebookUploadSchema, type EBookUploadFormData } from "@/lib/validations";

 

const languages = [
  "English", 
];

const formats = [
  { value: "pdf", label: "PDF", icon: <FileText className="h-4 w-4" /> },
  { value: "epub", label: "EPUB", icon: <BookOpen className="h-4 w-4" /> },
  { value: "mobi", label: "MOBI", icon: <BookOpen className="h-4 w-4" /> },
];

export default function EBookUploadPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [bookFile, setBookFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    trigger,
  } = useForm<EBookUploadFormData>({
    resolver: zodResolver(ebookUploadSchema),
    defaultValues: {
      status: "draft",
      language: "English",
      format: "pdf",
    },
  });

  const watchedValues = watch();

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      const updatedTags = [...tags, newTag.trim()];
      setTags(updatedTags);
      setValue("tags", updatedTags);
      setNewTag("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    const updatedTags = tags.filter((tag) => tag !== tagToRemove);
    setTags(updatedTags);
    setValue("tags", updatedTags);
  };

  const nextStep = async () => {
    let fieldsToValidate: (keyof EBookUploadFormData)[] = [];

    switch (currentStep) {
      case 1:
        fieldsToValidate = ["title", "author", "description", "category"];
        break;
      case 2:
        fieldsToValidate = ["format", "language"];
        break;
      case 3:
        fieldsToValidate = ["price", "pages"];
        break;
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const uploadFile = async (file: File, pathPrefix: string) => {
    const filePath = `${pathPrefix}/${Date.now()}_${file.name}`;

    console.log("Uploading file to:", filePath);
    console.log("File" , file);

    const { data, error } = await supabase.storage
      .from("ebooks") // bucket name
      .upload(filePath, file, {
        cacheControl: "3600", upsert: false,
      });
    console.log("Upload Data:", data);

    if (error) {
      throw error;
    }

    return data.path;  
  };
   
  const onSubmit = async (data: EBookUploadFormData) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    const {
      title,
      author,
      description,
      category,
      format, 
      price,
      originalPrice,
      pages,
      language,
      status,
    } = data;

    const tags = watch("tags") ?? [];
    const coverPath = coverFile ? await uploadFile(coverFile, "covers") : null;
    const bookPath = bookFile ? await uploadFile(bookFile, "books") : null;

    const getPublicUrl = (path: string) => {
      return supabase.storage.from("ebooks").getPublicUrl(path).data.publicUrl;
    };

    const coverUrl = coverPath ? getPublicUrl(coverPath) : null;
    const bookUrl = bookPath ? getPublicUrl(bookPath) : null;
 

    const fileSize = bookFile?.size ?? 0;

    const { error } = await supabase.from("ebooks").insert([
      {
        title,
        author,
        description,
        price,
        original_price: originalPrice ?? price,
        cover: coverUrl,
        category,
        pages,
        language,
        format,
        file_size: fileSize,
        downloads: 0,
        rating: 0,
        reviews: 0,
        status,
        tags,
        file: bookUrl,
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      console.error("Upload failed:", error); 
    } else { 
      router.push("/ebooks");
    }
  };
   
  const steps = [
    { number: 1, title: "Basic Information", description: "Book details" },
    { number: 2, title: "File Upload", description: "Cover & Book files" },
    { number: 3, title: "Pricing & Details", description: "Pricing & specs" },
    { number: 4, title: "Review & Publish", description: "Final review" },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="gap-2 mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to eBooks
          </Button>
          <h1 className="text-3xl font-bold tracking-tight font-heading">
            Upload New eBook
          </h1>
          <p className="text-muted-foreground">
            Add a new digital book to your library
          </p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            <div
              className={`flex flex-col items-center ${
                step.number <= currentStep
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                  step.number <= currentStep
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-muted-foreground"
                }`}
              >
                {step.number}
              </div>
              <div className="text-center mt-2">
                <div className="text-sm font-medium">{step.title}</div>
                <div className="text-xs text-muted-foreground">
                  {step.description}
                </div>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-16 h-0.5 mx-4 ${
                  step.number < currentStep ? "bg-primary" : "bg-muted"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  {steps[currentStep - 1].title}
                </CardTitle>
                <CardDescription>
                  {steps[currentStep - 1].description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Step 1: Basic Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <FormField
                      label="Book Title"
                      required
                      error={errors.title?.message}
                    >
                      <Input
                        {...register("title")}
                        placeholder="Enter the book title"
                      />
                    </FormField>

                    <FormField
                      label="Author"
                      required
                      error={errors.author?.message}
                    >
                      <Input
                        {...register("author")}
                        placeholder="Enter the author name"
                      />
                    </FormField>

                    <FormField
                      label="Description"
                      required
                      error={errors.description?.message}
                      description="Provide a detailed description of the book content"
                    >
                      <Textarea
                        {...register("description")}
                        placeholder="Describe the book, its content, and what readers will learn"
                        rows={4}
                      />
                    </FormField>

                    <FormField
                      label="Category"
                      required
                      error={errors.category?.message}
                    >
                      <Input
                        {...register("category")}
                        placeholder="Enter the book category"
                      />
                    </FormField>

                    <FormField
                      label="Language"
                      required
                      error={errors.language?.message}
                    >
                      <Select
                        onValueChange={(value) => setValue("language", value)}
                        defaultValue="English"
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {languages.map((language) => (
                            <SelectItem key={language} value={language}>
                              {language}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormField>
                  </div>
                )}

                {/* Step 2: File Upload */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <FormField
                      label="Book Format"
                      required
                      error={errors.format?.message}
                      description="Select the format of your book file"
                    >
                      <div className="grid grid-cols-3 gap-4">
                        {formats.map((format) => (
                          <div
                            key={format.value}
                            className={`cursor-pointer rounded-lg border-2 p-4 text-center transition-colors ${
                              watchedValues.format === format.value
                                ? "border-primary bg-primary/5"
                                : "border-muted hover:border-muted-foreground"
                            }`}
                            onClick={() =>
                              setValue(
                                "format",
                                format.value as "pdf" | "epub" | "mobi"
                              )
                            }
                          >
                            <div className="flex flex-col items-center gap-2">
                              {format.icon}
                              <span className="font-medium">
                                {format.label}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </FormField>

                    <FormField
                      label="Book Cover"
                      required
                      description="Upload a high-quality cover image for your book (Max 5MB)"
                    >
                      <FileUpload
                        accept="image/*"
                        maxSize={5}
                        onFilesSelected={(files) =>
                          setCoverFile(files[0] || null)
                        }
                        placeholder="Drop your book cover here or click to browse"
                      />
                    </FormField>

                    <FormField
                      label="Book File"
                      required
                      description={`Upload your ${watchedValues.format?.toUpperCase()} book file (Max 100MB)`}
                    >
                      <FileUpload
                        accept={`.${watchedValues.format || "pdf"}`}
                        maxSize={100}
                        onFilesSelected={(files) =>
                          setBookFile(files[0] || null)
                        }
                        placeholder={`Drop your ${
                          watchedValues.format?.toUpperCase() || "PDF"
                        } file here or click to browse`}
                      />
                    </FormField>
                  </div>
                )}

                {/* Step 3: Pricing & Details */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        label="Price"
                        required
                        error={errors.price?.message}
                      >
                        <Input
                          {...register("price", { valueAsNumber: true })}
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder="29.99"
                        />
                      </FormField>

                      <FormField
                        label="Original Price (Optional)"
                        error={errors.originalPrice?.message}
                        description="For showing discounts"
                      >
                        <Input
                          {...register("originalPrice", {
                            valueAsNumber: true,
                          })}
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder="39.99"
                        />
                      </FormField>
                    </div>

                    <FormField
                      label="Number of Pages"
                      required
                      error={errors.pages?.message}
                    >
                      <Input
                        {...register("pages", { valueAsNumber: true })}
                        type="number"
                        min="1"
                        placeholder="250"
                      />
                    </FormField>

                    <FormField
                      label="Tags"
                      description="Add relevant tags to help readers find your book"
                    >
                      <div className="space-y-3">
                        <div className="flex gap-2">
                          <Input
                            value={newTag}
                            onChange={(e) => setNewTag(e.target.value)}
                            placeholder="Add a tag"
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                addTag();
                              }
                            }}
                          />
                          <Button
                            type="button"
                            onClick={addTag}
                            size="sm"
                            className="gap-1"
                          >
                            <Plus className="h-3 w-3" />
                            Add
                          </Button>
                        </div>
                        {tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {tags.map((tag) => (
                              <Badge
                                key={tag}
                                variant="secondary"
                                className="gap-1"
                              >
                                {tag}
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="h-auto p-0 hover:bg-transparent"
                                  onClick={() => removeTag(tag)}
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </FormField>

                    <FormField
                      label="Publication Status"
                      description="Choose whether to publish immediately or save as draft"
                    >
                      <Select
                        onValueChange={(value) =>
                          setValue("status", value as "draft" | "published")
                        }
                        defaultValue="draft"
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="draft">Save as Draft</SelectItem>
                          <SelectItem value="published">
                            Publish Immediately
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>
                  </div>
                )}

                {/* Step 4: Review */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div className="text-center mb-6">
                      <h3 className="text-lg font-semibold mb-2">
                        Review Your eBook
                      </h3>
                      <p className="text-muted-foreground">
                        Please review all information before publishing
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium">Title</Label>
                          <p className="text-sm text-muted-foreground">
                            {watchedValues.title}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Author</Label>
                          <p className="text-sm text-muted-foreground">
                            {watchedValues.author}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">
                            Category
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            {watchedValues.category}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Format</Label>
                          <p className="text-sm text-muted-foreground">
                            {watchedValues.format?.toUpperCase()}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">
                            Language
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            {watchedValues.language}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium">Price</Label>
                          <p className="text-sm text-muted-foreground">
                            ${watchedValues.price}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Pages</Label>
                          <p className="text-sm text-muted-foreground">
                            {watchedValues.pages}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Status</Label>
                          <p className="text-sm text-muted-foreground capitalize">
                            {watchedValues.status}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Files</Label>
                          <div className="text-sm text-muted-foreground space-y-1">
                            <p>
                              Cover: {coverFile?.name || "No file selected"}
                            </p>
                            <p>Book: {bookFile?.name || "No file selected"}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {watchedValues.description && (
                      <div>
                        <Label className="text-sm font-medium">
                          Description
                        </Label>
                        <p className="text-sm text-muted-foreground mt-1">
                          {watchedValues.description}
                        </p>
                      </div>
                    )}

                    {tags.length > 0 && (
                      <div>
                        <Label className="text-sm font-medium">Tags</Label>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="text-xs"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6 border-t">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className="gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Previous
                  </Button>

                  {currentStep < 4 ? (
                    <Button type="button" onClick={nextStep} className="gap-2">
                      Next
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button type="submit" className="gap-2">
                      <Save className="h-4 w-4" />
                      {watchedValues.status === "published"
                        ? "Publish eBook"
                        : "Save Draft"}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Preview Sidebar */}
          <div>
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  eBook Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Cover Preview */}
                  <div className="aspect-[3/4] bg-muted rounded-lg flex items-center justify-center">
                    {coverFile ? (
                      <img
                        src={URL.createObjectURL(coverFile)}
                        alt="Book cover preview"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <div className="text-center">
                        <Image className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Cover Preview
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Book Info */}
                  <div className="space-y-2">
                    <h3 className="font-semibold">
                      {watchedValues.title || "Book Title"}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      by {watchedValues.author || "Author Name"}
                    </p>
                    {watchedValues.category && (
                      <Badge variant="outline" className="text-xs">
                        {watchedValues.category}
                      </Badge>
                    )}
                  </div>

                  {/* Pricing */}
                  {watchedValues.price && (
                    <div className="flex items-center gap-2">
                      <span className="font-bold">${watchedValues.price}</span>
                      {watchedValues.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${watchedValues.originalPrice}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Details */}
                  <div className="space-y-1 text-xs text-muted-foreground">
                    {watchedValues.format && (
                      <p>Format: {watchedValues.format.toUpperCase()}</p>
                    )}
                    {watchedValues.language && (
                      <p>Language: {watchedValues.language}</p>
                    )}
                    {watchedValues.pages && <p>Pages: {watchedValues.pages}</p>}
                  </div>

                  {/* Tags */}
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
