"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { supabase } from "@/lib/supabase";
import type { AuthUser } from "@/lib/supabase";

const AuthContext = createContext<{
  user: AuthUser | null;
  loading: boolean;
}>({
  user: null,
  loading: true,
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { initializeAuth, setUser: setStoreUser, setAuthUser } = useAuthStore();

  useEffect(() => {
    let authSubscription: { unsubscribe: () => void } | null = null;

    const getSessionAndSubscribe = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      setUser((session?.user as AuthUser) ?? null);
      setLoading(false);

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange(async (event, session) => {
        setUser((session?.user as AuthUser) ?? null);

        if (event === "SIGNED_IN" && session?.user) {
          const { data: userProfile } = await supabase
            .from("user_profiles")
            .select("access")
            .eq("id", session.user.id)
            .single();

          if (!userProfile?.access) {
            await supabase.auth.signOut();
            router.push("/auth?error=access_denied");
            return;
          }

          router.refresh(); // only here if needed
        }

        if (event === "SIGNED_OUT") {
          setStoreUser(null);
          setAuthUser(null);
          router.push("/auth");
        }
      });
      authSubscription = subscription;
    };

    getSessionAndSubscribe();
    initializeAuth();

    return () => {
      authSubscription?.unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
