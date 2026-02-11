// src/features/dashboard/data.ts

// Import the TypeScript interfaces that define the shape of dashboard data
import { Campaign, Stat } from "./types";

// Array of dashboard statistic cards, each following the Stat interface
export const stats: Stat[] = [
  {
    id: "1",                           // Unique identifier for this stat
    title: "Impressions",              // Stat title shown on the dashboard
    value: "1.2M",                     // Main value to display
    change: "+15% from last month",    // Change info compared to previous period
    positive: true,                    // Indicates improvement (true = positive change)
  },
  {
    id: "2",
    title: "CTR",
    value: "3.8%",
    change: "+0.5% from last week",
    positive: true,
  },
  {
    id: "3",
    title: "Engagement Rate",
    value: "12.1%",
    change: "-2% from last campaign",
    positive: false,                   // Negative change indicated
  },
  {
    id: "4",
    title: "Conversions",
    value: "5,123",
    change: "+20% year-to-date",
    positive: true,
  },
  {
    id: "5",
    title: "Total Spend",
    value: "$18,500",
    change: "Stable compared to last quarter",
    positive: true,                    // Considered positive as spend is within target
  },
];

// Array of campaigns, each following the Campaign interface
export const campaigns: Campaign[] = [
  {
    id: "1",                           // Unique identifier for this campaign
    name: "MemeBlast Q3",              // Campaign name
    status: "Active",                  // Current campaign status
    impressions: "250K",               // Total impressions so far
    spend: "$1,200",                   // Amount spent
    progress: 60,                      // Completion percentage
  },
  {
    id: "2",
    name: "ViralHitz Spring",
    status: "Completed",
    impressions: "1.2M",
    spend: "$5,000",
    progress: 100,
  },
  {
    id: "3",
    name: "Product Launch Meme",
    status: "Active",
    impressions: "80K",
    spend: "$450",
    progress: 40,
  },
  {
    id: "4",
    name: "Holiday Special 2023",
    status: "Paused",
    impressions: "15K",
    spend: "$100",
    progress: 10,
  },
  {
    id: "5",
    name: "Summer Fun Campaign",
    status: "Active",
    impressions: "180K",
    spend: "$900",
    progress: 55,
  },
  {
    id: "6",
    name: "Brand Awareness Push",
    status: "Completed",
    impressions: "800K",
    spend: "$3,500",
    progress: 100,
  },
];
