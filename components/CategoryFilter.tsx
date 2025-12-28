'use client';

import { useTranslations, useLocale } from 'next-intl';
import { categories } from '@/lib/categories';
import { useTranslations as useCategoryTranslations } from 'next-intl';
import { rtlLocales } from '@/i18n/config';

interface CategoryFilterProps {
  selectedCategory: string | null;
  onCategorySelect: (categoryId: string | null) => void;
}

export default function CategoryFilter({ selectedCategory, onCategorySelect }: CategoryFilterProps) {
  const t = useTranslations('common');
  const tCat = useCategoryTranslations('categories');
  const locale = useLocale();
  const isRTL = rtlLocales.includes(locale as any);

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900">{t('categories')}</h2>
        {selectedCategory && (
          <button
            onClick={() => onCategorySelect(null)}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            {t('clearFilter')}
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategorySelect(category.id)}
            className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all ${
              selectedCategory === category.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
            }`}
          >
            <span className="text-3xl mb-2">{category.icon}</span>
            <span className={`text-sm font-medium ${
              selectedCategory === category.id ? 'text-blue-700' : 'text-gray-700'
            }`}>
              {tCat(category.id)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
