'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Creator {
  id: number;
  name: string;
  followers: number;
  engagementRate: number;
  niche: string;
  avgLikes: number;
  avgComments: number;
  rate: number;
  targetAudience: {
    age: string[];
    city: string[];
    language: string[];
  };
}

interface Recommendation {
  id: number;
  campaignName: string;
  creatorName: string;
  matchScore: number;
  reason: string;
}

const creators: Creator[] = [
  { 
    id: 1, 
    name: 'Alex Johnson', 
    followers: 125000, 
    engagementRate: 6.8, 
    niche: 'Fashion', 
    avgLikes: 8500, 
    avgComments: 320, 
    rate: 1500,
    targetAudience: {
      age: ['18-24', '25-34'],
      city: ['Mumbai', 'Delhi', 'Bangalore'],
      language: ['English', 'Hindi']
    }
  },
  { 
    id: 2, 
    name: 'Sam Smith', 
    followers: 89000, 
    engagementRate: 7.2, 
    niche: 'Lifestyle', 
    avgLikes: 6400, 
    avgComments: 280, 
    rate: 1200,
    targetAudience: {
      age: ['25-34', '35-44'],
      city: ['Delhi', 'Chennai', 'Hyderabad'],
      language: ['English', 'Hindi', 'Telugu']
    }
  },
  { 
    id: 3, 
    name: 'Taylor Reed', 
    followers: 210000, 
    engagementRate: 5.4, 
    niche: 'Tech', 
    avgLikes: 11300, 
    avgComments: 420, 
    rate: 2000,
    targetAudience: {
      age: ['18-24', '25-34', '35-44'],
      city: ['Bangalore', 'Pune', 'Mumbai'],
      language: ['English']
    }
  },
  { 
    id: 4, 
    name: 'Jordan Lee', 
    followers: 67000, 
    engagementRate: 8.1, 
    niche: 'Fitness', 
    avgLikes: 5400, 
    avgComments: 250, 
    rate: 1000,
    targetAudience: {
      age: ['18-24', '25-34'],
      city: ['Mumbai', 'Pune', 'Chandigarh'],
      language: ['English', 'Hindi', 'Punjabi']
    }
  },
  { 
    id: 5, 
    name: 'Casey Brown', 
    followers: 156000, 
    engagementRate: 6.2, 
    niche: 'Travel', 
    avgLikes: 9600, 
    avgComments: 380, 
    rate: 1800,
    targetAudience: {
      age: ['25-34', '35-44'],
      city: ['Delhi', 'Mumbai', 'Kolkata'],
      language: ['English', 'Hindi', 'Bengali']
    }
  },
  { 
    id: 6, 
    name: 'Morgan Kim', 
    followers: 78000, 
    engagementRate: 7.5, 
    niche: 'Beauty', 
    avgLikes: 5800, 
    avgComments: 310, 
    rate: 1300,
    targetAudience: {
      age: ['18-24', '25-34'],
      city: ['Mumbai', 'Bangalore', 'Hyderabad'],
      language: ['English', 'Hindi', 'Telugu']
    }
  },
];

const recommendations: Recommendation[] = [
  { id: 1, campaignName: 'Summer Fashion Collection', creatorName: 'Alex Johnson', matchScore: 95, reason: 'High engagement in fashion niche' },
  { id: 2, campaignName: 'Summer Fashion Collection', creatorName: 'Morgan Kim', matchScore: 88, reason: 'Strong beauty and fashion following' },
  { id: 3, campaignName: 'Tech Product Launch', creatorName: 'Taylor Reed', matchScore: 92, reason: 'Tech niche expertise' },
  { id: 4, campaignName: 'Wellness Challenge', creatorName: 'Jordan Lee', matchScore: 96, reason: 'Perfect fitness niche alignment' },
  { id: 5, campaignName: 'Home Decor Trends', creatorName: 'Sam Smith', matchScore: 85, reason: 'Lifestyle content matches' },
];

