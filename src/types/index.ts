export interface QuestionOption {
  label: string;
  text: string;
  score: number;
}

export interface Question {
  id: number;
  moduleId: number;
  moduleName: string;
  moduleShortName: string;
  text: string;
  options: QuestionOption[];
}

export interface Role {
  id: number;
  key: string;
  name: string;
}

export interface Pattern {
  id: number;
  key: string;
  name: string;
  isDanger: boolean;
}

export type Answers = number[];

export type WheelRing = [boolean, boolean, boolean];

export interface WheelData {
  segments: WheelRing[];
}

export interface TestResult {
  answers: Answers;
  roleKey: string;
  patternKey: string;
  wheelData: WheelRing[];
  weakestModules: number[];
}

export interface ResponseRow {
  id: string;
  answers: number[];
  role_key: string;
  pattern_key: string;
  wheel_data: WheelRing[];
  weakest_modules: number[];
  utm_source: string | null;
  created_at: string;
}

export interface LeadRow {
  id: string;
  email: string;
  name: string;
  response_id: string | null;
  utm_source: string | null;
  created_at: string;
}
