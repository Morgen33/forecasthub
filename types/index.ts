export interface Market {
  id: string;
  title: string;
  description: string;
  category: string;
  subcategory?: string;
  outcomes: Outcome[];
  endDate: Date;
  imageUrl?: string;
  volume: number;
  liquidity: number;
  createdAt: Date;
  createdBy: string;
  status: 'active' | 'resolved' | 'closed';
  resolution?: string;
}

export interface Outcome {
  id: string;
  name: string;
  probability: number; // 0-100
  price: number; // 0-1
  volume: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  subcategories?: string[];
}

export interface Position {
  id: string;
  marketId: string;
  outcomeId: string;
  shares: number;
  averagePrice: number;
  currentValue: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  balance: number;
  totalProfit: number;
  positions: Position[];
}

