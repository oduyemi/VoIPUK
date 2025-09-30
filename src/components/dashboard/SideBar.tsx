"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PhoneCall,
  Video,
  MessageCircle,
  ShieldCheck,
  Voicemail,
  CalendarDays,
  Mail,
  Send,
  Shuffle,
  FileCog,
  BarChart3,
  Globe,
  MapPin,
  Menu,
  X,
} from "lucide-react";

const sidebarSections = [
  {
    title: "Home",
    items: [
      { label: "Dashboard", icon: <LayoutDashboard size={18} />, href: "/dashboard" },
      // {
      //   label: "Extensions",
      //   icon: <Video size={18} />,
      //   href: "/dashboard/extensions",
      //   subItems: [
      //     { label: "Sub Extension 1", href: "/dashboard/extensions/sub1" },
      //     { label: "Sub Extension 2", href: "/dashboard/extensions/sub2" },
      //   ],
      // },
      {
        label: "Trunks",
        icon: <MessageCircle size={18} />,
        href: "/dashboard/trunks",
        subItems: [
          { label: "Trunks", href: "/dashboard/extensions/sub1" },
          { label: "Trunks & Tenants", href: "/dashboard/extensions/sub2" },
        ],
      },
      { label: "Trunks", icon: <MessageCircle size={18} />, href: "/",
          subItems: [
            { label: "Trunks", href: "/dashboard/trunks" },
            { label: "Trunks & Tenants", href: "/dashboard/tenantTrunks" },
          ], 
        },
      { label: "DIDs", icon: <MessageCircle size={18} />, href: "/dashboard/dids" },
      // { label: "Join Meeting", icon: <PhoneCall size={18} />, href: "/dashboard/join-meeting" },
      // { label: "Instant Meeting", icon: <Send size={18} />, href: "/dashboard/instant-meeting" },
    ],
  },
  // {
  //   title: "Groups",
  //   items: [
  //     {
  //       label: "Conferences",
  //       icon: <PhoneCall size={18} />,
  //       href: "/dashboard/groups/conferences",
  //       subItems: [
  //         { label: "Sub Extension 1", href: "/dashboard/extensions/sub1" },
  //         { label: "Sub Extension 2", href: "/dashboard/extensions/sub2" },
  //       ],
  //     },
  //     {
  //       label: "Ring Groups",
  //       icon: <MessageCircle size={18} />,
  //       href: "/dashboard/groups/ring-groups",
  //       subItems: [
  //         { label: "Sub Extension 1", href: "/dashboard/extensions/sub1" },
  //         { label: "Sub Extension 2", href: "/dashboard/extensions/sub2" },
  //       ],
  //     },
  //     //{ label: "Caller ID", icon: <ShieldCheck size={18} />, href: "/dashboard/call/caller-id" },
  //     //{ label: "Voicemail", icon: <Voicemail size={18} />, href: "/dashboard/call/voicemail" },
  //   ],
  // },
  // {
  //   title: "Operations",
  //   items: [
  //     {
  //       label: "IVR",
  //       icon: <PhoneCall size={18} />,
  //       href: "/dashboard/groups/ivr",
  //       subItems: [
  //         { label: "Sub Extension 1", href: "/dashboard/extensions/sub1" },
  //         { label: "Sub Extension 2", href: "/dashboard/extensions/sub2" },
  //       ],
  //     },
  //     {
  //       label: "Queues",
  //       icon: <MessageCircle size={18} />,
  //       href: "/dashboard/groups/queues",
  //       subItems: [
  //         { label: "Sub Extension 1", href: "/dashboard/extensions/sub1" },
  //         { label: "Sub Extension 2", href: "/dashboard/extensions/sub2" },
  //       ],
  //     },
  //     {
  //       label: "Voicemail",
  //       icon: <ShieldCheck size={18} />,
  //       href: "/dashboard/call/voicemail",
  //       subItems: [
  //         { label: "Sub Extension 1", href: "/dashboard/extensions/sub1" },
  //         { label: "Sub Extension 2", href: "/dashboard/extensions/sub2" },
  //       ],
  //     },
  //     //{ label: "Voicemail", icon: <Voicemail size={18} />, href: "/dashboard/call/voicemail" },
  //   ],
  // },
  {
    title: "Monitoring",
    items: [
      {
        label: "Monitor",
        icon: <MapPin size={18} />,
        href: "/dashboard/trunks/local",
        subItems: [
          { label: "Extensions", href: "/dashboard/monitor/extensions" },
          { label: "Apps", href: "/dashboard/monitor/apps" },
          { label: "Trunks", href: "/dashboard/monitor/trunks" },
          { label: "Live calls", href: "/dashboard/monitor/live-calls" },
        ],
      },
      {
        label: "Report",
        icon: <Globe size={18} />,
        href: "/dashboard/trunks/international",
        subItems: [
          { label: "Sub Extension 1", href: "/dashboard/extensions/sub1" },
          { label: "Sub Extension 2", href: "/dashboard/extensions/sub2" },
        ],
      },
      {
        label: "Statistics",
        icon: <Mail size={18} />,
        href: "/dashboard/trunks/interstate",
        subItems: [
          { label: "Sub Extension 1", href: "/dashboard/extensions/sub1" },
          { label: "Sub Extension 2", href: "/dashboard/extensions/sub2" },
        ],
      },
      // {
      //   label: "Fax",
      //   icon: <Mail size={18} />,
      //   href: "/dashboard/trunks/fax",
      //   subItems: [
      //     { label: "Sub Extension 1", href: "/dashboard/extensions/sub1" },
      //     { label: "Sub Extension 2", href: "/dashboard/extensions/sub2" },
      //   ],
      // },
      {
        label: "System",
        icon: <Mail size={18} />,
        href: "/dashboard/trunks/system",
        subItems: [
          { label: "Sub Extension 1", href: "/dashboard/extensions/sub1" },
          { label: "Sub Extension 2", href: "/dashboard/extensions/sub2" },
        ],
      },
      {
        label: "Routes",
        icon: <MessageCircle size={18} />,
        href: "/dashboard/routes",
        subItems: [
          { label: "Sub Extension 1", href: "/dashboard/extensions/sub1" },
          { label: "Sub Extension 2", href: "/dashboard/extensions/sub2" },
        ],
      },
      { label: "LCR", icon: <MessageCircle size={18} />, href: "/dashboard/lcr" },

    ],
  },
   {
    title: "Plans",
    items: [
      {
        label: "Service Plan",
        icon: <PhoneCall size={18} />,
        href: "/dashboard/plan/conferences",
        subItems: [
          { label: "Sub Extension 1", href: "/dashboard/extensions/sub1" },
          { label: "Sub Extension 2", href: "/dashboard/extensions/sub2" },
        ],
      },
      {
        label: "Ring Groups",
        icon: <MessageCircle size={18} />,
        href: "/dashboard/groups/ring-groups",
        subItems: [
          { label: "Sub Extension 1", href: "/dashboard/extensions/sub1" },
          { label: "Sub Extension 2", href: "/dashboard/extensions/sub2" },
        ],
      },
      //{ label: "Caller ID", icon: <ShieldCheck size={18} />, href: "/dashboard/call/caller-id" },
      //{ label: "Voicemail", icon: <Voicemail size={18} />, href: "/dashboard/call/voicemail" },
    ],
  }
];

