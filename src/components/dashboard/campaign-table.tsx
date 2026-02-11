// components/dashboard/campaign-table.tsx

import { campaigns } from "@/features/dashboard/data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

/**
 * CampaignTable component
 *
 * Displays a table of recent campaigns with details:
 * - Campaign name
 * - Status badge
 * - Impressions
 * - Spend
 * - Progress bar
 *
 * Features:
 * - Fully responsive table
 * - Horizontal scroll on mobile devices
 * - Maintains desktop layout with proper spacing
 * - Uses Badge and Progress components for better UI
 */
export function CampaignTable() {
  return (
    <Card>
      {/* Table title */}
      <h3 className="text-lg font-semibold mb-4">
        Recent Campaigns
      </h3>

      {/* Responsive wrapper for horizontal scroll on small screens */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          {/* Table header */}
          <thead className="text-gray-500 border-b">
            <tr>
              <th className="text-left py-3 px-2">Campaign</th>
              <th className="py-3 px-2">Status</th>
              <th className="py-3 px-2">Impressions</th>
              <th className="py-3 px-2">Spend</th>
              <th className="py-3 px-2">Progress</th>
            </tr>
          </thead>

          {/* Table body */}
          <tbody>
            {campaigns.map((campaign) => (
              <tr key={campaign.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                {/* Campaign Name */}
                <td className="py-4 px-2 font-medium">{campaign.name}</td>

                {/* Campaign Status */}
                <td className="py-4 px-2">
                  <Badge status={campaign.status} />
                </td>

                {/* Impressions */}
                <td className="py-4 px-2">{campaign.impressions}</td>

                {/* Spend */}
                <td className="py-4 px-2">{campaign.spend}</td>

                {/* Progress */}
                <td className="py-4 px-2 w-40">
                  <Progress value={campaign.progress} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
