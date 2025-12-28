'use client';

import { useState } from 'react';
import { use } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { mockMarkets } from '@/lib/mockData';
import { getCategoryById } from '@/lib/categories';
import { formatDistanceToNow } from 'date-fns';
import { rtlLocales } from '@/i18n/config';

export default function MarketDetailPage({ params }: { params: Promise<{ id: string; locale: string }> }) {
  const { id } = use(params);
  const market = mockMarkets.find(m => m.id === id);
  const [selectedOutcome, setSelectedOutcome] = useState<string | null>(null);
  const [shares, setShares] = useState<string>('10');
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const t = useTranslations('market');
  const tHome = useTranslations('home');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const isRTL = rtlLocales.includes(locale as any);

  if (!market) {
    return (
      <main className="min-h-screen">
        <div className="mx-auto max-w-4xl px-4 py-8">
          <div className={`text-center ${isRTL ? 'text-right' : ''}`}>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{t('notFound')}</h1>
            <Link href="/" className="text-blue-600 hover:text-blue-700">
              {t('returnToMarkets')}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const category = getCategoryById(market.category);
  const selectedOutcomeData = market.outcomes.find(o => o.id === selectedOutcome);

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Link href="/" className={`text-blue-600 hover:text-blue-700 mb-6 inline-block ${isRTL ? 'text-right' : ''}`}>
          {isRTL ? '→ ' : '← '}{tCommon('back')}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className={`bg-white rounded-lg border border-gray-200 p-6 mb-6 ${isRTL ? 'text-right' : ''}`}>
              <div className={`flex items-start justify-between mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className={`flex items-center space-x-3 ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <span className="text-3xl">{category?.icon}</span>
                  <div>
                    <span className="text-sm font-medium text-gray-500 uppercase">{category?.name}</span>
                    {market.subcategory && (
                      <span className={`text-sm text-gray-400 ${isRTL ? 'mr-2' : 'ml-2'}`}>• {market.subcategory}</span>
                    )}
                  </div>
                </div>
                <span className={`px-3 py-1 text-sm font-medium rounded ${
                  market.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {tHome(market.status)}
                </span>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">{market.title}</h1>
              <p className="text-gray-600 mb-6">{market.description}</p>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200">
                <div>
                  <span className="text-sm text-gray-500">{tHome('volume')}</span>
                  <p className="text-xl font-semibold text-gray-900">${(market.volume / 1000).toFixed(1)}k</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">{tHome('liquidity')}</span>
                  <p className="text-xl font-semibold text-gray-900">${(market.liquidity / 1000).toFixed(1)}k</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">{tHome('ends')}</span>
                  <p className="text-lg font-medium text-gray-900">
                    {formatDistanceToNow(market.endDate, { addSuffix: true })}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">{tHome('created')}</span>
                  <p className="text-lg font-medium text-gray-900">
                    {formatDistanceToNow(market.createdAt, { addSuffix: true })}
                  </p>
                </div>
              </div>
            </div>

            <div className={`bg-white rounded-lg border border-gray-200 p-6 ${isRTL ? 'text-right' : ''}`}>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">{t('outcomes')}</h2>
              <div className="space-y-4">
                {market.outcomes.map((outcome) => (
                  <div
                    key={outcome.id}
                    className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                      selectedOutcome === outcome.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedOutcome(outcome.id)}
                  >
                    <div className={`flex items-center justify-between mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="font-semibold text-gray-900">{outcome.name}</span>
                      <div className={`flex items-center space-x-4 ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
                        <span className="text-lg font-bold text-gray-900">{outcome.probability}%</span>
                        <span className="text-lg font-semibold text-blue-600">${outcome.price.toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all ${
                          outcome.probability > 50 ? 'bg-green-500' : 'bg-blue-500'
                        }`}
                        style={{ width: `${outcome.probability}%` }}
                      />
                    </div>
                    <div className={`flex items-center justify-between mt-2 text-sm text-gray-500 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span>{tHome('volume')}: ${(outcome.volume / 1000).toFixed(1)}k</span>
                      <span>{t('probability')}: {outcome.probability}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className={`bg-white rounded-lg border border-gray-200 p-6 sticky top-20 ${isRTL ? 'text-right' : ''}`}>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">{t('placeOrder')}</h2>
              
              <div className="mb-4">
                <div className="flex rounded-lg border border-gray-300 overflow-hidden">
                  <button
                    onClick={() => setOrderType('buy')}
                    className={`flex-1 py-2 px-4 font-medium transition-colors ${
                      orderType === 'buy'
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {t('buy')}
                  </button>
                  <button
                    onClick={() => setOrderType('sell')}
                    className={`flex-1 py-2 px-4 font-medium transition-colors ${
                      orderType === 'sell'
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {t('sell')}
                  </button>
                </div>
              </div>

              {selectedOutcome ? (
                <>
                  <div className="mb-4">
                    <label className={`block text-sm font-medium text-gray-700 mb-2 ${isRTL ? 'text-right' : ''}`}>
                      {t('outcome')}
                    </label>
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <span className="font-medium text-gray-900">
                        {selectedOutcomeData?.name}
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className={`block text-sm font-medium text-gray-700 mb-2 ${isRTL ? 'text-right' : ''}`}>
                      {t('shares')}
                    </label>
                    <input
                      type="number"
                      value={shares}
                      onChange={(e) => setShares(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="1"
                      dir={isRTL ? 'rtl' : 'ltr'}
                    />
                  </div>

                  <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                    <div className={`flex justify-between mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="text-sm text-gray-600">{t('pricePerShare')}</span>
                      <span className="font-semibold text-gray-900">
                        ${selectedOutcomeData?.price.toFixed(2)}
                      </span>
                    </div>
                    <div className={`flex justify-between mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="text-sm text-gray-600">{t('totalCost')}</span>
                      <span className="font-semibold text-gray-900">
                        ${(parseFloat(shares) * (selectedOutcomeData?.price || 0)).toFixed(2)}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-gray-200">
                      <div className={`flex justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span className="text-sm font-medium text-gray-700">{t('estimatedPayout')}</span>
                        <span className="font-bold text-green-600">
                          ${parseFloat(shares).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button className="w-full rounded-lg bg-blue-600 py-3 px-4 font-semibold text-white hover:bg-blue-700 transition-colors">
                    {orderType === 'buy' ? t('buyShares') : t('sellShares')}
                  </button>
                </>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  {t('selectOutcome')}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

