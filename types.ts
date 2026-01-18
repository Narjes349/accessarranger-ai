
export enum ExtraTimeReason {
  SLOW_WRITING = 'Slow Writing',
  SLOW_READING = 'Slow Reading',
  PROCESSING = 'Processing',
  NOT_REQUIRED = 'Not Required'
}

export interface AccessArrangementData {
  learnerName: string;
  dateOfBirth?: string;
  candidateNumber?: string;
  extraTime: ExtraTimeReason[];
  scribe: boolean;
  reader: boolean;
  colouredBackground: boolean;
  modifiedExamPaper: boolean;
  restBreaks: boolean;
  prompt: boolean;
  alternativeRooming: boolean;
  evidenceSummary: string;
  justification: string;
  // New Narrative Sections
  impactOnLearning: string;      // Section 1
  usualWayOfWorking: string;     // Section 2
  additionalInformation: string; // Section 3
  specialistComments: string;    // Section 4
}

export interface FileData {
  name: string;
  type: string;
  base64: string;
}
