'use client';

import Link from 'next/link';

// Mock data for live campaigns
const liveCampaigns = [
  {
    id: 1,
    title: "Summer Fashion Launch",
    description: "Promote our new summer collection with fashion influencers via Instagram Stories",
    startDate: "2023-06-01",
    endDate: "2023-06-30",
    budget: 15000,
    spent: 8500,
    progress: 75,
    status: "Active",
    creators: 12,
    storyViews: 285000,
    storyCompletions: 210000,
    storyCompletionRate: 73.7
  },
  {
    id: 2,
    title: "Tech Product Demo",
    description: "Demonstrate our latest smartphone features through Instagram Stories",
    startDate: "2023-06-15",
    endDate: "2023-07-15",
    budget: 20000,
    spent: 12000,
    progress: 60,
    status: "Active",
    creators: 8,
    storyViews: 350000,
    storyCompletions: 260000,
    storyCompletionRate: 74.3
  },
  {
    id: 3,
    title: "Wellness Challenge",
    description: "30-day wellness challenge with fitness influencers via Instagram Stories",
    startDate: "2023-06-20",
    endDate: "2023-07-20",
    budget: 12000,
    spent: 4500,
    progress: 37,
    status: "Active",
    creators: 15,
    storyViews: 195000,
    storyCompletions: 145000,
    storyCompletionRate: 74.4
  }
];

export default function LiveCampaignsPage() {
  return (
    <div className="text-gray-900">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Live Instagram Story Campaigns</h1>
        <p className="text-gray-600">Currently active campaigns and their performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {liveCampaigns.map(campaign => (
          <div key={campaign.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold text-gray-800">{campaign.title}</h2>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                  {campaign.status}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{campaign.description}</p>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Budget</span>
                  <span className="font-medium">₹{campaign.budget.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Spent</span>
                  <span className="font-medium">₹{campaign.spent.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Creators</span>
                  <span className="font-medium">{campaign.creators}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Story Views</span>
                  <span className="font-medium">{campaign.storyViews.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Completion Rate</span>
                  <span className="font-medium">{campaign.storyCompletionRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration</span>
                  <span className="font-medium">
                    {new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
              
              <div className="mt-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>Progress</span>
                  <span>{campaign.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full bg-blue-500" 
                    style={{ width: `${campaign.progress}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="mt-6 flex space-x-3">
                <Link 
                  href={`/campaign/${campaign.id}`} 
                  className="flex-1 text-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  View Details
                </Link>
                <Link 
                  href={`/recommendations`} 
                  className="flex-1 text-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Manage
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}