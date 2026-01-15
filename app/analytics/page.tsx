'use client';

import Link from 'next/link';

// Mock data for analytics
const analyticsData = {
  totalStoryViews: 1245320,
  totalStoryCompletions: 954800,
  storyCompletionRate: 76.7,
  totalEngagements: 87540,
  avgEngagementRate: 7.03
};

const campaignPerformance = [
  { name: "Jan", storyViews: 40000, storyCompletions: 32000, engagements: 3000 },
  { name: "Feb", storyViews: 30000, storyCompletions: 23000, engagements: 2500 },
  { name: "Mar", storyViews: 20000, storyCompletions: 15000, engagements: 1500 },
  { name: "Apr", storyViews: 27800, storyCompletions: 21000, engagements: 2000 },
  { name: "May", storyViews: 18900, storyCompletions: 14000, engagements: 1200 },
  { name: "Jun", storyViews: 23900, storyCompletions: 18000, engagements: 1800 },
  { name: "Jul", storyViews: 34900, storyCompletions: 26000, engagements: 2800 },
];

// Hourly data for live campaigns
const hourlyData = [
  { hour: "00:00", storyViews: 1200, storyCompletions: 950, engagements: 85 },
  { hour: "02:00", storyViews: 950, storyCompletions: 720, engagements: 68 },
  { hour: "04:00", storyViews: 1400, storyCompletions: 1080, engagements: 102 },
  { hour: "06:00", storyViews: 2100, storyCompletions: 1650, engagements: 185 },
  { hour: "08:00", storyViews: 3200, storyCompletions: 2400, engagements: 280 },
  { hour: "10:00", storyViews: 4800, storyCompletions: 3600, engagements: 420 },
  { hour: "12:00", storyViews: 5600, storyCompletions: 4200, engagements: 510 },
  { hour: "14:00", storyViews: 6100, storyCompletions: 4600, engagements: 550 },
  { hour: "16:00", storyViews: 5800, storyCompletions: 4350, engagements: 520 },
  { hour: "18:00", storyViews: 4900, storyCompletions: 3650, engagements: 430 },
  { hour: "20:00", storyViews: 3700, storyCompletions: 2750, engagements: 310 },
  { hour: "22:00", storyViews: 2400, storyCompletions: 1800, engagements: 195 },
];

