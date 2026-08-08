import { Review, GalleryItem, TimelineEvent } from '../types';

export const RESTAURANT_INFO = {
  name: 'Noodleno',
  tagline: 'Authentic Chinese Flavors in the Heart of Karachi',
  chineseName: '御味面道',
  phone: '+92 318 2788660',
  email: 'info@noodleno-karachi.com',
  address: '12 Clifton Block 5, Karachi, Sindh 75600',
  hours: {
    lunch: 'Mon - Sun: 12:00 PM – 4:00 PM',
    dinner: 'Mon - Sun: 7:00 PM – 12:00 AM',
    teaBar: 'Fri - Sun: 4:00 PM – 7:00 PM (Imperial Afternoon Tea)',
  },
  socials: {
    instagram: 'https://www.instagram.com/noodlenochinese/',
    tiktok: 'https://www.tiktok.com/@noodleno.chinese',
    youtube: 'https://www.youtube.com/@Noodleno_Chinese',
    facebook: 'https://www.facebook.com/profile.php?id=61592512119426',
    xiaohongshu: 'https://xiaohongshu.com/noodleno',
    wechat: 'NoodlenoKarachi',
  },
  chef: {
    name: 'Master Chef Chen Wei',
    title: 'Executive Culinary Director & Noodle Master',
    experienceYears: 28,
    image: '/src/assets/images/master_chef_portrait_1785447681752.jpg',
    story: 'Born into a four-generation family of noodle artisans in Chengdu, Master Chef Chen Wei trained for 12 years under Beijing imperial court culinary lineage before bringing his philosophy of texture, temperature, and soul to Noodleno Karachi. He believes that every strand of hand-pulled noodle holds the breath and dedication of the craftsman.',
    quote: '"Cooking is not merely mixing ingredients; it is an ancestral symphony of heat, rhythm, and reverence for nature."',
  },
  stats: [
    { label: 'Years of Culinary Lineage', value: '100+' },
    { label: 'Hours Broth Simmering', value: '12' },
    { label: 'Guest Satisfaction', value: '4.9★' },
    { label: 'Handmade Dishes Daily', value: '500+' },
  ],
};

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Fatima Ahmed',
    role: 'Karachi Food critic',
    rating: 5,
    date: 'June 2026',
    comment: 'Noodleno brings an unmatched fine Chinese dining experience to Karachi. The Chicken Shashlik is tender, flavorful, and perfectly paired with aromatic rice. An absolute masterpiece of balance, texture, and dark luxury ambience.',
    dishRecommended: 'Chicken Shashlik with Rice',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'rev-2',
    author: 'Ahmed Raza',
    role: 'Dawn News Editor',
    rating: 5,
    date: 'May 2026',
    comment: 'The Chicken Manchurian with rice is poetry on a plate. The mood lighting, gold accents, and flawless tea pairing create an unforgettable evening in Clifton.',
    dishRecommended: 'Chicken Manchurian with Rice',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'rev-3',
    author: 'Ayesha Khan',
    role: 'The Express Tribune',
    rating: 5,
    date: 'July 2026',
    comment: 'From the warm greeting at the door to the theatrical hand-pulling noodle demonstration, Noodleno delivers hospitality at the highest global caliber right here in Karachi.',
    dishRecommended: 'Chicken Chowmein',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Luxury Main Dining Salon',
    category: 'interior',
    image: '/src/assets/images/restaurant_interior_1785447702325.jpg',
    subtitle: 'Warm golden ambient lighting and black marble details',
  },
  {
    id: 'gal-2',
    title: 'Signature Chicken Shashlik',
    category: 'food',
    image: '/src/assets/images/signature_beef_noodles_1785447644297.jpg',
    subtitle: 'Tender grilled chicken with aromatic steamed rice',
  },
  {
    id: 'gal-3',
    title: 'Handcrafted Dumplings',
    category: 'food',
    image: '/src/assets/images/artisan_dumplings_1785447662193.jpg',
    subtitle: 'Pleated precisely 18 times in bamboo steamers',
  },
  {
    id: 'gal-4',
    title: 'Master Chef Chen Wei',
    category: 'kitchen',
    image: '/src/assets/images/master_chef_portrait_1785447681752.jpg',
    subtitle: 'Executive Culinary Director mastering wok flame',
  },
  {
    id: 'gal-5',
    title: 'Wok Hei Open Kitchen',
    category: 'kitchen',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Master chefs creating hand-pulled noodles live',
  },
  {
    id: 'gal-6',
    title: 'Golden Lantern Tea Lounge',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Intimate private booths for tea ceremonies & dining',
  },
  {
    id: 'gal-7',
    title: 'Chicken Chilli Dry',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Spicy tangy chicken with crisp vegetables',
  },
  {
    id: 'gal-8',
    title: 'Private Imperial Dining Suite',
    category: 'experience',
    image: '/src/assets/images/hero_dining_ambience_1785447625356.jpg',
    subtitle: 'Exclusive dining room for special occasions',
  },
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: '2018',
    title: 'The Karachi Genesis',
    description: 'Master Chef Chen Wei establishes Noodleno in Karachi with a vision to elevate traditional Chinese hand-pulled noodles into high gastronomy.',
    achievement: 'First 50-seat flagship boutique opened',
  },
  {
    year: '2020',
    title: 'Master Noodlemaker Honor',
    description: 'Awarded the Golden Wok Award for culinary preservation of authentic Sichuan and Cantonese noodle craft.',
    achievement: 'International Gastronomy Distinction',
  },
  {
    year: '2022',
    title: 'Karachi Culinary Icon',
    description: 'Recognized by food critics across Pakistan for outstanding culinary craftsmanship and atmospheric interior design.',
    achievement: 'Rated top luxury Asian restaurant in Karachi',
  },
  {
    year: '2025',
    title: 'Flagship Redesign & Tea Lounge',
    description: 'Unveiled the expanded black-and-gold sanctuary featuring an open theatrical kitchen and imperial tea gaiwan pairing bar.',
    achievement: 'Over 500,000 bowls served with passion',
  },
];
