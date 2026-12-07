export interface TrackerUser {
  id: string
  name: string
  age: number
  createdAt: string
}

export interface HealthReport {
  id: string
  userId: string | null
  testType: string
  testDate: string
  value: number | null
  unit: string | null
  normalRangeMin: number | null
  normalRangeMax: number | null
  notes: string | null
  createdAt: string
  updatedAt: string
}

export interface CreateReportInput {
  userId?: string
  testType: string
  testDate: string
  value?: number | null
  unit?: string | null
  normalRangeMin?: number | null
  normalRangeMax?: number | null
  notes?: string | null
}

export type TestGroupTone =
  | 'rose'
  | 'amber'
  | 'yellow'
  | 'emerald'
  | 'cyan'
  | 'violet'
  | 'pink'
  | 'blue'
  | 'orange'

export const TEST_TYPE_GROUPS: { label: string; short: string; tone: TestGroupTone; tests: string[] }[] = [
  {
    label: 'Complete blood count',
    short: 'CBC',
    tone: 'rose',
    tests: [
      'Hemoglobin',
      'Red Blood Cell Count',
      'Hematocrit (PCV)',
      'MCV',
      'MCH',
      'MCHC',
      'White Blood Cell Count',
      'Neutrophils',
      'Lymphocytes',
      'Monocytes',
      'Eosinophils',
      'Basophils',
      'Platelet Count',
      'ESR',
    ],
  },
  {
    label: 'Blood sugar',
    short: 'Sugar',
    tone: 'amber',
    tests: [
      'Blood Sugar (Glucose)',
      'Fasting Blood Glucose',
      'Post-meal Glucose',
      'HbA1c',
    ],
  },
  {
    label: 'Lipid profile',
    short: 'Lipids',
    tone: 'yellow',
    tests: [
      'Cholesterol',
      'Total Cholesterol',
      'HDL',
      'LDL',
      'VLDL',
      'Triglycerides',
      'Total Cholesterol / HDL Ratio',
    ],
  },
  {
    label: 'Liver function',
    short: 'Liver',
    tone: 'emerald',
    tests: [
      'Total Bilirubin',
      'Direct Bilirubin',
      'Indirect Bilirubin',
      'SGOT (AST)',
      'SGPT (ALT)',
      'Alkaline Phosphatase (ALP)',
      'Total Protein',
      'Albumin',
      'Globulin',
      'Albumin / Globulin Ratio',
      'GGT',
    ],
  },
  {
    label: 'Kidney function',
    short: 'Kidney',
    tone: 'cyan',
    tests: [
      'Creatinine',
      'Blood Urea',
      'BUN',
      'Uric Acid',
      'eGFR',
      'Sodium',
      'Potassium',
      'Chloride',
    ],
  },
  {
    label: 'Thyroid',
    short: 'Thyroid',
    tone: 'violet',
    tests: ['Thyroid (TSH)', 'T3', 'T4', 'Free T3', 'Free T4'],
  },
  {
    label: 'Vitamins and minerals',
    short: 'Vitamins',
    tone: 'pink',
    tests: ['Vitamin D', 'Vitamin B12', 'Iron', 'Ferritin', 'TIBC', 'Calcium'],
  },
  {
    label: 'Urine routine',
    short: 'Urine',
    tone: 'blue',
    tests: [
      'Urine Color',
      'Urine Appearance',
      'Urine pH',
      'Urine Specific Gravity',
      'Urine Protein',
      'Urine Glucose',
      'Urine Ketones',
      'Urine Blood',
      'Urine RBC',
      'Urine WBC',
      'Urine Epithelial Cells',
      'Urine Casts',
    ],
  },
  {
    label: 'Vitals and other',
    short: 'Vitals',
    tone: 'orange',
    tests: [
      'Blood Pressure',
      'Pulse',
      'Height',
      'Weight',
      'BMI',
      'ECG',
      'Chest X-ray',
      'Ultrasound Abdomen',
      'CRP',
      'HBsAg',
      'HIV',
      'HCV',
    ],
  },
]

