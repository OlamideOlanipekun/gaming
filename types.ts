export interface Game {
  id: string;
  title: string;
  price: number;
  discountPrice?: number;
  description: string;
  coverImage: string;
  platform: 'PC' | 'PS5' | 'Xbox' | 'Mobile';
  genre: string;
  rating: number;
  stock: number;
  releaseDate: string;
  isNew?: boolean;
  isTrending?: boolean;
}

export interface CartItem extends Game {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  avatar?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  date: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
}

export enum SortOption {
  NEWEST = 'NEWEST',
  PRICE_LOW = 'PRICE_LOW',
  PRICE_HIGH = 'PRICE_HIGH',
  RATING = 'RATING'
}