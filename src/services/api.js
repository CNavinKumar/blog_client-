
const API_BASE_URL = "https://blog-server-1-ptsu.onrender.com/";

/**
 * Universal API request wrapper
 * Handles headers, JSON parsing, error throwing, and JWT token attachment.
 */
export async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = localStorage.getItem("techpulse_token");

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "API request failed");
    }

    return data;
  } catch (error) {
    console.error(
      `[API Error: ${options.method || "GET"} ${endpoint}]:`,
      error.message
    );
    throw error;
  }
}
