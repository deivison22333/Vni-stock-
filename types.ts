
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  items: string[];
  status: 'available' | 'sold_out';
  imageUrl: string;
  videoUrl?: string; // Campo opcional para vídeo em loop
  rating: number;
  reviewsCount: number;
}

export type ViewState = 'store' | 'product-detail' | 'admin-login' | 'admin-dashboard';

export interface AuthState {
  isLoggedIn: boolean;
}