// Typical adult reference ranges. Labs differ by method, age, and sex.
export const DEFAULT_NORMAL_RANGES: Record<string, { min: number; max: number; unit: string }> = {
  Hemoglobin: { min: 12, max: 17.5, unit: 'g/dL' },
  'Red Blood Cell Count': { min: 4.5, max: 5.5, unit: 'million/µL' },
  'Hematocrit (PCV)': { min: 36, max: 50, unit: '%' },
  MCV: { min: 80, max: 100, unit: 'fL' },
  MCH: { min: 27, max: 33, unit: 'pg' },
  MCHC: { min: 32, max: 36, unit: 'g/dL' },
  'White Blood Cell Count': { min: 4000, max: 11000, unit: '/µL' },
  Neutrophils: { min: 40, max: 80, unit: '%' },
  Lymphocytes: { min: 20, max: 40, unit: '%' },
  Monocytes: { min: 2, max: 10, unit: '%' },
  Eosinophils: { min: 1, max: 6, unit: '%' },
  Basophils: { min: 0, max: 2, unit: '%' },
  'Platelet Count': { min: 150000, max: 450000, unit: '/µL' },
  ESR: { min: 0, max: 20, unit: 'mm/hr' },
  'Blood Sugar (Glucose)': { min: 70, max: 100, unit: 'mg/dL' },
  'Fasting Blood Glucose': { min: 70, max: 99, unit: 'mg/dL' },
  'Post-meal Glucose': { min: 70, max: 140, unit: 'mg/dL' },
  HbA1c: { min: 4, max: 5.6, unit: '%' },
  Cholesterol: { min: 0, max: 200, unit: 'mg/dL' },
  'Total Cholesterol': { min: 0, max: 200, unit: 'mg/dL' },
  HDL: { min: 40, max: 100, unit: 'mg/dL' },
  LDL: { min: 0, max: 100, unit: 'mg/dL' },
  VLDL: { min: 5, max: 40, unit: 'mg/dL' },
  Triglycerides: { min: 0, max: 150, unit: 'mg/dL' },
  'Total Cholesterol / HDL Ratio': { min: 0, max: 5, unit: 'ratio' },
  'Total Bilirubin': { min: 0.1, max: 1.2, unit: 'mg/dL' },
  'Direct Bilirubin': { min: 0, max: 0.3, unit: 'mg/dL' },
  'Indirect Bilirubin': { min: 0.2, max: 0.8, unit: 'mg/dL' },
  'SGOT (AST)': { min: 0, max: 40, unit: 'U/L' },
  'SGPT (ALT)': { min: 0, max: 40, unit: 'U/L' },
  'Alkaline Phosphatase (ALP)': { min: 40, max: 150, unit: 'U/L' },
  'Total Protein': { min: 6, max: 8.3, unit: 'g/dL' },
  Albumin: { min: 3.5, max: 5, unit: 'g/dL' },
  Globulin: { min: 2, max: 3.5, unit: 'g/dL' },
  'Albumin / Globulin Ratio': { min: 1, max: 2.5, unit: 'ratio' },
  GGT: { min: 0, max: 55, unit: 'U/L' },
  Creatinine: { min: 0.6, max: 1.2, unit: 'mg/dL' },
  'Blood Urea': { min: 15, max: 40, unit: 'mg/dL' },
  BUN: { min: 7, max: 20, unit: 'mg/dL' },
  'Uric Acid': { min: 2.5, max: 7.2, unit: 'mg/dL' },
  eGFR: { min: 90, max: 120, unit: 'mL/min/1.73m²' },
  Sodium: { min: 135, max: 145, unit: 'mEq/L' },
  Potassium: { min: 3.5, max: 5.1, unit: 'mEq/L' },
  Chloride: { min: 98, max: 107, unit: 'mEq/L' },
  'Thyroid (TSH)': { min: 0.4, max: 4, unit: 'mIU/L' },
  T3: { min: 80, max: 200, unit: 'ng/dL' },
  T4: { min: 5, max: 12, unit: 'µg/dL' },
  'Free T3': { min: 2.3, max: 4.2, unit: 'pg/mL' },
  'Free T4': { min: 0.8, max: 1.8, unit: 'ng/dL' },
  'Vitamin D': { min: 30, max: 100, unit: 'ng/mL' },
  'Vitamin B12': { min: 200, max: 900, unit: 'pg/mL' },
  Iron: { min: 60, max: 170, unit: 'μg/dL' },
  Ferritin: { min: 15, max: 400, unit: 'ng/mL' },
  TIBC: { min: 250, max: 450, unit: 'μg/dL' },
  Calcium: { min: 8.5, max: 10.5, unit: 'mg/dL' },
  'Urine pH': { min: 4.5, max: 8, unit: 'pH' },
  'Urine Specific Gravity': { min: 1.005, max: 1.03, unit: '' },
  'Urine RBC': { min: 0, max: 2, unit: '/hpf' },
  'Urine WBC': { min: 0, max: 5, unit: '/hpf' },
  'Urine Epithelial Cells': { min: 0, max: 5, unit: '/hpf' },
  Pulse: { min: 60, max: 100, unit: 'bpm' },
  BMI: { min: 18.5, max: 24.9, unit: 'kg/m²' },
  CRP: { min: 0, max: 5, unit: 'mg/L' },
}

export const EXTRA_DEFAULT_UNITS: Record<string, string> = {
  'Blood Pressure': 'mmHg',
  Height: 'cm',
  Weight: 'kg',
}

export const UNIT_OPTIONS = [
  'mg/dL',
  'g/dL',
  'μg/dL',
  'µg/dL',
  'ng/mL',
  'ng/dL',
  'pg/mL',
  'pg',
  'mmol/L',
  'mEq/L',
  'U/L',
  'mIU/L',
  '%',
  '/µL',
  'million/µL',
  '/hpf',
  'mm/hr',
  'fL',
  'ratio',
  'pH',
  'bpm',
  'mmHg',
  'cm',
  'kg',
  'kg/m²',
  'mL/min/1.73m²',
  'mg/L',
]

