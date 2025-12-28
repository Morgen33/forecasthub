'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { mockMarkets } from '@/lib/mockData';
import { rtlLocales } from '@/i18n/config';

export default function PortfolioPage() {
  const t = useTranslations('portfolio');
  const locale = useLocale();
  const isRTL = rtlLocales.includes(locale as any);
  
  const positions = [
    {
      id: '1',
      marketId: '1',
      marketTitle: 'Will Bitcoin reach $100,000 by end of 2025?',
      outcome: 'Yes',
      shares: 50,
      averagePrice: 0.62,
      currentPrice: 0.65,
      currentValue: 32.50,
      profit: 1.50,
    },
    {
      id: '2',
      marketId: '3',
      marketTitle: 'Will AI achieve AGI by 2030?',
      outcome: 'No',
      shares: 30,
      averagePrice: 0.55,
      currentPrice: 0.58,
      currentValue: 17.40,
      profit: 0.90,
    },
  ];

  const totalValue = positions.reduce((sum, pos) => sum + pos.currentValue, 0);
  const totalProfit = positions.reduce((sum, pos) => sum + pos.profit, 0);
  const totalInvested = positions.reduce((sum, pos) => sum + (pos.shares * pos.averagePrice), 0);

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className={`text-3xl font-bold text-gray-900 mb-8 ${isRTL ? 'text-right' : ''}`}>{t('title')}</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className={`text-sm text-gray-500 mb-1 ${isRTL ? 'text-right' : ''}`}>{t('totalValue')}</div>
            <div className={`text-3xl font-bold text-gray-900 ${isRTL ? 'text-right' : ''}`}>${totalValue.toFixed(2)}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className={`text-sm text-gray-500 mb-1 ${isRTL ? 'text-right' : ''}`}>{t('totalInvested')}</div>
            <div className={`text-3xl font-bold text-gray-900 ${isRTL ? 'text-right' : ''}`}>${totalInvested.toFixed(2)}</div>
          </div>
          <div className={`bg-white rounded-lg border border-gray-200 p-6 ${
            totalProfit >= 0 ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
          }`}>
            <div className={`text-sm text-gray-500 mb-1 ${isRTL ? 'text-right' : ''}`}>{t('totalProfitLoss')}</div>
            <div className={`text-3xl font-bold ${
              totalProfit >= 0 ? 'text-green-600' : 'text-red-600'
            } ${isRTL ? 'text-right' : ''}`}>
              {totalProfit >= 0 ? '+' : ''}${totalProfit.toFixed(2)}
            </div>
            <div className={`text-sm mt-1 ${
              totalProfit >= 0 ? 'text-green-600' : 'text-red-600'
            } ${isRTL ? 'text-right' : ''}`}>
              {totalInvested > 0 ? `${((totalProfit / totalInvested) * 100).toFixed(2)}%` : '0%'}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className={`px-6 py-4 border-b border-gray-200 ${isRTL ? 'text-right' : ''}`}>
            <h2 className="text-xl font-semibold text-gray-900">{t('activePositions')}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr className={isRTL ? 'text-right' : 'text-left'}>
                  <th className={`px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('market')}
                  </th>
                  <th className={`px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('outcome')}
                  </th>
                  <th className={`px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('shares')}
                  </th>
                  <th className={`px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('avgPrice')}
                  </th>
                  <th className={`px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('currentPrice')}
                  </th>
                  <th className={`px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('value')}
                  </th>
                  <th className={`px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider ${isRTL ? 'text-right' : 'text-left'}`}>
                    P/L
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {positions.length > 0 ? (
                  positions.map((position) => (
                    <tr key={position.id} className="hover:bg-gray-50">
                      <td className={`px-6 py-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                        <Link
                          href={`/markets/${position.marketId}`}
                          className="text-blue-600 hover:text-blue-700 font-medium"
                        >
                          {position.marketTitle}
                        </Link>
                      </td>
                      <td className={`px-6 py-4 text-sm text-gray-900 ${isRTL ? 'text-right' : 'text-left'}`}>{position.outcome}</td>
                      <td className={`px-6 py-4 text-sm text-gray-900 ${isRTL ? 'text-right' : 'text-left'}`}>{position.shares}</td>
                      <td className={`px-6 py-4 text-sm text-gray-900 ${isRTL ? 'text-right' : 'text-left'}`}>${position.averagePrice.toFixed(2)}</td>
                      <td className={`px-6 py-4 text-sm text-gray-900 ${isRTL ? 'text-right' : 'text-left'}`}>${position.currentPrice.toFixed(2)}</td>
                      <td className={`px-6 py-4 text-sm font-medium text-gray-900 ${isRTL ? 'text-right' : 'text-left'}`}>${position.currentValue.toFixed(2)}</td>
                      <td className={`px-6 py-4 text-sm font-medium ${
                        position.profit >= 0 ? 'text-green-600' : 'text-red-600'
                      } ${isRTL ? 'text-right' : 'text-left'}`}>
                        {position.profit >= 0 ? '+' : ''}${position.profit.toFixed(2)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className={`px-6 py-8 text-center text-gray-500 ${isRTL ? 'text-right' : ''}`}>
                      {t('noPositions')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}

