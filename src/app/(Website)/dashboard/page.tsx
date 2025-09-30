import React from "react";
import { Sidebar } from "@/components/dashboard/SideBar";
import { General } from "@/components/dashboard/General";
import { Charts } from "@/components/dashboard/Charts";
import { ResourceOverview } from "@/components/dashboard/ResourceOverview";



export default function dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 ml-16 md:ml-64">
        <main className="p-4 md:p-6 mt-[120px] md:mt-20">
          <General />
          <Charts />
          <ResourceOverview />
        </main>
      </div>
    </div>
  );
}
