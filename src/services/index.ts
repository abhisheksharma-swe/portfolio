/**
 * API services
 */

import { ContactFormData, ApiResponse } from "@/src/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

/**
 * Generic fetch wrapper with error handling
 */
async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const body = await response.json().catch(() => null);
      return {
        success: false,
        error: typeof body?.error === "string" ? body.error : `Error: ${response.statusText}`,
      };
    }

    const data = await response.json();
    return {
      success: true,
      data,
      message: "Success",
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

/**
 * Contact service
 */
export const contactService = {
  async sendMessage(data: ContactFormData): Promise<ApiResponse<{ id: string }>> {
    return fetchApi<{ id: string }>("/contact-messages", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async getMessages() {
    return fetchApi("/contact-messages", {
      method: "GET",
    });
  },
};

/**
 * Projects service
 */
export const projectsService = {
  async getProjects() {
    return fetchApi("/projects", {
      method: "GET",
    });
  },

  async getProject(id: string) {
    return fetchApi(`/projects/${id}`, {
      method: "GET",
    });
  },
};

/**
 * Analytics service
 */
export const analyticsService = {
  async trackEvent(eventName: string, data?: Record<string, any>) {
    if (typeof window === "undefined") return;

    // Simple analytics tracking
    return fetchApi("/analytics", {
      method: "POST",
      body: JSON.stringify({
        event: eventName,
        timestamp: new Date().toISOString(),
        ...data,
      }),
    });
  },
};

/**
 * Email service validation
 */
export const emailService = {
  async validateEmail(email: string): Promise<ApiResponse<{ valid: boolean }>> {
    return fetchApi<{ valid: boolean }>("/validate-email", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
  },
};

/**
 * Health check
 */
export const healthService = {
  async checkHealth() {
    return fetchApi("/health", {
      method: "GET",
    });
  },
};
