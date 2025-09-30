"use client";

import React from "react";

interface DonutChartProps {
  title: string;
  value: number;
  total: number;
  color: string;
  legendItems?: { label: string; value: number; color: string }[];
}

const DonutChart: React.FC<DonutChartProps> = ({
  title,
  value,
  total,
  color,
  legendItems,
}) => {
  const percentage = total === 0 ? 0 : value / total;
  const strokeDasharray = 283; // Circumference for circle with r=45 (2*π*45)
  const strokeDashoffset = strokeDasharray * (1 - percentage);

  return (
    <div className="bg-transparent p-5 rounded-lg shadow-md w-full">
      <h3 className="text-sm font-semibold mb-4 text-gray-900">{title}</h3>
      <div className="flex items-center">
        {/* SVG Donut */}
        <svg width="120" height="120" className="block">
          <circle
            r="45"
            cx="60"
            cy="60"
            fill="transparent"
            stroke="#e5e7eb" // Tailwind gray-200
            strokeWidth="15"
          />
          <circle
            r="45"
            cx="60"
            cy="60"
            fill="transparent"
            stroke={color}
            strokeWidth="15"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
          />
          <text
            x="60"
            y="65"
            textAnchor="middle"
            fontSize="28"
            fontWeight="bold"
            fill="#111827" // Tailwind gray-900
          >
            {value}
          </text>
        </svg>

        {/* Legend for last chart */}
        {legendItems && (
          <div className="ml-6 space-y-2 text-xs text-gray-700">
            {legendItems.map(({ label, value, color }, i) => (
              <div key={i} className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="flex-1">{label}</span>
                <span className="font-semibold">{value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const Charts: React.FC = () => {
  return (
    <div className="flex flex-col sm:flex-row gap-6 justify-center">
      <DonutChart
        title="Extensions Online"
        value={58}
        total={100}
        color="#3ac5f3" // Light blue from design
      />
      <DonutChart
        title="gloCOM Users"
        value={3}
        total={100}
        color="#2495e7" // Darker blue from design
      />
      <DonutChart
        title="gloCOM Editions Online"
        value={3}
        total={3}
        color="#2495e7"
        legendItems={[
          { label: "Office", value: 0, color: "#a3c9f9" },
          { label: "Business", value: 3, color: "#2495e7" },
          { label: "Web", value: 0, color: "#a3c9f9" },
          { label: "Agent", value: 0, color: "#f9d8b8" },
          { label: "Supervisor", value: 0, color: "#f9d8b8" },
          { label: "Mobile", value: 0, color: "#f9d8b8" },
        ]}
      />
    </div>
  );
};
