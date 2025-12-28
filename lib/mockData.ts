import { Market } from '@/types';

export const mockMarkets: Market[] = [
  {
    id: '1',
    title: 'Will Bitcoin reach $100,000 by end of 2025?',
    description: 'Predict if Bitcoin will hit $100,000 USD before December 31, 2025.',
    category: 'crypto',
    subcategory: 'Bitcoin',
    outcomes: [
      { id: 'yes', name: 'Yes', probability: 65, price: 0.65, volume: 1250000 },
      { id: 'no', name: 'No', probability: 35, price: 0.35, volume: 675000 }
    ],
    endDate: new Date('2025-12-31'),
    volume: 1925000,
    liquidity: 500000,
    createdAt: new Date('2024-12-01'),
    createdBy: 'user1',
    status: 'active'
  },
  {
    id: '2',
    title: 'Who will win the 2024 US Presidential Election?',
    description: 'Predict the winner of the 2024 United States Presidential Election.',
    category: 'politics',
    subcategory: 'Elections',
    outcomes: [
      { id: 'candidate1', name: 'Candidate A', probability: 52, price: 0.52, volume: 2500000 },
      { id: 'candidate2', name: 'Candidate B', probability: 48, price: 0.48, volume: 2300000 }
    ],
    endDate: new Date('2024-11-05'),
    volume: 4800000,
    liquidity: 1000000,
    createdAt: new Date('2024-01-15'),
    createdBy: 'user2',
    status: 'active'
  },
  {
    id: '3',
    title: 'Will AI achieve AGI by 2030?',
    description: 'Will Artificial General Intelligence be achieved before January 1, 2030?',
    category: 'technology',
    subcategory: 'AI',
    outcomes: [
      { id: 'yes', name: 'Yes', probability: 42, price: 0.42, volume: 890000 },
      { id: 'no', name: 'No', probability: 58, price: 0.58, volume: 1230000 }
    ],
    endDate: new Date('2030-01-01'),
    volume: 2120000,
    liquidity: 450000,
    createdAt: new Date('2024-06-10'),
    createdBy: 'user3',
    status: 'active'
  },
  {
    id: '4',
    title: 'Will the Lakers win the 2025 NBA Championship?',
    description: 'Predict if the Los Angeles Lakers will win the 2025 NBA Finals.',
    category: 'sports',
    subcategory: 'Basketball',
    outcomes: [
      { id: 'yes', name: 'Yes', probability: 28, price: 0.28, volume: 450000 },
      { id: 'no', name: 'No', probability: 72, price: 0.72, volume: 1150000 }
    ],
    endDate: new Date('2025-06-30'),
    volume: 1600000,
    liquidity: 320000,
    createdAt: new Date('2024-10-01'),
    createdBy: 'user4',
    status: 'active'
  },
  {
    id: '5',
    title: 'Will there be a recession in 2025?',
    description: 'Will the US economy enter a recession (two consecutive quarters of negative GDP growth) in 2025?',
    category: 'economics',
    subcategory: 'GDP',
    outcomes: [
      { id: 'yes', name: 'Yes', probability: 38, price: 0.38, volume: 2100000 },
      { id: 'no', name: 'No', probability: 62, price: 0.62, volume: 3400000 }
    ],
    endDate: new Date('2025-12-31'),
    volume: 5500000,
    liquidity: 1200000,
    createdAt: new Date('2024-09-15'),
    createdBy: 'user5',
    status: 'active'
  },
  {
    id: '6',
    title: 'Will Taylor Swift release a new album in 2025?',
    description: 'Will Taylor Swift release at least one new studio album in 2025?',
    category: 'entertainment',
    subcategory: 'Music',
    outcomes: [
      { id: 'yes', name: 'Yes', probability: 75, price: 0.75, volume: 980000 },
      { id: 'no', name: 'No', probability: 25, price: 0.25, volume: 325000 }
    ],
    endDate: new Date('2025-12-31'),
    volume: 1305000,
    liquidity: 280000,
    createdAt: new Date('2024-11-20'),
    createdBy: 'user6',
    status: 'active'
  },
  {
    id: '7',
    title: 'Will it snow in NYC on Christmas Day 2025?',
    description: 'Will there be measurable snowfall in New York City on December 25, 2025?',
    category: 'weather',
    subcategory: 'Precipitation',
    outcomes: [
      { id: 'yes', name: 'Yes', probability: 45, price: 0.45, volume: 320000 },
      { id: 'no', name: 'No', probability: 55, price: 0.55, volume: 390000 }
    ],
    endDate: new Date('2025-12-25'),
    volume: 710000,
    liquidity: 150000,
    createdAt: new Date('2024-12-01'),
    createdBy: 'user7',
    status: 'active'
  },
  {
    id: '8',
    title: 'Will Apple release a foldable iPhone by 2026?',
    description: 'Will Apple release a foldable iPhone model before January 1, 2026?',
    category: 'technology',
    subcategory: 'Gadgets',
    outcomes: [
      { id: 'yes', name: 'Yes', probability: 55, price: 0.55, volume: 1450000 },
      { id: 'no', name: 'No', probability: 45, price: 0.45, volume: 1180000 }
    ],
    endDate: new Date('2026-01-01'),
    volume: 2630000,
    liquidity: 580000,
    createdAt: new Date('2024-08-20'),
    createdBy: 'user8',
    status: 'active'
  }
];

