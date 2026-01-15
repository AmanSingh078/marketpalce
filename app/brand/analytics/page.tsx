'use client';

import { useState } from 'react';
import Link from 'next/link';

// Define types
interface HourlyDataPoint {
  hour: string;
  views: number;
  completions: number;
  engagements: number;
}

interface Campaign {
  id: number;
  name: string;
  brand: string;
  roi: number;
  reach: number;
  engagement: number;
}

// Hourly data for performance chart
const hourlyData: HourlyDataPoint[] = [
  { hour: "00:00", views: 1200, completions: 950, engagements: 85 },
  { hour: "02:00", views: 950, completions: 720, engagements: 68 },
  { hour: "04:00", views: 1400, completions: 1080, engagements: 102 },
  { hour: "06:00", views: 2100, completions: 1650, engagements: 185 },
  { hour: "08:00", views: 3200, completions: 2400, engagements: 280 },
  { hour: "10:00", views: 4800, completions: 3600, engagements: 420 },
  { hour: "12:00", views: 5600, completions: 4200, engagements: 510 },
  { hour: "14:00", views: 6100, completions: 4600, engagements: 550 },
  { hour: "16:00", views: 5800, completions: 4350, engagements: 520 },
  { hour: "18:00", views: 4900, completions: 3650, engagements: 430 },
  { hour: "20:00", views: 3700, completions: 2750, engagements: 310 },
  { hour: "22:00", views: 2400, completions: 1800, engagements: 195 },
];

// Mock data for campaigns
const campaigns: Campaign[] = [
  { id: 1, name: 'Summer Fashion Collection', brand: 'StyleCo', roi: 245, reach: 125000, engagement: 6.8 },
  { id: 2, name: 'Tech Product Launch', brand: 'GadgetWorld', roi: 180, reach: 89000, engagement: 4.2 },
  { id: 3, name: 'Wellness Challenge', brand: 'HealthyLife', roi: 310, reach: 156000, engagement: 8.1 },
  { id: 4, name: 'Home Decor Trends', brand: 'HomeStyle', roi: 150, reach: 67000, engagement: 3.9 },
];

