import { z } from "zod";

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  remember: z.boolean().optional(),
});

export const resetPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

// User schemas
export const userSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  role: z.enum(["admin", "instructor", "student"]),
  status: z.enum(["active", "inactive", "pending"]),
});

export const userUpdateSchema = userSchema.partial();

// Course schemas
export const courseSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.number().min(0, "Price must be positive"),
  originalPrice: z
    .number()
    .min(0, "Original price must be positive")
    .optional(),
  category: z.string().min(1, "Category is required"),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  duration: z.number().min(1, "Duration must be at least 1 minute"),
  thumbnail: z.instanceof(File).optional(),
  status: z.enum(["draft", "published", "archived"]),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
  requirements: z.array(z.string()),
  objectives: z.array(z.string()).min(1, "At least one objective is required"),
});

export const lessonSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  videoUrl: z.string().url("Invalid video URL").optional(),
  duration: z.number().min(1, "Duration must be at least 1 minute"),
  type: z.enum(["video", "quiz", "assignment", "reading"]),
  isPreview: z.boolean(),
  order: z.number().min(1, "Order must be at least 1"),
});

// eBook schemas
export const ebookSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  author: z.string().min(2, "Author name must be at least 2 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.number().min(0, "Price must be positive"),
  originalPrice: z
    .number()
    .min(0, "Original price must be positive")
    .optional(),
  category: z.string().min(1, "Category is required"),
  pages: z.number().min(1, "Pages must be at least 1"),
  language: z.string().min(2, "Language is required"),
  format: z.enum(["pdf", "epub", "mobi"]),
  cover: z.string().url("Invalid cover URL"),
  status: z.enum(["draft", "published", "archived"]),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
});

// Blog post schemas
export const blogPostSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  slug: z.string().min(3, "Slug must be at least 3 characters"),
  excerpt: z.string().min(10, "Excerpt must be at least 10 characters"),
  content: z.string().min(50, "Content must be at least 50 characters"),
  coverImage: z.string().url("Invalid cover image URL"),
  category: z.string().min(1, "Category is required"),
  status: z.enum(["draft", "published", "archived"]),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
  publishedAt: z.date().optional(),
});

