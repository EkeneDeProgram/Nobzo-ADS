// components/layout/header.tsx


"use client";

import React, { useState } from "react";
import { FiSearch, FiBell, FiX } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";

/**
 * Header component
 *
 * Features:
 * - Responsive layout for all screen sizes
 * - Desktop: Search bar always visible
 * - Mobile: Search icon opens a slide-down search input
 * - Professional icons for search, notifications, and user profile
 * - Hover effects, dark mode ready, accessible
 */
export function Header() {
  // State to toggle mobile search input
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <header className="flex justify-between items-center p-4 border-b bg-white dark:bg-gray-800 relative z-30">
      {/* Desktop Search Bar */}
      <div className="hidden md:flex flex-1 max-w-md relative">
        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-300" />
        <input
          type="text"
          placeholder="Search..."
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200"
        />
      </div>

      {/* Icons */}
      <div className="flex items-center gap-4 sm:gap-6">
        {/* Mobile Search Icon */}
        <button
          className="p-2 rounded md:hidden hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Search"
          onClick={() => setMobileSearchOpen(true)}
        >
          <FiSearch className="w-5 h-5 text-gray-600 dark:text-gray-200" />
        </button>

        {/* Notifications */}
        <button
          className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors relative"
          aria-label="Notifications"
        >
          <FiBell className="w-5 h-5 text-gray-600 dark:text-gray-200" />
          {/* Notification badge */}
          <span className="absolute top-0 right-0 inline-flex w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* User Profile */}
        <button
          className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="User Profile"
        >
          <FaUserCircle className="w-8 h-8 text-gray-600 dark:text-gray-200" />
        </button>
      </div>

      {/* Mobile Search Overlay */}
      {mobileSearchOpen && (
        <div className="absolute top-full left-0 w-full bg-white dark:bg-gray-800 p-4 border-b z-50 md:hidden shadow-md">
          <div className="relative flex items-center">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-300" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-10 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200"
              autoFocus
            />
            {/* Close Button */}
            <button
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Close search"
              onClick={() => setMobileSearchOpen(false)}
            >
              <FiX className="w-5 h-5 text-gray-600 dark:text-gray-200" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

