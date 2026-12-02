// Get the API URL from the .env file
const BASE_URL = import.meta.env.VITE_API_URL;

// Custom error type, so pages can show friendly error messages
export class ApiError extends Error {
  constructor(message, status) {
    super(message);

    this.name = "ApiError";
    this.status = status;
  }
}

// Friendly error messages for different HTTP status codes
const FRIENDLY_MESSAGES = {
  400: "Something in the request was wrong.",
  401: "Please log in again.",
  404: "We couldn't find what you were looking for.",
  500: "The server had a problem. Please try again later.",
};

// Reusable function for making API requests
export async function apiRequest(path, options = {}) {
  let response;

  try {
    response = await fetch(`${BASE_URL}${path}`, {
      ...options,

      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch (err) {
    // If the request was cancelled intentionally, rethrow the error
    if (err.name === "AbortError") {
      throw err;
    }

    // Handle network errors
    throw new ApiError(
      "Network error. Check your internet connection.",
      0
    );
  }

  // Handle HTTP errors
  if (!response.ok) {
    const message =
      FRIENDLY_MESSAGES[response.status] ??
      `Request failed (${response.status}).`;

    throw new ApiError(message, response.status);
  }

  // Return the response data as JSON
  return response.json();
}