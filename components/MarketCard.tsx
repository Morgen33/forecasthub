'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Market } from '@/types';
import { getCategoryById } from '@/lib/categories';
import { formatDistanceToNow } from 'date-fns';
import { rtlLocales } from '@/i18n/config';

interface MarketCardProps {
  market: Market;
}

export default function MarketCard({ market }: MarketCardProps) {
  const category = getCategoryById(market.category);
  const topOutcome = market.outcomes.reduce((prev, current) => 
    current.probability > prev.probability ? current : prev
  );
  const t = useTranslations('home');
  const tMarket = useTranslations('market');
  const locale = useLocale();
  const isRTL = rtlLocales.includes(locale as any);

  return (
    <Link href={`/markets/${market.id}`}>
      <div className="group rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-gray-300">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">{category?.icon}</span>
            <div>
              <span className="text-xs font-medium text-gray-500 uppercase">{category?.name}</span>
              {market.subcategory && (
                <span className="text-xs text-gray-400 ml-2">• {market.subcategory}</span>
              )}
            </div>
          </div>
          <span className={`px-2 py-1 text-xs font-medium rounded ${
            market.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
          }`}>
            {t(market.status)}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {market.title}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{market.description}</p>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">{tMarket('topOutcome')}</span>
            <span className="text-sm font-bold text-gray-900">{topOutcome.probability}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${
                topOutcome.probability > 50 ? 'bg-green-500' : 'bg-blue-500'
              }`}
              style={{ width: `${topOutcome.probability}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-xs text-gray-500">{topOutcome.name}</span>
            <span className="text-xs font-medium text-gray-700">${topOutcome.price.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>{t('volume')}: ${(market.volume / 1000).toFixed(1)}k</span>
            <span>{t('liquidity')}: ${(market.liquidity / 1000).toFixed(1)}k</span>
          </div>
          <span className="text-xs text-gray-400">
            {t('ends')} {formatDistanceToNow(market.endDate, { addSuffix: true })}
          </span>
        </div>
      </div>
    </Link>
  );
}
