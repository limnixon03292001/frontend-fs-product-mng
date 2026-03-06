import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import type { JSX } from "react";

interface Props {
  children: JSX.Element;
}

export function RedirectIfAuth({ children }: Props) {
  const accessToken = useAuthStore((state) => state.accessToken);

  // If user already has access token, redirect to main page
  if (accessToken) return <Navigate to="/" replace />;

  // Otherwise, render the children (login form)
  return children;
}