export default function AnalyticsPage() {
  // Bar chart component for performance
  const BarChart = ({ data }: { data: HourlyDataPoint[] }) => {
    // Find max value for scaling
    const maxValue = Math.max(
      ...data.flatMap(item => [item.views, item.completions, item.engagements])
    );
    
    return (
      <div className="w-full">
        <div className="flex items-end h-64 border-b border-l border-gray-200 pl-4 pb-4">
          {data.map((item, index) => {
            const heightViews = maxValue > 0 ? (item.views / maxValue) * 200 : 0;
            const heightCompletions = maxValue > 0 ? (item.completions / maxValue) * 200 : 0;
            const heightEngagements = maxValue > 0 ? (item.engagements / maxValue) * 200 : 0;
            
            return (
              <div key={index} className="flex flex-col items-center flex-1 px-0.5">
                <div className="flex items-end h-64 space-x-0.5">
                  <div 
                    className="w-1/3 rounded-t transition-all duration-500 ease-out"
                    style={{ 
                      height: `${heightViews}px`,
                      backgroundColor: '#4f46e5',
                      minHeight: heightViews > 0 ? '4px' : '0px'
                    }}
                  ></div>
                  <div 
                    className="w-1/3 rounded-t transition-all duration-500 ease-out"
                    style={{ 
                      height: `${heightCompletions}px`,
                      backgroundColor: '#10b981',
                      minHeight: heightCompletions > 0 ? '4px' : '0px'
                    }}
                  ></div>
                  <div 
                    className="w-1/3 rounded-t transition-all duration-500 ease-out"
                    style={{ 
                      height: `${heightEngagements}px`,
                      backgroundColor: '#f97316',
                      minHeight: heightEngagements > 0 ? '4px' : '0px'
                    }}
                  ></div>
                </div>
                <div className="text-[8px] text-gray-500 mt-1">{item.hour}</div>
              </div>
            );
          })}
        </div>
        
        {/* Legend */}
        <div className="flex justify-center space-x-6 mt-4">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-indigo-600 mr-1"></div>
            <span className="text-xs text-gray-600">Views</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-green-500 mr-1"></div>
            <span className="text-xs text-gray-600">Completions</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-orange-500 mr-1"></div>
            <span className="text-xs text-gray-600">Engagements</span>
          </div>
        </div>
      </div>
    );
  };

  // Area chart component for ROI trend
  const AreaChart = () => {
    const roiData = [65, 70, 75, 80, 78, 82, 85, 90, 88, 92, 95, 100];
    const maxRoi = Math.max(...roiData);
    
    return (
      <div className="w-full h-64">
        <div className="h-full flex items-end border-b border-l border-gray-200 pl-4 pb-4">
          {roiData.map((value, index) => {
            const height = (value / maxRoi) * 200;
            return (
              <div key={index} className="flex-1 flex flex-col items-center px-0.5">
                <div 
                  className="w-full rounded-t bg-gradient-to-t from-indigo-500 to-indigo-300 transition-all duration-500 ease-out"
                  style={{ 
                    height: `${height}px`,
                    minHeight: height > 0 ? '4px' : '0px'
                  }}
                ></div>
                <div className="text-[8px] text-gray-500 mt-1">{index + 1}M</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                CreatorHub
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-1 rounded-full text-gray-500 hover:text-gray-700 focus:outline-none">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              
              <div className="ml-3 relative">
                <div className="flex items-center cursor-pointer">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                    <span className="text-white font-medium">AB</span>
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-700 hidden sm:block">Admin</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow p-6 mb-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Navigation</h2>
              <nav className="space-y-2">
                <Link href="/brand/dashboard" className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md">
                  <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                  </svg>
                  Dashboard
                </Link>
                
                <Link href="/brand/create-campaign" className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md">
                  <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                  Create Campaign
                </Link>
                
                <Link href="/brand/upcoming-campaigns" className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md">
                  <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  Upcoming Campaigns
                </Link>
                
                <Link href="/brand/live-campaigns" className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md">
                  <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.707-10.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L9.414 11H13a1 1 0 100-2H9.414l1.293-1.293z" clipRule="evenodd" />
                  </svg>
                  Live Campaigns
                </Link>
                
                <Link href="/brand/previous-campaigns" className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md">
                  <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.707-10.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L9.414 11H13a1 1 0 100-2H9.414l1.293-1.293z" clipRule="evenodd" />
                  </svg>
                  Previous Campaigns
                </Link>
                
                <Link href="/brand/analytics" className="flex items-center px-3 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-md">
                  <svg className="mr-3 h-5 w-5 text-indigo-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                  </svg>
                  Analytics
                </Link>
                
                <Link href="/brand/recommendations" className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md">
                  <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  Recommendations
                </Link>
                
                <Link href="/" className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md mt-4 pt-4 border-t border-gray-200">
                  <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
                  </svg>
                  Back to Home
                </Link>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="w-full lg:w-3/4">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
              <p className="text-gray-600">Track and analyze your campaign performance</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-sm font-medium text-gray-500">Total Reach</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">327K</p>
                <p className="text-sm text-green-600 mt-1">+12% from last month</p>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-sm font-medium text-gray-500">Avg. Engagement</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">5.8%</p>
                <p className="text-sm text-green-600 mt-1">+0.4% from last month</p>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-sm font-medium text-gray-500">Avg. ROI</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">221%</p>
                <p className="text-sm text-green-600 mt-1">+15% from last month</p>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-sm font-medium text-gray-500">Conversion Rate</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">3.2%</p>
                <p className="text-sm text-green-600 mt-1">+0.3% from last month</p>
              </div>
            </div>

            {/* Performance Overview */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">Performance Overview</h2>
                <p className="text-gray-600">Instagram Story Performance (Hourly)</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <BarChart data={hourlyData} />
              </div>
            </div>

            {/* ROI Trend */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">ROI Trend</h2>
                <p className="text-gray-600">Return on investment over the past year</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <AreaChart />
              </div>
            </div>

            {/* Top Performing Campaigns */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Top Performing Campaigns</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Brand</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ROI</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reach</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Engagement</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {campaigns.map((campaign) => (
                      <tr key={campaign.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{campaign.brand}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`text-sm font-medium ${campaign.roi > 200 ? 'text-green-600' : 'text-gray-900'}`}>
                            {campaign.roi}% ROI
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{campaign.reach.toLocaleString()}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{campaign.engagement}%</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}