export interface FloorPlan {
  id: string;
  name: string;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  type: "Bungalow" | "Storey" | "Starter";
  estimatedCostMinUGX: number;
  estimatedCostMaxUGX: number;
  foundation: string;
  image: string;
  floorPlanImage: string;
  description: string;
  features: string[];
  dimensions: string; // e.g., "12m x 8m"
  recommendedPlotSize: string; // e.g., "50ft x 100ft"
}

export interface BlogArticle {
  id: string;
  title: string;
  summary: string;
  category: "Cost Saving" | "Engineering" | "Materials" | "Education";
  readTime: string;
  publishedDate: string;
  content: string;
  sections: { heading?: string; paragraphs: string[] }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  district: string;
  text: string;
  projectSubmitted: string;
  rating: number;
}

export interface EstimationResult {
  estimatedCostMin: number;
  estimatedCostMax: number;
  cementBags: number;
  bricks: number;
  sandTrips: number;
  ironSheets: number;
  rebarTons: number;
  consultantAdvice: string;
}
