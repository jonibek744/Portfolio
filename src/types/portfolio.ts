export type Language = 'uz' | 'en';
export type Theme = 'light' | 'dark';

export type SkillId =
  | 'html'
  | 'css'
  | 'javascript'
  | 'bootstrap'
  | 'cpp'
  | 'csharp';

export type ProjectCategory = 'all' | 'web' | 'bot';

export interface BilingualText {
  uz: string;
  en: string;
}

export interface ProjectMetric {
  label: BilingualText;
  value: string;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  featured?: boolean;
  year: string;
  title: BilingualText;
  subtitle: BilingualText;
  summary: BilingualText;
  architecture: BilingualText;
  stack: string[];
  image: string;
  imageAlt: BilingualText;
  metrics: ProjectMetric[];
  codeLanguage: string;
  codeSnippet: string;
  repoUrl?: string;
  liveUrl?: string;
}
