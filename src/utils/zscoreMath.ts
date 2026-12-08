import { SubjectInput, EstimatedSubjectData, ZScoreCalculationResult } from '../types';
import { findSubjectBenchmark } from '../data/subjectBenchmarks';

// Standard normal cumulative distribution function (approximation)
export function standardNormalCDF(z: number): number {
  if (isNaN(z)) return 0.5;
  // Handbook of Mathematical Functions (Abramowitz and Stegun) approximation
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp(-0.5 * z * z);
  const p = d * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? 1 - p : p;
}

// Probability density function of standard normal distribution for bell curves
export function normalPDF(x: number, mean: number = 0, sd: number = 1): number {
  if (sd <= 0) return 0;
  const exponent = -0.5 * Math.pow((x - mean) / sd, 2);
  return (1 / (sd * Math.sqrt(2 * Math.PI))) * Math.exp(exponent);
}

export function determineGrade(mark: number): 'A' | 'B' | 'C' | 'S' | 'F' {
  if (mark >= 75) return 'A';
  if (mark >= 65) return 'B';
  if (mark >= 55) return 'C';
  if (mark >= 35) return 'S';
  return 'F';
}

export function calculateSubjectZScore(input: SubjectInput): EstimatedSubjectData {
  const benchmark = findSubjectBenchmark(input.name);
  const mean = input.customMean !== undefined ? input.customMean : benchmark.defaultMean;
  const sd = input.customSD !== undefined ? Math.max(0.1, input.customSD) : benchmark.defaultSD;
  const mark = Math.max(0, Math.min(100, Number(input.mark) || 0));

  const rawZ = sd > 0 ? (mark - mean) / sd : 0;
  const percentile = Math.round(standardNormalCDF(rawZ) * 1000) / 10;

  return {
    subject: input.name.trim() || benchmark.name,
    mark,
    estimatedMean: Number(mean.toFixed(1)),
    estimatedSD: Number(sd.toFixed(1)),
    zScore: rawZ.toFixed(4),
    rawZ,
    grade: determineGrade(mark),
    percentile,
    difficulty: benchmark.difficulty,
    stream: benchmark.stream,
  };
}

