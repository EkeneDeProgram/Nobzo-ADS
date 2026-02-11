import React from "react";

/**
 * Card component
 *
 * A reusable container for content with consistent styling.
 * Features:
 * - White background
 * - Rounded corners
 * - Responsive padding
 * - Shadow that adapts to screen size
 * - Responsive width with horizontal centering
 * - Accepts additional Tailwind classes via `className` prop
 *
 * @param children - Content to display inside the card
 * @param className - Optional additional Tailwind classes for customization
 */
interface CardProps {
  children: React.ReactNode;
  className?: string; // ✅ optional className for extra styling
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      // Tailwind CSS classes explanation:
      // bg-white       -> White background for the card
      // border         -> Thin border around the card
      // rounded-2xl    -> Large rounded corners
      // shadow-sm      -> Default subtle shadow on mobile
      // sm:shadow-md   -> Medium shadow on small screens and above
      // md:shadow-lg   -> Larger shadow on medium screens and above
      // p-4            -> Smaller padding on mobile
      // sm:p-6         -> Medium padding on small screens
      // md:p-8         -> Larger padding on medium screens and above
      // w-full         -> Full width of container by default
      // max-w-md       -> Max width for small screens
      // sm:max-w-lg    -> Max width for small screens and above
      // md:max-w-xl    -> Max width for medium screens and above
      // lg:max-w-2xl   -> Max width for large screens
      // mx-auto        -> Center the card horizontally
      // ${className}   -> Append any additional classes passed via props
      className={`bg-white border rounded-2xl shadow-sm sm:shadow-md md:shadow-lg p-4 sm:p-6 md:p-8 w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl mx-auto ${className}`}
    >
      {children}
    </div>
  );
}
