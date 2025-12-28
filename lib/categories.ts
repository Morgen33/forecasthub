import { Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'politics',
    name: 'Politics',
    icon: '🏛️',
    color: 'bg-blue-500',
    subcategories: ['Elections', 'Policy', 'International Relations', 'Legislation', 'Political Events']
  },
  {
    id: 'sports',
    name: 'Sports',
    icon: '⚽',
    color: 'bg-green-500',
    subcategories: ['Football', 'Basketball', 'Baseball', 'Soccer', 'Tennis', 'Golf', 'Olympics', 'ESports']
  },
  {
    id: 'crypto',
    name: 'Cryptocurrency',
    icon: '₿',
    color: 'bg-yellow-500',
    subcategories: ['Bitcoin', 'Ethereum', 'Altcoins', 'DeFi', 'NFTs', 'Regulation', 'Adoption']
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    icon: '🎬',
    color: 'bg-purple-500',
    subcategories: ['Movies', 'TV Shows', 'Music', 'Celebrities', 'Awards', 'Streaming']
  },
  {
    id: 'technology',
    name: 'Technology',
    icon: '💻',
    color: 'bg-indigo-500',
    subcategories: ['AI', 'Tech Companies', 'Gadgets', 'Software', 'Startups', 'Innovation']
  },
  {
    id: 'economics',
    name: 'Economics',
    icon: '📈',
    color: 'bg-emerald-500',
    subcategories: ['Stock Market', 'GDP', 'Inflation', 'Employment', 'Trade', 'Monetary Policy']
  },
  {
    id: 'weather',
    name: 'Weather',
    icon: '🌤️',
    color: 'bg-sky-500',
    subcategories: ['Temperature', 'Precipitation', 'Natural Disasters', 'Climate Events', 'Seasonal']
  },
  {
    id: 'health',
    name: 'Health',
    icon: '🏥',
    color: 'bg-red-500',
    subcategories: ['Disease', 'Medical Research', 'Public Health', 'Healthcare Policy', 'Wellness']
  },
  {
    id: 'science',
    name: 'Science',
    icon: '🔬',
    color: 'bg-cyan-500',
    subcategories: ['Space', 'Physics', 'Biology', 'Chemistry', 'Research', 'Discoveries']
  },
  {
    id: 'business',
    name: 'Business',
    icon: '💼',
    color: 'bg-orange-500',
    subcategories: ['Mergers & Acquisitions', 'IPOs', 'Earnings', 'Corporate News', 'Retail']
  },
  {
    id: 'social',
    name: 'Social',
    icon: '👥',
    color: 'bg-pink-500',
    subcategories: ['Social Media', 'Trends', 'Viral Content', 'Internet Culture', 'Memes']
  },
  {
    id: 'geopolitics',
    name: 'Geopolitics',
    icon: '🌍',
    color: 'bg-teal-500',
    subcategories: ['Wars', 'Diplomacy', 'International Conflicts', 'Sanctions', 'Alliances']
  },
  {
    id: 'culture',
    name: 'Culture',
    icon: '🎨',
    color: 'bg-rose-500',
    subcategories: ['Art', 'Literature', 'Fashion', 'Food', 'Travel', 'Lifestyle']
  },
  {
    id: 'gaming',
    name: 'Gaming',
    icon: '🎮',
    color: 'bg-violet-500',
    subcategories: ['Video Games', 'Game Releases', 'Gaming Events', 'Esports', 'Streaming']
  },
  {
    id: 'education',
    name: 'Education',
    icon: '📚',
    color: 'bg-amber-500',
    subcategories: ['Academic Events', 'Education Policy', 'Research', 'Student Life', 'Online Learning']
  },
  {
    id: 'energy',
    name: 'Energy',
    icon: '⚡',
    color: 'bg-yellow-600',
    subcategories: ['Oil & Gas', 'Renewable Energy', 'Energy Prices', 'Energy Policy', 'Nuclear']
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    icon: '🏠',
    color: 'bg-stone-500',
    subcategories: ['Housing Market', 'Property Values', 'Real Estate Policy', 'Construction', 'Rent']
  },
  {
    id: 'transportation',
    name: 'Transportation',
    icon: '🚗',
    color: 'bg-slate-500',
    subcategories: ['Automotive', 'Aviation', 'Public Transit', 'Electric Vehicles', 'Transportation Policy']
  },
  {
    id: 'food',
    name: 'Food & Dining',
    icon: '🍔',
    color: 'bg-orange-600',
    subcategories: ['Restaurants', 'Food Trends', 'Food Policy', 'Agriculture', 'Culinary Events']
  },
  {
    id: 'fashion',
    name: 'Fashion',
    icon: '👗',
    color: 'bg-fuchsia-500',
    subcategories: ['Fashion Shows', 'Designers', 'Trends', 'Retail', 'Sustainable Fashion']
  }
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find(cat => cat.id === id);
}

export function getCategoryColor(id: string): string {
  const category = getCategoryById(id);
  return category?.color || 'bg-gray-500';
}

