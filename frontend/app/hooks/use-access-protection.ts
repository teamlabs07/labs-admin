"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";

export function useAccessProtection() {
  const router = useRouter();
  const { user, authUser, isAuthenticated, initializeAuth } = useAuthStore();
 
  useEffect(() => {
    initializeAuth();
  }, []);
 
  useEffect(() => {
    if (
      isAuthenticated === undefined ||
      user === undefined ||
      authUser === undefined
    )
      return;

    if (!isAuthenticated) {
      router.push("/auth");
      return;
    }

    if (!user || !authUser) {
      router.push("/auth?error=session_error");
      return;
    }

    if (user && !user.access) {
      router.push("/auth?error=access_denied");
      return;
    }
  }, [isAuthenticated, user, authUser]);
 
  if (!isAuthenticated || !user || !user.access) {
    return {
      isAuthenticated: false,
      hasAccess: false,
      user: null,
      isBlocked: true,
    };
  }

  return {
    isAuthenticated,
    hasAccess: user.access,
    user,
    isBlocked: false,
  };
}
