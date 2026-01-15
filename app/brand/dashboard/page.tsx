'use client';

import { useState } from 'react';

// Enhanced navigation function with debugging
const navigateTo = (path: string) => {
  console.log('=== NAVIGATION DEBUG INFO ===');
  console.log('Attempting to navigate to:', path);
  console.log('Current location:', window.location.href);
  console.log('Timestamp:', new Date().toISOString());
  
  try {
    // Force a hard navigation to ensure it works
    window.location.assign(path);
    console.log('Navigation initiated successfully');
  } catch (error) {
    console.error('Navigation failed:', error);
    // Fallback: try direct assignment
    window.location.href = path;
  }
};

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
  creators: number;
  status: string;
  progress: number;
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
  { id: 1, name: 'Summer Fashion Collection', creators: 12, status: 'Active', progress: 75 },
  { id: 2, name: 'Tech Product Launch', creators: 8, status: 'Active', progress: 45 },
  { id: 3, name: 'Wellness Challenge', creators: 15, status: 'Completed', progress: 100 },
  { id: 4, name: 'Home Decor Trends', creators: 6, status: 'Pending', progress: 20 },
];

export default function BrandDashboardPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <div 
                className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent cursor-pointer"
                onClick={() => navigateTo('/')}
              >
                CreatorHub
              </div>
            </div>
            
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button className="p-1 rounded-full text-gray-500 hover:text-gray-700 focus:outline-none">
                <svg className="h-5 sm:h-6 w-5 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              
              <div className="relative">
                <div className="flex items-center cursor-pointer">
                  <div className="h-7 sm:h-8 w-7 sm:w-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                    <span className="text-white font-medium text-xs sm:text-sm">AB</span>
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-700 hidden md:block">Admin</span>
                </div>
              </div>
              
              {/* Mobile menu button */}
              <button 
                className="lg:hidden p-2 rounded-md text-gray-500 hover:text-gray-700"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <svg className="h-5 sm:h-6 w-5 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar - Mobile Menu */}
          <div className={`fixed inset-0 z-40 bg-gray-600 bg-opacity-75 transition-opacity ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'} lg:hidden`} 
               onClick={() => setMobileMenuOpen(false)}>
          </div>
          
          <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:w-1/4`}>
            <div className="h-full overflow-y-auto p-4 sm:p-6">
              <div className="mb-6 sm:mb-8">
                <h2 className="text-lg font-semibold text-gray-800 mb-3 sm:mb-4">Navigation</h2>
                <nav className="space-y-1 sm:space-y-2">
                  <div 
                    className="flex items-center px-3 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-md cursor-pointer"
                    onClick={() => navigateTo('/brand/dashboard')}
                  >
                    <svg className="mr-3 h-5 w-5 text-indigo-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                    </svg>
                    Dashboard
                  </div>
                  
                  <div 
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md cursor-pointer"
                    onClick={() => navigateTo('/brand/create-campaign')}
                  >
                    <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                    Create Campaign
                  </div>
                  
                  <div 
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md cursor-pointer"
                    onClick={() => navigateTo('/brand/upcoming-campaigns')}
                  >
                    <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    Upcoming Campaigns
                  </div>
                  
                  <div 
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md cursor-pointer"
                    onClick={() => navigateTo('/brand/live-campaigns')}
                  >
                    <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    Live Campaigns
                  </div>
                  
                  <div 
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md cursor-pointer"
                    onClick={() => navigateTo('/brand/previous-campaigns')}
                  >
                    <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.707-10.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.415L9.414 11H13a1 1 0 100-2H9.414l1.293-1.293z" clipRule="evenodd" />
                    </svg>
                    Previous Campaigns
                  </div>
                  
                  <div 
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md cursor-pointer"
                    onClick={() => navigateTo('/brand/analytics')}
                  >
                    <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                    </svg>
                    Analytics
                  </div>
                  
                  <div 
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md cursor-pointer"
                    onClick={() => navigateTo('/brand/recommendations')}
                  >
                    <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    Recommendations
                  </div>
                  
                  <div 
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md mt-4 pt-4 border-t border-gray-200 cursor-pointer"
                    onClick={() => navigateTo('/')}
                  >
                    <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
                    </svg>
                    Back to Home
                  </div>
                </nav>
              </div>
              
              <div className="mt-auto pt-6 sm:pt-8 border-t border-gray-200">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                    <span className="text-white font-medium text-sm">AB</span>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-800">Acme Inc.</p>
                    <p className="text-xs text-gray-500 truncate">admin@acme.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="w-full lg:w-3/4">
            <div className="mb-6 sm:mb-8">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Welcome back, Admin!</h1>
              <p className="text-gray-600 text-sm sm:text-base">Here's what's happening with your campaigns today.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
              <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 border border-gray-100">
                <h3 className="text-xs sm:text-sm font-medium text-gray-500">Total Campaigns</h3>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">24</p>
                <p className="text-xs sm:text-sm text-green-600 mt-1">+3 this month</p>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 border border-gray-100">
                <h3 className="text-xs sm:text-sm font-medium text-gray-500">Active Campaigns</h3>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">8</p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">Currently running</p>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 border border-gray-100">
                <h3 className="text-xs sm:text-sm font-medium text-gray-500">Total Creators</h3>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">142</p>
                <p className="text-xs sm:text-sm text-green-600 mt-1">+12 this month</p>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 border border-gray-100">
                <h3 className="text-xs sm:text-sm font-medium text-gray-500">Avg. Engagement</h3>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">6.8%</p>
                <p className="text-xs sm:text-sm text-green-600 mt-1">+0.4% from last week</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mb-6 sm:mb-8">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
                <div 
                  className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 sm:p-6 border border-gray-100 hover:shadow-md transition-shadow cursor-pointer min-h-[120px]"
                  onClick={() => navigateTo('/brand/create-campaign')}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-indigo-100 p-2 sm:p-3 rounded-full mb-2 sm:mb-3">
                      <svg className="w-5 sm:w-6 h-5 sm:h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                    <h3 className="font-medium text-gray-800 text-sm sm:text-base">Create Campaign</h3>
                  </div>
                </div>
                
                <div 
                  className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-xl p-4 sm:p-6 border border-gray-100 hover:shadow-md transition-shadow cursor-pointer min-h-[120px]"
                  onClick={() => navigateTo('/brand/upcoming-campaigns')}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-blue-100 p-2 sm:p-3 rounded-full mb-2 sm:mb-3">
                      <svg className="w-5 sm:w-6 h-5 sm:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="font-medium text-gray-800 text-sm sm:text-base">Upcoming Campaigns</h3>
                  </div>
                </div>
                
                <div 
                  className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 sm:p-6 border border-gray-100 hover:shadow-md transition-shadow cursor-pointer min-h-[120px]"
                  onClick={() => navigateTo('/brand/live-campaigns')}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-green-100 p-2 sm:p-3 rounded-full mb-2 sm:mb-3">
                      <svg className="w-5 sm:w-6 h-5 sm:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="font-medium text-gray-800 text-sm sm:text-base">Live Campaigns</h3>
                  </div>
                </div>
                
                <div 
                  className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-xl p-4 sm:p-6 border border-gray-100 hover:shadow-md transition-shadow cursor-pointer min-h-[120px]"
                  onClick={() => navigateTo('/brand/previous-campaigns')}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-blue-100 p-2 sm:p-3 rounded-full mb-2 sm:mb-3">
                      <svg className="w-5 sm:w-6 h-5 sm:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 002 2h2a2 2 0 002-2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                      </svg>
                    </div>
                    <h3 className="font-medium text-gray-800 text-sm sm:text-base">Previous Campaigns</h3>
                  </div>
                </div>
                
                <div 
                  className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-4 sm:p-6 border border-gray-100 hover:shadow-md transition-shadow cursor-pointer min-h-[120px]"
                  onClick={() => navigateTo('/brand/analytics')}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-purple-100 p-2 sm:p-3 rounded-full mb-2 sm:mb-3">
                      <svg className="w-5 sm:w-6 h-5 sm:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <h3 className="font-medium text-gray-800 text-sm sm:text-base">Analytics</h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Overview */}
            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 border border-gray-100 mb-6 sm:mb-8">
              <div className="mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">Performance Overview</h2>
                <p className="text-gray-600 text-sm sm:text-base">Instagram Story Performance (Hourly)</p>
              </div>
              <div className="bg-gray-50 p-4 sm:p-6 rounded-xl overflow-x-auto">
                <div className="min-w-max">
                  <BarChart data={hourlyData} />
                </div>
              </div>
            </div>

            {/* Recent Campaigns */}
            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 border border-gray-100">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Recent Campaigns</h2>
              <div className="space-y-3 sm:space-y-4">
                {campaigns.map((campaign) => (
                  <div key={campaign.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 sm:p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="mb-2 sm:mb-0">
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base">{campaign.name}</h3>
                      <p className="text-xs sm:text-sm text-gray-500">{campaign.creators} creators</p>
                    </div>
                    <div className="flex items-center space-x-2 sm:space-x-4 w-full sm:w-auto">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        campaign.status === 'Active' ? 'bg-green-100 text-green-800' :
                        campaign.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {campaign.status}
                      </span>
                      <div className="w-16 sm:w-32 bg-gray-200 rounded-full h-2 flex-1">
                        <div 
                          className={`h-2 rounded-full ${
                            campaign.progress === 100 ? 'bg-green-600' : 
                            campaign.progress > 50 ? 'bg-blue-600' : 'bg-yellow-500'
                          }`} 
                          style={{ width: `${campaign.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-xs sm:text-sm text-gray-500 w-8 sm:w-10">{campaign.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}