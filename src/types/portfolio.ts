export type Project = {
  name: string;
  eyebrow: string;
  description: string;
  detail: string;
  accent: "blue" | "orange" | "mint" | "purple" | "navy";
  label: string;
  href?: string;
  cta?: string;
  previewUrl?: string;
  imageUrl?: string;
  featured?: boolean;
};

export type Experience = {
  period: string;
  title: string;
  company: string;
  description: string;
  highlights?: string[];
};
