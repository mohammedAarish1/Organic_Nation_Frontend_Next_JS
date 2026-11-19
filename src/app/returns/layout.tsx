import { ProtectedRoute } from "@/components/ProtectedRoute";

export const metadata = { robots: { index: false } };

export default async function ReturnsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
