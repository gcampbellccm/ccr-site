export interface Study {
  id: string;
  name: string;
  status: 'Enrolling' | 'Upcoming' | 'In Progress' | 'Completed' | 'Active, Closed to Enrollment';
  phase: string;
  desc: string;
  category: string;
  fullDetails?: string;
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