export const Sidebar: React.FC = () => {
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({});

  const toggleDropdown = (label: string) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <aside
      style={{ height: "calc(100vh - 4rem)" }}
      className="fixed top-16 left-0 bg-white shadow-none border-r border-gray-200 z-10 w-16 md:w-64 transition-all duration-300 ease-in-out overflow-y-auto"
    >
      <div className="p-4 flex flex-col justify-between h-full">
        <div className="space-y-8">
          {sidebarSections.map((section) => (
            <div key={section.title}>
              <p className="hidden md:block uppercase text-xs text-gray-500 font-semibold mb-3 tracking-wider">
                {section.title}
              </p>
              <div className="space-y-2">
                {section.items.map((item) => (
                  <div key={item.label}>
                    {item.subItems ? (
                      <>
                        <button
                          onClick={() => toggleDropdown(item.label)}
                          className={`group flex items-center gap-3 text-sm font-medium text-gray-700 hover:text-[#010156] transition-colors duration-300 px-2 py-2 rounded-md w-full text-left ${
                            openDropdowns[item.label] ? "bg-gray-100" : ""
                          }`}
                        >
                          <span className="text-[#010156]">{item.icon}</span>
                          <span className="hidden md:inline flex-1">{item.label}</span>
                          <svg
                            className={`w-4 h-4 ml-auto transition-transform duration-300 ${
                              openDropdowns[item.label] ? "rotate-90" : ""
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                        {openDropdowns[item.label] && (
                          <div className="ml-8 mt-1 space-y-1">
                            {item.subItems.map((subItem) => (
                              <Link
                                key={subItem.label}
                                href={subItem.href}
                                className="block text-gray-600 hover:text-[#010156] text-sm px-2 py-1 rounded-md"
                              >
                                {subItem.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className="group flex items-center gap-3 text-sm font-medium text-gray-700 hover:text-[#010156] transition-colors duration-300 px-2 py-2 rounded-md"
                      >
                        <span className="text-[#010156]">{item.icon}</span>
                        <span className="hidden md:inline">{item.label}</span>
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Buttons*/}
          <div className="mt-6 space-y-2 border-t border-gray-200 pt-4">
            <button
              className="w-full text-left px-3 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              Admin Settings
            </button>
            <button
              className="w-full text-left px-3 py-2 rounded-md bg-red-600 text-white hover:bg-red-700 transition"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
