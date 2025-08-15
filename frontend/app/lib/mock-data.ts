import { 
  type Course, 
  type BlogPost,
  type Order,
  type Analytics,
  type ActivityItem,
  type Notification,
  type Settings,
} from "../types";

 

// Mock Courses
export const mockCourses: Course[] = [
  {
    id: "1",
    title: "AI Masterclass",
    description:
      "Master artificial intelligence and machine learning with hands-on projects using Python, TensorFlow, and real-world applications.",
    instructor: "Dr. Sarah Chen",
    instructorId: "2",
    price: 149.99,
    originalPrice: 299.99,
    thumbnail:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop",
    category: "Artificial Intelligence",
    level: "intermediate",
    duration: 3600, // 60 hours
    lessons: 180,
    students: 850,
    rating: 4.9,
    reviews: 280,
    status: "published",
    createdAt: "2024-01-05T10:00:00Z",
    updatedAt: "2024-01-15T14:30:00Z",
    tags: ["AI", "Machine Learning", "Python", "TensorFlow", "Deep Learning"],
    requirements: ["Basic Python knowledge", "Mathematics fundamentals"],
    objectives: [
      "Understand AI and machine learning concepts",
      "Build neural networks from scratch",
      "Master TensorFlow and Keras",
      "Create computer vision applications",
      "Deploy AI models to production",
    ],
  },
  {
    id: "2",
    title: "Cryptocurrency & Blockchain Mastery",
    description:
      "Comprehensive guide to cryptocurrency trading, blockchain technology, and DeFi strategies for beginners and professionals.",
    instructor: "Michael Rodriguez",
    instructorId: "3",
    price: 199.99,
    originalPrice: 399.99,
    thumbnail:
      "https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=400&h=300&fit=crop",
    category: "Finance",
    level: "beginner",
    duration: 2400, // 40 hours
    lessons: 95,
    students: 1200,
    rating: 4.7,
    reviews: 350,
    status: "published",
    createdAt: "2024-01-08T12:00:00Z",
    updatedAt: "2024-01-18T09:15:00Z",
    tags: ["Cryptocurrency", "Blockchain", "Trading", "DeFi", "Bitcoin"],
    requirements: ["No prior experience needed", "Basic computer skills"],
    objectives: [
      "Understand blockchain technology fundamentals",
      "Learn cryptocurrency trading strategies",
      "Master DeFi protocols and yield farming",
      "Analyze crypto markets and trends",
      "Build a diversified crypto portfolio",
    ],
  },
];
 

// Mock Blog Posts
export const mockBlogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Web Development in 2024",
    slug: "future-web-development-2024",
    excerpt:
      "Explore the latest trends and technologies shaping the future of web development.",
    content:
      "# The Future of Web Development in 2024\n\nWeb development continues to evolve...",
    author: "Tech Writer",
    authorId: "5",
    coverImage:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=400&fit=crop",
    status: "published",
    publishedAt: "2024-01-15T10:00:00Z",
    createdAt: "2024-01-14T15:30:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
    tags: ["Web Development", "Technology", "Trends"],
    category: "Technology",
    views: 1520,
    likes: 87,
    comments: 23,
  },
  {
    id: "2",
    title: "10 Tips for Better Code Quality",
    slug: "10-tips-better-code-quality",
    excerpt:
      "Improve your coding skills with these essential tips for writing cleaner, more maintainable code.",
    content:
      "# 10 Tips for Better Code Quality\n\nWriting quality code is essential...",
    author: "Code Expert",
    authorId: "6",
    coverImage:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop",
    status: "published",
    publishedAt: "2024-01-12T14:00:00Z",
    createdAt: "2024-01-11T09:20:00Z",
    updatedAt: "2024-01-12T14:00:00Z",
    tags: ["Programming", "Code Quality", "Best Practices"],
    category: "Programming",
    views: 2340,
    likes: 156,
    comments: 41,
  },
];

