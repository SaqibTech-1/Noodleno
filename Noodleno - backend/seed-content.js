/**
 * Run this file to seed pages and content:
 * node seed-content.js
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const pages = [
  {
    title: 'Home Page',
    slug: 'home',
    order: 1,
    contents: [
      { key: 'hero_title', title: 'Hero Title', value: 'CheeXaee — Luxury Chinese Dining', type: 'text' },
      { key: 'hero_description', title: 'Hero Description', value: 'Experience extreme flavor in every bite', type: 'text' },
      { key: 'about_title', title: 'About Title', value: 'Our Story', type: 'text' },
      { key: 'about_text', title: 'About Text', value: 'Founded in 2024, CheeXaee brings authentic Chinese flavors with a halal twist.', type: 'text' },
    ]
  }
];

async function main() {
  console.log("Seeding pages and content...");
  
  for (const pg of pages) {
    await prisma.page.create({
      data: {
        title: pg.title,
        slug: pg.slug,
        order: pg.order,
        contents: {
          create: pg.contents
        }
      }
    });
  }
  
  console.log("Pages seeded successfully! 🎉");
}

main()
  .catch((e) => {
    console.error("Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });