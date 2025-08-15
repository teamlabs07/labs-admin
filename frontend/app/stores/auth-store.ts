import { create } from "zustand";
import { persist } from "zustand/middleware";
import { supabase, type User, type AuthUser } from "@/lib/supabase";

interface AuthState {
  user: User | null;
  authUser: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  hasAccess: boolean;
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  signUp: (
    email: string,
    password: string,
    fullName: string
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  checkAccess: (userId: string) => Promise<boolean>;
  fetchUser: (userId: string) => Promise<User | null>;
  updateUser: (userId: string, updates: Partial<User>) => Promise<boolean>;
  setUser: (user: User | null) => void;
  setAuthUser: (authUser: AuthUser | null) => void;
  setIsLoading: (loading: boolean) => void;
  initializeAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      authUser: null,
      isLoading: true,
      isAuthenticated: false,
      hasAccess: false,

      login: async (email: string, password: string) => {
        try {
          set({ isLoading: true });

          // First, sign in with Supabase Auth
          const { data: authData, error: authError } =
            await supabase.auth.signInWithPassword({
              email,
              password,
            });

          if (authError) {
            set({ isLoading: false });
            return { success: false, error: authError.message };
          }

          if (!authData.user) {
            set({ isLoading: false });
            return { success: false, error: "Authentication failed" };
          }

          // Check if user has access
          const hasAccess = await get().checkAccess(authData.user.id);

          if (!hasAccess) {
            await supabase.auth.signOut();
            set({ isLoading: false });
            return {
              success: false,
              error: "Access denied. Please contact an administrator.",
            };
          }

          // Fetch user profile from our custom table
          const userData = await get().fetchUser(authData.user.id);

          set({
            authUser: authData.user as AuthUser,
            user: userData,
            isAuthenticated: true,
            hasAccess: true,
            isLoading: false,
          });

          return { success: true };
        } catch (error: any) {
          set({ isLoading: false });
          return { success: false, error: error.message };
        }
      },

      signUp: async (email: string, password: string, fullName: string) => {
        try {
          set({ isLoading: true });

          // Sign up with Supabase Auth (no email confirmation required)
          const { data: authData, error: authError } =
            await supabase.auth.signUp({
              email,
              password,
              options: {
                emailRedirectTo: undefined, // Disable email confirmation
                data: {
                  full_name: fullName,
                },
              },
            });

          if (authError) {
            set({ isLoading: false });
            return { success: false, error: authError.message };
          }

          if (!authData.user) {
            set({ isLoading: false });
            return { success: false, error: "Registration failed" };
          }

          // Create user profile in our custom table (access will be false by default)
          const { error: profileError } = await supabase
            .from("user_profiles")
            .insert([
              {
                id: authData.user.id,
                email: authData.user.email,
                full_name: fullName,
                access: false, // Default to false
              },
            ]);

          if (profileError) {
            console.error("Profile creation error:", profileError);
            // Don't fail the signup process if profile creation fails
          }

          set({ isLoading: false });
          return { success: true };
        } catch (error: any) {
          set({ isLoading: false });
          return { success: false, error: error.message };
        }
      },

      logout: async () => {
        try {
          await supabase.auth.signOut();
          set({
            user: null,
            authUser: null,
            isAuthenticated: false,
            hasAccess: false,
            isLoading: false,
          });
        } catch (error) {
          console.error("Logout error:", error);
        }
      },

      checkAccess: async (userId: string) => {
        try {
          const { data, error } = await supabase
            .from("user_profiles")
            .select("access")
            .eq("id", userId)
            .single();

          if (error) {
            console.error("Access check error:", error);
            return false;
          }

          return data?.access === true;
        } catch (error) {
          console.error("Access check error:", error);
          return false;
        }
      },

      fetchUser: async (userId: string) => {
        try {
          const { data, error } = await supabase
            .from("user_profiles")
            .select("*")
            .eq("id", userId)
            .single();

          if (error) {
            console.error("User fetch error:", error);
            return null;
          }

          return data as User;
        } catch (error) {
          console.error("User fetch error:", error);
          return null;
        }
      },

      updateUser: async (userId: string, updates: Partial<User>) => {
        try {
          const { error } = await supabase
            .from("user_profiles")
            .update(updates)
            .eq("id", userId);

          if (error) {
            console.error("User update error:", error);
            return false;
          }

          // Update local state
          const currentUser = get().user;
          if (currentUser && currentUser.id === userId) {
            set({ user: { ...currentUser, ...updates } });
          }

          return true;
        } catch (error) {
          console.error("User update error:", error);
          return false;
        }
      },

      setUser: (user: User | null) => set({ user }),
      setAuthUser: (authUser: AuthUser | null) => set({ authUser }),
      setIsLoading: (loading: boolean) => set({ isLoading: loading }),

      initializeAuth: async () => {
        try {
          set({ isLoading: true });

          // Get current session
          const {
            data: { session },
            error,
          } = await supabase.auth.getSession();

          if (error) {
            console.error("Session error:", error);
            set({ isLoading: false });
            return;
          }

          if (!session?.user) {
            set({
              user: null,
              authUser: null,
              isAuthenticated: false,
              hasAccess: false,
              isLoading: false,
            });
            return;
          }

          // Check access
          const hasAccess = await get().checkAccess(session.user.id);

          if (!hasAccess) {
            await supabase.auth.signOut();
            set({
              user: null,
              authUser: null,
              isAuthenticated: false,
              hasAccess: false,
              isLoading: false,
            });
            return;
          }

          // Fetch user profile
          const userData = await get().fetchUser(session.user.id);

          set({
            authUser: session.user as AuthUser,
            user: userData,
            isAuthenticated: true,
            hasAccess: true,
            isLoading: false,
          });
        } catch (error) {
          console.error("Auth initialization error:", error);
          set({
            user: null,
            authUser: null,
            isAuthenticated: false,
            hasAccess: false,
            isLoading: false,
          });
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        authUser: state.authUser,
        isAuthenticated: state.isAuthenticated,
        hasAccess: state.hasAccess,
      }),
    }
  )
);

// Selectors for easy access
export const useUser = () => useAuthStore((state) => state.user);
export const useIsAuthenticated = () =>
  useAuthStore((state) => state.isAuthenticated);
export const useAuthLoading = () => useAuthStore((state) => state.isLoading);
