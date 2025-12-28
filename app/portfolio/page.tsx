'use client';

import Link from 'next/link';
import { mockMarkets } from '@/lib/mockData';

export default function PortfolioPage() {
  // Mock positions data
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
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Portfolio</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="text-sm text-gray-500 mb-1">Total Value</div>
            <div className="text-3xl font-bold text-gray-900">${totalValue.toFixed(2)}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="text-sm text-gray-500 mb-1">Total Invested</div>
            <div className="text-3xl font-bold text-gray-900">${totalInvested.toFixed(2)}</div>
          </div>
          <div className={`bg-white rounded-lg border border-gray-200 p-6 ${
            totalProfit >= 0 ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
          }`}>
            <div className="text-sm text-gray-500 mb-1">Total Profit/Loss</div>
            <div className={`text-3xl font-bold ${
              totalProfit >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {totalProfit >= 0 ? '+' : ''}${totalProfit.toFixed(2)}
            </div>
            <div className={`text-sm mt-1 ${
              totalProfit >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {totalInvested > 0 ? `${((totalProfit / totalInvested) * 100).toFixed(2)}%` : '0%'}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Active Positions</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Market
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Outcome
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Shares
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Avg Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Current Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Value
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    P/L
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {positions.length > 0 ? (
                  positions.map((position) => (
                    <tr key={position.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <Link
                          href={`/markets/${position.marketId}`}
                          className="text-blue-600 hover:text-blue-700 font-medium"
                        >
                          {position.marketTitle}
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{position.outcome}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{position.shares}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">${position.averagePrice.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">${position.currentPrice.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">${position.currentValue.toFixed(2)}</td>
                      <td className={`px-6 py-4 text-sm font-medium ${
                        position.profit >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {position.profit >= 0 ? '+' : ''}${position.profit.toFixed(2)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                      No active positions. Start trading to see your portfolio here!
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

