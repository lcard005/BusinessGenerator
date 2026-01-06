
export interface UserProfile {
  skills: string[];
  industry: string;
  experienceYears: number;
  availableTime: number; // hrs/week
  capital: number;
  riskTolerance: 'Conservative' | 'Moderate' | 'Aggressive';
  businessModels: string[];
  geographicFocus: 'Local' | 'National' | 'Global';
}

export interface GeneratedIdea {
  id: string;
  name: string;
  oneLiner: string;
  problemStatement: string;
  solutionOverview: string;
  targetCustomer: string;
  marketOpportunity: string;
  revenueModel: string;
  competitiveLandscape: string;
  mvpScope: string;
  actionPlan: string[];
  whyItFits: string;
  confidenceScore: number;
  createdAt: string;
}

export interface MarketTrend {
  source: string;
  trend: string;
  url: string;
}

export enum AppState {
  LANDING = 'LANDING',
  ONBOARDING = 'ONBOARDING',
  GENERATING = 'GENERATING',
  RESULTS = 'RESULTS',
  DASHBOARD = 'DASHBOARD'
}
