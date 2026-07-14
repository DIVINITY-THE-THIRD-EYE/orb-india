export interface Plan {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  tag: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: "Reel" | "Graphic" | "Campaign" | "Identity";
  imageUrl: string;
  likes: number;
  engagement: string;
}
