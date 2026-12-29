import React, { Suspense } from "react";
import AdminPanel from "./AdminPanel";

const AdminLoading = () => (
  <main className="min-h-screen bg-[#f0f5f0] px-4 py-8">
    <div className="mx-auto max-w-6xl animate-pulse space-y-4">
      <div className="h-16 rounded-2xl bg-white" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="h-20 rounded-xl bg-white" />
        <div className="h-20 rounded-xl bg-white" />
        <div className="h-20 rounded-xl bg-white" />
        <div className="h-20 rounded-xl bg-white" />
      </div>
      <div className="h-96 rounded-2xl bg-white" />
    </div>
  </main>
);

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminPanel />
    </Suspense>
  );
}
