export type Company = {
  id: string;
  name: string;
  website: string;
  industry: string;
  location: string;
  stage: "Pre-Seed" | "Seed" | "Series A" | "Series B";
  employees: number;
  founded: number;
  description: string;
  thesisTags: string[];
};

export type EnrichmentResult = {
  summary: string;
  bullets: string[];
  keywords: string[];
  signals: string[];
  sources: Array<{ url: string; timestamp: string }>;
};
