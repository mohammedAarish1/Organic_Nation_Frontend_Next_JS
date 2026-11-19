// hooks/useAuth.ts
"use client";

import { useGetCurrentUserQuery } from "../services/api/authApi";

export function useAuth(): "loading" | "authed" | "guest" {
  const { isLoading, isSuccess } = useGetCurrentUserQuery();

  if (isLoading) return "loading";
  return isSuccess ? "authed" : "guest";
}
