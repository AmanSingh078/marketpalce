'use client';

import { useState } from 'react';
import Link from 'next/link';

// Define types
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

interface CampaignForm {
  campaignName: string;
  description: string;
  budget: string;
  startDate: string;
  endDate: string;
  targetAudience: string;
  requirements: string;
  targetAge: string;
  targetCity: string;
  targetLanguage: string;
  selectedCreators: number[];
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

export default function CreateCampaignPage() {
  const [formData, setFormData] = useState<CampaignForm>({
    campaignName: '',
    description: '',
    budget: '',
    startDate: '',
    endDate: '',
    targetAudience: '',
    requirements: '',
    targetAge: '',
    targetCity: '',
    targetLanguage: '',
    selectedCreators: []
  });

  const [recommendedCreators, setRecommendedCreators] = useState<Creator[]>([]);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [expandedCreatorId, setExpandedCreatorId] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleCreatorSelection = (creatorId: number) => {
    setFormData(prev => ({
      ...prev,
      selectedCreators: prev.selectedCreators.includes(creatorId)
        ? prev.selectedCreators.filter(id => id !== creatorId)
        : [...prev.selectedCreators, creatorId]
    }));
  };

  const findRecommendedCreators = () => {
    const { targetAge, targetCity, targetLanguage } = formData;
    
    const filtered = creators.filter(creator => {
      const matchesAge = !targetAge || creator.targetAudience.age.includes(targetAge);
      const matchesCity = !targetCity || creator.targetAudience.city.includes(targetCity);
      const matchesLanguage = !targetLanguage || creator.targetAudience.language.includes(targetLanguage);
      
      return matchesAge && matchesCity && matchesLanguage;
    });
    
    setRecommendedCreators(filtered);
    setShowRecommendations(true);
    setExpandedCreatorId(null); // Reset expanded view
  };

  const toggleCreatorDetails = (creatorId: number) => {
    setExpandedCreatorId(expandedCreatorId === creatorId ? null : creatorId);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Campaign created:', formData);
    alert(`Campaign created successfully! Selected ${formData.selectedCreators.length} creators.`);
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
                
                <Link href="/brand/create-campaign" className="flex items-center px-3 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-md">
                  <svg className="mr-3 h-5 w-5 text-indigo-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                  Create Campaign
                </Link>
                
                <Link href="/brand/live-campaigns" className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md">
                  <svg className="mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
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
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Create New Campaign</h1>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="campaignName" className="block text-sm font-medium text-gray-700 mb-1">
                      Campaign Name
                    </label>
                    <input
                      type="text"
                      id="campaignName"
                      name="campaignName"
                      value={formData.campaignName}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Enter campaign name"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="targetAge" className="block text-sm font-medium text-gray-700 mb-1">
                      Target Age Group
                    </label>
                    <select
                      id="targetAge"
                      name="targetAge"
                      value={formData.targetAge}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      <option value="">Select age group</option>
                      <option value="13-17">13-17</option>
                      <option value="18-24">18-24</option>
                      <option value="25-34">25-34</option>
                      <option value="35-44">35-44</option>
                      <option value="45-54">45-54</option>
                      <option value="55+">55+</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Describe your campaign goals and requirements"
                    required
                  ></textarea>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-1">
                      Budget (₹)
                    </label>
                    <input
                      type="number"
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Enter budget amount"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="targetLanguage" className="block text-sm font-medium text-gray-700 mb-1">
                      Target Language
                    </label>
                    <select
                      id="targetLanguage"
                      name="targetLanguage"
                      value={formData.targetLanguage}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      <option value="">Select language</option>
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
                  
                  <div>
                    <label htmlFor="targetCity" className="block text-sm font-medium text-gray-700 mb-1">
                      Target City
                    </label>
                    <input
                      type="text"
                      id="targetCity"
                      name="targetCity"
                      value={formData.targetCity}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Enter target city"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                      Start Date
                    </label>
                    <input
                      type="date"
                      id="startDate"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
                      End Date
                    </label>
                    <input
                      type="date"
                      id="endDate"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="requirements" className="block text-sm font-medium text-gray-700 mb-1">
                    Creator Requirements
                  </label>
                  <textarea
                    id="requirements"
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="List specific requirements for creators"
                  ></textarea>
                </div>
                
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={findRecommendedCreators}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Find Recommended Creators
                  </button>
                </div>
                
                {showRecommendations && (
                  <div className="pt-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Recommended Creators</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {recommendedCreators.length > 0 ? (
                        recommendedCreators.map((creator) => (
                          <div 
                            key={creator.id} 
                            className={`border rounded-lg p-4 transition-all ${
                              formData.selectedCreators.includes(creator.id)
                                ? 'border-indigo-500 bg-indigo-50'
                                : 'border-gray-200 hover:border-indigo-300'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center">
                                <input
                                  type="checkbox"
                                  checked={formData.selectedCreators.includes(creator.id)}
                                  onChange={() => toggleCreatorSelection(creator.id)}
                                  className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                                />
                                <div className="ml-3">
                                  <h4 className="font-medium text-gray-900">{creator.name}</h4>
                                  <p className="text-sm text-gray-500">{creator.niche}</p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleCreatorDetails(creator.id)}
                                className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                              >
                                {expandedCreatorId === creator.id ? 'Hide' : 'See Profile'}
                              </button>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                              <div>
                                <p className="text-gray-500">Followers</p>
                                <p className="font-medium">{Math.round(creator.followers / 1000)}K</p>
                              </div>
                              <div>
                                <p className="text-gray-500">Engagement</p>
                                <p className="font-medium">{creator.engagementRate}%</p>
                              </div>
                              <div>
                                <p className="text-gray-500">Avg. Likes</p>
                                <p className="font-medium">{Math.round(creator.avgLikes / 1000)}K</p>
                              </div>
                              <div>
                                <p className="text-gray-500">Rate</p>
                                <p className="font-medium">₹{creator.rate.toLocaleString()}</p>
                              </div>
                            </div>
                            
                            {expandedCreatorId === creator.id && (
                              <div className="pt-3 border-t border-gray-200">
                                <div className="mb-2">
                                  <p className="text-xs text-gray-500">Target Audience:</p>
                                  <div className="flex flex-wrap gap-1 mt-1">
                                    <span className="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded-full">Age: {creator.targetAudience.age.join(', ')}</span>
                                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">City: {creator.targetAudience.city.join(', ')}</span>
                                    <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">Lang: {creator.targetAudience.language.join(', ')}</span>
                                  </div>
                                </div>
                                <div className="flex space-x-2">
                                  <button
                                    className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700"
                                    onClick={() => toggleCreatorSelection(creator.id)}
                                  >
                                    {formData.selectedCreators.includes(creator.id) ? 'Selected' : 'Select'}
                                  </button>
                                  <button
                                    className="px-3 py-1 bg-gray-200 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-300"
                                    onClick={() => console.log(`Viewing profile for ${creator.name}`)}
                                  >
                                    View Profile
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 col-span-3 text-center py-4">No creators match your criteria. Try adjusting your filters.</p>
                      )}
                    </div>
                  </div>
                )}
                
                <div className="flex justify-end space-x-3 pt-4">
                  <Link href="/brand/dashboard" className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Create Campaign
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}