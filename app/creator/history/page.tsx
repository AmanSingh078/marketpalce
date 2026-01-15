'use client';

import Link from 'next/link';

interface Campaign {
  id: number;
  brandName: string;
  campaignName: string;
  status: 'completed' | 'in-progress' | 'scheduled';
  startDate: string;
  endDate: string;
  views: number;
  reach: number;
  engagement: string;
  payment: number;
}

export default function CampaignHistory() {
  const campaigns: Campaign[] = [
    {
      id: 1,
      brandName: 'Fashion Forward',
      campaignName: 'Summer Fashion Launch',
      status: 'completed',
      startDate: '2023-06-01',
      endDate: '2023-06-30',
      views: 420500,
      reach: 380200,
      engagement: '7.4%',
      payment: 15000
    },
    {
      id: 2,
      brandName: 'Tech Innovations',
      campaignName: 'Product Demo Campaign',
      status: 'completed',
      startDate: '2023-07-15',
      endDate: '2023-08-15',
      views: 580200,
      reach: 520100,
      engagement: '7.2%',
      payment: 12500
    },
    {
      id: 3,
      brandName: 'Wellness Co.',
      campaignName: 'Wellness Challenge',
      status: 'in-progress',
      startDate: '2023-08-20',
      endDate: '2023-09-20',
      views: 295800,
      reach: 265400,
      engagement: '6.8%',
      payment: 8000
    },
    {
      id: 4,
      brandName: 'Food Delights',
      campaignName: 'Restaurant Launch',
      status: 'scheduled',
      startDate: '2023-09-10',
      endDate: '2023-10-10',
      views: 0,
      reach: 0,
      engagement: '0%',
      payment: 10000
    },
    {
      id: 5,
      brandName: 'Travel Adventures',
      campaignName: 'Destination Promotion',
      status: 'completed',
      startDate: '2023-05-01',
      endDate: '2023-05-31',
      views: 320100,
      reach: 285600,
      engagement: '8.1%',
      payment: 18000
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'scheduled':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Campaign History</h1>
            <p className="text-gray-600 mt-2">All your completed and ongoing campaigns</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Brand & Campaign</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Views</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reach</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Engagement</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {campaigns.map((campaign) => (
                    <tr key={campaign.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{campaign.brandName}</div>
                          <div className="text-sm text-gray-500">{campaign.campaignName}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(campaign.status)}`}>
                          {campaign.status.replace('-', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {campaign.views.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {campaign.reach.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {campaign.engagement}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <span className="text-green-600">₹{campaign.payment.toLocaleString()}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <Link 
                          href={`/creator/history/${campaign.id}`} 
                          className="text-indigo-600 hover:text-indigo-900"
                        >
                          View Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Campaign Analytics Visualization */}
          <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Campaign Performance Overview</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800 font-medium">Total Campaigns</p>
                <p className="text-2xl font-bold text-blue-900">{campaigns.length}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="text-sm text-green-800 font-medium">Completed</p>
                <p className="text-2xl font-bold text-green-900">
                  {campaigns.filter(c => c.status === 'completed').length}
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <p className="text-sm text-purple-800 font-medium">Total Earnings</p>
                <p className="text-2xl font-bold text-purple-900">
                  ₹{campaigns.reduce((sum, c) => sum + c.payment, 0).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="h-64 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-5xl mb-4">📊</div>
                <p>Campaign Performance Chart</p>
                <p className="text-sm mt-2">Visualize your campaign performance metrics</p>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link 
              href="/creator/dashboard" 
              className="inline-block bg-indigo-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-indigo-700"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}