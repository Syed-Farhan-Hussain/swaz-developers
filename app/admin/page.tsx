import { Suspense } from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAdminProjects, getInquiries } from "@/lib/db";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

async function AdminContent() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    redirect("/admin/login");
  }

  const [inquiries, projects] = await Promise.all([
    getInquiries(),
    getAdminProjects(),
  ]);

  return <AdminDashboard initialInquiries={inquiries} initialProjects={projects} />;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] bg-ivory py-24 text-center text-sm text-slate">
          Loading admin dashboard...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
