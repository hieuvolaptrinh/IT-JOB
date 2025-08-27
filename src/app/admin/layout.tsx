import { AdminLayout } from "@/components/custom/layout/admin/layout.admin";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AdminLayout>{children}</AdminLayout>
    </>
  );
}
