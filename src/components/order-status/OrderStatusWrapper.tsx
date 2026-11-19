"use client";

import { useSearchParams } from "next/navigation";
import OrderSuccessClient from "./OrderSuccessClient";

export default function OrderStatusWrapper() {
  const searchParams = useSearchParams();

  const status = searchParams.get("status") ?? undefined;
  const retryToken = searchParams.get("retryToken") ?? undefined;
  const urlError = searchParams.get("error") ?? undefined;

  let orderStatus: "confirmed" | "failure" | "error" = "confirmed";
  if (status === "failure") orderStatus = "failure";
  if (urlError) orderStatus = "error";

  return (
    <OrderSuccessClient
      orderStatus={orderStatus}
      retryToken={retryToken}
      paymentStatus={status}
    />
  );
}
