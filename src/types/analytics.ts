export interface DailyMetric {
  date: string;
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  revenue: number;
}

export interface PlatformMetric {
  platform: string;
  impressions: number;
  clicks: number;
  ctr: number;
  conversions: number;
  conversionRate: number;
  spend: number;
  revenue: number;
  roas: number;
}

export interface OverviewStats {
  totalCampaigns: number;
  activeCampaigns: number;
  totalLeads: number;
  newLeadsThisMonth: number;
  conversionRate: number;
  totalBudget: number;
  totalSpent: number;
  totalRevenue: number;
}
