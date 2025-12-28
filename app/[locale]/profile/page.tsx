'use client';

import { useTranslations, useLocale } from 'next-intl';
import { rtlLocales } from '@/i18n/config';

export default function ProfilePage() {
  const t = useTranslations('profile');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const isRTL = rtlLocales.includes(locale as any);
  
  const userStats = {
    username: 'trader123',
    email: 'trader@example.com',
    balance: 1000.00,
    totalProfit: 245.50,
    marketsCreated: 5,
    marketsTraded: 23,
    winRate: 65.2,
    totalVolume: 12500.00,
  };

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className={`text-3xl font-bold text-gray-900 mb-8 ${isRTL ? 'text-right' : ''}`}>{t('title')}</h1>

        <div className={`bg-white rounded-lg border border-gray-200 p-6 mb-6 ${isRTL ? 'text-right' : ''}`}>
          <div className={`flex items-center space-x-4 mb-6 ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
            <div className="h-20 w-20 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xl font-bold">
              {userStats.username.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{userStats.username}</h2>
              <p className="text-gray-600">{userStats.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-200">
            <div>
              <div className={`text-sm text-gray-500 mb-1 ${isRTL ? 'text-right' : ''}`}>{tCommon('balance')}</div>
              <div className={`text-xl font-semibold text-gray-900 ${isRTL ? 'text-right' : ''}`}>${userStats.balance.toFixed(2)}</div>
            </div>
            <div>
              <div className={`text-sm text-gray-500 mb-1 ${isRTL ? 'text-right' : ''}`}>{t('totalProfit')}</div>
              <div className={`text-xl font-semibold ${
                userStats.totalProfit >= 0 ? 'text-green-600' : 'text-red-600'
              } ${isRTL ? 'text-right' : ''}`}>
                {userStats.totalProfit >= 0 ? '+' : ''}${userStats.totalProfit.toFixed(2)}
              </div>
            </div>
            <div>
              <div className={`text-sm text-gray-500 mb-1 ${isRTL ? 'text-right' : ''}`}>{t('marketsCreated')}</div>
              <div className={`text-xl font-semibold text-gray-900 ${isRTL ? 'text-right' : ''}`}>{userStats.marketsCreated}</div>
            </div>
            <div>
              <div className={`text-sm text-gray-500 mb-1 ${isRTL ? 'text-right' : ''}`}>{t('marketsTraded')}</div>
              <div className={`text-xl font-semibold text-gray-900 ${isRTL ? 'text-right' : ''}`}>{userStats.marketsTraded}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={`bg-white rounded-lg border border-gray-200 p-6 ${isRTL ? 'text-right' : ''}`}>
            <h3 className={`text-lg font-semibold text-gray-900 mb-4 ${isRTL ? 'text-right' : ''}`}>{t('tradingStats')}</h3>
            <div className="space-y-4">
              <div className={`flex justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                <span className="text-gray-600">{t('winRate')}</span>
                <span className="font-semibold text-gray-900">{userStats.winRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${userStats.winRate}%` }}
                />
              </div>
              <div className={`flex justify-between pt-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <span className="text-gray-600">{t('totalVolume')}</span>
                <span className="font-semibold text-gray-900">${userStats.totalVolume.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className={`bg-white rounded-lg border border-gray-200 p-6 ${isRTL ? 'text-right' : ''}`}>
            <h3 className={`text-lg font-semibold text-gray-900 mb-4 ${isRTL ? 'text-right' : ''}`}>{t('accountActions')}</h3>
            <div className="space-y-3">
              <button className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
                {t('depositFunds')}
              </button>
              <button className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700 hover:bg-gray-50">
                {t('withdrawFunds')}
              </button>
              <button className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700 hover:bg-gray-50">
                {t('editProfile')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

