// src/app/(dashboard)/page.tsx

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { stats } from "@/features/dashboard/data";
import { StatCard } from "@/components/dashboard/stat-card";
import { CampaignTable } from "@/components/dashboard/campaign-table";
import { Card } from "@/components/ui/card";



// Dynamic metadata for this page
export async function generateMetadata() {
  const title = "Advertiser Dashboard | Nobzo Ads";
  const description = "Overview of campaigns, analytics, and quick actions for Nobzo Ads.";

  return {
    title,
    description,
    icons: {
      icon: "/nobzo-logo.png",
    },
    openGraph: {
      title,
      description,
      images: ["/nobzo-logo.png"],
      type: "website",
    },
  };
}

/**
 * DashboardPage component
 *
 * Displays the Advertiser Dashboard:
 * - Header title
 * - Responsive statistics cards
 * - Campaign table with quick actions
 * - Bottom overview cards (Analytics, Financial, Gamification)
 *
 * Features:
 * - Fully responsive grid layouts for mobile, tablet, and desktop
 * - Uses reusable Card, StatCard, and CampaignTable components
 */
export default function DashboardPage() {
  return (
    <DashboardLayout>
      {/* Page Header */}
      <h1 className="text-2xl sm:text-3xl font-bold mb-8">
        Advertiser Dashboard
      </h1>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
        {stats.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      {/* Campaign Table + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Campaign Table spans 2 columns on large screens */}
        <div className="lg:col-span-2">
          <CampaignTable />
        </div>

        {/* Quick Actions Card */}
        <Card>
          <h3 className="text-lg font-semibold mb-2">
            Quick Actions
          </h3>
          <p className="text-sm text-gray-500 mb-6">
            Start a new campaign or manage existing ones.
          </p>

          <button className="w-full bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700 transition-colors">
            Create New Campaign
          </button>
        </Card>
      </div>

      {/* Bottom Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Analytics Overview */}
        <Card className="flex flex-col justify-between">
            <div>
                <h4 className="font-semibold mb-2">Analytics Overview</h4>
                <p className="text-sm text-gray-500">82% Avg. Conversion Rate</p>
            </div>
            <a
                href="#"
                className="mt-4 text-purple-600 hover:text-purple-700 text-sm font-medium transition-colors"
            >
            View Details &rarr;
            </a>
        </Card>

        {/* Financial Overview */}
        <Card className="flex flex-col justify-between">
            <div>
                <h4 className="font-semibold mb-2">Financial Overview</h4>
                <p className="text-sm text-gray-500">$3,200 Remaining Budget</p>
            </div>
            <a
                href="#"
                className="mt-4 text-purple-600 hover:text-purple-700 text-sm font-medium transition-colors"
            >
            View Details &rarr;
            </a>
        </Card>

        {/* Gamification Insights */}
        <Card className="flex flex-col justify-between">
            <div>
                <h4 className="font-semibold mb-2">Gamification Insights</h4>
                <p className="text-sm text-gray-500">150 Rewards Redeemed</p>
            </div>
            <a
                href="#"
                className="mt-4 text-purple-600 hover:text-purple-700 text-sm font-medium transition-colors"
            >
            View Details &rarr;
            </a>
        </Card>
      </div>
    </DashboardLayout>
  );
}
