import { AdminLayout } from "../components/layout/admin-layout";

export default function AIMasterclassLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminLayout>{children}</AdminLayout>;
}
