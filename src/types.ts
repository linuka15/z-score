export interface SubjectInput {
  name: string;
  mark: number;
  customMean?: number;
  customSD?: number;
}

export interface EstimatedSubjectData {
  subject: string;
  mark: number;
  estimatedMean: number;
  estimatedSD: number;
  zScore: string; // 4 decimal places
  rawZ: number;
  grade: 'A' | 'B' | 'C' | 'S' | 'F';
  percentile: number;
  difficulty: 'Very High' | 'High' | 'Medium' | 'Standard';
  stream: string;
}

export interface ZScoreCalculationResult {
  estimatedData: EstimatedSubjectData[];
  finalZScore: string; // 4 decimal places
  finalZRaw: number;
  percentile: number;
  performanceTier:
    | 'Exceptional (Island Top)'
    | 'Merit / High Potential'
    | 'Competitive Standing'
    | 'Moderate Standing'
    | 'Building Foundation';
  eligibleStreams: string[];
  advice: string;
  detailedAnalysis?: {
    strengths: string[];
    weaknesses: string[];
    revisionStrategy: string;
    higherEducationPathways: string[];
  };
}

export interface SubjectBenchmark {
  name: string;
  code?: string;
  stream: 'Physical Science' | 'Biological Science' | 'Commerce' | 'Arts' | 'Technology' | 'Common / General';
  defaultMean: number;
  defaultSD: number;
  difficulty: 'Very High' | 'High' | 'Medium' | 'Standard';
  description: string;
}

export interface StreamPreset {
  id: string;
  name: string;
  description: string;
  iconName: string;
  subjects: { name: string; mark: number }[];
}
