
export interface BusinessData {
  businessName: string;
  businessType: string;
  businessDescription: string;
  primaryGoal: string;
  location: string;
  phoneNumber?: string;
  generatedAssets?: GeneratedAssets;
}

export interface GeneratedAssets {
  whatsappScript: string;
  miniWebsiteCopy: {
    hero: string;
    subHero: string;
    features: string[];
    cta: string;
  };
  adCopy: string;
  videoAdScript: string;
  businessDescription: string;
  services: string[];
}

export interface Lead {
  id: string;
  name: string;
  source: 'WhatsApp' | 'Web' | 'Social';
  status: 'New' | 'Qualified' | 'Follow-up' | 'Converted';
  timestamp: string;
  lastMessage: string;
  intent: number; // 0-100
}

export enum AppState {
  LANDING = 'LANDING',
  ONBOARDING = 'ONBOARDING',
  DASHBOARD = 'DASHBOARD'
}
