// components/ProtectedRoute.tsx
"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/custom-hooks/useAuth";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const status = useAuth();
  const router = useRouter();
  console.log("statuss", status);

  useEffect(() => {
    if (status === "guest") router.replace("/login/");
  }, [status, router]);

  // if (status !== "authed") return null; // or a spinner
  if (status !== "authed")
    return <div className="alig flex justify-center py-72">loading..</div>; // or a spinner
  return <>{children}</>;
}
