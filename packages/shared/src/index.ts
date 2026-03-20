export type Role = 'USER' | 'ADMIN';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  credibilityScore: number;
  role: Role;
  createdAt: string;
}

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  zone: 'Plateau' | 'Almadies' | 'Point E' | 'Ngor' | 'Fann';
  address: string;
  phone?: string;
  website?: string;
  rating: number;
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  verified: boolean;
  tags: string[];
  images: string[];
  aiSummary?: string;
}

export interface Review {
  id: string;
  content: string;
  rating: number;
  verified: boolean;
  userId: string;
  restaurantId: string;
  user?: User;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
