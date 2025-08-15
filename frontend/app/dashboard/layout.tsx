"use client";

import React from "react";
import { AdminLayout } from "@/components/layout/admin-layout";
import { useAccessProtection } from "@/hooks/use-access-protection";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, hasAccess, isBlocked } = useAccessProtection();

  // Show loading while verifying access
  if (isBlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Verifying access...</p>
        </div>
      </div>
    );
  }

  return <AdminLayout title="Dashboard">{children}</AdminLayout>;
}
