export type Cohort = 'foundation' | 'upsc';

export const COHORT_LABELS: Record<Cohort, string> = {
  foundation: 'Foundation',
  upsc: 'UPSC',
};

export type ApiHealthResponse = {
  status: 'ok';
  service: string;
  timestamp: string;
};
