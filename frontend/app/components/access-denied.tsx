"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Shield, ArrowLeft, Mail } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthStore } from "@/stores/auth-store";

interface AccessDeniedProps {
  title?: string;
  message?: string;
  showBackButton?: boolean;
  showLogoutButton?: boolean;
}

export function AccessDenied({
  title = "Access Denied",
  message = "You don't have permission to access this area of the admin dashboard.",
  showBackButton = false,
  showLogoutButton = true,
}: AccessDeniedProps) {
  const router = useRouter();
  const { logout, user } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    router.push("/auth");
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <Card className="border-border">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
              <Shield className="h-10 w-10 text-destructive" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">
              {title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-4">
              <p className="text-muted-foreground">{message}</p>

              {user && (
                <div className="p-4 rounded-lg bg-muted/50 border border-border">
                  <p className="text-sm text-muted-foreground mb-2">
                    Currently signed in as:
                  </p>
                  <p className="font-medium text-foreground">{user.email}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Status: <span className="text-destructive">No Access</span>
                  </p>
                </div>
              )}

              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Contact your administrator to request access to the admin
                  dashboard.
                </p>

                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span>admin@labseducation.com</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              {showBackButton && (
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="flex-1"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Go Back
                </Button>
              )}

              {showLogoutButton && (
                <Button
                  variant="destructive"
                  onClick={handleLogout}
                  className="flex-1"
                >
                  Sign Out
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
