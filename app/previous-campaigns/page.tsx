'use client';

import Link from 'next/link';

// Mock data for previous campaigns
const previousCampaigns = [
  {
    id: 1,
    title: "Summer Fashion Launch",
    description: "Promote our new summer collection with fashion influencers via Instagram Stories",
    startDate: "2023-06-01",
    endDate: "2023-06-30",
    budget: 15000,
    spent: 15000,
    status: "Completed",
    creators: 12,
    roi: 3.2,
    storyViews: 420500,
    storyCompletions: 312000,
    storyCompletionRate: 74.2
  },
  {
    id: 2,
    title: "Tech Product Demo",
    description: "Demonstrate our latest smartphone features through Instagram Stories",
    startDate: "2023-06-15",
    endDate: "2023-07-15",
    budget: 20000,
    spent: 20000,
    status: "Completed",
    creators: 8,
    roi: 2.8,
    storyViews: 580200,
    storyCompletions: 420500,
    storyCompletionRate: 72.5
  },
  {
    id: 3,
    title: "Wellness Challenge",
    description: "30-day wellness challenge with fitness influencers via Instagram Stories",
    startDate: "2023-06-20",
    endDate: "2023-07-20",
    budget: 12000,
    spent: 12000,
    status: "Completed",
    creators: 15,
    roi: 4.1,
    storyViews: 320100,
    storyCompletions: 235800,
    storyCompletionRate: 73.7
  }
];

export default function PreviousCampaignsPage() {
  return (
    <div className="text-gray-900">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Previous Instagram Story Campaigns</h1>
        <p className="text-gray-600">Past campaigns and their performance metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {previousCampaigns.map(campaign => (
          <div key={campaign.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold text-gray-800">{campaign.title}</h2>
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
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
                  <span className="text-gray-600">Amount Spent</span>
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
                  <span className="text-gray-600">ROI</span>
                  <span className="font-medium">{campaign.roi}x</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration</span>
                  <span className="font-medium">
                    {new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
              
              <div className="mt-6">
                <Link 
                  href={`/campaign/${campaign.id}`} 
                  className="w-full text-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  View Report
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}