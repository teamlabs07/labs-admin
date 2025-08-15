"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  BarChart3,
  Settings,
  ArrowRight,
  CheckCircle,
} from "./components/icons";

export default function HomePage() {
  const router = useRouter();

  // Auto-redirect to dashboard
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/dashboard");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  const handleGetStarted = () => {
    router.push("/dashboard");
  };

  const features = [
    {
      icon: LayoutDashboard,
      title: "Comprehensive Dashboard",
      description:
        "Real-time analytics and performance metrics for your platform",
    },
    {
      icon: BookOpen,
      title: "Course Management",
      description:
        "Create, edit, and manage courses with advanced content tools",
    },
    {
      icon: Users,
      title: "User Administration",
      description: "Manage users, roles, and permissions with ease",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Deep insights into user behavior and business performance",
    },
    {
      icon: Settings,
      title: "System Configuration",
      description: "Customize settings, integrations, and platform preferences",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          {/* Logo and Badge */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <span className="text-2xl font-bold">L</span>
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight">LABS Admin</h1>
              <Badge variant="secondary" className="mt-2">
                v1.0.0
              </Badge>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h2 className="text-2xl text-muted-foreground">
              Premium Admin Dashboard for Digital Learning Platform
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A powerful, modern admin interface built with Next.js 15,
              TypeScript, and Tailwind CSS. Manage your courses, users,
              analytics, and more with this comprehensive dashboard.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center justify-center gap-4">
            <Button size="lg" onClick={handleGetStarted} className="gap-2">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg">
              View Demo
            </Button>
          </div>

          {/* Auto-redirect message */}
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            Redirecting to dashboard in 3 seconds...
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {features.map((feature, index) => (
            <Card key={index} className="relative overflow-hidden">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>

              {/* Decorative background */}
              <div className="absolute -right-4 -top-4 opacity-5">
                <feature.icon className="h-20 w-20" />
              </div>
            </Card>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="mt-16 p-8 rounded-lg border bg-muted/30">
          <h3 className="text-xl font-semibold text-center mb-6">
            Built with Modern Technologies
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {[
              "Next.js 15",
              "TypeScript",
              "Tailwind CSS 4",
              "Shadcn/ui",
              "Zustand",
              "Recharts",
              "Framer Motion",
              "Lucide Icons",
            ].map((tech) => (
              <div key={tech} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-success" />
                <span className="text-sm font-medium">{tech}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-sm text-muted-foreground">
          <p>
            © 2024 LABS Admin Dashboard. Built with ❤️ for modern admin
            workflows.
          </p>
        </div>
      </div>
    </div>
  );
}
