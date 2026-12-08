import { StreamPreset } from '../types';

export const STREAM_PRESETS: StreamPreset[] = [
  {
    id: 'maths',
    name: 'Physical Science (Maths)',
    description: 'Combined Maths, Physics, Chemistry (Sample marks)',
    iconName: 'Calculator',
    subjects: [
      { name: 'Combined Mathematics', mark: 75 },
      { name: 'Physics', mark: 70 },
      { name: 'Chemistry', mark: 68 },
    ],
  },
  {
    id: 'maths_ict',
    name: 'Physical Science (with ICT)',
    description: 'Combined Maths, Physics, ICT (Sample marks)',
    iconName: 'Cpu',
    subjects: [
      { name: 'Combined Mathematics', mark: 78 },
      { name: 'Physics', mark: 72 },
      { name: 'Information & Communication Technology (ICT)', mark: 85 },
    ],
  },
  {
    id: 'bio',
    name: 'Biological Science (Bio)',
    description: 'Biology, Chemistry, Physics (Sample marks)',
    iconName: 'Dna',
    subjects: [
      { name: 'Biology', mark: 78 },
      { name: 'Chemistry', mark: 74 },
      { name: 'Physics', mark: 70 },
    ],
  },
  {
    id: 'bio_agri',
    name: 'Biological Science (with Agri)',
    description: 'Biology, Chemistry, Agricultural Science (Sample marks)',
    iconName: 'Sprout',
    subjects: [
      { name: 'Biology', mark: 75 },
      { name: 'Chemistry', mark: 70 },
      { name: 'Agricultural Science', mark: 80 },
    ],
  },
  {
    id: 'commerce',
    name: 'Commerce Stream',
    description: 'Accounting, Business Studies, Economics (Sample marks)',
    iconName: 'TrendingUp',
    subjects: [
      { name: 'Accounting', mark: 80 },
      { name: 'Business Studies', mark: 82 },
      { name: 'Economics', mark: 76 },
    ],
  },
  {
    id: 'arts',
    name: 'Arts & Humanities',
    description: 'Sinhala, Political Science, Logic (Sample marks)',
    iconName: 'BookOpen',
    subjects: [
      { name: 'Sinhala', mark: 78 },
      { name: 'Political Science', mark: 75 },
      { name: 'Logic & Scientific Method', mark: 72 },
    ],
  },
  {
    id: 'tech_et',
    name: 'Engineering Technology',
    description: 'Engineering Tech, Science for Tech, ICT (Sample marks)',
    iconName: 'Wrench',
    subjects: [
      { name: 'Engineering Technology (ET)', mark: 76 },
      { name: 'Science for Technology (SFT)', mark: 72 },
      { name: 'Information & Communication Technology (ICT)', mark: 82 },
    ],
  },
  {
    id: 'tech_bst',
    name: 'Bio Systems Technology',
    description: 'Biosystems Tech, Science for Tech, Agricultural Science (Sample marks)',
    iconName: 'Leaf',
    subjects: [
      { name: 'Biosystems Technology (BST)', mark: 74 },
      { name: 'Science for Technology (SFT)', mark: 70 },
      { name: 'Agricultural Science', mark: 78 },
    ],
  },
];