export default function RecommendationsPage() {
  const [selectedNiche, setSelectedNiche] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [targetAge, setTargetAge] = useState<string>('');
  const [targetCity, setTargetCity] = useState('');
  const [targetLanguage, setTargetLanguage] = useState<string>('');

  const niches = ['All', 'Fashion', 'Lifestyle', 'Tech', 'Fitness', 'Travel', 'Beauty'];

  const filteredCreators = creators.filter(creator => {
    const matchesNiche = selectedNiche === 'All' || creator.niche === selectedNiche;
    const matchesSearch = creator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         creator.niche.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAge = !targetAge || creator.targetAudience.age.includes(targetAge);
    const matchesCity = !targetCity || creator.targetAudience.city.includes(targetCity);
    const matchesLanguage = !targetLanguage || creator.targetAudience.language.includes(targetLanguage);
    
    return matchesNiche && matchesSearch && matchesAge && matchesCity && matchesLanguage;
  });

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
                
                <Link href="/brand/analytics" className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md">
                  <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                  </svg>
                  Analytics
                </Link>
                
                <Link href="/brand/recommendations" className="flex items-center px-3 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-md">
                  <svg className="mr-3 h-5 w-5 text-indigo-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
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
              <h1 className="text-2xl font-bold text-gray-900">Creator Recommendations</h1>
              <p className="text-gray-600">Discover the perfect creators for your campaigns</p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <input
                    type="text"
                    placeholder="Search creators..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <select
                    value={targetAge}
                    onChange={(e) => setTargetAge(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option value="">Any Age Group</option>
                    <option value="13-17">13-17</option>
                    <option value="18-24">18-24</option>
                    <option value="25-34">25-34</option>
                    <option value="35-44">35-44</option>
                    <option value="45-54">45-54</option>
                    <option value="55+">55+</option>
                  </select>
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Target city..."
                    value={targetCity}
                    onChange={(e) => setTargetCity(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <select
                    value={targetLanguage}
                    onChange={(e) => setTargetLanguage(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option value="">Any Language</option>
                    <option value="Hindi">Hindi</option>
                    <option value="English">English</option>
                    <option value="Tamil">Tamil</option>
                    <option value="Telugu">Telugu</option>
                    <option value="Marathi">Marathi</option>
                    <option value="Bengali">Bengali</option>
                    <option value="Punjabi">Punjabi</option>
                    <option value="Gujarati">Gujarati</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-4 flex flex-wrap gap-2">
                {niches.map((niche) => (
                  <button
                    key={niche}
                    onClick={() => setSelectedNiche(niche)}
                    className={`px-4 py-2 rounded-full text-sm font-medium ${
                      selectedNiche === niche
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {niche}
                  </button>
                ))}
              </div>
            </div>

            {/* Recommendations Table */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recommended Matches</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Creator</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Match Score</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reason</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {recommendations.map((rec) => (
                      <tr key={rec.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{rec.campaignName}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{rec.creatorName}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-200 rounded-full h-2.5 mr-2">
                              <div 
                                className="h-2.5 rounded-full bg-green-600" 
                                style={{ width: `${rec.matchScore}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-gray-900">{rec.matchScore}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">{rec.reason}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <button className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-md text-sm font-medium hover:bg-indigo-200">
                            Contact
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Creator Directory */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Creator Directory</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCreators.map((creator) => (
                  <div key={creator.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center mb-4">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                        <span className="text-white font-medium">
                          {creator.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="ml-4">
                        <h3 className="font-bold text-gray-900">{creator.name}</h3>
                        <p className="text-sm text-gray-500">{creator.niche}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-500">Followers</p>
                        <p className="font-medium">{Math.round(creator.followers / 1000)}K</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Engagement</p>
                        <p className="font-medium">{creator.engagementRate}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Avg. Likes</p>
                        <p className="font-medium">{Math.round(creator.avgLikes / 1000)}K</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Rate</p>
                        <p className="font-medium">₹{creator.rate.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <p className="text-sm text-gray-600 mb-1">Target Audience:</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded-full">Age: {creator.targetAudience.age.join(', ')}</span>
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">City: {creator.targetAudience.city.join(', ')}</span>
                        <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">Lang: {creator.targetAudience.language.join(', ')}</span>
                      </div>
                    </div>
                    
                    <button className="w-full mt-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700">
                      View Profile
                    </button>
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