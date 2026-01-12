import { cn } from '@/lib/utils';
import { CampaignStatus, Platform } from '@/types/campaign';
import { LeadStatus, LeadSource } from '@/types/lead';

interface StatusBadgeProps {
  status: CampaignStatus | LeadStatus;
  className?: string;
}

const campaignStatusStyles: Record<CampaignStatus, string> = {
  active: 'bg-success/15 text-success border-success/30',
  paused: 'bg-warning/15 text-warning border-warning/30',
  completed: 'bg-muted text-muted-foreground border-border',
};

const leadStatusStyles: Record<LeadStatus, string> = {
  new: 'bg-primary/15 text-primary border-primary/30',
  contacted: 'bg-accent/15 text-accent border-accent/30',
  qualified: 'bg-success/15 text-success border-success/30',
  converted: 'bg-chart-3/15 text-chart-3 border-chart-3/30',
  lost: 'bg-destructive/15 text-destructive border-destructive/30',
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const isCampaignStatus = ['active', 'paused', 'completed'].includes(status);
  const styles = isCampaignStatus
    ? campaignStatusStyles[status as CampaignStatus]
    : leadStatusStyles[status as LeadStatus];

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border capitalize',
        styles,
        className
      )}
    >
      {status}
    </span>
  );
}

interface PlatformBadgeProps {
  platform: Platform | LeadSource;
  className?: string;
}

const platformStyles: Record<string, { bg: string; text: string }> = {
  facebook: { bg: 'bg-blue-500/15', text: 'text-blue-500' },
  instagram: { bg: 'bg-pink-500/15', text: 'text-pink-500' },
  google: { bg: 'bg-yellow-500/15', text: 'text-yellow-600' },
  tiktok: { bg: 'bg-foreground/10', text: 'text-foreground' },
  linkedin: { bg: 'bg-sky-500/15', text: 'text-sky-500' },
  organic: { bg: 'bg-green-500/15', text: 'text-green-500' },
  referral: { bg: 'bg-purple-500/15', text: 'text-purple-500' },
};

const platformLabels: Record<string, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  google: 'Google Ads',
  tiktok: 'TikTok',
  linkedin: 'LinkedIn',
  organic: 'Organic',
  referral: 'Referral',
};

export function PlatformBadge({ platform, className }: PlatformBadgeProps) {
  const style = platformStyles[platform] || platformStyles.organic;

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium',
        style.bg,
        style.text,
        className
      )}
    >
      {platformLabels[platform] || platform}
    </span>
  );
}
