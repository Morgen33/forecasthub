'use client';

import { useState, useMemo } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import MarketCard from '@/components/MarketCard';
import CategoryFilter from '@/components/CategoryFilter';
import { mockMarkets } from '@/lib/mockData';
import { rtlLocales } from '@/i18n/config';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const t = useTranslations('home');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const isRTL = rtlLocales.includes(locale as any);

  const filteredMarkets = useMemo(() => {
    return mockMarkets.filter((market) => {
      const matchesCategory = !selectedCategory || market.category === selectedCategory;
      const matchesSearch = 
        market.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        market.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('title')}</h1>
          <p className="text-gray-600">{t('subtitle', { count: mockMarkets.length })}</p>
        </div>

        <div className="mb-6">
          <input
            type="text"
            placeholder={tCommon('search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            dir={isRTL ? 'rtl' : 'ltr'}
          />
        </div>

        <CategoryFilter 
          selectedCategory={selectedCategory} 
          onCategorySelect={setSelectedCategory} 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMarkets.length > 0 ? (
            filteredMarkets.map((market) => (
              <MarketCard key={market.id} market={market} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">{tCommon('noResults')}</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