// Mock Orders
export const mockOrders: Order[] = [
  {
    id: "ORD-001",
    userId: "1",
    userEmail: "john.doe@example.com",
    items: [
      {
        id: "1",
        type: "course",
        productId: "1",
        title: "AI Masterclass",
        price: 149.99,
        quantity: 1,
      },
    ],
    subtotal: 149.99,
    tax: 12.0,
    total: 161.99,
    status: "completed",
    paymentMethod: "Credit Card",
    paymentStatus: "paid",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T10:35:00Z",
  },
  {
    id: "ORD-002",
    userId: "4",
    userEmail: "sarah.wilson@example.com",
    items: [
      {
        id: "2",
        type: "course",
        productId: "2",
        title: "Cryptocurrency & Blockchain Mastery",
        price: 199.99,
        quantity: 1,
      },
      {
        id: "3",
        type: "ebook",
        productId: "1",
        title: "The Future of AI: A Complete Guide",
        price: 39.99,
        quantity: 1,
      },
    ],
    subtotal: 239.98,
    tax: 19.2,
    total: 259.18,
    status: "completed",
    paymentMethod: "PayPal",
    paymentStatus: "paid",
    createdAt: "2024-01-18T11:00:00Z",
    updatedAt: "2024-01-18T11:05:00Z",
  },
  {
    id: "ORD-003",
    userId: "5",
    userEmail: "mike.johnson@example.com",
    items: [
      {
        id: "4",
        type: "course",
        productId: "1",
        title: "AI Masterclass",
        price: 149.99,
        quantity: 1,
      },
    ],
    subtotal: 149.99,
    tax: 12.0,
    total: 161.99,
    status: "pending",
    paymentMethod: "Credit Card",
    paymentStatus: "pending",
    createdAt: "2024-01-20T09:15:00Z",
    updatedAt: "2024-01-20T09:15:00Z",
  },
  {
    id: "ORD-004",
    userId: "2",
    userEmail: "jane.smith@example.com",
    items: [
      {
        id: "5",
        type: "course",
        productId: "2",
        title: "Cryptocurrency & Blockchain Mastery",
        price: 199.99,
        quantity: 1,
      },
    ],
    subtotal: 199.99,
    tax: 16.0,
    total: 215.99,
    status: "cancelled",
    paymentMethod: "PayPal",
    paymentStatus: "failed",
    createdAt: "2024-01-19T14:20:00Z",
    updatedAt: "2024-01-19T15:45:00Z",
  },
  {
    id: "ORD-005",
    userId: "1",
    userEmail: "john.doe@example.com",
    items: [
      {
        id: "6",
        type: "ebook",
        productId: "1",
        title: "The Future of AI: A Complete Guide",
        price: 39.99,
        quantity: 2,
      },
    ],
    subtotal: 79.98,
    tax: 6.4,
    total: 86.38,
    status: "refunded",
    paymentMethod: "Credit Card",
    paymentStatus: "refunded",
    createdAt: "2024-01-17T16:30:00Z",
    updatedAt: "2024-01-18T10:20:00Z",
  },
  {
    id: "ORD-006",
    userId: "3",
    userEmail: "admin@labs.com",
    items: [
      {
        id: "7",
        type: "course",
        productId: "1",
        title: "AI Masterclass",
        price: 149.99,
        quantity: 1,
      },
      {
        id: "8",
        type: "course",
        productId: "2",
        title: "Cryptocurrency & Blockchain Mastery",
        price: 199.99,
        quantity: 1,
      },
    ],
    subtotal: 349.98,
    tax: 28.0,
    total: 377.98,
    status: "completed",
    paymentMethod: "Bank Transfer",
    paymentStatus: "paid",
    createdAt: "2024-01-16T13:45:00Z",
    updatedAt: "2024-01-16T14:00:00Z",
  },
  {
    id: "ORD-007",
    userId: "4",
    userEmail: "sarah.wilson@example.com",
    items: [
      {
        id: "9",
        type: "course",
        productId: "1",
        title: "AI Masterclass",
        price: 149.99,
        quantity: 1,
      },
    ],
    subtotal: 149.99,
    tax: 12.0,
    total: 161.99,
    status: "pending",
    paymentMethod: "Credit Card",
    paymentStatus: "pending",
    createdAt: "2024-01-20T18:10:00Z",
    updatedAt: "2024-01-20T18:10:00Z",
  },
];

