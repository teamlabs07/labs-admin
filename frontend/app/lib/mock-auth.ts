import { type User } from "../types";

// Simple mock users array for this file
const mockUsers: User[] = [
  {
    id: "1",
    email: "john.doe@example.com",
    full_name: "John Doe",
    access: "true",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-20T18:00:00Z",
  },
  {
    id: "2",
    email: "jane.smith@example.com",
    full_name: "Jane Smith",
    access: "true",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-20T18:00:00Z",
  },
];

// Mock current user (admin for demo)
export const mockCurrentUser: User = {
  id: "3",
  email: "admin@labs.com",
  full_name: "Admin User",
  access: "true",
  created_at: "2024-01-01T00:00:00Z",
  updated_at: "2024-01-20T18:00:00Z",
};

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  remember?: boolean;
}

export interface AuthError {
  message: string;
  field?: string;
}

// Mock authentication functions
export async function mockLogin(
  credentials: LoginCredentials
): Promise<{ user: User } | { error: AuthError }> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // For demo purposes, any email/password combination works
  // But we'll validate the format
  if (!credentials.email || !credentials.password) {
    return {
      error: {
        message: "Email and password are required",
        field: !credentials.email ? "email" : "password",
      },
    };
  }

  if (!isValidEmail(credentials.email)) {
    return {
      error: {
        message: "Invalid email format",
        field: "email",
      },
    };
  }

  if (credentials.password.length < 6) {
    return {
      error: {
        message: "Password must be at least 6 characters",
        field: "password",
      },
    };
  }

  // Find user by email or return admin user for demo
  const user =
    mockUsers.find((u) => u.email === credentials.email) || mockCurrentUser;

  return { user };
}

export async function mockLogout(): Promise<void> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  // In a real app, this would clear tokens, etc.
}

export async function mockResetPassword(
  email: string
): Promise<{ success: boolean } | { error: AuthError }> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (!email || !isValidEmail(email)) {
    return {
      error: {
        message: "Invalid email address",
        field: "email",
      },
    };
  }

  return { success: true };
}

export async function mockGetCurrentUser(): Promise<User | null> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  // For demo purposes, always return the mock admin user
  // In a real app, this would validate tokens and fetch user data
  return mockCurrentUser;
}

export async function mockRefreshToken(): Promise<
  { user: User } | { error: AuthError }
> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // For demo purposes, always succeed
  return { user: mockCurrentUser };
}

// Helper functions
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Mock role-based permissions (simplified for the current User type)
export function hasPermission(user: User | null, permission: string): boolean {
  if (!user) return false;
  // Simplified: if user has access, they have all permissions
  return user.access === "true";
}

export function canAccessRoute(user: User | null, route: string): boolean {
  if (!user) return false;
  // Simplified: if user has access, they can access all routes
  return user.access === "true";
}

// Mock session management
export class MockSession {
  private static readonly SESSION_KEY = "labs_admin_session";

  static save(user: User): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(
        this.SESSION_KEY,
        JSON.stringify({
          user,
          timestamp: Date.now(),
        })
      );
    }
  }

  static load(): User | null {
    if (typeof window === "undefined") return null;

    try {
      const stored = localStorage.getItem(this.SESSION_KEY);
      if (!stored) return null;

      const { user, timestamp } = JSON.parse(stored);

      // Check if session is expired (24 hours)
      const isExpired = Date.now() - timestamp > 24 * 60 * 60 * 1000;

      if (isExpired) {
        this.clear();
        return null;
      }

      return user;
    } catch {
      this.clear();
      return null;
    }
  }

  static clear(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(this.SESSION_KEY);
    }
  }

  static isValid(): boolean {
    return this.load() !== null;
  }
}
