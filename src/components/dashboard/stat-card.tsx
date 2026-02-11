// components/dashboard/stat-card.tsx

import { Stat } from "@/features/dashboard/types";
import { Card } from "@/components/ui/card";
import { FiArrowUp, FiArrowDown } from "react-icons/fi";
import React from "react";

/**
 * StatCard component
 *
 * Displays a single dashboard statistic inside a Card.
 * Features:
 * - Responsive text sizes for all screen sizes
 * - Color-coded change indicator (green for positive, red for negative)
 * - Icon indicators (up/down arrows) for visual change
 * - Tooltip to show more details on hover
 *
 * @param stat - A Stat object containing title, value, change, and positive flag
 */
export function StatCard({ stat }: { stat: Stat }) {
  return (
    <Card>
      {/* Stat title */}
      <h4 className="text-xs sm:text-sm text-gray-500 mb-2">
        {stat.title}
      </h4>

      {/* Stat value */}
      <div className="text-xl sm:text-2xl md:text-3xl font-bold text-purple-600">
        {stat.value}
      </div>

      {/* Change indicator with icon and tooltip */}
      <div
        // Tooltip using title attribute
        title={`Change info: ${stat.change}`}
        className="flex items-center mt-2 text-xs sm:text-sm font-medium"
      >
        {/* Icon for positive/negative change */}
        {stat.positive ? (
          <FiArrowUp className="w-4 h-4 text-green-500 mr-1" />
        ) : (
          <FiArrowDown className="w-4 h-4 text-red-500 mr-1" />
        )}

        {/* Change text */}
        <span className={stat.positive ? "text-green-500" : "text-red-500"}>
          {stat.change}
        </span>
      </div>
    </Card>
  );
}
