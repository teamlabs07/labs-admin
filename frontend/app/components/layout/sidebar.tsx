"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  FileText,
  BarChart3,
  Settings,
  ShoppingCart,
  Edit,
  ChevronDown,
  ChevronRight,
  LogOut,
  Bitcoin,
  Brain,
} from "../icons";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { useAuthStore } from "../../stores/auth-store";
import { type SidebarItem } from "../../types";

const sidebarItems: SidebarItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard",
  },
  {
    id: "users",
    label: "Users",
    href: "/users",
    icon: "Users",
  },
  {
    id: "crypto",
    label: "Crypto Course",
    href: "/crypto",
    icon: "Bitcoin",
  },
  {
    id: "ai-masterclass",
    label: "AI Masterclass",
    href: "/ai-masterclass",
    icon: "Brain",
  },
  {
    id: "ebooks",
    label: "eBooks",
    href: "/ebooks",
    icon: "FileText",
  },
  {
    id: "settings",
    label: "Settings",
    href: "/settings",
    icon: "Settings",
  },
];

const iconMap = {
  LayoutDashboard,
  BookOpen,
  Users,
  FileText,
  BarChart3,
  Settings,
  ShoppingCart,
  Edit,
  Bitcoin,
  Brain,
};

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

export function Sidebar({ collapsed = false }: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const [expandedItems, setExpandedItems] = React.useState<string[]>([]);

  const toggleExpanded = (itemId: string) => {
    setExpandedItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleLogout = async () => {
    await logout();
  };

  const isActive = (href: string) => {
    return (
      pathname === href || (href !== "/dashboard" && pathname.startsWith(href))
    );
  };

  const renderSidebarItem = (item: SidebarItem, depth = 0) => {
    const Icon = iconMap[item.icon as keyof typeof iconMap];
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.id);
    const active = isActive(item.href);

    return (
      <div key={item.id}>
        <div
          className={cn(
            "group flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
            "hover:bg-accent hover:text-accent-foreground",
            active && "bg-accent text-accent-foreground",
            depth > 0 && "ml-4 border-l border-border pl-4"
          )}
        >
          {hasChildren ? (
            <>
              <Link href={item.href} className="flex flex-1 items-center gap-2">
                {Icon && <Icon className="h-4 w-4" />}
                {!collapsed && (
                  <>
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <Badge variant="secondary" className="ml-auto">
                        {item.badge}
                      </Badge>
                    )}
                  </>
                )}
              </Link>
              {!collapsed && (
                <button
                  onClick={() => toggleExpanded(item.id)}
                  className="p-1 hover:bg-accent/50 rounded transition-colors"
                >
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>
              )}
            </>
          ) : (
            <Link href={item.href} className="flex flex-1 items-center gap-2">
              {Icon && <Icon className="h-4 w-4" />}
              {!collapsed && (
                <>
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <Badge variant="secondary" className="ml-auto">
                      {item.badge}
                    </Badge>
                  )}
                </>
              )}
            </Link>
          )}
        </div>

        {hasChildren && isExpanded && !collapsed && (
          <div className="ml-2">
            {item.children?.map((child) => renderSidebarItem(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={cn(
        "flex h-full flex-col border-r bg-background transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center border-b px-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <span className="text-sm font-bold">L</span>
          </div>
          {!collapsed && (
            <span className="text-lg font-semibold">LABS Admin</span>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-4 admin-scrollbar">
        <nav className="space-y-1">
          {sidebarItems.map((item) => renderSidebarItem(item))}
        </nav>
      </div>

      {/* User Profile & Logout */}
      <div className="border-t p-4">
        {!collapsed && user && (
          <div className="mb-3 rounded-lg bg-muted/50 p-3">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                {user.full_name
                  ? user.full_name
                      .split(" ")
                      .map((name) => name[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()
                  : user.email[0].toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {user.full_name || user.email}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {user.email}
                </p>
              </div>
            </div>
          </div>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className={cn(
            "w-full justify-start gap-2",
            collapsed && "justify-center"
          )}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && "Logout"}
        </Button>
      </div>
    </div>
  );
}
