'use client';

export default function ProfilePage() {
  // Mock user data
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
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-center space-x-4 mb-6">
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
              <div className="text-sm text-gray-500 mb-1">Balance</div>
              <div className="text-xl font-semibold text-gray-900">${userStats.balance.toFixed(2)}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Total Profit</div>
              <div className={`text-xl font-semibold ${
                userStats.totalProfit >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {userStats.totalProfit >= 0 ? '+' : ''}${userStats.totalProfit.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Markets Created</div>
              <div className="text-xl font-semibold text-gray-900">{userStats.marketsCreated}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Markets Traded</div>
              <div className="text-xl font-semibold text-gray-900">{userStats.marketsTraded}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Trading Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Win Rate</span>
                <span className="font-semibold text-gray-900">{userStats.winRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${userStats.winRate}%` }}
                />
              </div>
              <div className="flex justify-between pt-2">
                <span className="text-gray-600">Total Volume</span>
                <span className="font-semibold text-gray-900">${userStats.totalVolume.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Actions</h3>
            <div className="space-y-3">
              <button className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
                Deposit Funds
              </button>
              <button className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700 hover:bg-gray-50">
                Withdraw Funds
              </button>
              <button className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700 hover:bg-gray-50">
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