// Mock Analytics
export const mockAnalytics: Analytics = {
  revenue: {
    total: 28500,
    monthly: 8200,
    growth: 22.5,
  },
  users: {
    total: 2050,
    active: 520,
    new: 85,
    growth: 18.2,
  },
  courses: {
    total: 2,
    published: 2,
    enrollment: 2050,
    completion: 82.5,
  },
  sales: {
    total: 285,
    monthly: 45,
    growth: 28.5,
  },
};

// Mock Activity Items
export const mockActivityItems: ActivityItem[] = [
  {
    id: "1",
    type: "user",
    title: "New user registration",
    description: "Sarah Wilson joined as a student",
    timestamp: "2024-01-20T14:30:00Z",
    user: "Sarah Wilson",
  },
  {
    id: "2",
    type: "course",
    title: "Course published",
    description: "AI Masterclass is now live",
    timestamp: "2024-01-20T12:15:00Z",
    user: "Dr. Sarah Chen",
  },
  {
    id: "3",
    type: "order",
    title: "New order completed",
    description: "Order #ORD-002 for $259.18",
    timestamp: "2024-01-20T11:45:00Z",
    user: "Sarah Wilson",
  },
  {
    id: "4",
    type: "system",
    title: "System maintenance",
    description: "Database optimization completed",
    timestamp: "2024-01-20T02:00:00Z",
  },
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "New course enrollment",
    message: "25 new students enrolled in your courses today",
    type: "info",
    read: false,
    createdAt: "2024-01-20T16:00:00Z",
  },
  {
    id: "2",
    title: "Payment received",
    message: "Payment of $259.18 processed successfully",
    type: "success",
    read: false,
    createdAt: "2024-01-20T11:45:00Z",
  },
  {
    id: "3",
    title: "Server maintenance",
    message: "Scheduled maintenance tonight at 2 AM EST",
    type: "warning",
    read: true,
    createdAt: "2024-01-19T15:30:00Z",
  },
];

// Mock Settings
export const mockSettings: Settings = {
  site: {
    name: "LABS Learning Platform",
    description: "Premium online learning platform for digital skills",
    logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=200&fit=crop",
    favicon:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=32&h=32&fit=crop",
    url: "https://labs.com",
  },
  email: {
    provider: "SendGrid",
    fromEmail: "noreply@labs.com",
    fromName: "LABS Learning",
    templates: [
      {
        id: "1",
        name: "Welcome Email",
        subject: "Welcome to LABS Learning!",
        content: "Thank you for joining our platform...",
        type: "welcome",
      },
      {
        id: "2",
        name: "Course Enrollment",
        subject: "You're enrolled in {{course_name}}",
        content: "Congratulations on enrolling in {{course_name}}...",
        type: "course_enrollment",
      },
    ],
  },
  payment: {
    currency: "USD",
    providers: [
      {
        id: "stripe",
        name: "Stripe",
        enabled: true,
        config: {},
      },
      {
        id: "paypal",
        name: "PayPal",
        enabled: true,
        config: {},
      },
    ],
  },
  seo: {
    metaTitle: "LABS - Premium Online Learning Platform",
    metaDescription:
      "Learn digital skills with expert-led courses, eBooks, and comprehensive learning resources.",
    keywords: ["online learning", "courses", "programming", "digital skills"],
    socialImage:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=630&fit=crop",
  },
};

// Chart data generators
export const generateRevenueChart = () => [
  { name: "Jan", value: 2800 },
  { name: "Feb", value: 3200 },
  { name: "Mar", value: 4100 },
  { name: "Apr", value: 4800 },
  { name: "May", value: 5600 },
  { name: "Jun", value: 6800 },
  { name: "Jul", value: 8200 },
];

export const generateUserGrowthChart = () => [
  { name: "Jan", value: 890 },
  { name: "Feb", value: 1150 },
  { name: "Mar", value: 1420 },
  { name: "Apr", value: 1680 },
  { name: "May", value: 1890 },
  { name: "Jun", value: 1980 },
  { name: "Jul", value: 2050 },
];

export const generateCoursePerformanceChart = () => [
  { name: "AI Masterclass", value: 850 },
  { name: "Crypto & Blockchain", value: 1200 },
];

// Extended Settings Data
export const mockSiteSettings = {
  name: "LABS Academy",
  description: "Premium digital learning platform for professionals",
  logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=200&fit=crop",
  favicon:
    "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=32&h=32&fit=crop",
  url: "https://labs-academy.com",
  supportEmail: "support@labs-academy.com",
  contactPhone: "+1 (555) 123-4567",
  address: "123 Innovation Drive, Tech City, TC 12345",
  timezone: "America/New_York",
  language: "English",
  currency: "USD",
  maintenanceMode: false,
  allowRegistrations: true,
};

export const mockEmailSettings = {
  provider: "SendGrid",
  fromEmail: "noreply@labs-academy.com",
  fromName: "LABS Academy",
  smtpHost: "smtp.sendgrid.net",
  smtpPort: 587,
  smtpUsername: "apikey",
  smtpPassword: "SG.*********************",
  apiKey: "SG.*********************",
  testMode: false,
  dailyLimit: 10000,
  monthlyLimit: 300000,
};

export const mockPaymentSettings = {
  currency: "USD",
  taxRate: 8.5,
  processingFee: 2.9,
  minimumAmount: 1.0,
  maximumAmount: 10000.0,
  providers: [
    {
      name: "Stripe",
      enabled: true,
      config: {
        publishableKey: "pk_test_*********************",
        secretKey: "sk_test_*********************",
        webhookSecret: "whsec_*********************",
      },
    },
    {
      name: "PayPal",
      enabled: true,
      config: {
        clientId: "AY*********************",
        clientSecret: "EL*********************",
        environment: "sandbox",
      },
    },
    {
      name: "Razorpay",
      enabled: false,
      config: {
        keyId: "rzp_test_*********************",
        keySecret: "*********************",
      },
    },
  ],
};

export const mockSeoSettings = {
  metaTitle: "LABS Academy - Premium Digital Learning Platform",
  metaDescription:
    "Join thousands of professionals learning cutting-edge skills through our comprehensive courses in AI, Web Development, Data Science, and more.",
  keywords: [
    "online learning",
    "programming courses",
    "AI training",
    "web development",
    "data science",
    "digital skills",
  ],
  socialImage:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=630&fit=crop",
  googleAnalyticsId: "G-XXXXXXXXXX",
  googleSearchConsole: "google-site-verification=XXXXXXXXXX",
  facebookPixelId: "XXXXXXXXXX",
  twitterHandle: "@labsacademy",
  linkedinPage: "labs-academy",
  robots: "index, follow",
  canonical: "https://labs-academy.com",
  sitemap: "https://labs-academy.com/sitemap.xml",
};

export const mockSecuritySettings = {
  twoFactorEnabled: true,
  sessionTimeout: 24, // hours
  passwordPolicy: {
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSymbols: true,
    preventReuse: 5,
  },
  loginAttempts: 5,
  accountLockDuration: 30, // minutes
  ipWhitelist: ["192.168.1.0/24"],
  apiRateLimit: 1000, // requests per hour
  dataRetention: 365, // days
  encryptionEnabled: true,
  auditLogging: true,
};

