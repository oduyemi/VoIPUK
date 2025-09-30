"use client";
import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  LogOut,
  User,
  Inbox,
  Bell,
  HelpCircle,
  Globe,
  RefreshCcw,
  Clock3,
  ArrowLeft,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const DashboardHeader: React.FC = () => {
  const router = useRouter();

  const handleBack = () => router.back();
  const handleRefresh = () => window.location.reload();

  return (
    <TooltipProvider>
      <header className="fixed top-0 left-0 right-0 h-20 z-30 bg-white border-b border-gray-200 shadow-sm px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 min-w-0">
          <Image
            src="/logos/voip-transparent-logo.png"
            alt="Logo"
            width={100}
            height={40}
            className="object-contain"
          />
        </div>

        {/* Controls */}
        <div className="flex items-center flex-wrap gap-2 sm:gap-3 md:gap-4 text-[#010156] justify-end">
          <select className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none max-w-[160px]">
            <option value="" disabled selected>
              Select Tenant
            </option>
            <option value="981">981 - Argentina Capital</option>
            <option value="993">993 - AACSL</option>
            <option value="996">996 - LinkorgVoip Linkorg</option>
            <option value="997">997 - GAV</option>
          </select>

          <Button
            variant="outline"
            className="text-sm font-medium px-2 py-1 text-[#010156] hover:text-[#e65d0f] gap-1 hidden sm:flex"
          >
            <User className="w-4 h-4" /> Administrator
          </Button>

          {/* Icon controls with tooltips */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Clock3 className="icon-hover" />
            </TooltipTrigger>
            <TooltipContent>Time</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Globe className="icon-hover" />
            </TooltipTrigger>
            <TooltipContent>Global Settings</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <ArrowLeft className="icon-hover cursor-pointer" onClick={handleBack} />
            </TooltipTrigger>
            <TooltipContent>Back</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <RefreshCcw className="icon-hover cursor-pointer" onClick={handleRefresh} />
            </TooltipTrigger>
            <TooltipContent>Refresh</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <div className="relative cursor-pointer">
                <Bell className="icon-hover" />
                <span className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full w-4 h-4 text-xs flex items-center justify-center">
                  1
                </span>
              </div>
            </TooltipTrigger>
            <TooltipContent>Notifications</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <HelpCircle className="icon-hover" />
            </TooltipTrigger>
            <TooltipContent>Help</TooltipContent>
          </Tooltip>

          {/* User Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 px-2 text-[#010156] hover:text-[#e65d0f]"
              >
                <Image
                  src="/images/dp.png"
                  alt="User Avatar"
                  width={32}
                  height={32}
                  className="rounded-full object-cover"
                />
                <span className="capitalize font-medium text-sm hidden sm:block">
                  John Doe
                </span>
                <ChevronDown className="w-4 h-4 hidden sm:block" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuItem>
                <User className="w-4 h-4 mr-2" /> Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Inbox className="w-4 h-4 mr-2" /> My Inbox
              </DropdownMenuItem>
              <DropdownMenuItem className="text-red-600">
                <LogOut className="w-4 h-4 mr-2" /> Log Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Styles */}
      <style jsx>{`
        .icon-hover {
          width: 20px;
          height: 20px;
          transition: color 0.3s;
        }
        .icon-hover:hover {
          color: #e65d0f;
        }
      `}</style>
    </TooltipProvider>
  );
};

export default DashboardHeader;
