import Link from 'next/link';

// Define the type for hourly data
type HourlyDataPoint = {
  hour: string;
  impressions: number;
  engagements: number;
  storyViews: number;
  storyCompletions: number;
};

// Function to create an hourly bar chart
const HourlyBarChart = ({ data, dataKey, color, title }: { 
  data: HourlyDataPoint[]; 
  dataKey: keyof HourlyDataPoint; 
  color: string; 
  title: string 
}) => {
  // Find max value for scaling
  const maxValue = Math.max(...data.map(item => Number(item[dataKey as keyof HourlyDataPoint])));

  return (
    <div className="w-full">
      <h3 className="text-center font-medium text-gray-700 mb-2 sm:mb-4 text-sm sm:text-base">{title}</h3>
      <div className="flex items-end h-32 sm:h-48 border-b border-l border-gray-200 pl-2 sm:pl-4 pb-2 sm:pb-4">
        {data.map((item: HourlyDataPoint, index: number) => {
          const height = maxValue > 0 ? (Number(item[dataKey as keyof HourlyDataPoint]) / maxValue) * 100 : 0;
          return (
            <div key={index} className="flex flex-col items-center flex-1 px-0.5">
              <div className="text-[6px] sm:text-[8px] text-gray-500 mb-1" style={{ marginBottom: '1px' }}>
                {Number(item[dataKey as keyof HourlyDataPoint]).toLocaleString()}
              </div>
              <div 
                className="w-3/4 rounded-t transition-all duration-500 ease-out"
                style={{ 
                  height: `${height}px`,
                  backgroundColor: color,
                  minHeight: height > 0 ? '2px' : '0px'
                }}
              ></div>
              <div className="text-[6px] sm:text-[7px] text-gray-500 mt-1">{item.hour}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Function to create an hourly line chart
const HourlyLineChart = ({ data }: { data: HourlyDataPoint[] }) => {
  // Calculate min and max for scaling
  const storyViews = data.map(item => item.storyViews);
  const storyCompletions = data.map(item => item.storyCompletions);
  const engagements = data.map(item => item.engagements);
  const maxStoryViews = Math.max(...storyViews);
  const maxStoryCompletions = Math.max(...storyCompletions);
  const maxEngagements = Math.max(...engagements);

  // Create path for story views
  const storyViewPoints = storyViews.map((val: number, i: number) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - (val / maxStoryViews) * 100;
    return `${x}% ${y}%`;
  }).join(', ');

  // Create path for story completions
  const storyCompletionPoints = storyCompletions.map((val: number, i: number) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - (val / maxStoryCompletions) * 100;
    return `${x}% ${y}%`;
  }).join(', ');

  // Create path for engagements
  const engagementPoints = engagements.map((val: number, i: number) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - (val / maxEngagements) * 100;
    return `${x}% ${y}%`;
  }).join(', ');

  return (
    <div className="w-full">
      <h3 className="text-center font-medium text-gray-700 mb-2 sm:mb-4 text-sm sm:text-base">Instagram Story Performance</h3>
      <div className="h-32 sm:h-48 border-b border-l border-gray-200 pl-2 sm:pl-4 pb-2 sm:pb-4 relative">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
          {/* Grid lines */}
          {[0, 20, 40, 60, 80, 100].map(y => (
            <line 
              key={y} 
              x1="0%" 
              y1={`${y}%`} 
              x2="100%" 
              y2={`${y}%`} 
              stroke="#e5e7eb" 
              strokeWidth="0.5" 
            />
          ))}
          
          {/* Story Views line */}
          <polyline
            fill="none"
            stroke="#4f46e5"
            strokeWidth="1"
            points={storyViewPoints}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          
          {/* Story Completions line */}
          <polyline
            fill="none"
            stroke="#10b981"
            strokeWidth="1"
            points={storyCompletionPoints}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          
          {/* Engagements line */}
          <polyline
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1"
            points={engagementPoints}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          
          {/* Data points for story views */}
          {storyViews.map((val: number, i: number) => {
            const x = (i / (data.length - 1)) * 100;
            const y = 100 - (val / maxStoryViews) * 100;
            return (
              <circle 
                key={`view-${i}`} 
                cx={`${x}%`} 
                cy={`${y}%`} 
                r="0.7" 
                fill="#4f46e5" 
              />
            );
          })}
          
          {/* Data points for story completions */}
          {storyCompletions.map((val: number, i: number) => {
            const x = (i / (data.length - 1)) * 100;
            const y = 100 - (val / maxStoryCompletions) * 100;
            return (
              <circle 
                key={`comp-${i}`} 
                cx={`${x}%`} 
                cy={`${y}%`} 
                r="0.7" 
                fill="#10b981" 
              />
            );
          })}
          
          {/* Data points for engagements */}
          {engagements.map((val: number, i: number) => {
            const x = (i / (data.length - 1)) * 100;
            const y = 100 - (val / maxEngagements) * 100;
            return (
              <circle 
                key={`eng-${i}`} 
                cx={`${x}%`} 
                cy={`${y}%`} 
                r="0.7" 
                fill="#f59e0b" 
              />
            );
          })}
        </svg>
        
        {/* Legend */}
        <div className="absolute top-1 right-1 flex flex-col space-y-1">
          <div className="flex items-center">
            <div className="w-2 h-0.5 bg-indigo-600 mr-1"></div>
            <span className="text-[6px] sm:text-[8px] text-gray-600">Story Views</span>
          </div>
          <div className="flex items-center">
            <div className="w-2 h-0.5 bg-green-500 mr-1"></div>
            <span className="text-[6px] sm:text-[8px] text-gray-600">Story Completions</span>
          </div>
          <div className="flex items-center">
            <div className="w-2 h-0.5 bg-amber-500 mr-1"></div>
            <span className="text-[6px] sm:text-[8px] text-gray-600">Engagements</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Static data for demonstration purposes
const getAllCampaignIds = () => {
  // In a real application, this would fetch from a database or API
  // For static export, we need to define all possible IDs at build time
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: 'campaign-test' },
    { id: 'summer-fashion' }
  ];
};

export async function generateStaticParams() {
  const campaigns = getAllCampaignIds();
  return campaigns.map((campaign) => ({
    id: campaign.id,
  }));
}

async function getCampaignData(id: string) {
  // In a real application, this would fetch from a database or API
  // For static export, we simulate data based on the ID
  // Adding a safety check to ensure id is not undefined
  const safeId = id || 'default';
  
  const campaign = {
    id: safeId,
    title: safeId.includes('summer') ? "Summer Fashion Launch" : safeId.includes('test') ? "Test Campaign" : `Campaign ${safeId}`,
    description: safeId.includes('summer') ? "Promote our new summer collection with fashion influencers via Instagram Stories" : safeId.includes('test') ? "Testing campaign for new features" : `Description for campaign ${safeId}`,
    startDate: "2023-06-01",
    endDate: "2023-06-30",
    budget: 15000,
    spent: safeId === '1' ? 15000 : safeId === '2' ? 12000 : 10000,
    status: "Completed",
    creators: safeId === '1' ? 12 : safeId === '2' ? 8 : 10,
    roi: safeId === '1' ? 3.2 : safeId === '2' ? 2.8 : 2.5,
    impressions: 420500,
    engagements: 31200,
    engagementRate: 7.4,
    storyViews: 380200,
    storyCompletions: 285000,
    storyCompletionRate: 75.0
  };

  // Mock data for selected creators in this campaign
  const campaignCreators = [
    { id: 1, name: 'Sarah Johnson', category: 'Fashion', followers: '85K', engagement: '7.6%', completion: '76.0%' },
    { id: 2, name: 'Michael Chen', category: 'Lifestyle', followers: '62K', engagement: '7.9%', completion: '77.9%' },
    { id: 3, name: 'Priya Sharma', category: 'Beauty', followers: '78K', engagement: '7.6%', completion: '78.5%' },
    { id: 4, name: 'Emma Rodriguez', category: 'Travel', followers: '92K', engagement: '7.8%', completion: '79.9%' }
  ];
  
  // Hourly data for this specific campaign focusing on Instagram Stories
  const hourlyData: HourlyDataPoint[] = [
    { hour: "00:00", impressions: 1200, engagements: 85, storyViews: 1100, storyCompletions: 850 },
    { hour: "02:00", impressions: 950, engagements: 68, storyViews: 880, storyCompletions: 650 },
    { hour: "04:00", impressions: 1400, engagements: 102, storyViews: 1300, storyCompletions: 1000 },
    { hour: "06:00", impressions: 2100, engagements: 185, storyViews: 1950, storyCompletions: 1500 },
    { hour: "08:00", impressions: 3200, engagements: 280, storyViews: 2950, storyCompletions: 2200 },
    { hour: "10:00", impressions: 4800, engagements: 420, storyViews: 4400, storyCompletions: 3300 },
    { hour: "12:00", impressions: 5600, engagements: 510, storyViews: 5150, storyCompletions: 3900 },
    { hour: "14:00", impressions: 6100, engagements: 550, storyViews: 5600, storyCompletions: 4200 },
    { hour: "16:00", impressions: 5800, engagements: 520, storyViews: 5300, storyCompletions: 4000 },
    { hour: "18:00", impressions: 4900, engagements: 430, storyViews: 4500, storyCompletions: 3400 },
    { hour: "20:00", impressions: 3700, engagements: 310, storyViews: 3400, storyCompletions: 2600 },
    { hour: "22:00", impressions: 2400, engagements: 195, storyViews: 2200, storyCompletions: 1700 },
  ];

  return { campaign, campaignCreators, hourlyData };
}

export default async function CampaignDetailPage({ params }: { params: { id: string } }) {
  const { campaign, campaignCreators, hourlyData } = await getCampaignData(params.id);

  return (
    <div className="text-gray-900">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">{campaign.title}</h1>
      <p className="text-gray-600 mb-6 sm:mb-8">{campaign.description}</p>

      {/* Campaign Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
          <p className="text-gray-600 text-xs sm:text-sm">Instagram Story Views</p>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800">{campaign.storyViews.toLocaleString()}</h3>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
          <p className="text-gray-600 text-xs sm:text-sm">Story Completions</p>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800">{campaign.storyCompletions.toLocaleString()}</h3>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
          <p className="text-gray-600 text-xs sm:text-sm">Completion Rate</p>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800">{campaign.storyCompletionRate}%</h3>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
          <p className="text-gray-600 text-xs sm:text-sm">ROI</p>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800">{campaign.roi}x</h3>
        </div>
      </div>

      {/* Hourly Performance Section */}
      <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">Instagram Story Performance Report</h2>
        
        <div className="grid grid-cols-1 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="h-40 sm:h-64 flex items-center justify-center">
            <HourlyBarChart 
              data={hourlyData} 
              dataKey="storyViews" 
              color="#4f46e5" 
              title="Story Views Per Hour" 
            />
          </div>
          
          <div className="h-40 sm:h-64 flex items-center justify-center">
            <HourlyBarChart 
              data={hourlyData} 
              dataKey="storyCompletions" 
              color="#10b981" 
              title="Story Completions Per Hour" 
            />
          </div>
          
          <div className="h-40 sm:h-64 flex items-center justify-center">
            <HourlyBarChart 
              data={hourlyData} 
              dataKey="engagements" 
              color="#f59e0b" 
              title="Engagements Per Hour" 
            />
          </div>
        </div>
        
        <div className="h-48 sm:h-72 flex items-center justify-center">
          <HourlyLineChart data={hourlyData} />
        </div>
      </div>

      {/* Campaign Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 mb-6">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Instagram Story Performance Overview</h2>
            <div className="h-40 sm:h-64 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-4xl sm:text-5xl mb-2">📱</div>
                <p className="text-sm sm:text-base">Detailed Instagram Story performance metrics for this campaign</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Top Performing Creators</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Creator</th>
                    <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                    <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Followers</th>
                    <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Engagement</th>
                    <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Story Completion</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {campaignCreators.map((creator: any) => (
                    <tr key={creator.id}>
                      <td className="px-3 sm:px-6 py-3 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10">
                            <img className="h-8 w-8 sm:h-10 sm:w-10 rounded-full" src={`https://randomuser.me/api/portraits/${creator.category === 'Lifestyle' || creator.category === 'Tech' ? 'men' : 'women'}/${creator.id === 1 ? 32 : creator.id === 2 ? 22 : creator.id === 3 ? 44 : 68}.jpg`} alt={creator.name} />
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">{creator.name}</div>
                            <div className="text-xs sm:text-sm text-gray-500">{creator.category}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 sm:px-6 py-3 whitespace-nowrap text-sm text-gray-500">{creator.category}</td>
                      <td className="px-3 sm:px-6 py-3 whitespace-nowrap text-sm text-gray-500">{creator.followers}</td>
                      <td className="px-3 sm:px-6 py-3 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{creator.engagement}</div>
                      </td>
                      <td className="px-3 sm:px-6 py-3 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{creator.completion}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 mb-6">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Campaign Details</h2>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Status</p>
                <p className="font-medium text-sm sm:text-base">{campaign.status}</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Duration</p>
                <p className="font-medium text-sm sm:text-base">
                  {new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Budget</p>
                <p className="font-medium text-sm sm:text-base">₹{campaign.budget.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Amount Spent</p>
                <p className="font-medium text-sm sm:text-base">₹{campaign.spent.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Number of Creators</p>
                <p className="font-medium text-sm sm:text-base">{campaign.creators}</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Total Story Views</p>
                <p className="font-medium text-sm sm:text-base">{campaign.storyViews.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Story Completion Rate</p>
                <p className="font-medium text-sm sm:text-base">{campaign.storyCompletionRate}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Actions</h2>
            <div className="space-y-3">
              <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm sm:text-base">
                Download Report
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm sm:text-base">
                Duplicate Campaign
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm sm:text-base">
                Share Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}