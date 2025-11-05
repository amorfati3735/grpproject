export type BulletPoint = string | { heading: string; points: string[] };

export interface DemoData {
  readings: { label: string, temp: number; dew: number; humidity: number }[];
  outputAnalysis: string[];
  result: string;
}

export interface FlowchartStep {
  label: string;
  description: string;
}

export interface SlideContent {
  id: number;
  sectionId?: string;
  type: 'title' | 'agenda' | 'content' | 'code' | 'demo' | 'conclusion' | 'flowchart';
  title: string;
  subtitle?: string;
  presenters?: string[];
  supervisor?: string;
  imageUrl?: string;
  intro?: string;
  bulletPoints?: BulletPoint[];
  code?: string;
  codeLanguage?: string;
  codeDescription?: string;
  demo?: DemoData;
  flowchart?: FlowchartStep[];
}