export function calculateOverallZScore(inputs: SubjectInput[]): ZScoreCalculationResult {
  // Ensure we process 3 subjects
  const paddedInputs: SubjectInput[] = [
    inputs[0] || { name: 'Subject 1', mark: 0 },
    inputs[1] || { name: 'Subject 2', mark: 0 },
    inputs[2] || { name: 'Subject 3', mark: 0 },
  ];

  const estimatedData: EstimatedSubjectData[] = paddedInputs.map(input => calculateSubjectZScore(input));

  // Final Z-Score is the simple average of the 3 individual Z-Scores
  const sumRawZ = estimatedData.reduce((acc, curr) => acc + curr.rawZ, 0);
  const finalZRaw = sumRawZ / 3;
  const finalZScore = finalZRaw.toFixed(4);
  const percentile = Math.round(standardNormalCDF(finalZRaw) * 1000) / 10;

  // Determine performance tier
  let performanceTier: ZScoreCalculationResult['performanceTier'] = 'Building Foundation';
  if (finalZRaw >= 2.0) {
    performanceTier = 'Exceptional (Island Top)';
  } else if (finalZRaw >= 1.6) {
    performanceTier = 'Merit / High Potential';
  } else if (finalZRaw >= 1.2) {
    performanceTier = 'Competitive Standing';
  } else if (finalZRaw >= 0.7) {
    performanceTier = 'Moderate Standing';
  }

  // Determine related study areas based on subjects
  const subjectNames = estimatedData.map(d => d.subject.toLowerCase());
  const streamsSet = new Set<string>();

  const isMaths = subjectNames.some(s => s.includes('math') || s.includes('mathematics'));
  const isBio = subjectNames.some(s => s.includes('bio') || s.includes('biology'));
  const isChem = subjectNames.some(s => s.includes('chem'));
  const isPhys = subjectNames.some(s => s.includes('phys'));
  const isCommerce = subjectNames.some(s => s.includes('account') || s.includes('business') || s.includes('econ'));
  const isTech = subjectNames.some(s => s.includes('tech') || s.includes('sft') || s.includes('et') || s.includes('bst'));
  const isArts = subjectNames.some(
    s =>
      s.includes('sinhala') ||
      s.includes('tamil') ||
      s.includes('logic') ||
      s.includes('political') ||
      s.includes('history') ||
      s.includes('geography')
  );

  if (isMaths && isPhys) {
    streamsSet.add('Physical Science');
    streamsSet.add('Computer Science & Software Engineering');
    streamsSet.add('Engineering & Technology');
    streamsSet.add('Quantity Surveying & Architecture');
  }

  if (isBio && isChem) {
    streamsSet.add('Biological Science');
    streamsSet.add('Medicine, Dental & Allied Health Sciences');
    streamsSet.add('Molecular Biology & Biotechnology');
    streamsSet.add('Agricultural & Food Sciences');
  }

  if (isCommerce) {
    streamsSet.add('Commerce & Financial Management');
    streamsSet.add('Business Administration & Marketing');
    streamsSet.add('Business Information Systems (BIS)');
  }

  if (isTech) {
    streamsSet.add('Engineering Technology (BET)');
    streamsSet.add('Biosystems Technology (BBST)');
    streamsSet.add('Information & Communication Technology (BICT)');
  }

  if (isArts) {
    streamsSet.add('Arts & Humanities');
    streamsSet.add('Law (LL.B)');
    streamsSet.add('Mass Communication & Journalism');
  }

  streamsSet.add('Information Technology (IT & Computing)');
  streamsSet.add('Management & Entrepreneurship');

  const eligibleStreams = Array.from(streamsSet);

  // Generate helpful, non-alarming statistical summary
  let advice = '';
  if (finalZRaw >= 1.8) {
    advice = `Estimated Z-Score of ${finalZScore} (around the top ${Math.max(0.1, 100 - percentile).toFixed(1)}% on historical benchmarks). Actual official Z-scores vary each year based on national exam averages.`;
  } else if (finalZRaw >= 1.4) {
    advice = `Estimated Z-Score of ${finalZScore} (around the top ${Math.max(0.1, 100 - percentile).toFixed(1)}% on historical benchmarks). Remember that official marks and national distributions can shift when final results are released.`;
  } else if (finalZRaw >= 1.0) {
    advice = `Estimated Z-Score of ${finalZScore} based on historical sample averages. Because real exam difficulty and national means change every year, your official score may differ.`;
  } else if (finalZRaw >= 0.5) {
    advice = `Estimated Z-Score of ${finalZScore} using general benchmark data. Do not worry if this looks lower than expected—official national means, standard deviations, and final marks can change significantly.`;
  } else {
    advice = `Estimated Z-Score of ${finalZScore} using sample averages. Please treat this strictly as a rough statistical practice estimate—actual exam marks and official Z-scores can change.`;
  }

  const sortedByZ = [...estimatedData].sort((a, b) => b.rawZ - a.rawZ);
  const strongest = sortedByZ[0];
  const weakest = sortedByZ[sortedByZ.length - 1];

  const strengths = [
    `Highest estimated Z-score in ${strongest.subject} (Z: ${strongest.zScore}, Grade ${strongest.grade}).`,
  ];
  const weaknesses = [
    `Lowest estimated Z-score in ${weakest.subject} (Z: ${weakest.zScore}, Grade ${weakest.grade}).`,
  ];

  return {
    estimatedData,
    finalZScore,
    finalZRaw,
    percentile,
    performanceTier,
    eligibleStreams,
    advice,
    detailedAnalysis: {
      strengths,
      weaknesses,
      revisionStrategy: `Focusing extra practice on ${weakest.subject} can help lift your overall average Z-score.`,
      higherEducationPathways: eligibleStreams.slice(0, 5),
    },
  };
}
