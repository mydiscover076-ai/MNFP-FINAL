
export enum View {
  LOGIN = 'LOGIN',
  MAIN = 'MAIN'
}

export enum Tab {
  HOME = 'HOME',
  SHOP = 'SHOP',
  CHAT = 'CHAT',
  PROFILE = 'PROFILE'
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: string;
}

export interface UserStats {
  rank: string;
  points: number;
  coursesCompleted: number;
  businessScore: number;
}
