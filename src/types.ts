export type Language = 'en' | 'zu' | 'xh' | 'af' | 'st';

export type Category = 'jobs' | 'grants' | 'learnerships' | 'bursaries';

export type FitScore = 'low' | 'medium' | 'high';

export type ApplicationStatus = 'draft' | 'submitted' | 'in_progress' | 'outcome_unknown';

export interface Opportunity {
  id: string;
  title: string;
  org: string;
  category: Category;
  location: string;
  description: string;
  whyYouMatch: string;
  barriers: string[];
  fit: FitScore;
  deadline: string;
  draftText?: string;
}

export interface SuccessStory {
  id: string;
  name: string;
  location: string;
  avatar: string;
  outcomeHeadline: string;
  verified: boolean;
  shortPreview: string;
  fullStoryText: string;
  timeline: {
    date: string;
    title: string;
    description: string;
  }[];
}

export interface UserIntake {
  name: string;
  location: string;
  language: Language;
  lookingFor: string;
  experience: string;
  industry: string;
  educationOrStage: string;
}

export interface Application {
  id: string;
  opportunityId: string;
  opportunityTitle: string;
  opportunityOrg: string;
  status: ApplicationStatus;
  draftText: string;
  dateApplied: string;
  checklistChecked: string[];
}
