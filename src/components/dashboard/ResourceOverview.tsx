"use client";

import React from "react";
import { CheckCircle } from "lucide-react";

// Progress Bar Component
const ProgressBar = ({
  label,
  value,
  total,
  color = "#010156",
}: {
  label: string;
  value: number;
  total: number;
  color?: string;
}) => {
  const percentage = (value / total) * 100;
  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm text-gray-700 font-medium">
        <span>{label}</span>
        <span>
          {value}/{total}
        </span>
      </div>
      <div className="w-full h-3 bg-gray-200 rounded-full mt-1">
        <div
          className="h-3 rounded-full"
          style={{
            width: `${percentage}%`,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  );
};

// Semi Donut Component
const SemiDonut = ({ percentage }: { percentage: number }) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percentage / 100);

  return (
    <svg width="120" height="60">
      <circle
        r={radius}
        cx="60"
        cy="60"
        fill="transparent"
        stroke="#e5e7eb"
        strokeWidth="15"
        strokeDasharray={circumference}
        strokeDashoffset={0}
        transform="rotate(180 60 60)"
      />
      <circle
        r={radius}
        cx="60"
        cy="60"
        fill="transparent"
        stroke="#e65d0f"
        strokeWidth="15"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(180 60 60)"
      />
    </svg>
  );
};

// Main Component
export const ResourceOverview: React.FC = () => {
  return (
    <div className="mt-5 flex flex-col md:flex-row gap-6 w-full justify-between">
      {/* Licensing Section */}
      <div className="bg-transparent rounded-lg shadow-md p-5 w-full md:w-1/3">
        <h3 className="text-sm font-semibold mb-4 text-gray-900">Licensing</h3>
        <ProgressBar label="Extensions" value={107} total={110} />
        <ProgressBar label="IVRs" value={20} total={30} />
        <ProgressBar label="Queues" value={8} total={10} />
        <ProgressBar label="Conferences" value={4} total={5} />
      </div>

      {/* Disk Usage */}
      <div className="bg-transparent rounded-lg shadow-md p-5 w-full md:w-1/3 flex flex-col items-center justify-center">
        <h3 className="text-sm font-semibold mb-4 text-gray-900">Disk Usage</h3>
        <SemiDonut percentage={60} />
        <p className="mt-2 text-sm text-gray-500">60% Used</p>
      </div>

      {/* CPU & Memory */}
      <div className="bg-transparent rounded-lg shadow-md p-5 w-full md:w-1/3">
        <h3 className="text-sm font-semibold mb-4 text-gray-900">System Usage</h3>

        {/* CPU */}
        <div className="flex justify-between items-center text-sm font-medium text-gray-700 mb-1">
          <span>CPU</span>
          <span className="flex items-center gap-1">
            9% <CheckCircle className="text-green-500 w-4 h-4" />
          </span>
        </div>
        <div className="w-full h-3 bg-gray-200 rounded-full mb-4">
          <div
            className="h-3 bg-[#e65d0f] rounded-full"
            style={{ width: "9%" }}
          />
        </div>

        {/* Memory */}
        <div className="flex justify-between items-center text-sm font-medium text-gray-700 mb-1">
          <span>Memory</span>
          <span className="flex items-center gap-1">
            27% <CheckCircle className="text-green-500 w-4 h-4" />
          </span>
        </div>
        <div className="w-full h-3 bg-gray-200 rounded-full">
          <div
            className="h-3 bg-[#010156] rounded-full"
            style={{ width: "27%" }}
          />
        </div>
      </div>
    </div>
  );
};
