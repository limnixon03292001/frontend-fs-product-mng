import { useMutation } from "@tanstack/react-query";
import api from "./axios";
import { AxiosError } from "axios";

let baseURL = import.meta.env.VITE_BASE_URL;

interface LoginUserApiType {
  email: string;
  password: string;
  setUser: (user: { id: number; email: string }) => void;
  setAccessToken: (token: string) => void;
}

export async function loginUser({
  email,
  password,
  setUser,
  setAccessToken,
}: LoginUserApiType) {
  try {
    const formData = { email, password };
    const result = await api.post("/auth/login", formData);

    //store access token in state/memory
    setAccessToken(result.data.accessToken);
    setUser(result.data.user);
    return { message: "Login Successfull!" };
  } catch (err) {
    if (err instanceof AxiosError) {
      if (err.response) {
        // Server responded with status != 2xx
        throw new Error(err.response.data?.message || "Login failed");
      } else if (err.request) {
        // Request made but no response
        throw new Error("No response from server");
      } else {
        throw new Error(err.message);
      }
    }

    // Unknown error type
    throw new Error("An unknown error occurred");
  }
}

export async function logoutUser() {
  try {
    await api.post("/auth/logout");

    return { message: "Login Successfull!" };
  } catch (err) {
    if (err instanceof AxiosError) {
      if (err.response) {
        // Server responded with status != 2xx
        throw new Error(err.response.data?.message || "Login failed");
      } else if (err.request) {
        // Request made but no response
        throw new Error("No response from server");
      } else {
        throw new Error(err.message);
      }
    }
    // Unknown error type
    throw new Error("An unknown error occurred");
  }
}

export async function registerUser({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  try {
    const formData = { email, password };
    await api.post("/auth/register", formData);

    return { message: "Register successfully." };
  } catch (err) {
    if (err instanceof AxiosError) {
      if (err.response) {
        // Server responded with status != 2xx
        throw new Error(err.response.data?.message || "Login failed");
      } else if (err.request) {
        // Request made but no response
        throw new Error("No response from server");
      } else {
        throw new Error(err.message);
      }
    }

    // Unknown error type
    throw new Error("An unknown error occurred");
  }
}
