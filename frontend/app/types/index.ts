export interface User {
  id: string;
  email: string;
  full_name: string;
  access: string;
  created_at: string;
  updated_at: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  instructorId: string;
  price: number;
  originalPrice?: number;
  thumbnail?: File;
  category: string;
  level: "beginner" | "intermediate" | "advanced";
  duration: number; // in minutes
  lessons: number;
  students: number;
  rating: number;
  reviews: number;
  status: "draft" | "published" | "archived";
  createdAt: string;
  updatedAt: string;
  tags: string[];
  requirements: string[];
  objectives: string[];
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  videoUrl?: string;
  duration: number;
  order: number;
  type: "video" | "quiz" | "assignment" | "reading";
  isPreview: boolean;
  resources: Resource[];
}

export interface Resource {
  id: string;
  name: string;
  type: "pdf" | "video" | "link" | "file";
  url: string;
  size?: number;
}

export interface EBook {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  originalPrice?: number;
  cover: string;
  category: string;
  pages: number;
  language: string;
  format: "pdf" | "epub" | "mobi";
  fileSize: number;
  file: string; // URL to the ebook file
  downloads: number;
  rating: number;
  reviews: number;
  status: "draft" | "published" | "archived";
  createdAt: string;
  tags: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  authorId: string;
  coverImage: string;
  status: "draft" | "published" | "archived";
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  category: string;
  views: number;
  likes: number;
  comments: number;
}

export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: "pending" | "completed" | "cancelled" | "refunded";
  paymentMethod: string;
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  type: "course" | "ebook";
  productId: string;
  title: string;
  price: number;
  quantity: number;
}

export interface Analytics {
  revenue: {
    total: number;
    monthly: number;
    growth: number;
  };
  users: {
    total: number;
    active: number;
    new: number;
    growth: number;
  };
  courses: {
    total: number;
    published: number;
    enrollment: number;
    completion: number;
  };
  sales: {
    total: number;
    monthly: number;
    growth: number;
  };
}

export interface ChartData {
  name: string;
  value: number;
  label?: string;
}

export interface ActivityItem {
  id: string;
  type: "user" | "course" | "order" | "system";
  title: string;
  description: string;
  timestamp: string;
  user?: string;
  metadata?: Record<string, any>;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

export interface Settings {
  site: {
    name: string;
    description: string;
    logo: string;
    favicon: string;
    url: string;
  };
  email: {
    provider: string;
    fromEmail: string;
    fromName: string;
    templates: EmailTemplate[];
  };
  payment: {
    currency: string;
    providers: PaymentProvider[];
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    socialImage: string;
  };
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  content: string;
  type:
    | "welcome"
    | "course_enrollment"
    | "order_confirmation"
    | "password_reset";
}

export interface PaymentProvider {
  id: string;
  name: string;
  enabled: boolean;
  config: Record<string, any>;
}

export interface TableColumn<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  render?: (value: any, item: T) => React.ReactNode;
}

export interface TablePagination {
  page: number;
  limit: number;
  total: number;
}

export interface FilterOption {
  label: string;
  value: string;
  count?: number;
}

export interface SearchFilters {
  query?: string;
  category?: string;
  status?: string;
  dateRange?: {
    from: Date;
    to: Date;
  };
  priceRange?: {
    min: number;
    max: number;
  };
}

export interface DashboardStats {
  label: string;
  value: string | number;
  change: number;
  trend: "up" | "down" | "stable";
  icon: string;
}

export interface SidebarItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  badge?: string | number;
  children?: SidebarItem[];
}
