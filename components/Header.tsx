'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import LanguageSwitcher from './LanguageSwitcher';
import { rtlLocales } from '@/i18n/config';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = useTranslations('common');
  const locale = useLocale();
  const isRTL = rtlLocales.includes(locale as any);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-900">{t('appName')}</span>
            <span className="text-sm text-gray-500">{t('tagline')}</span>
          </Link>

          <nav className="hidden md:flex md:items-center md:space-x-8">
            <Link href="/" className="text-gray-700 hover:text-gray-900 font-medium">
              {t('markets')}
            </Link>
            <Link href="/create" className="text-gray-700 hover:text-gray-900 font-medium">
              {t('createMarket')}
            </Link>
            <Link href="/portfolio" className="text-gray-700 hover:text-gray-900 font-medium">
              {t('portfolio')}
            </Link>
            <Link href="/profile" className="text-gray-700 hover:text-gray-900 font-medium">
              {t('profile')}
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <div className="hidden sm:flex items-center space-x-2 bg-gray-100 rounded-lg px-4 py-2">
              <span className="text-sm text-gray-600">{t('balance')}:</span>
              <span className="font-semibold text-gray-900">$1,000.00</span>
            </div>
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              {t('connectWallet')}
            </button>
            <button
              className="md:hidden p-2 text-gray-600 hover:text-gray-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link href="/" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              {t('markets')}
            </Link>
            <Link href="/create" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              {t('createMarket')}
            </Link>
            <Link href="/portfolio" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              {t('portfolio')}
            </Link>
            <Link href="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              {t('profile')}
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
