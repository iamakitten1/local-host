
import { authApi } from "./auth.api";

const API_URL = "http://localhost:3000/api/users";

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  role: "OWNER" | "MANAGER" | "STAFF";
  property: {
    id: string;
    name: string;
  };
};

async function authenticatedRequest(
  path: string,
  options: RequestInit = {},
) {
  const token = await authApi.getAccessToken();

  if (!token) {
    throw new Error("Authentication required");
  }

  return fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });
}

export const onboardingApi = {
  async getProfile(): Promise<UserProfile | null> {
    const response = await authenticatedRequest("/me");

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error("Failed to load user profile");
    }

    return response.json() as Promise<UserProfile>;
  },

  async createProperty(name: string, propertyName: string) {
    const response = await authenticatedRequest("/onboard", {
      method: "POST",
      body: JSON.stringify({
        name: name.trim(),
        propertyName: propertyName.trim(),
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to set up property");
    }

    return response.json() as Promise<UserProfile>;
  },
};
