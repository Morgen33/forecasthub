# ForecastHub - Prediction Market Platform

A modern prediction market platform built with Next.js, TypeScript, and Tailwind CSS. ForecastHub allows users to create and trade on prediction markets across a wide variety of categories.

## Features

- **20+ Categories**: Politics, Sports, Cryptocurrency, Entertainment, Technology, Economics, Weather, Health, Science, Business, Social, Geopolitics, Culture, Gaming, Education, Energy, Real Estate, Transportation, Food & Dining, and Fashion
- **Market Creation**: Create your own prediction markets with custom outcomes
- **Trading Interface**: Buy and sell shares in market outcomes
- **Portfolio Tracking**: Monitor your positions and track profit/loss
- **Category Filtering**: Filter markets by category and subcategory
- **Search Functionality**: Search markets by title or description
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
forecasthub/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page with market listings
│   ├── create/            # Market creation page
│   ├── markets/[id]/      # Individual market detail page
│   ├── portfolio/         # User portfolio page
│   └── profile/           # User profile page
├── components/             # React components
│   ├── Header.tsx         # Navigation header
│   ├── MarketCard.tsx     # Market card component
│   └── CategoryFilter.tsx # Category filter component
├── lib/                   # Utility functions and data
│   ├── categories.ts      # Category definitions
│   └── mockData.ts        # Mock market data
└── types/                 # TypeScript type definitions
    └── index.ts           # Shared types
```

## Categories

ForecastHub includes 20 comprehensive categories:

1. **Politics** - Elections, Policy, International Relations, Legislation, Political Events
2. **Sports** - Football, Basketball, Baseball, Soccer, Tennis, Golf, Olympics, ESports
3. **Cryptocurrency** - Bitcoin, Ethereum, Altcoins, DeFi, NFTs, Regulation, Adoption
4. **Entertainment** - Movies, TV Shows, Music, Celebrities, Awards, Streaming
5. **Technology** - AI, Tech Companies, Gadgets, Software, Startups, Innovation
6. **Economics** - Stock Market, GDP, Inflation, Employment, Trade, Monetary Policy
7. **Weather** - Temperature, Precipitation, Natural Disasters, Climate Events, Seasonal
8. **Health** - Disease, Medical Research, Public Health, Healthcare Policy, Wellness
9. **Science** - Space, Physics, Biology, Chemistry, Research, Discoveries
10. **Business** - Mergers & Acquisitions, IPOs, Earnings, Corporate News, Retail
11. **Social** - Social Media, Trends, Viral Content, Internet Culture, Memes
12. **Geopolitics** - Wars, Diplomacy, International Conflicts, Sanctions, Alliances
13. **Culture** - Art, Literature, Fashion, Food, Travel, Lifestyle
14. **Gaming** - Video Games, Game Releases, Gaming Events, Esports, Streaming
15. **Education** - Academic Events, Education Policy, Research, Student Life, Online Learning
16. **Energy** - Oil & Gas, Renewable Energy, Energy Prices, Energy Policy, Nuclear
17. **Real Estate** - Housing Market, Property Values, Real Estate Policy, Construction, Rent
18. **Transportation** - Automotive, Aviation, Public Transit, Electric Vehicles, Transportation Policy
19. **Food & Dining** - Restaurants, Food Trends, Food Policy, Agriculture, Culinary Events
20. **Fashion** - Fashion Shows, Designers, Trends, Retail, Sustainable Fashion

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **date-fns** - Date formatting utilities

## Future Enhancements

- User authentication and wallet integration
- Real-time market updates
- Market resolution and payout system
- Advanced trading features (limit orders, stop losses)
- Market analytics and charts
- Social features (comments, following)
- Mobile app (React Native)

## License

MIT