export const mockNotificationSettings = {
  emailNotifications: {
    newRegistrations: true,
    courseEnrollments: true,
    paymentReceived: true,
    supportTickets: true,
    systemAlerts: true,
    weeklyReports: false,
    marketingEmails: true,
  },
  pushNotifications: {
    enabled: true,
    newMessages: true,
    courseUpdates: true,
    marketing: false,
    systemMaintenance: true,
  },
  slackIntegration: {
    enabled: true,
    webhookUrl: "https://hooks.slack.com/services/*********************",
    channels: {
      general: "#general",
      sales: "#sales",
      support: "#support",
      alerts: "#alerts",
    },
  },
  discordIntegration: {
    enabled: false,
    webhookUrl: "",
    channel: "#notifications",
  },
};

export const mockEmailTemplates = [
  {
    id: "1",
    name: "Welcome Email",
    subject: "Welcome to LABS Academy! 🎉",
    content: `<h1>Welcome to LABS Academy!</h1><p>Hi {{firstName}}, We're thrilled to have you join our community...</p>`,
    type: "welcome" as const,
    variables: ["firstName", "lastName", "email"],
    lastModified: "2024-01-15T10:30:00Z",
    active: true,
  },
  {
    id: "2",
    name: "Course Enrollment",
    subject: "You're enrolled in {{courseName}}!",
    content: `<h1>Course Enrollment Confirmation</h1><p>Hi {{firstName}}, Congratulations! You've successfully enrolled...</p>`,
    type: "course_enrollment" as const,
    variables: ["firstName", "courseName", "instructorName"],
    lastModified: "2024-01-14T15:20:00Z",
    active: true,
  },
  {
    id: "3",
    name: "Order Confirmation",
    subject: "Order Confirmation - #{{orderNumber}}",
    content: `<h1>Order Confirmation</h1><p>Hi {{firstName}}, Thank you for your purchase...</p>`,
    type: "order_confirmation" as const,
    variables: ["firstName", "orderNumber", "orderTotal", "items"],
    lastModified: "2024-01-12T09:45:00Z",
    active: true,
  },
  {
    id: "4",
    name: "Password Reset",
    subject: "Reset Your Password",
    content: `<h1>Password Reset Request</h1><p>Hi {{firstName}}, We received a request to reset your password...</p>`,
    type: "password_reset" as const,
    variables: ["firstName", "resetLink"],
    lastModified: "2024-01-10T14:30:00Z",
    active: true,
  },
];

export const mockIntegrationSettings = {
  analytics: {
    googleAnalytics: {
      enabled: true,
      trackingId: "G-XXXXXXXXXX",
      enhancedEcommerce: true,
    },
    facebookPixel: {
      enabled: true,
      pixelId: "XXXXXXXXXX",
    },
    hotjar: {
      enabled: false,
      siteId: "",
    },
    mixpanel: {
      enabled: false,
      token: "",
    },
  },
  social: {
    facebook: {
      appId: "XXXXXXXXXX",
      appSecret: "*********************",
      enabled: true,
    },
    google: {
      clientId: "XXXXXXXXXX.apps.googleusercontent.com",
      clientSecret: "*********************",
      enabled: true,
    },
    linkedin: {
      clientId: "XXXXXXXXXX",
      clientSecret: "*********************",
      enabled: false,
    },
    twitter: {
      consumerKey: "*********************",
      consumerSecret: "*********************",
      enabled: false,
    },
  },
  storage: {
    aws: {
      enabled: true,
      region: "us-east-1",
      bucket: "labs-academy-assets",
      accessKey: "AKIA*********************",
      secretKey: "*********************",
      cloudFront: "https://d123456789.cloudfront.net",
    },
    cloudinary: {
      enabled: false,
      cloudName: "",
      apiKey: "",
      apiSecret: "",
    },
    digitalOcean: {
      enabled: false,
      accessKey: "",
      secretKey: "",
      region: "nyc3",
      bucket: "",
    },
  },
  communication: {
    twilio: {
      enabled: false,
      accountSid: "",
      authToken: "",
      phoneNumber: "",
    },
    pusher: {
      enabled: true,
      appId: "XXXXXXX",
      key: "*********************",
      secret: "*********************",
      cluster: "us2",
    },
  },
};
