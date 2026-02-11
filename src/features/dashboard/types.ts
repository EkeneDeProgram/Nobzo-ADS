// src/features/dashboard/types.ts

// Defines the allowed status values a campaign can have
export type CampaignStatus = "Active" | "Completed" | "Paused";

// Represents the structure of a campaign object in the dashboard
export interface Campaign {
  id: string;           
  name: string;       
  status: CampaignStatus; // Current status (must be one of the defined CampaignStatus values)
  impressions: string;  // Total number of impressions (formatted as string)
  spend: string;        // Total amount spent (formatted as string)
  progress: number;     // Campaign progress percentage (0 - 100)
}

// Represents the structure of a statistics card displayed on the dashboard
export interface Stat {
  id: string; 
  title: string;  
  value: string;     // Main value displayed (e.g., "$5,000")
  change: string;    // Percentage or numeric change (e.g., "+12%")
  positive?: boolean; // Optional flag to indicate if the change is positive (true) or negative (false)
}
