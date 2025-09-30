"use client";
import React, { useState, useEffect } from "react";
import {
  PhoneCall,
  ChevronUp,
  PieChart,
  Signal,
  ListVideo,
} from "lucide-react";

const activeCalls = [
  "Call from +447912345678 → +447712345678",
  "Call from +447898765432 → +442012345678",
  "Call from +2348012345678 → +447700900001",
  "Call from +2348098765432 → +447700900002",
  "Call from +447912345678 → +447712345678",
  "Call from +447898765432 → +442012345678",
  "Call from +2348012345678 → +447700900001",
  "Call from +2348098765432 → +447700900002",
  "Call from +447912345678 → +447712345678",
  "Call from +447898765432 → +442012345678",
  "Call from +2348012345678 → +447700900001",
  "Call from +2348098765432 → +447700900002",
];

const PBXWARE_API = process.env.NEXT_PUBLIC_PBXWARE_API as string; // e.g. http://192.168.0.10/index.php
const API_KEY = process.env.NEXT_PUBLIC_PBXWARE_API_KEY as string;
const SERVER_ID = process.env.NEXT_PUBLIC_PBXWARE_SERVER_ID || 5; // Default to 5 if not set

export const General: React.FC = () => {
  const [activeCalls, setActiveCalls] = useState<string[]>([]);
  const [totalCalls, setTotalCalls] = useState<number>(0);
  const [answeredCalls, setAnsweredCalls] = useState<number>(0);

  useEffect(() => {
    const fetchCallData = async () => {
      try {
        const url = `${PBXWARE_API}?apikey=${API_KEY}&action=pbxware.dashboard.calls&server=${SERVER_ID}`;
        const res = await fetch("/api/pbx-calls");
        const data = await res.json();

        if (data?.data) {
          const { active, answered, total } = data.data;

          setActiveCalls(
            Array.isArray(active)
              ? active.map((c: any) => `Call from ${c.src} → ${c.dst}`)
              : []
          );
          setTotalCalls(total ?? 0);
          setAnsweredCalls(answered ?? 0);
        }
      } catch (error) {
        console.error("Failed to fetch PBXware call data:", error);
      }
    };

    fetchCallData();
  }, []);

  return (
    <div className="flex flex-col gap-6 md:flex-row">
      {/* Total Calls */}
      <div className="bg-transparent shadow-none rounded-xl p-6 flex flex-col justify-between w-full sm:w-[calc(50%-0.75rem)] xl:w-[calc(25%-0.75rem)]">
        <div className="flex justify-between items-center">
          <PhoneCall className="text-[#010156]" size={28} aria-label="Phone Calls Icon" />
          <span className="bg-[#010156] text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center">
            {totalCalls} Today
            <ChevronUp size={14} className="ml-1 text-[#e65d0f]" />
          </span>
        </div>
        <div className="mt-6">
          <p className="text-gray-500 text-sm">Now: {activeCalls.length} • Last Hour: {totalCalls}</p>
          <h2 className="text-2xl font-bold mt-2 text-[#010156]">Total Calls</h2>
        </div>
      </div>

      {/* Answered Calls */}
      <div className="bg-transparent shadow-none rounded-xl p-6 w-full sm:w-[calc(50%-0.75rem)] xl:w-[calc(25%-0.75rem)] flex flex-col">
        <div className="w-14 h-14 bg-[#e65d0f]/20 rounded-full flex items-center justify-center">
          <PieChart className="text-[#e65d0f]" size={28} aria-label="Pie Chart Icon" />
        </div>
        <div className="mt-6 flex flex-col flex-grow justify-between">
          <p className="text-gray-600 text-sm uppercase tracking-wide font-medium">Answered</p>
          <h2 className="text-2xl font-bold mt-2 text-[#010156]">{answeredCalls} Calls</h2>
        </div>
      </div>

      {/* SIP Registrations */}
      <div className="bg-transparent shadow-none rounded-xl p-6 w-full sm:w-[calc(50%-0.75rem)] xl:w-[calc(25%-0.75rem)] flex flex-col justify-between">
        <div className="text-gray-700 text-sm space-y-1">
          <p>Successful: <span className="font-semibold text-green-600">108</span></p>
          <p>Failed: <span className="font-semibold text-red-500">3210</span></p>
          <p>Lagged: <span className="font-semibold text-gray-500">0</span></p>
        </div>
        <div className="mt-6 flex items-center gap-3 text-[#010156] font-semibold text-lg">
          <Signal size={24} />
          <span>SIP Registrations</span>
        </div>
      </div>

      {/* Active Calls */}
      <div className="bg-transparent shadow-none rounded-xl p-6 w-full sm:w-[calc(50%-0.75rem)] xl:w-[calc(25%-0.75rem)] flex flex-col">
        <div className="flex items-center mb-4 gap-2 text-[#010156] font-semibold text-lg">
          <ListVideo size={24} />
          <h2>Active Calls</h2>
        </div>
        <div className="relative h-24 overflow-hidden">
          <ul className="animate-scroll-vertical space-y-2" aria-label="Active Calls List" role="list">
            {activeCalls.length > 0 ? (
              activeCalls.map((call, i) => (
                <li key={i} className="text-gray-700 text-xs select-text text-muted-foreground italic">
                  {call}
                </li>
              ))
            ) : (
              <li className="text-gray-400 text-xs italic">No active calls</li>
            )}
          </ul>
        </div>
      </div>

      {/* Scroll Animation */}
      <style jsx>{`
        @keyframes scroll-vertical {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .animate-scroll-vertical {
          animation: scroll-vertical 30s linear infinite;
        }
      `}</style>
    </div>
  );
};