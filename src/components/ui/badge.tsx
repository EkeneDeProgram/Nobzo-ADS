import { CampaignStatus } from "@/features/dashboard/types";

/**
 * Badge component
 *
 * Displays a visually styled label for campaign status.
 * Features:
 * - Reusable and type-safe
 * - Responsive padding
 * - Dark mode support
 * - Hover effect for interactivity
 *
 * @param status - Campaign status: "Active" | "Completed" | "Paused"
 */
export function Badge({ status }: { status: CampaignStatus }) {
  // Map each status to Tailwind CSS classes
  // Includes:
  // - Background and text color
  // - Dark mode variants
  // - Optional hover effects
  const styles = {
    Active:
      "bg-purple-100 text-purple-600 dark:bg-purple-800 dark:text-purple-200 hover:bg-purple-200 dark:hover:bg-purple-700 transition-colors duration-200",
    Completed:
      "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-200 hover:bg-green-200 dark:hover:bg-green-700 transition-colors duration-200",
    Paused:
      "bg-gray-100 text-gray-500 dark:bg-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors duration-200",
  };

  return (
    <span
      // Tailwind classes explanation:
      // px-3 py-1      -> Padding (horizontal & vertical)
      // text-xs         -> Small text size
      // rounded-full    -> Fully rounded pill shape
      // inline-block    -> Makes span respect width/height and margin
      // ${styles[status]} -> Dynamic colors & hover effects based on status
      className={`inline-block px-3 py-1 text-xs rounded-full ${styles[status]}`}
    >
      {status} {/* Display the actual status text */}
    </span>
  );
}
