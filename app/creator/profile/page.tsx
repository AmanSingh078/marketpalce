'use client';

import Link from 'next/link';

export default function CreatorProfile() {
  const creatorData = {
    name: 'Priya Sharma',
    username: '@priyacrafts',
    email: 'priya.sharma@example.com',
    mobile: '+91 98765 43210',
    city: 'Mumbai',
    followers: '85K',
    engagement: '7.6%',
    category: 'Lifestyle',
    bio: 'Lifestyle and travel content creator. Passionate about sharing authentic experiences and connecting with my community.',
    verificationStatus: 'Verified',
    rank: 'Top 10%',
    points: 1250,
    totalEarnings: 45600,
    totalViews: 2450000,
    completedCampaigns: 12,
    joinDate: '2023-05-15',
    avgResponseTime: '2h',
    acceptanceRate: '85%',
    avgEarningsPerCampaign: 3200,
    activeCampaigns: 3,
    successRate: '92%',
    audienceDemographics: {
      age: { '18-24': 25, '25-34': 45, '35-44': 20, '45+': 10 },
      gender: { 'Female': 65, 'Male': 30, 'Other': 5 },
      location: { 'Mumbai': 30, 'Delhi': 20, 'Bangalore': 15, 'Other': 35 },
      interests: ['Fashion', 'Travel', 'Food', 'Lifestyle']
    }
  };

  const recentCampaigns = [
    {
      id: 1,
      brandName: 'Fashion Forward',
      campaignName: 'Summer Fashion Launch',
      status: 'completed',
      date: '2023-07-05',
      earnings: 15000,
      views: 420500,
      engagement: '7.4%'
    },
    {
      id: 2,
      brandName: 'Tech Innovations',
      campaignName: 'Product Demo Campaign',
      status: 'completed',
      date: '2023-08-20',
      earnings: 12500,
      views: 580200,
      engagement: '7.2%'
    },
    {
      id: 3,
      brandName: 'Wellness Co.',
      campaignName: 'Wellness Challenge',
      status: 'in-progress',
      date: '2023-09-25',
      earnings: 8000,
      views: 295800,
      engagement: '6.8%'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 text-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center border-4 border-white shadow-lg">
                    <span className="text-4xl text-indigo-600 font-bold">PS</span>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-white rounded-full p-1.5 shadow-md">
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-800">{creatorData.name}</h1>
                    <p className="text-xl text-gray-600 mt-1">{creatorData.username}</p>
                    <p className="text-gray-500 mt-1 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                      {creatorData.email}
                    </p>
                    <p className="text-gray-500 mt-1 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                      {creatorData.mobile}
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-end">
                    <span className={`px-4 py-2 rounded-full text-base font-semibold ${
                      creatorData.verificationStatus === 'Verified' 
                        ? 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800' 
                        : creatorData.verificationStatus === 'Pending'
                        ? 'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-800'
                        : 'bg-gradient-to-r from-red-100 to-rose-100 text-red-800'
                    }`}>
                      ✓ {creatorData.verificationStatus}
                    </span>
                    <p className="text-sm text-gray-500 mt-2">Member since {new Date(creatorData.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-xl text-center border border-blue-100 shadow-sm">
                    <div className="text-2xl font-bold text-gray-800">{creatorData.followers}</div>
                    <div className="text-sm text-gray-600 mt-1 font-medium">Followers</div>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-xl text-center border border-green-100 shadow-sm">
                    <div className="text-2xl font-bold text-gray-800">{creatorData.engagement}</div>
                    <div className="text-sm text-gray-600 mt-1 font-medium">Engagement</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-5 rounded-xl text-center border border-purple-100 shadow-sm">
                    <div className="text-2xl font-bold text-gray-800">{creatorData.rank}</div>
                    <div className="text-sm text-gray-600 mt-1 font-medium">Rank</div>
                  </div>
                  <div className="bg-gradient-to-br from-amber-50 to-yellow-50 p-5 rounded-xl text-center border border-amber-100 shadow-sm">
                    <div className="text-2xl font-bold text-gray-800">{creatorData.points}</div>
                    <div className="text-sm text-gray-600 mt-1 font-medium">Points</div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <p className="text-gray-700 italic">"{creatorData.bio}"</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Details */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Profile Details</h2>
                </div>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">Full Name</p>
                      <p className="font-semibold text-gray-800">{creatorData.name}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">Username</p>
                      <p className="font-semibold text-gray-800">{creatorData.username}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">Email Address</p>
                      <p className="font-semibold text-gray-800">{creatorData.email}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">Mobile Number</p>
                      <p className="font-semibold text-gray-800">{creatorData.mobile}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">City</p>
                      <p className="font-semibold text-gray-800">{creatorData.city}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">Category</p>
                      <p className="font-semibold text-gray-800">{creatorData.category}</p>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600 mb-1">Bio</p>
                    <p className="font-medium text-gray-800">{creatorData.bio}</p>
                  </div>
                  
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600 mb-1">Joined Date</p>
                    <p className="font-medium text-gray-800">{new Date(creatorData.joinDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              {/* Campaign History */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v11a3 3 0 106 0V4a2 2 0 00-2-2H4zm1 14a1 1 0 100-2 1 1 0 000 2zm5-1.757l4.9-4.9a2 2 0 000-2.828L13.485 5.1a2 2 0 00-2.828 0L10 5.757v8.486zM16 18H9.071l6-6H16a2 2 0 012 2v2a2 2 0 01-2 2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Campaign History</h2>
                </div>
                
                <div className="space-y-4">
                  {recentCampaigns.map((campaign) => (
                    <div key={campaign.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-bold text-lg text-gray-800">{campaign.brandName}</h3>
                          <p className="text-gray-600 mt-1">{campaign.campaignName}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-2xl text-green-600">₹{campaign.earnings.toLocaleString()}</p>
                          <span className={`text-xs px-3 py-1 rounded-full mt-1 inline-block ${
                            campaign.status === 'completed' 
                              ? 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800' 
                              : 'bg-gradient-to-r from-blue-100 to-sky-100 text-blue-800'
                          }`}>
                            {campaign.status.replace('-', ' ')}
                          </span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center">
                          <div className="mr-2 text-indigo-500">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Date</p>
                            <p className="text-sm font-medium">{new Date(campaign.date).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <div className="mr-2 text-indigo-500">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Views</p>
                            <p className="text-sm font-medium">{campaign.views.toLocaleString()}</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <div className="mr-2 text-indigo-500">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .75 2 1.25 3s1.25 2 2.25 2c.623 0 1.146-.17 1.56-.44l-.623-1.24A2.5 2.5 0 0012.12 15.12z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Engagement</p>
                            <p className="text-sm font-medium">{campaign.engagement}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 text-center">
                  <Link 
                    href="/creator/history" 
                    className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    View All Campaigns
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>
              </div>


            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Earnings Summary */}
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl shadow-lg p-6 border border-indigo-100">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Earnings Summary</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex justify-between items-center">
                      <p className="text-gray-600 font-medium">Total Earnings</p>
                      <p className="font-bold text-2xl text-indigo-600">₹{creatorData.totalEarnings.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex justify-between items-center">
                      <p className="text-gray-600 font-medium">Total Views</p>
                      <p className="font-bold text-2xl text-indigo-600">{creatorData.totalViews.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex justify-between items-center">
                      <p className="text-gray-600 font-medium">Campaigns Completed</p>
                      <p className="font-bold text-2xl text-indigo-600">{creatorData.completedCampaigns}</p>
                    </div>
                  </div>
                  <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex justify-between items-center">
                      <p className="text-gray-600 font-medium">Avg. Earnings</p>
                      <p className="font-bold text-2xl text-indigo-600">
                        ₹{(creatorData.totalEarnings / creatorData.completedCampaigns).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
                
                <button className="w-full mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 rounded-xl hover:from-indigo-700 hover:to-purple-700 shadow-md">
                  View Full Earnings
                </button>
              </div>

              {/* Rank & Points */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg p-6 border border-purple-100">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-600" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Rank & Points</h2>
                </div>
                
                <div className="text-center mb-6">
                  <div className="text-6xl font-bold text-purple-600 mb-2">{creatorData.rank}</div>
                  <p className="text-gray-600 font-medium">Your current rank</p>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700 font-medium">Points</span>
                    <span className="font-bold text-purple-600 text-lg">{creatorData.points}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-indigo-600 h-4 rounded-full" 
                      style={{ width: `${Math.min(100, (creatorData.points / 1500) * 100)}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0</span>
                    <span>1500</span>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-xl shadow-sm">
                  <p className="text-sm text-gray-600 text-center">Keep engaging with your audience to earn more points and improve your rank!</p>
                </div>
              </div>

              {/* Verification Status */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg p-6 border border-green-100">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Verification Status</h2>
                </div>
                
                <div className={`flex items-center justify-between p-5 rounded-xl border ${
                  creatorData.verificationStatus === 'Verified' 
                    ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200' 
                    : creatorData.verificationStatus === 'Pending'
                    ? 'bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200'
                    : 'bg-gradient-to-r from-red-50 to-rose-50 border-red-200'
                }`}>
                  <div className="flex items-center">
                    <div className="text-3xl mr-4">
                      {creatorData.verificationStatus === 'Verified' ? '✅' : 
                       creatorData.verificationStatus === 'Pending' ? '⏳' : '❌'}
                    </div>
                    <div>
                      <p className="font-bold text-lg text-gray-800">{creatorData.verificationStatus}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        {creatorData.verificationStatus === 'Verified' 
                          ? 'Your account is verified. You can now access all features.' 
                          : creatorData.verificationStatus === 'Pending' 
                          ? 'We are reviewing your information. This usually takes 24-48 hours.' 
                          : 'Verification failed. Please update your information and try again.'}
                      </p>
                    </div>
                  </div>
                </div>
                
                {creatorData.verificationStatus !== 'Verified' && (
                  <button className="w-full mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 rounded-xl hover:from-indigo-700 hover:to-purple-700 shadow-md">
                    {creatorData.verificationStatus === 'Pending' ? 'View Verification Status' : 'Re-verify Account'}
                  </button>
                )}
              </div>

              {/* Action Buttons */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Profile Actions</h2>
                
                <div className="space-y-3">
                  <button className="w-full text-left bg-gray-50 hover:bg-gray-100 rounded-lg p-3 text-gray-700 transition">
                    Edit Profile
                  </button>
                  <button className="w-full text-left bg-gray-50 hover:bg-gray-100 rounded-lg p-3 text-gray-700 transition">
                    Change Password
                  </button>
                  <button className="w-full text-left bg-gray-50 hover:bg-gray-100 rounded-lg p-3 text-gray-700 transition">
                    Notification Settings
                  </button>
                  <button className="w-full text-left bg-gray-50 hover:bg-gray-100 rounded-lg p-3 text-gray-700 transition">
                    Download Data
                  </button>
                </div>
              </div>

              {/* Personalization Settings */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Personalization</h2>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-gray-700 mb-2">Preferred Brand Categories</h3>
                    <div className="flex flex-wrap gap-2">
                      {['Fashion', 'Beauty', 'Lifestyle', 'Tech', 'Food', 'Travel', 'Fitness'].map((category, idx) => (
                        <span key={idx} className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm">
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-gray-700 mb-2">Campaign Types You Enjoy</h3>
                    <div className="flex flex-wrap gap-2">
                      {['Story campaigns', 'Video content', 'Product reviews', 'Sponsored posts', 'Brand partnerships'].map((type, idx) => (
                        <span key={idx} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-gray-700 mb-2">Notification Preferences</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
                        <span>Email notifications</span>
                        <div className="relative inline-block w-10 mr-2 align-middle select-none">
                          <input type="checkbox" name="email" id="email" className="sr-only" defaultChecked />
                          <label htmlFor="email" className="block h-6 w-10 rounded-full bg-gray-300 cursor-pointer"></label>
                          <span className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform transform translate-x-4"></span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
                        <span>Push notifications</span>
                        <div className="relative inline-block w-10 mr-2 align-middle select-none">
                          <input type="checkbox" name="push" id="push" className="sr-only" defaultChecked />
                          <label htmlFor="push" className="block h-6 w-10 rounded-full bg-gray-300 cursor-pointer"></label>
                          <span className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform transform translate-x-4"></span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
                        <span>Marketing emails</span>
                        <div className="relative inline-block w-10 mr-2 align-middle select-none">
                          <input type="checkbox" name="marketing" id="marketing" className="sr-only" defaultChecked />
                          <label htmlFor="marketing" className="block h-6 w-10 rounded-full bg-gray-300 cursor-pointer"></label>
                          <span className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform transform translate-x-4"></span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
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