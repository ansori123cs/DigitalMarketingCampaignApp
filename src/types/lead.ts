export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
export type LeadSource = 'facebook' | 'instagram' | 'google' | 'organic' | 'referral' | 'linkedin';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  source: LeadSource;
  campaign: string;
  status: LeadStatus;
  value: number;
  notes: string;
  createdAt: string;
  lastContact: string;
}
