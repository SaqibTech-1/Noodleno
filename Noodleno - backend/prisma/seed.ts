import { PrismaClient } from "@prisma/client";
import { PrismaMssql } from "@prisma/adapter-mssql";

const connectionString = process.env.DATABASE_URL || "sqlserver://FAWAD-KHAN\\SQLEXPRESS;database=Noodleno_db;user=sa;password=YourPassword123;encrypt=false;trustServerCertificate=true";

const adapter = new PrismaMssql(connectionString);

const prisma = new PrismaClient({
  adapter,
});

const categories = [
  { name: "Starters", slug: "starters" },
  { name: "Soups", slug: "soups" },
  { name: "Noodles", slug: "noodles" },
  { name: "Main Course", slug: "main-course" },
];

const products = [
  {
    name: "Chicken Strips",
    slug: "chicken-strips",
    description: "Crispy golden fried chicken strips.",
    price: 600,
    image:
      "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80",
    categorySlug: "starters",
    chineseName: "鸡条",
    spiceLevel: 1,
    featured: false,
    isSignature: false,
    fullStory: "Crispy golden fried chicken strips.",
    ingredients: ["Chicken", "Crispy Coating"],
    calories: 420,
    prepTimeMinutes: 12,
  },
  {
    name: "Dynamite Chicken",
    slug: "dynamite-chicken",
    description:
      "Crispy golden chicken bites tossed in a creamy, explosive spicy glaze.",
    price: 600,
    image:
      "https://i.ytimg.com/vi/65lhYXpwRdQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLA-TPglfU_H9zIRfNr2u4D3wXNTbw",
    categorySlug: "starters",
    chineseName: "爆 dynamite 鸡",
    spiceLevel: 2,
    featured: true,
    isSignature: true,
    fullStory:
      "Crispy golden chicken bites tossed in a creamy, explosive spicy glaze.",
    ingredients: ["Chicken", "Dynamite Sauce", "Spices"],
    calories: 450,
    prepTimeMinutes: 15,
  },
  {
    name: "Corn Soup",
    slug: "corn-soup",
    description:
      "Creamy golden sweet corn simmered into a velvety, comforting classic.",
    price: 200,
    image:
      "https://www.yummyfoodrecipes.com/resources/picture/org/Sweet-Corn-soup.jpg",
    categorySlug: "soups",
    chineseName: "玉米汤",
    spiceLevel: 0,
    featured: false,
    isSignature: false,
    isWinterOnly: true,
    fullStory:
      "Creamy golden sweet corn simmered into a velvety, comforting classic.",
    dietary: ["vegetarian"],
    ingredients: ["Sweet Corn", "Butter", "White Pepper"],
    calories: 180,
    prepTimeMinutes: 10,
  },
  {
    name: "Vegitable Soup",
    slug: "vegetable-soup",
    description:
      "A comforting, clear broth loaded with fresh seasonal garden vegetables.",
    price: 250,
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
    categorySlug: "soups",
    chineseName: "蔬菜汤",
    spiceLevel: 0,
    featured: false,
    isSignature: false,
    isWinterOnly: true,
    fullStory:
      "A comforting, clear broth loaded with fresh seasonal garden vegetables.",
    dietary: ["vegetarian"],
    ingredients: ["Mixed Vegetables", "Clear Broth"],
    calories: 130,
    prepTimeMinutes: 10,
  },
  {
    name: "Hot & Sour Soup",
    slug: "hot-n-sour-soup",
    description:
      "A fiery, tangy broth packed with bold Asian spices and rich textures.",
    price: 350,
    image:
      "https://www.chilitochoc.com/wp-content/uploads/2021/01/chinese-hot-and-sour-soup-sq.jpg",
    categorySlug: "soups",
    chineseName: "酸辣汤",
    spiceLevel: 2,
    featured: true,
    isSignature: true,
    isWinterOnly: true,
    fullStory:
      "A fiery, tangy broth packed with bold Asian spices and rich textures.",
    dietary: ["vegetarian", "gluten-free"],
    ingredients: ["Silken Tofu", "Mushrooms", "Bamboo Shoots", "Vinegar"],
    calories: 150,
    prepTimeMinutes: 10,
  },
  {
    name: "Chicken Chowmein",
    slug: "chicken-chowmein",
    description:
      "Classic street-style wok-tossed noodles packed with smoky wok-hei and tender chicken.",
    price: 500,
    image:
      "https://shwetainthekitchen.com/wp-content/uploads/2023/03/vegetable-noodles.jpg",
    categorySlug: "noodles",
    chineseName: "鸡肉炒面",
    spiceLevel: 1,
    featured: true,
    isSignature: true,
    fullStory:
      "Classic street-style wok-tossed noodles packed with smoky wok-hei and tender chicken.",
    ingredients: ["Noodles", "Chicken", "Vegetables", "Wok Sauce"],
    calories: 520,
    prepTimeMinutes: 12,
  },
  {
    name: "Vegitable chowmein",
    slug: "vegetable-chowmein",
    description:
      "Silky noodles tossed over high flames with a vibrant rainbow of crisp, seasoned garden vegetables.",
    price: 400,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH39HH355X66HvjyAWsGkKpiteECh_yN36hw&s",
    categorySlug: "noodles",
    chineseName: "蔬菜炒面",
    spiceLevel: 1,
    featured: false,
    isSignature: false,
    fullStory:
      "Silky noodles tossed over high flames with a vibrant rainbow of crisp, seasoned garden vegetables.",
    dietary: ["vegetarian"],
    ingredients: ["Noodles", "Garden Vegetables"],
    calories: 460,
    prepTimeMinutes: 12,
  },
  {
    name: "Noodleno Special",
    slug: "noodleno-special",
    description:
      "Our premium house-special noodles loaded with a decadent medley of meats and secret house sauces.",
    price: 700,
    image:
      "https://iheartumami.com/wp-content/uploads/2024/02/House-special-chow-mein-recipe.jpg",
    categorySlug: "noodles",
    chineseName: "特色炒面",
    spiceLevel: 1,
    featured: true,
    isSignature: true,
    fullStory:
      "Our premium house-special noodles loaded with a decadent medley of meats and secret house sauces.",
    ingredients: ["Noodles", "Mixed Meats", "House Sauces"],
    calories: 650,
    prepTimeMinutes: 15,
  },
  {
    name: "Chicken Manchurian",
    slug: "chicken-manchurian",
    description:
      "Succulent chicken pieces bathed in a deeply complex, tangy Manchurian glaze.",
    price: 650,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJSTFk6lnhBZh05OqwHyuyjjzhrL6321XVUw&s",
    categorySlug: "main-course",
    chineseName: "满洲鸡",
    spiceLevel: 1,
    featured: true,
    isSignature: true,
    fullStory:
      "Succulent chicken pieces bathed in a deeply complex, tangy Manchurian glaze.",
    ingredients: ["Chicken", "Manchurian Glaze"],
    calories: 600,
    prepTimeMinutes: 18,
  },
  {
    name: "Chicken Shashlik",
    slug: "chicken-shashlik",
    description:
      "Flame-kissed chicken and crisp garden vegetables draped in a rich, sweet, and tangy oriental sauce.",
    price: 600,
    image: "https://hamariweb.com/recipes/images/recipeimages/7077.jpg",
    categorySlug: "main-course",
    chineseName: "沙什利克鸡",
    spiceLevel: 1,
    featured: false,
    isSignature: false,
    fullStory:
      "Flame-kissed chicken and crisp garden vegetables draped in a rich, sweet, and tangy oriental sauce.",
    ingredients: ["Chicken", "Bell Peppers", "Oriental Sauce"],
    calories: 580,
    prepTimeMinutes: 18,
  },
  {
    name: "Chicken Chilli Dry",
    slug: "chicken-chilli-dry",
    description:
      "Intense wok-seared chicken tossed with fresh scallions and fiery chilies for a dry, smoky finish.",
    price: 600,
    image:
      "https://static.tossdown.com/images/985b5b0e-8089-42db-8734-f46d7fec9407.webp",
    categorySlug: "main-course",
    chineseName: "干辣椒鸡",
    spiceLevel: 3,
    featured: false,
    isSignature: false,
    fullStory:
      "Intense wok-seared chicken tossed with fresh scallions and fiery chilies for a dry, smoky finish.",
    ingredients: ["Chicken", "Scallions", "Fiery Chilies"],
    calories: 540,
    prepTimeMinutes: 15,
  },
  {
    name: "Singaporean rice",
    slug: "singaporean-rice",
    description:
      "A luxurious multi-layered masterpiece of fragrant rice, stir-fried noodles, and a rich, creamy spiced sauce.",
    price: 600,
    image:
      "https://www.flourandspiceblog.com/wp-content/uploads/2020/12/IMG_9839.jpg",
    categorySlug: "main-course",
    chineseName: "新加坡饭",
    spiceLevel: 1,
    featured: true,
    isSignature: true,
    fullStory:
      "A luxurious multi-layered masterpiece of fragrant rice, stir-fried noodles, and a rich, creamy spiced sauce.",
    ingredients: ["Rice", "Noodles", "Spiced Sauce", "Chicken"],
    calories: 720,
    prepTimeMinutes: 20,
  },
  {
    name: "Kung pao chicken with rice",
    slug: "kung-pao-chicken-with-rice",
    description:
      "A classic Sichuan sensation balancing sweet, savory, and spicy notes with a crunch of roasted peanuts, served with rice.",
    price: 650,
    image:
      "https://www.closetcooking.com/wp-content/uploads/2012/01/Kung-Pao-Chicken-1200-0859.jpg",
    categorySlug: "main-course",
    chineseName: "宫保鸡丁配饭",
    spiceLevel: 2,
    featured: false,
    isSignature: false,
    fullStory:
      "A classic Sichuan sensation balancing sweet, savory, and spicy notes with a crunch of roasted peanuts, served with rice.",
    ingredients: ["Chicken", "Peanuts", "Sichuan Sauce", "Rice"],
    calories: 650,
    prepTimeMinutes: 16,
  },
  {
    name: "chicken fried rice",
    slug: "chicken-fried-rice",
    description:
      "Wok-tossed jasmine rice infused with smoky wok-hei, tender chicken, and crisp garden greens.",
    price: 350,
    image:
      "https://therecipecritic.com/wp-content/uploads/2025/05/chicken-fried-rice-4.jpg",
    categorySlug: "main-course",
    chineseName: "鸡肉炒饭",
    spiceLevel: 0,
    featured: false,
    isSignature: false,
    fullStory:
      "Wok-tossed jasmine rice infused with smoky wok-hei, tender chicken, and crisp garden greens.",
    ingredients: ["Jasmine Rice", "Chicken", "Garden Greens"],
    calories: 550,
    prepTimeMinutes: 12,
  },
  {
    name: "Egg frid rice",
    slug: "egg-frid-rice",
    description:
      "Classic comforting rice tossed with delicate golden egg ribbons and subtle aromatic spices.",
    price: 300,
    image:
      "https://data.thefeedfeed.com/static/2020/04/16/15870736275e98d25b874a7.jpg",
    categorySlug: "main-course",
    chineseName: "鸡蛋炒饭",
    spiceLevel: 0,
    featured: false,
    isSignature: false,
    fullStory:
      "Classic comforting rice tossed with delicate golden egg ribbons and subtle aromatic spices.",
    dietary: ["vegetarian"],
    ingredients: ["Rice", "Eggs", "Spices"],
    calories: 480,
    prepTimeMinutes: 10,
  },
  {
    name: "Vegitabale fried rice",
    slug: "vegitabale-fried-rice",
    description:
      "A vibrant, fragrant melody of garden-fresh vegetables and perfectly fluffed wok-seared rice.",
    price: 250,
    image:
      "https://images.getrecipekit.com/20220904015448-veg-20fried-20rice.png?aspect_ratio=16:9&quality=90&",
    categorySlug: "main-course",
    chineseName: "蔬菜炒饭",
    spiceLevel: 0,
    featured: false,
    isSignature: false,
    fullStory:
      "A vibrant, fragrant melody of garden-fresh vegetables and perfectly fluffed wok-seared rice.",
    dietary: ["vegetarian"],
    ingredients: ["Rice", "Vegetables"],
    calories: 450,
    prepTimeMinutes: 10,
  },
];

