'use client';

import { useState } from 'react';
import Link from 'next/link';

// Mock data
const creatorProfile = {
  name: 'Priya Sharma',
  instagramUsername: 'priyacrafts',
  avatar: 'PS',
  isVerified: true,
  followers: 85000,
  engagementRate: 7.6,
  rank: 'Top 10%',
  points: 1250
};

const performanceMetrics = {
  followers: 85000,
  engagementRate: 7.6,
  storiesPosted: 12,
  avgViewsPerStory: 42000,
  totalEarnings: 45600,
  activeCampaigns: 3,
  completionRate: 92,
  responseTime: '2h',
  rank: 'Top 10%',
  points: 1250
};

const storyOffers = [
  {
    id: 1,
    brand: 'Fashion Forward',
    description: 'Summer collection launch - showcase our latest outfits in your stories',
    payout: 5000,
    requiredViews: 10000,
    progress: 75
  },
  {
    id: 2,
    brand: 'Glow Beauty',
    description: 'New skincare routine featuring our moisturizer launch',
    payout: 4000,
    requiredViews: 8000,
    progress: 45
  },
  {
    id: 3,
    brand: 'FitLife Nutrition',
    description: 'Workout challenge promotion with our protein supplements',
    payout: 3000,
    requiredViews: 6000,
    progress: 30
  }
];

const earningsSummary = {
  totalEarnings: 45600,
  thisMonth: 12500,
  pending: 8000,
  completedCampaigns: 12,
  avgPerCampaign: 3800
};

const activeStories = [
  {
    id: 1,
    brand: 'Fashion Forward',
    campaign: 'Summer Collection Launch',
    daysRemaining: 2,
    views: 42500,
    engagement: 7.2,
    status: 'active'
  },
  {
    id: 2,
    brand: 'Tech Gadgets',
    campaign: 'New Smartphone Review',
    daysRemaining: 1,
    views: 28900,
    engagement: 6.8,
    status: 'active'
  }
];

