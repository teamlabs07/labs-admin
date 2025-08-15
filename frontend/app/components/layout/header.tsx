"use client";

import React from "react";
import { Search, Bell, Menu, Moon, Sun, User } from "../icons";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import { useAuthStore } from "../../stores/auth-store";

interface HeaderProps {
  onMenuClick?: () => void;
  title?: string;
}

export function Header({ onMenuClick, title = "Dashboard" }: HeaderProps) {
  const { user } = useAuthStore();
  const [theme, setTheme] = React.useState<"light" | "dark">("dark");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [showNotifications, setShowNotifications] = React.useState(false);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);

    if (typeof window !== "undefined") {
      document.documentElement.classList.toggle("dark", newTheme === "dark");
    }
  };

  React.useEffect(() => {
    // Initialize theme on mount
    if (typeof window !== "undefined") {
      const savedTheme =
        (localStorage.getItem("theme") as "light" | "dark") || "dark";
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);

  React.useEffect(() => {
    // Save theme to localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", theme);
    }
  }, [theme]);

  const mockNotifications = [
    { id: 1, title: "New course enrollment", time: "5 min ago", unread: true },
    { id: 2, title: "Payment received", time: "15 min ago", unread: true },
    {
      id: 3,
      title: "System update completed",
      time: "1 hour ago",
      unread: false,
    },
  ];

  const unreadCount = mockNotifications.filter((n) => n.unread).length;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="flex h-16 items-center gap-6 px-6">
        {/* Menu Button (Mobile) */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="md:hidden hover:bg-accent/50 transition-colors"
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Page Title */}
        <div className="flex flex-col">
          <h1 className="text-lg font-heading font-semibold leading-none tracking-tight">
            {title}
          </h1>
          <p className="text-sm text-muted-foreground font-medium">
            Welcome back, {user?.full_name?.split(" ")[0] || user?.email} 👋
          </p>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Search */}
        <div className="relative hidden md:flex w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search courses, users, analytics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 h-9 bg-muted/50 border-0 focus:bg-background focus:ring-2 focus:ring-primary/20 transition-all duration-200 placeholder:text-muted-foreground/70"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="h-9 w-9 hover:bg-accent/50 transition-all duration-200 hover:scale-105"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4 transition-transform duration-200" />
            ) : (
              <Sun className="h-4 w-4 transition-transform duration-200" />
            )}
          </Button>

          {/* User Menu */}
          <div className="flex items-center gap-3 pl-2">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex items-center justify-center text-sm font-medium shadow-lg hover:shadow-primary/25 transition-all duration-200 hover:scale-105">
              <User className="h-4 w-4" />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium font-heading">
                {user?.full_name || user?.email}
              </p>
              <p className="text-xs text-muted-foreground font-medium capitalize">
                {user?.access ? "Admin" : "User"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="border-t border-border/40 p-4 md:hidden bg-muted/20">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search courses, users, analytics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 h-9 bg-background/50 border-0 focus:bg-background focus:ring-2 focus:ring-primary/20 transition-all duration-200 placeholder:text-muted-foreground/70"
          />
        </div>
      </div>

      {/* Click outside to close notifications */}
      {showNotifications && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowNotifications(false)}
        />
      )}
    </header>
  );
}
