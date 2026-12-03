import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminProvider } from "@/context/AdminContext";

export default function CmsPage() {
  return (
    <AdminProvider>
      <AdminLogin />
      <AdminDashboard />
    </AdminProvider>
  );
}
