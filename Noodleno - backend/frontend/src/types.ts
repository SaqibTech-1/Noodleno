export type Page = 'home' | 'about' | 'menu' | 'gallery' | 'contact';

export type MenuCategory = 
  | 'all' 
  | 'starters' 
  | 'main-course'
  | 'soups'
  | 'noodles'
  | 'rice';

export interface MenuItem {
  id: string;
  name: string;
  chineseName?: string;
  category: MenuCategory;
  price: number;
  description: string;
  fullStory?: string;
  image: string;
  isSignature?: boolean;
  isWinterOnly?: boolean;
  spiceLevel: 0 | 1 | 2 | 3; // 0: None, 1: Mild, 2: Medium, 3: High
  dietary?: ('vegetarian' | 'gluten-free' | 'chef-special' | 'contains-nuts' | 'seafood')[];
  ingredients?: string[];
  calories?: number;
  prepTimeMinutes?: number;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  noodleType?: string;
  spiceLevelOverride?: number;
  specialInstructions?: string;
}

export interface Review {
  id: string;
  author: string;
  role?: string;
  rating: number;
  date: string;
  comment: string;
  dishRecommended?: string;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'food' | 'interior' | 'kitchen' | 'experience';
  image: string;
  subtitle?: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  achievement?: string;
}
