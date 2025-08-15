import { AdminLayout } from "../components/layout/admin-layout";

export default function CryptoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminLayout>{children}</AdminLayout>;
}