async function main() {
  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  for (const p of products) {
    const category = await prisma.category.findUnique({
      where: { slug: p.categorySlug },
    });

    if (!category) {
      console.warn(`Category not found: ${p.categorySlug}`);
      continue;
    }

    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name,
        description: p.description,
        price: p.price,
        image: p.image,
        categoryId: category.id,
        chineseName: p.chineseName,
        spiceLevel: p.spiceLevel,
        dietary: p.dietary ? JSON.stringify(p.dietary) : null,
        ingredients: p.ingredients ? JSON.stringify(p.ingredients) : null,
        calories: p.calories,
        prepTimeMinutes: p.prepTimeMinutes,
        fullStory: p.fullStory,
        isWinterOnly: p.isWinterOnly || false,
        featured: p.featured,
        isSignature: p.isSignature || false,
        isAvailable: true,
      },
      create: {
        name: p.name,
        slug: p.slug,
        description: p.description,
        price: p.price,
        image: p.image,
        categoryId: category.id,
        chineseName: p.chineseName,
        spiceLevel: p.spiceLevel,
        dietary: p.dietary ? JSON.stringify(p.dietary) : null,
        ingredients: p.ingredients ? JSON.stringify(p.ingredients) : null,
        calories: p.calories,
        prepTimeMinutes: p.prepTimeMinutes,
        fullStory: p.fullStory,
        isWinterOnly: p.isWinterOnly || false,
        featured: p.featured,
        isSignature: p.isSignature || false,
        isAvailable: true,
      },
    });
  }

  console.log("Seeding completed successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
