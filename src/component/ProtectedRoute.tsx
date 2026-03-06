import { Navigate } from "react-router-dom";

import { useEffect, type JSX } from "react";
import { useAuthStore, type AuthStateType } from "../store/useAuthStore";

interface Props {
  children: JSX.Element;
}

export function ProtectedRoute({ children }: Props) {
  const accessToken = useAuthStore((state) => state.accessToken);

  //check if our token still exist
  if (!accessToken) return <Navigate to="/login" replace />;
  return children;
}