export default function CreatorDashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [acceptedOffers, setAcceptedOffers] = useState<number[]>([]);

  // Function to accept story offers
  const handleAcceptOffer = (offerId: number) => {
    setAcceptedOffers(prev => [...prev, offerId]);
    alert(`Offer accepted! You'll receive campaign details shortly.`);
  };

  // Function to view campaign details
  const handleViewCampaign = (campaignId: number) => {
    alert(`Viewing details for campaign #${campaignId}`);
  };

  // Function to view profile
  const handleViewProfile = () => {
    window.location.href = '/creator/profile';
  };

  // Function to view earnings
  const handleViewEarnings = () => {
    window.location.href = '/creator/earnings';
  };

  // Function to view offers
  const handleViewOffers = () => {
    window.location.href = '/creator/offer';
  };

  // Function to view history
  const handleViewHistory = () => {
    window.location.href = '/creator/history';
  };

  // Function to view notifications
  const handleViewNotifications = () => {
    window.location.href = '/creator/notifications';
  };

  // Function to export report
  const handleExportReport = () => {
    alert('Generating performance report... This will be downloaded shortly.');
  };

  // Function to compare periods
  const handleComparePeriods = () => {
    alert('Opening period comparison tool...');
  };

  // Function to set goals
  const handleSetGoals = () => {
    alert('Opening goal setting interface...');
  };

  // Function to view all active stories
  const handleViewAllStories = () => {
    alert('Showing all active stories...');
  };

  // Function to browse more offers
  const handleBrowseMoreOffers = () => {
    window.location.href = '/creator/offer';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <a href="/" className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                CreatorHub
              </a>
            </div>
            
            <div className="flex items-center space-x-3 sm:space-x-4">
              <button 
                onClick={handleViewNotifications}
                className="p-2 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              
              <div className="flex items-center">
                <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                  <span className="text-white font-medium text-sm">{creatorProfile.avatar}</span>
                </div>
                <span className="ml-2 text-sm font-medium text-gray-700 hidden md:block">{creatorProfile.name}</span>
              </div>
              
              {/* Mobile menu button */}
              <button 
                className="md:hidden p-2 rounded-md text-gray-500 hover:text-gray-700"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar - Mobile Menu */}
          <div className={`fixed inset-0 z-40 bg-gray-600 bg-opacity-75 transition-opacity md:hidden ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
               onClick={() => setMobileMenuOpen(false)}>
          </div>
          
          <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out md:static md:translate-x-0 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:w-1/4`}>
            <div className="h-full overflow-y-auto p-6">
              <div className="mb-8">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Navigation</h2>
                <nav className="space-y-2">
                  <a href="/creator/dashboard" className="flex items-center px-3 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-md">
                    <svg className="mr-3 h-5 w-5 text-indigo-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                    </svg>
                    Dashboard
                  </a>
                  
                  <button 
                    onClick={handleViewOffers}
                    className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md text-left"
                  >
                    <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    Offers
                  </button>
                  
                  <button 
                    onClick={handleViewEarnings}
                    className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md text-left"
                  >
                    <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    Earnings
                  </button>
                  
                  <button 
                    onClick={handleViewHistory}
                    className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md text-left"
                  >
                    <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.707-10.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.415L9.414 11H13a1 1 0 100-2H9.414l1.293-1.293z" clipRule="evenodd" />
                    </svg>
                    History
                  </button>
                  
                  <button 
                    onClick={handleViewNotifications}
                    className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md text-left"
                  >
                    <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                    </svg>
                    Notifications
                  </button>
                  
                  <button 
                    onClick={handleViewProfile}
                    className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md text-left"
                  >
                    <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                    Profile
                  </button>
                </nav>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="w-full lg:w-3/4">
            {/* Top Creator Profile Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 mb-6 sm:mb-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center w-full sm:w-auto">
                  <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <span className="text-white font-bold text-lg sm:text-xl">{creatorProfile.avatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1 mb-1">
                      <h1 className="text-lg sm:text-xl font-bold text-gray-900">{creatorProfile.name}</h1>
                      {creatorProfile.isVerified && (
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full flex items-center whitespace-nowrap">
                          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Verified
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm truncate">@{creatorProfile.instagramUsername}</p>
                  </div>
                </div>
                <button 
                  onClick={handleViewProfile}
                  className="bg-indigo-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors w-full sm:w-auto whitespace-nowrap"
                >
                  View Profile
                </button>
              </div>
            </div>

            {/* Tabs Navigation */}
            <div className="flex flex-wrap sm:flex-nowrap space-x-1 bg-gray-100 p-1 rounded-xl mb-6 overflow-x-auto">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'performance', label: 'Performance' },
                { id: 'stories', label: 'Active Stories' },
                { id: 'offers', label: 'Offers' },
                { id: 'earnings', label: 'Earnings' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2 px-3 sm:px-4 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab.id 
                      ? 'bg-white text-indigo-600 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-8">
              <div className="p-6">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-8">
                    {/* Performance Metrics Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
                      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 sm:p-5 border border-blue-100">
                        <div className="text-xl sm:text-2xl font-bold text-gray-800">{performanceMetrics.followers.toLocaleString()}</div>
                        <div className="text-xs sm:text-sm text-gray-600 mt-1 font-medium">Followers</div>
                        <p className="text-green-600 text-xs mt-1 sm:mt-2">↑ 12.5% from last month</p>
                      </div>
                      
                      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 sm:p-5 border border-green-100">
                        <div className="text-xl sm:text-2xl font-bold text-gray-800">{performanceMetrics.engagementRate}%</div>
                        <div className="text-xs sm:text-sm text-gray-600 mt-1 font-medium">Engagement Rate</div>
                        <p className="text-green-600 text-xs mt-1 sm:mt-2">↑ 1.2% from last week</p>
                      </div>
                      
                      <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-4 sm:p-5 border border-purple-100">
                        <div className="text-xl sm:text-2xl font-bold text-gray-800">{performanceMetrics.rank}</div>
                        <div className="text-xs sm:text-sm text-gray-600 mt-1 font-medium">Creator Rank</div>
                        <p className="text-green-600 text-xs mt-1 sm:mt-2">Top performer</p>
                      </div>
                      
                      <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-4 sm:p-5 border border-amber-100">
                        <div className="text-xl sm:text-2xl font-bold text-gray-800">{performanceMetrics.points}</div>
                        <div className="text-xs sm:text-sm text-gray-600 mt-1 font-medium">Points</div>
                        <p className="text-green-600 text-xs mt-1 sm:mt-2">+250 this week</p>
                      </div>
                    </div>

                    {/* Performance Insights */}
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 border border-indigo-100">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Performance Insights</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                        <div className="bg-white rounded-lg p-3 sm:p-4 shadow-sm">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs sm:text-sm font-medium text-gray-600">Avg. Views per Story</span>
                            <span className="text-green-600 font-bold">↑</span>
                          </div>
                          <div className="text-xl sm:text-2xl font-bold text-gray-800">{performanceMetrics.avgViewsPerStory.toLocaleString()}</div>
                          <p className="text-xs text-gray-500 mt-1">+15% from last month</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 sm:p-4 shadow-sm">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs sm:text-sm font-medium text-gray-600">Completion Rate</span>
                            <span className="text-green-600 font-bold">✓</span>
                          </div>
                          <div className="text-xl sm:text-2xl font-bold text-gray-800">{performanceMetrics.completionRate}%</div>
                          <p className="text-xs text-gray-500 mt-1">Excellent performance</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 sm:p-4 shadow-sm">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs sm:text-sm font-medium text-gray-600">Response Time</span>
                            <span className="text-amber-600 font-bold">⏱️</span>
                          </div>
                          <div className="text-xl sm:text-2xl font-bold text-gray-800">{performanceMetrics.responseTime}</div>
                          <p className="text-xs text-gray-500 mt-1">Meet SLA requirements</p>
                        </div>
                      </div>
                    </div>

                    {/* How You Compare */}
                    <div className="bg-white rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 border border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">How You Compare</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                        <div className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
                          <div className="text-xl sm:text-2xl font-bold text-indigo-600 mb-1">7.6%</div>
                          <div className="text-xs sm:text-sm text-gray-600">Your Engagement Rate</div>
                          <div className="text-xs text-green-600 mt-1">Above average (+1.2%)</div>
                        </div>
                        <div className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
                          <div className="text-xl sm:text-2xl font-bold text-indigo-600 mb-1">85K</div>
                          <div className="text-xs sm:text-sm text-gray-600">Your Followers</div>
                          <div className="text-xs text-green-600 mt-1">Above average (+25K)</div>
                        </div>
                        <div className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
                          <div className="text-xl sm:text-2xl font-bold text-indigo-600 mb-1">Top 10%</div>
                          <div className="text-xs sm:text-sm text-gray-600">Your Rank</div>
                          <div className="text-xs text-green-600 mt-1">Among creators</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Add View All Offers button */}
                    <div className="text-center pt-4">
                      <button 
                        onClick={handleViewOffers}
                        className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                      >
                        View All Offers
                      </button>
                    </div>
                  </div>
                )}

                {/* Stories Tab */}
                {activeTab === 'stories' && (
                  <div className="space-y-8">
                    {/* Active Stories Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                      {activeStories.map((story) => (
                        <div key={story.id} className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start mb-3 sm:mb-4">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">{story.brand}</h3>
                              <p className="text-xs sm:text-sm text-gray-600 truncate">{story.campaign}</p>
                            </div>
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full ml-2 flex-shrink-0">{story.status}</span>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-3 sm:mb-4">
                            <div className="text-center">
                              <div className="text-base sm:text-lg font-bold text-gray-800">{story.daysRemaining}</div>
                              <div className="text-xs text-gray-600">Days Left</div>
                            </div>
                            <div className="text-center">
                              <div className="text-base sm:text-lg font-bold text-gray-800">{story.views.toLocaleString()}</div>
                              <div className="text-xs text-gray-600">Views</div>
                            </div>
                            <div className="text-center">
                              <div className="text-base sm:text-lg font-bold text-gray-800">{story.engagement}%</div>
                              <div className="text-xs text-gray-600">Engagement</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Add View All Stories button */}
                    <div className="text-center">
                      <button 
                        onClick={handleViewAllStories}
                        className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                      >
                        View All Active Stories
                      </button>
                    </div>
                  </div>
                )}

                {/* Offers Tab */}
                {activeTab === 'offers' && (
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">One-Day Story Offers</h2>
                    <p className="text-gray-600 mb-6">Available campaigns you can accept</p>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                      {storyOffers.map((offer) => (
                        <div key={offer.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="font-semibold text-gray-900">{offer.brand}</h3>
                              <p className="text-sm text-gray-600 line-clamp-2">{offer.description}</p>
                            </div>
                            <span className="text-lg font-bold text-green-600">${offer.payout}</span>
                          </div>
                          
                          <div className="mb-4">
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-gray-600">Required Views: {offer.requiredViews.toLocaleString()}</span>
                              <span className="font-medium text-gray-900">{offer.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" 
                                style={{ width: `${offer.progress}%` }}
                              ></div>
                            </div>
                          </div>
                          
                          <div className="flex space-x-3">
                            <button 
                              onClick={() => handleViewCampaign(offer.id)}
                              className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                            >
                              View Details
                            </button>
                            <button 
                              onClick={() => handleAcceptOffer(offer.id)}
                              disabled={acceptedOffers.includes(offer.id)}
                              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                                acceptedOffers.includes(offer.id)
                                  ? 'bg-green-100 text-green-800 cursor-not-allowed'
                                  : 'bg-green-600 text-white hover:bg-green-700'
                              }`}
                            >
                              {acceptedOffers.includes(offer.id) ? 'Accepted' : 'Accept'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Add View All Offers button */}
                    <div className="text-center mt-8">
                      <button 
                        onClick={handleBrowseMoreOffers}
                        className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                      >
                        Browse More Offers
                      </button>
                    </div>
                  </div>
                )}

                {/* Earnings Tab */}
                {activeTab === 'earnings' && (
                  <div className="space-y-8">
                    {/* Earnings Summary Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
                      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 sm:p-5 border border-green-100">
                        <div className="text-xl sm:text-2xl font-bold text-gray-800">₹{earningsSummary.totalEarnings.toLocaleString()}</div>
                        <div className="text-xs sm:text-sm text-gray-600 mt-1 font-medium">Total Earnings</div>
                        <p className="text-green-600 text-xs mt-1">Lifetime earnings</p>
                      </div>
                      
                      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 sm:p-5 border border-blue-100">
                        <div className="text-xl sm:text-2xl font-bold text-gray-800">₹{earningsSummary.thisMonth.toLocaleString()}</div>
                        <div className="text-xs sm:text-sm text-gray-600 mt-1 font-medium">This Month</div>
                        <p className="text-green-600 text-xs mt-1">↑ 18% from last month</p>
                      </div>
                      
                      <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-4 sm:p-5 border border-amber-100">
                        <div className="text-xl sm:text-2xl font-bold text-gray-800">₹{earningsSummary.pending.toLocaleString()}</div>
                        <div className="text-xs sm:text-sm text-gray-600 mt-1 font-medium">Pending</div>
                        <p className="text-amber-600 text-xs mt-1">Under processing</p>
                      </div>
                      
                      <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-4 sm:p-5 border border-purple-100">
                        <div className="text-xl sm:text-2xl font-bold text-gray-800">{earningsSummary.completedCampaigns}</div>
                        <div className="text-xs sm:text-sm text-gray-600 mt-1 font-medium">Completed</div>
                        <p className="text-green-600 text-xs mt-1">Campaigns delivered</p>
                      </div>
                    </div>

                    {/* Earnings Chart Placeholder */}
                    <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Earnings Trend</h3>
                      <div className="h-64 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-indigo-600 mb-2">₹{earningsSummary.avgPerCampaign.toLocaleString()}</div>
                          <p className="text-gray-600">Average per campaign</p>
                          <p className="text-green-600 text-sm mt-1">↑ 12% growth rate</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <button 
                        onClick={handleViewEarnings}
                        className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                      >
                        View Detailed Earnings
                      </button>
                    </div>
                  </div>
                )}

                {/* Performance Tab */}
                {activeTab === 'performance' && (
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Performance Analytics</h2>
                    <p className="text-gray-600 mb-6">Detailed insights into your creator performance</p>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                      <div className="bg-white rounded-xl p-6 border border-gray-200">
                        <h3 className="font-semibold text-gray-900 mb-4">Engagement Trends</h3>
                        <div className="h-64 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-3xl font-bold text-indigo-600 mb-2">7.6%</div>
                            <p className="text-gray-600">Current Engagement Rate</p>
                            <p className="text-green-600 text-sm mt-1">↑ 1.2% from last month</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white rounded-xl p-6 border border-gray-200">
                        <h3 className="font-semibold text-gray-900 mb-4">Earnings Growth</h3>
                        <div className="h-64 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-3xl font-bold text-green-600 mb-2">$1,250</div>
                            <p className="text-gray-600">Avg. Per Campaign</p>
                            <p className="text-green-600 text-sm mt-1">↑ 8.5% from last quarter</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Performance action buttons */}
                    <div className="flex flex-wrap gap-4 justify-center">
                      <button 
                        onClick={handleExportReport}
                        className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                      >
                        Export Report
                      </button>
                      <button 
                        onClick={handleComparePeriods}
                        className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                      >
                        Compare Periods
                      </button>
                      <button 
                        onClick={handleSetGoals}
                        className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                      >
                        Set Goals
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}