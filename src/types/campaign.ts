export type CampaignStatus = 'active' | 'paused' | 'completed';
export type Platform = 'facebook' | 'instagram' | 'google' | 'tiktok' | 'linkedin';

export interface Campaign {
  id: string;
  name: string;
  platform: Platform;
  budget: number;
  spent: number;
  status: CampaignStatus;
  impressions: number;
  clicks: number;
  conversions: number;
  startDate: string;
  endDate: string;
  createdAt: string;
}

export interface CampaignFormData {
  name: string;
  platform: Platform;
  budget: number;
  status: CampaignStatus;
  startDate: string;
  endDate: string;
}
