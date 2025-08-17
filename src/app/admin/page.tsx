import { MainLayout } from "@/components/layout/main-layout";

export default function AdminPage() {
  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-600">Manage AI catalog items and system settings</p>
        </div>
        <div className="text-center py-16">
          <p className="text-lg text-gray-500">Admin Dashboard - Coming Soon</p>
        </div>
      </div>
    </MainLayout>
  );
}
