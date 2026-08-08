// 1. Yahan type/interface define karein
export interface MenuItem {
  id: string;
  name: string;
  chineseName?: string;
  category: string;
  price: number;
  description: string;
  image: string;
  isSignature?: boolean;
  spiceLevel?: number;
  dietary?: string[];
}

// 2. Phir us type ko array ke sath use karein
export const menuSeedData: MenuItem[] = [
  // --- STARTER ---
  {
    id: 'chicken-strips',
    name: 'Chicken Strips',
    chineseName: '鸡条',
    category: 'starters',
    price: 600,
    description: 'Crispy golden fried chicken strips.',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    spiceLevel: 1,
  },
  {
    id: 'dynamite-chicken',
    name: 'Dynamite Chicken',
    chineseName: '爆 dynamite 鸡',
    category: 'starters',
    price: 600,
    description: 'Crispy golden chicken bites tossed in a creamy, explosive spicy glaze.',
    image: 'https://i.ytimg.com/vi/65lhYXpwRdQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLA-TPglfU_H9zIRfNr2u4D3wXNTbw',
    isSignature: true,
    spiceLevel: 2,
  },

  // --- SOUPS ---
  {
    id: 'corn-soup',
    name: 'Corn Soup',
    chineseName: '玉米汤',
    category: 'soups',
    price: 200,
    description: 'Creamy golden sweet corn simmered into a velvety, comforting classic.',
    image: 'https://www.yummyfoodrecipes.com/resources/picture/org/Sweet-Corn-soup.jpg',
    isSignature: false,
    spiceLevel: 0,
  },
  {
    id: 'vegetable-soup',
    name: 'Vegitable Soup',
    chineseName: '蔬菜汤',
    category: 'soups',
    price: 250,
    description: 'A comforting, clear broth loaded with fresh seasonal garden vegetables.',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    spiceLevel: 0,
  },
  {
    id: 'hot-n-sour-soup',
    name: 'Hot & Sour Soup',
    chineseName: '酸辣汤',
    category: 'soups',
    price: 350,
    description: 'A fiery, tangy broth packed with bold Asian spices and rich textures.',
    image: 'https://www.chilitochoc.com/wp-content/uploads/2021/01/chinese-hot-and-sour-soup-sq.jpg',
    isSignature: true,
    spiceLevel: 2,
  },

  // --- NOODLES ---
  {
    id: 'chicken-chowmein',
    name: 'Chicken Chowmein',
    chineseName: '鸡肉炒面',
    category: 'noodles',
    price: 500,
    description: 'Classic street-style wok-tossed noodles packed with smoky wok-hei and tender chicken.',
    image: 'https://shwetainthekitchen.com/wp-content/uploads/2023/03/vegetable-noodles.jpg',
    isSignature: true,
    spiceLevel: 1,
  },
  {
    id: 'vegetable-chowmein',
    name: 'Vegitable chowmein',
    chineseName: '蔬菜炒面',
    category: 'noodles',
    price: 400,
    description: 'Silky noodles tossed over high flames with a vibrant rainbow of crisp, seasoned garden vegetables.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH39HH355X66HvjyAWsGkKpiteECh_yN36hw&s',
    isSignature: false,
    spiceLevel: 1,
  },
  {
    id: 'noodleno-special',
    name: 'Noodleno Special',
    chineseName: '特色炒面',
    category: 'noodles',
    price: 700,
    description: 'Our premium house-special noodles loaded with a decadent medley of meats and secret house sauces.',
    image: 'https://iheartumami.com/wp-content/uploads/2024/02/House-special-chow-mein-recipe.jpg',
    isSignature: true,
    spiceLevel: 1,
  },

  // --- MAIN COURSE (WITH RICE & RICE ITEMS) ---
  {
    id: 'chicken-manchurian',
    name: 'Chicken Manchurian',
    chineseName: '满洲鸡',
    category: 'main-course',
    price: 650,
    description: 'Succulent chicken pieces bathed in a deeply complex, tangy Manchurian glaze.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJSTFk6lnhBZh05OqwHyuyjjzhrL6321XVUw&s',
    isSignature: true,
    spiceLevel: 1,
  },
  {
    id: 'chicken-shashlik',
    name: 'Chicken Shashlik',
    chineseName: '沙什利克鸡',
    category: 'main-course',
    price: 600,
    description: 'Flame-kissed chicken and crisp garden vegetables draped in a rich, sweet, and tangy oriental sauce.',
    image: 'https://hamariweb.com/recipes/images/recipeimages/7077.jpg',
    isSignature: false,
    spiceLevel: 1,
  },
  {
    id: 'chicken-chilli-dry',
    name: 'Chicken Chilli Dry',
    chineseName: '干辣椒鸡',
    category: 'main-course',
    price: 600,
    description: 'Intense wok-seared chicken tossed with fresh scallions and fiery chilies for a dry, smoky finish.',
    image: 'https://static.tossdown.com/images/985b5b0e-8089-42db-8734-f46d7fec9407.webp',
    isSignature: false,
    spiceLevel: 3,
  },
  {
    id: 'singaporean-rice',
    name: 'Singaporean rice',
    chineseName: '新加坡饭',
    category: 'main-course',
    price: 600,
    description: 'A luxurious multi-layered masterpiece of fragrant rice, stir-fried noodles, and a rich, creamy spiced sauce.',
    image: 'https://www.flourandspiceblog.com/wp-content/uploads/2020/12/IMG_9839.jpg',
    isSignature: true,
    spiceLevel: 1,
  },
  {
    id: 'kung-pao-chicken-with-rice',
    name: 'Kung pao chicken with rice',
    chineseName: '宫保鸡丁配饭',
    category: 'main-course',
    price: 650,
    description: 'A classic Sichuan sensation balancing sweet, savory, and spicy notes with a crunch of roasted peanuts, served with rice.',
    image: 'https://www.closetcooking.com/wp-content/uploads/2012/01/Kung-Pao-Chicken-1200-0859.jpg',
    isSignature: false,
    spiceLevel: 2,
  },
  {
    id: 'chicken-fried-rice',
    name: 'chicken fried rice',
    chineseName: '鸡肉炒饭',
    category: 'main-course',
    price: 350,
    description: 'Wok-tossed jasmine rice infused with smoky wok-hei, tender chicken, and crisp garden greens.',
    image: 'https://therecipecritic.com/wp-content/uploads/2025/05/chicken-fried-rice-4.jpg',
    isSignature: false,
    spiceLevel: 0,
  },
  {
    id: 'egg-frid-rice',
    name: 'Egg frid rice',
    chineseName: '鸡蛋炒饭',
    category: 'main-course',
    price: 300,
    description: 'Classic comforting rice tossed with delicate golden egg ribbons and subtle aromatic spices.',
    image: 'https://data.thefeedfeed.com/static/2020/04/16/15870736275e98d25b874a7.jpg',
    isSignature: false,
    spiceLevel: 0,
  },
  {
    id: 'vegitabale-fried-rice',
    name: 'Vegitabale fried rice',
    chineseName: '蔬菜炒饭',
    category: 'main-course',
    price: 250,
    description: 'A vibrant, fragrant melody of garden-fresh vegetables and perfectly fluffed wok-seared rice.',
    image: 'https://images.getrecipekit.com/20220904015448-veg-20fried-20rice.png?aspect_ratio=16:9&quality=90&',
    isSignature: false,
    spiceLevel: 0,
  },
  {
    id: 'special-fried-rice',
    name: 'Special fried rice',
    chineseName: '特色炒饭',
    category: 'main-course',
    price: 400,
    description: 'Premium chef-special fried rice loaded with mixed meats and special seasonings.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNOQN0dO3xiDkrPGNLJs9_uLVfY1k0wf5MbA&s',
    isSignature: false,
    spiceLevel: 0,
  }
];

export const MENU_ITEMS = menuSeedData;