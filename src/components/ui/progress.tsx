/// components/ui/progress.tsx
import React from "react";

/**
 * Progress component
 *
 * Displays a horizontal progress bar with customizable styles.
 * Features:
 * - Fully responsive (width adapts to parent)
 * - Animated progress transitions
 * - Customizable color, height, and border radius
 * - Optional label to show percentage inside the bar
 *
 * @param value - Number (0-100) representing progress percentage
 * @param color - Background color of the filled portion (default: purple)
 * @param height - Height of the progress bar (default: 8px)
 * @param rounded - Border radius for pill or rounded style (default: full)
 * @param showLabel - Whether to display numeric progress inside the bar (default: false)
 */
interface ProgressProps {
  value: number;
  color?: string;       // Tailwind color class for the fill
  height?: string;      // Tailwind height class or CSS string
  rounded?: string;     // Tailwind rounded class
  showLabel?: boolean;  // Display numeric percentage inside bar
}

export function Progress({
  value,
  color = "bg-purple-600",
  height = "h-2",
  rounded = "rounded-full",
  showLabel = false,
}: ProgressProps) {
  // Clamp value to 0-100 to avoid overflow
  const clampedValue = Math.min(Math.max(value, 0), 100);

  return (
    <div className={`w-full bg-gray-200 ${rounded} relative`}>
      {/* Filled portion */}
      <div
        className={`${color} ${height} ${rounded} transition-all duration-500 ease-in-out`}
        style={{ width: `${clampedValue}%` }}
      />
      {/* Optional numeric label */}
      {showLabel && (
        <span
          className="absolute top-0 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700"
        >
          {clampedValue}%
        </span>
      )}
    </div>
  );
}
