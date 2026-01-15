'use client';

import Link from 'next/link';

interface Earning {
  id: number;
  brandName: string;
  campaignName: string;
  date: string;
  amount: number;
  status: 'paid' | 'pending' | 'processing';
}

export default function EarningsPage() {
  const totalEarnings = 45600;
  const totalViews = 2450000;
  const pendingRedemption = 12500;
  const completedCampaigns = 12;

  const earnings: Earning[] = [
    {
      id: 1,
      brandName: 'Fashion Forward',
      campaignName: 'Summer Fashion Launch',
      date: '2023-07-05',
      amount: 15000,
      status: 'paid'
    },
    {
      id: 2,
      brandName: 'Tech Innovations',
      campaignName: 'Product Demo Campaign',
      date: '2023-08-20',
      amount: 12500,
      status: 'paid'
    },
    {
      id: 3,
      brandName: 'Wellness Co.',
      campaignName: 'Wellness Challenge',
      date: '2023-09-25',
      amount: 8000,
      status: 'pending'
    },
    {
      id: 4,
      brandName: 'Food Delights',
      campaignName: 'Restaurant Launch',
      date: '2023-10-15',
      amount: 10000,
      status: 'processing'
    },
    {
      id: 5,
      brandName: 'Travel Adventures',
      campaignName: 'Destination Promotion',
      date: '2023-06-10',
      amount: 18000,
      status: 'paid'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue][  -100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 text-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex items-center mb-2">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-gray-800">Earnings Dashboard</h1>
            </div>
            <p className="text-gray-600 mt-2 text-lg">Track your earnings and campaign performance</p>
          </div>

          {/* Earnings Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-xl text-center border border-blue-100 shadow-sm">
              <div className="text-2xl font-bold text-gray-800">₹{totalEarnings.toLocaleString()}</div>
              <div className="text-sm text-gray-600 mt-1 font-medium">Total Earnings</div>
              <p className="text-green-600 text-sm mt-2">+12.5% from last month</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-xl text-center border border-green-100 shadow-sm">
              <div className="text-2xl font-bold text-gray-800">{totalViews.toLocaleString()}</div>
              <div className="text-sm text-gray-600 mt-1 font-medium">Total Views (Lifetime)</div>
              <p className="text-green-600 text-sm mt-2">+8.3% from last month</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-5 rounded-xl text-center border border-purple-100 shadow-sm">
              <div className="text-2xl font-bold text-gray-800">{completedCampaigns}</div>
              <div className="text-sm text-gray-600 mt-1 font-medium">Campaigns Completed</div>
              <p className="text-green-600 text-sm mt-2">+3 from last month</p>
            </div>
            
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 p-5 rounded-xl text-center border border-amber-100 shadow-sm">
              <div className="text-2xl font-bold text-gray-800">₹{pendingRedemption.toLocaleString()}</div>
              <div className="text-sm text-gray-600 mt-1 font-medium">Currently Pending</div>
              <p className="text-amber-600 text-sm mt-2">Under redemption</p>
            </div>
          </div>

          {/* Earnings History */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v11a3 3 0 106 0V4a2 2 0 00-2-2H4zm1 14a1 1 0 100-2 1 1 0 000 2zm5-1.757l4.9-4.9a2 2 0 000-2.828L13.485 5.1a2 2 0 00-2.828 0L10 5.757v8.486zM16 18H9.071l6-6H16a2 2 0 012 2v2a2 2 0 01-2 2z" clipRule="evenodd" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Earnings History</h2>
              </div>
              <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-indigo-700 hover:to-purple-700 shadow-md font-medium">
                Request Payout
              </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">Brand & Campaign</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {earnings.map((earning) => (
                    <tr key={earning.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{earning.brandName}</div>
                          <div className="text-sm text-gray-500">{earning.campaignName}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {new Date(earning.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">
                        ₹{earning.amount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(earning.status)}`}>
                          {earning.status.charAt(0).toUpperCase() + earning.status.slice(1)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Campaign History */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 mb-8">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Campaign History</h2>
            </div>
            
            <div className="space-y-4">
              {earnings.map((earning) => (
                <div key={earning.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">{earning.brandName}</h3>
                      <p className="text-gray-600 mt-1">{earning.campaignName}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-2xl text-green-600">₹{earning.amount.toLocaleString()}</p>
                      <span className={`text-xs px-3 py-1 rounded-full mt-1 inline-block ${getStatusColor(earning.status)}`}>
                        {earning.status.charAt(0).toUpperCase() + earning.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Date: {new Date(earning.date).toLocaleDateString()}</span>
                    <span>Campaign ID: #{earning.id}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 13.047 14.01c-.04.27-.22.486-.438.55a.5.5 0 01-.55-.13L9.8 11.8a.5.5 0 01.1-.7l2.1-1.5-1.8-5.8a1 1 0 01.733-1.27L12 2z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Redemption Center</h2>
            </div>
            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border border-amber-200 rounded-xl p-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <div>
                  <p className="font-semibold text-amber-800 text-lg">Currently Under Redemption</p>
                  <p className="text-2xl font-bold text-gray-800 mt-2">₹{pendingRedemption.toLocaleString()}</p>
                  <p className="text-gray-600 mt-1">Available for withdrawal after processing</p>
                </div>
                <button className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-xl hover:from-amber-600 hover:to-orange-600 shadow-md font-medium whitespace-nowrap">
                  Track Redemption
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link 
              href="/creator/dashboard" 
              className="inline-flex items-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold px-8 py-4 rounded-xl hover:from-indigo-700 hover:to-purple-700 shadow-lg transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}