// Settings schemas
export const siteSettingsSchema = z.object({
  name: z.string().min(2, "Site name must be at least 2 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  logo: z.string().url("Invalid logo URL"),
  favicon: z.string().url("Invalid favicon URL"),
  url: z.string().url("Invalid site URL"),
});

export const emailSettingsSchema = z.object({
  provider: z.string().min(1, "Provider is required"),
  fromEmail: z.string().email("Invalid email address"),
  fromName: z.string().min(2, "From name must be at least 2 characters"),
});

export const paymentSettingsSchema = z.object({
  currency: z.string().length(3, "Currency must be 3 characters"),
  providers: z.array(
    z.object({
      name: z.string(),
      enabled: z.boolean(),
      config: z.record(z.string(), z.any()),
    })
  ),
});

export const seoSettingsSchema = z.object({
  metaTitle: z.string().min(10, "Meta title must be at least 10 characters"),
  metaDescription: z
    .string()
    .min(50, "Meta description must be at least 50 characters"),
  keywords: z.array(z.string()).min(1, "At least one keyword is required"),
  socialImage: z.string().url("Invalid social image URL"),
});

// Email template schema
export const emailTemplateSchema = z.object({
  name: z.string().min(3, "Template name must be at least 3 characters"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  content: z.string().min(50, "Content must be at least 50 characters"),
  type: z.enum([
    "welcome",
    "course_enrollment",
    "order_confirmation",
    "password_reset",
  ]),
});

// Search and filter schemas
export const searchFiltersSchema = z.object({
  query: z.string().optional(),
  category: z.string().optional(),
  status: z.string().optional(),
  dateRange: z
    .object({
      from: z.date(),
      to: z.date(),
    })
    .optional(),
  priceRange: z
    .object({
      min: z.number().min(0),
      max: z.number().min(0),
    })
    .optional(),
});

// Export types
export type LoginFormData = z.infer<typeof loginSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
export type UserFormData = z.infer<typeof userSchema>;
export type CourseFormData = z.infer<typeof courseSchema>;
export type LessonFormData = z.infer<typeof lessonSchema>;
export type EBookFormData = z.infer<typeof ebookSchema>;
export type BlogPostFormData = z.infer<typeof blogPostSchema>;
export type SiteSettingsFormData = z.infer<typeof siteSettingsSchema>;
export type EmailSettingsFormData = z.infer<typeof emailSettingsSchema>;
export type PaymentSettingsFormData = z.infer<typeof paymentSettingsSchema>;
export type SeoSettingsFormData = z.infer<typeof seoSettingsSchema>;
export type EmailTemplateFormData = z.infer<typeof emailTemplateSchema>;
export type SearchFiltersData = z.infer<typeof searchFiltersSchema>;

export const courseCreationSchema = z.object({
  title: z
    .string()
    .min(3, "Course title must be at least 3 characters")
    .max(100, "Course title must be less than 100 characters"),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(2000, "Description must be less than 2000 characters"),

  category: z.string().min(1, "Please select a category"),

  level: z.enum(["beginner", "intermediate", "advanced"], {
    required_error: "Please select a course level",
  }),

  price: z
    .number()
    .min(0, "Price must be a positive number")
    .max(9999, "Price must be less than $9999"),

  originalPrice: z
    .number()
    .min(0, "Original price must be a positive number")
    .optional(),

  estimatedDuration: z
    .number()
    .min(1, "Duration must be at least 1 hour")
    .max(1000, "Duration must be less than 1000 hours"),
 

  instructor: z.string().min(1, "Instructor name is required"),

  tags: z
    .array(z.string())
    .min(1, "At least one tag is required")
    .max(10, "Maximum 10 tags allowed"),

  requirements: z.array(z.string()).max(20, "Maximum 20 requirements allowed"),

  objectives: z
    .array(z.string())
    .min(1, "At least one learning objective is required")
    .max(20, "Maximum 20 objectives allowed"),

  status: z.enum(["draft", "published"], {
    required_error: "Please select a status",
  }),
});

export type CourseCreationFormData = z.infer<typeof courseCreationSchema>;

export const lessonCreationSchema = z.object({
  title: z
    .string()
    .min(3, "Lesson title must be at least 3 characters")
    .max(100, "Lesson title must be less than 100 characters"),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description must be less than 1000 characters"),

  type: z.enum(["video", "quiz", "assignment", "reading"], {
    required_error: "Please select a lesson type",
  }),

  duration: z
    .number()
    .min(1, "Duration must be at least 1 minute")
    .max(600, "Duration must be less than 600 minutes"),

  videoUrl: z.string().url("Please provide a valid video URL").optional(),

  isPreview: z.boolean().default(false),

  order: z.number().min(1, "Order must be at least 1"),
});

export type LessonCreationFormData = z.infer<typeof lessonCreationSchema>;

export const userCreationSchema = z.object({
  email: z.string().email("Please enter a valid email address"),

  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be less than 50 characters"),

  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be less than 50 characters"),

  role: z.enum(["admin", "instructor", "student"], {
    required_error: "Please select a role",
  }),

  avatar: z.string().url("Please provide a valid avatar URL").optional(),
});

export type UserCreationFormData = z.infer<typeof userCreationSchema>;

export const ebookUploadSchema = z.object({
  title: z
    .string()
    .min(3, "Book title must be at least 3 characters")
    .max(200, "Book title must be less than 200 characters"),

  author: z
    .string()
    .min(2, "Author name must be at least 2 characters")
    .max(100, "Author name must be less than 100 characters"),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(2000, "Description must be less than 2000 characters"),

  category: z.string().min(1, "Please select a category"),

  language: z.string().min(1, "Please select a language"),

  format: z.enum(["pdf", "epub", "mobi"], {
    required_error: "Please select a book format",
  }),

  price: z
    .number()
    .min(0, "Price must be a positive number")
    .max(999, "Price must be less than $999"),

  originalPrice: z
    .number()
    .min(0, "Original price must be a positive number")
    .optional(),

  pages: z
    .number()
    .min(1, "Number of pages must be at least 1")
    .max(10000, "Number of pages must be less than 10,000"),

  status: z.enum(["draft", "published"], {
    required_error: "Please select a status",
  }),

  tags: z.array(z.string()).min(0).optional(),
});

export type EBookUploadFormData = z.infer<typeof ebookUploadSchema>;
