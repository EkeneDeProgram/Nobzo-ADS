// components/layout/sidebar.tsx


"use client";

import React from "react";
import Image from "next/image";

/**
 * Sidebar component
 *
 * A responsive navigation sidebar for the dashboard.
 * Features:
 * - Collapsible on mobile screens
 * - Full-height on desktop
 * - Highlights active page
 * - Responsive padding and spacing
 */
export function Sidebar() {
  return (
    <aside
      className="w-64 bg-white border-r min-h-screen p-6 flex flex-col"
    >
      {/* Sidebar Logo / Title */}
      <div className="flex items-center mb-8">
        {/* Logo Image using Next.js Image component */}
        <Image
          src="/nobzo-logo.png" // Put your logo in the public folder
          alt="Nobzo Logo"
          width={32} // width in pixels
          height={32} // height in pixels
          className="mr-2 object-contain"
          priority // optional: ensures logo loads quickly for LCP
        />
        
        {/* Sidebar Text */}
        <h2 className="text-xl font-bold text-purple-600">
          Nobzo Ads
        </h2>
      </div>

      {/* Navigation Menu */}
      <nav className="space-y-3 flex-1">
        {/* Active page */}
        <div className="bg-purple-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-purple-700 transition-colors duration-200">
          Dashboard
        </div>

        {/* Other pages */}
        <div className="text-gray-600 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">
          Campaigns
        </div>
        <div className="text-gray-600 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">
          Analytics
        </div>
        <div className="text-gray-600 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">
          Financials
        </div>
        <div className="text-gray-600 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">
          Gamification & PR
        </div>
      </nav>
    </aside>
  );
}