// Function to create a bar chart with SVG
const BarChart = ({ data, dataKey, color, title }: { data: typeof campaignPerformance, dataKey: keyof typeof campaignPerformance[0], color: string, title: string }) => {
  // Find max value for scaling
  const maxValue = Math.max(...data.map(item => Number(item[dataKey])));
  
  return (
    <div className="w-full">
      <h3 className="text-center font-medium text-gray-700 mb-4">{title}</h3>
      <div className="flex items-end h-64 border-b border-l border-gray-200 pl-4 pb-4">
        {data.map((item, index) => {
          const height = maxValue > 0 ? (Number(item[dataKey]) / maxValue) * 200 : 0;
          return (
            <div key={index} className="flex flex-col items-center flex-1 px-1">
              <div className="text-xs text-gray-500 mb-1" style={{ marginBottom: '2px' }}>
                {Number(item[dataKey]).toLocaleString()}
              </div>
              <div 
                className="w-4/5 rounded-t transition-all duration-500 ease-out"
                style={{ 
                  height: `${height}px`,
                  backgroundColor: color,
                  minHeight: height > 0 ? '4px' : '0px'
                }}
              ></div>
              <div className="text-xs text-gray-500 mt-2">{item.name}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Hourly bar chart component
const HourlyBarChart = ({ data, dataKey, color, title }: { data: typeof hourlyData, dataKey: keyof typeof hourlyData[0], color: string, title: string }) => {
  // Find max value for scaling
  const maxValue = Math.max(...data.map(item => Number(item[dataKey])));
  
  return (
    <div className="w-full">
      <h3 className="text-center font-medium text-gray-700 mb-4">{title}</h3>
      <div className="flex items-end h-64 border-b border-l border-gray-200 pl-4 pb-4">
        {data.map((item, index) => {
          const height = maxValue > 0 ? (Number(item[dataKey]) / maxValue) * 200 : 0;
          return (
            <div key={index} className="flex flex-col items-center flex-1 px-0.5">
              <div className="text-xs text-gray-500 mb-1" style={{ marginBottom: '2px' }}>
                {Number(item[dataKey]).toLocaleString()}
              </div>
              <div 
                className="w-3/4 rounded-t transition-all duration-500 ease-out"
                style={{ 
                  height: `${height}px`,
                  backgroundColor: color,
                  minHeight: height > 0 ? '4px' : '0px'
                }}
              ></div>
              <div className="text-[8px] text-gray-500 mt-1">{item.hour}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Line chart component
const LineChart = ({ data }: { data: typeof campaignPerformance }) => {
  // Calculate min and max for scaling
  const storyViews = data.map(item => item.storyViews);
  const storyCompletions = data.map(item => item.storyCompletions);
  const maxStoryViews = Math.max(...storyViews);
  const maxStoryCompletions = Math.max(...storyCompletions);
  
  // Create path for story views
  const storyViewPoints = storyViews.map((val, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - (val / maxStoryViews) * 100;
    return `${x}% ${y}%`;
  }).join(', ');
  
  // Create path for story completions
  const storyCompletionPoints = storyCompletions.map((val, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - (val / maxStoryCompletions) * 100;
    return `${x}% ${y}%`;
  }).join(', ');

  return (
    <div className="w-full">
      <h3 className="text-center font-medium text-gray-700 mb-4">Instagram Story Performance Trend</h3>
      <div className="h-64 border-b border-l border-gray-200 pl-4 pb-4 relative">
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
            strokeWidth="2"
            points={storyViewPoints}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          
          {/* Story Completions line */}
          <polyline
            fill="none"
            stroke="#10b981"
            strokeWidth="2"
            points={storyCompletionPoints}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          
          {/* Data points for story views */}
          {storyViews.map((val, i) => {
            const x = (i / (data.length - 1)) * 100;
            const y = 100 - (val / maxStoryViews) * 100;
            return (
              <circle 
                key={`view-${i}`} 
                cx={`${x}%`} 
                cy={`${y}%`} 
                r="1.5" 
                fill="#4f46e5" 
              />
            );
          })}
          
          {/* Data points for story completions */}
          {storyCompletions.map((val, i) => {
            const x = (i / (data.length - 1)) * 100;
            const y = 100 - (val / maxStoryCompletions) * 100;
            return (
              <circle 
                key={`comp-${i}`} 
                cx={`${x}%`} 
                cy={`${y}%`} 
                r="1.5" 
                fill="#10b981" 
              />
            );
          })}
        </svg>
        
        {/* Legend */}
        <div className="absolute top-2 right-4 flex space-x-4">
          <div className="flex items-center">
            <div className="w-3 h-0.5 bg-indigo-600 mr-1"></div>
            <span className="text-xs text-gray-600">Story Views</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-0.5 bg-green-500 mr-1"></div>
            <span className="text-xs text-gray-600">Story Completions</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Hourly line chart component
const HourlyLineChart = ({ data }: { data: typeof hourlyData }) => {
  // Calculate min and max for scaling
  const storyViews = data.map(item => item.storyViews);
  const storyCompletions = data.map(item => item.storyCompletions);
  const engagements = data.map(item => item.engagements);
  const maxStoryViews = Math.max(...storyViews);
  const maxStoryCompletions = Math.max(...storyCompletions);
  const maxEngagements = Math.max(...engagements);
  
  // Create path for story views
  const storyViewPoints = storyViews.map((val, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - (val / maxStoryViews) * 100;
    return `${x}% ${y}%`;
  }).join(', ');
  
  // Create path for story completions
  const storyCompletionPoints = storyCompletions.map((val, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - (val / maxStoryCompletions) * 100;
    return `${x}% ${y}%`;
  }).join(', ');
  
  // Create path for engagements
  const engagementPoints = engagements.map((val, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - (val / maxEngagements) * 100;
    return `${x}% ${y}%`;
  }).join(', ');

  return (
    <div className="w-full">
      <h3 className="text-center font-medium text-gray-700 mb-4">Instagram Story Performance (Hourly)</h3>
      <div className="h-64 border-b border-l border-gray-200 pl-4 pb-4 relative">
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
            strokeWidth="2"
            points={storyViewPoints}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          
          {/* Story Completions line */}
          <polyline
            fill="none"
            stroke="#10b981"
            strokeWidth="2"
            points={storyCompletionPoints}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          
          {/* Engagements line */}
          <polyline
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2"
            points={engagementPoints}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          
          {/* Data points for story views */}
          {storyViews.map((val, i) => {
            const x = (i / (data.length - 1)) * 100;
            const y = 100 - (val / maxStoryViews) * 100;
            return (
              <circle 
                key={`view-${i}`} 
                cx={`${x}%`} 
                cy={`${y}%`} 
                r="1.2" 
                fill="#4f46e5" 
              />
            );
          })}
          
          {/* Data points for story completions */}
          {storyCompletions.map((val, i) => {
            const x = (i / (data.length - 1)) * 100;
            const y = 100 - (val / maxStoryCompletions) * 100;
            return (
              <circle 
                key={`comp-${i}`} 
                cx={`${x}%`} 
                cy={`${y}%`} 
                r="1.2" 
                fill="#10b981" 
              />
            );
          })}
          
          {/* Data points for engagements */}
          {engagements.map((val, i) => {
            const x = (i / (data.length - 1)) * 100;
            const y = 100 - (val / maxEngagements) * 100;
            return (
              <circle 
                key={`eng-${i}`} 
                cx={`${x}%`} 
                cy={`${y}%`} 
                r="1.2" 
                fill="#f59e0b" 
              />
            );
          })}
        </svg>
        
        {/* Legend */}
        <div className="absolute top-2 right-2 flex flex-col space-y-1">
          <div className="flex items-center">
            <div className="w-3 h-0.5 bg-indigo-600 mr-1"></div>
            <span className="text-xs text-gray-600">Story Views</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-0.5 bg-green-500 mr-1"></div>
            <span className="text-xs text-gray-600">Story Completions</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-0.5 bg-amber-500 mr-1"></div>
            <span className="text-xs text-gray-600">Engagements</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function AnalyticsPage() {
  return (
    <div className="text-gray-900">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Instagram Story Analytics Dashboard</h1>
        <p className="text-gray-600">Track the performance of your Instagram Story campaigns and ROI</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-600 text-sm">Total Story Views</p>
          <h3 className="text-2xl font-bold text-gray-800">{analyticsData.totalStoryViews.toLocaleString()}</h3>
          <p className="text-green-500 text-sm mt-2">+12.5% from last month</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-600 text-sm">Total Story Completions</p>
          <h3 className="text-2xl font-bold text-gray-800">{analyticsData.totalStoryCompletions.toLocaleString()}</h3>
          <p className="text-green-500 text-sm mt-2">+8.3% from last month</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-600 text-sm">Story Completion Rate</p>
          <h3 className="text-2xl font-bold text-gray-800">{analyticsData.storyCompletionRate}%</h3>
          <p className="text-green-500 text-sm mt-2">+0.8% from last month</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-600 text-sm">Total Engagements</p>
          <h3 className="text-2xl font-bold text-gray-800">{analyticsData.totalEngagements.toLocaleString()}</h3>
          <p className="text-green-500 text-sm mt-2">+15.2% from last month</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-600 text-sm">Avg. Engagement Rate</p>
          <h3 className="text-2xl font-bold text-gray-800">{analyticsData.avgEngagementRate}%</h3>
          <p className="text-green-500 text-sm mt-2">+0.5% from last month</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Performance Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Story Views Overview</h2>
          <div className="h-80 flex items-center justify-center">
            <BarChart 
              data={campaignPerformance} 
              dataKey="storyViews" 
              color="#4f46e5" 
              title="Monthly Story Views" 
            />
          </div>
        </div>

        {/* Engagement Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Story Completions Overview</h2>
          <div className="h-80 flex items-center justify-center">
            <BarChart 
              data={campaignPerformance} 
              dataKey="storyCompletions" 
              color="#10b981" 
              title="Monthly Story Completions" 
            />
          </div>
        </div>
      </div>
      
      {/* Combined Line Chart */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Instagram Story Performance Trend Analysis</h2>
        <div className="h-96 flex items-center justify-center">
          <LineChart data={campaignPerformance} />
        </div>
      </div>
      
      {/* Live Campaign Hourly Data */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Hourly Story Views</h2>
          <div className="h-80 flex items-center justify-center">
            <HourlyBarChart 
              data={hourlyData} 
              dataKey="storyViews" 
              color="#4f46e5" 
              title="Story Views Per Hour" 
            />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Hourly Story Completions</h2>
          <div className="h-80 flex items-center justify-center">
            <HourlyBarChart 
              data={hourlyData} 
              dataKey="storyCompletions" 
              color="#10b981" 
              title="Story Completions Per Hour" 
            />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Hourly Engagements</h2>
          <div className="h-80 flex items-center justify-center">
            <HourlyBarChart 
              data={hourlyData} 
              dataKey="engagements" 
              color="#f59e0b" 
              title="Engagements Per Hour" 
            />
          </div>
        </div>
      </div>
      
      {/* Live Campaign Hourly Line Chart */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Live Instagram Story Performance (Hourly)</h2>
        <div className="h-96 flex items-center justify-center">
          <HourlyLineChart data={hourlyData} />
        </div>
      </div>

      {/* Campaign Performance Cards */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Top Performing Instagram Story Campaigns</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Story Views</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Story Completions</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Completion Rate</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">Summer Fashion Launch</div>
                  <div className="text-sm text-gray-500">Launched Jun 1, 2023</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">420,500</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">312,000</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">74.2%</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <Link href="/campaign/1" className="text-indigo-600 hover:text-indigo-900">View Report</Link>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">Tech Product Demo</div>
                  <div className="text-sm text-gray-500">Launched Jun 15, 2023</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">580,200</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">420,500</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">72.5%</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <Link href="/campaign/2" className="text-indigo-600 hover:text-indigo-900">View Report</Link>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">Wellness Challenge</div>
                  <div className="text-sm text-gray-500">Launched Jun 20, 2023</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">320,100</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">235,800</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">73.7%</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <Link href="/campaign/3" className="text-indigo-600 hover:text-indigo-900">View Report</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}