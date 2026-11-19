// import { Metadata } from "next";
// import OrderSuccessClient from "../../components/order-status/OrderSuccessClient";

// interface PageProps {
//   searchParams: {
//     status?: string;
//     retryToken?: string;
//     error?: string;
//   };
// }

// // Generate metadata
// export const metadata: Metadata = {
//   title: "Order Confirmation - Organic Nation",
//   description: "Your order has been placed successfully",
//   robots: "noindex, nofollow", // Don't index order confirmation pages
// };

// export default async function OrderSuccessPage({ searchParams }: PageProps) {
//   const { status, retryToken, error: urlError } = await searchParams;
//   // Determine order status from URL params
//   let orderStatus: "confirmed" | "failure" | "error" = "confirmed";
//   if (status === "failure") orderStatus = "failure";
//   if (urlError) orderStatus = "error";

//   return (
//     <OrderSuccessClient
//       orderStatus={orderStatus}
//       retryToken={retryToken}
//       paymentStatus={status}
//     />
//   );
// }

import { Suspense } from "react";
import { Metadata } from "next";
import OrderStatusWrapper from "../../components/order-status/OrderStatusWrapper";

export const metadata: Metadata = {
  title: "Order Confirmation - Organic Nation",
  description: "Your order has been placed successfully",
  robots: "noindex, nofollow",
};

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div>Loading order status...</div>}>
      <OrderStatusWrapper />
    </Suspense>
  );
}
