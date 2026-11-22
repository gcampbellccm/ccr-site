export interface PlainLanguageGuide {
  readingLevelBadge?: string;
  summary: string;
  whatIsThisStudy: string;
  whoCanJoin: string[];
  whatToExpect: string[];
  costsAndCare: string;
}

export interface Study {
  id: string;
  name: string;
  title?: string;
  status: 'Enrolling' | 'Upcoming' | 'In Progress' | 'Completed' | 'Active, Closed to Enrollment';
  phase: string;
  desc: string;
  category: string;
  fullDetails?: string;
  medicationNotice?: string;
  plainLanguageGuide?: PlainLanguageGuide;
  eligibilityCriteria?: {
    inclusion: string[];
    exclusion: string[];
  };
  sponsor?: string;
  trialId?: string;
}

export interface StudyCategory {
  title: string;
  iconName: string;
  studies: Study[];
}

