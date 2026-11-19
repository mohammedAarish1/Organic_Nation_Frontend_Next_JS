// app/orders/layout.tsx

import { ProtectedRoute } from "@/components/ProtectedRoute";

export const metadata = { robots: { index: false } };

export default async function OrdersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
