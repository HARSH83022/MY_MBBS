export type CollegeKind = 'india' | 'abroad';

export type ReviewStatus = 'draft' | 'reviewed' | 'published' | 'withdrawn';

export interface CollegeSource {
  url: string;
  yearApplied: number;
  dateChecked: string; // e.g. "2026-02-15"
  reviewStatus: ReviewStatus;
  documentName?: string;
  verifiedBy?: string;
}

export type FeeCategory = 'tuition' | 'hostel-mess' | 'refundable-deposit' | 'admin-exam' | 'miscellaneous';

export interface FeeItem {
  id: string;
  label: string;
  amount: number | null; // null represents unconfirmed / missing
  currency: 'INR' | 'USD' | 'EUR' | 'KZT' | 'UZS' | 'GEL' | 'RUB' | 'PHP';
  frequency: 'one-time' | 'annual' | 'semester' | 'per-course';
  type: FeeCategory;
  documented: boolean; // true = Documented with official fee structure, false = Estimated based on prior batch
  dueAtAdmission: boolean;
  notes?: string;
}

export interface CollegeBase {
  id: string;
  name: string;
  kind: CollegeKind;
  sample: true; // Strict Honesty Rule
  shortName: string;
  establishedYear: number;
  recognition: string;
  campusCity: string;
  source: CollegeSource;
  fees: FeeItem[];
  sourceCompletenessPercent: number; // calculated 0 - 100
  keyHighlights: string[];
  admissionIntake: string;
  overviewSummary: string;
  // Specific financial figures (null represents unconfirmed)
  annualTuitionInr: number | null;
  totalCourseDurationYears: number;
  totalCourseFeeInr: number | null;
  amountDueAtAdmissionInr: number | null;
  refundableDepositInr: number | null;
  annualHostelMessInr: number | null;
  clinicalTrainingBedCount?: number | null;
}

export interface IndiaCollege extends CollegeBase {
  kind: 'india';
  state: string;
  institutionType: 'Government' | 'Private' | 'Deemed' | 'Trust-Run';
  hospitalBeds: number | null;
  serviceBondYears: number | null; // null if unknown, 0 if no bond
  serviceBondPenaltyInr?: number | null;
  categoryQuotas: ('AIQ (15%)' | 'State Quota (85%)' | 'Management' | 'NRI')[];
  cutoffNeetScoreRange?: string; // Informational benchmark range only, never probability!
}

export interface AbroadCollege extends CollegeBase {
  kind: 'abroad';
  country: string;
  originalCurrency: 'USD' | 'EUR' | 'KZT' | 'UZS' | 'GEL' | 'RUB' | 'PHP';
  annualTuitionOriginal: number | null;
  totalFeeOriginal: number | null;
  currencyConversionRate: {
    rateToInr: number;
    currencySymbol: string;
    dateRecorded: string; // Dated conversion
  };
  mediumOfInstruction: '100% English';
  indianMessAvailable: boolean;
  climateSummary: string;
  whoListed: boolean;
  nmcCompliant2021Gazette: boolean;
  nextFmgPassingOrientation: boolean;
}

export type College = IndiaCollege | AbroadCollege;

export interface ExamAlert {
  id: string;
  title: string;
  date: string;
  status: 'active' | 'upcoming' | 'urgent';
  sourceName: string;
  sourceUrl: string;
  impactSummary: string;
}

export interface ClientStats {
  destinationsCount: string; // "5+"
  familiesGuided: string; // "300+"
  admissionsProcessed: string; // "100+"
  guidanceRatio: string; // "1:1"
  verifiedDataPointers: string; // "100%"
}
