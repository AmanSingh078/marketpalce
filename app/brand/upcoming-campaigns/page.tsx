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
  status: 'accepted' | 'rejected' | 'pending';
}

interface Campaign {
  id: number;
  name: string;
  brand: string;
  startDate: string;
  endDate: string;
  budget: number;
  status: 'active' | 'completed' | 'pending';
  creators: number;
  accepted: number;
  rejected: number;
  pending: number;
  invitedCreators: Creator[];
}

// Mock data for campaigns
const initialCampaigns: Campaign[] = [
  { 
    id: 1, 
    name: 'Summer Fashion Collection', 
    brand: 'StyleCo', 
    startDate: '2023-08-15', 
    endDate: '2023-09-15', 
    budget: 25000, 
    status: 'pending',
    creators: 12,
    accepted: 8,
    rejected: 2,
    pending: 2,
    invitedCreators: [
      { id: 1, name: 'Alex Johnson', followers: 125000, engagementRate: 6.8, niche: 'Fashion', avgLikes: 8500, avgComments: 320, rate: 1500, status: 'accepted' },
      { id: 2, name: 'Sam Smith', followers: 89000, engagementRate: 7.2, niche: 'Lifestyle', avgLikes: 6400, avgComments: 280, rate: 1200, status: 'accepted' },
      { id: 3, name: 'Taylor Reed', followers: 210000, engagementRate: 5.4, niche: 'Tech', avgLikes: 11300, avgComments: 420, rate: 2000, status: 'accepted' },
      { id: 4, name: 'Jordan Lee', followers: 67000, engagementRate: 8.1, niche: 'Fitness', avgLikes: 5400, avgComments: 250, rate: 1000, status: 'accepted' },
      { id: 5, name: 'Casey Brown', followers: 156000, engagementRate: 6.2, niche: 'Travel', avgLikes: 9600, avgComments: 380, rate: 1800, status: 'rejected' },
      { id: 6, name: 'Morgan Kim', followers: 78000, engagementRate: 7.5, niche: 'Beauty', avgLikes: 5800, avgComments: 310, rate: 1300, status: 'pending' },
      { id: 7, name: 'Riley Davis', followers: 95000, engagementRate: 6.9, niche: 'Lifestyle', avgLikes: 6600, avgComments: 290, rate: 1100, status: 'pending' },
      { id: 8, name: 'Jordan Taylor', followers: 110000, engagementRate: 7.1, niche: 'Fashion', avgLikes: 7800, avgComments: 310, rate: 1400, status: 'accepted' },
      { id: 9, name: 'Casey Wilson', followers: 82000, engagementRate: 6.5, niche: 'Beauty', avgLikes: 5300, avgComments: 270, rate: 1200, status: 'accepted' },
      { id: 10, name: 'Morgan Clark', followers: 130000, engagementRate: 7.3, niche: 'Tech', avgLikes: 9500, avgComments: 350, rate: 1600, status: 'rejected' },
      { id: 11, name: 'Riley Martinez', followers: 95000, engagementRate: 6.8, niche: 'Fitness', avgLikes: 6400, avgComments: 280, rate: 1100, status: 'accepted' },
      { id: 12, name: 'Jordan Adams', followers: 75000, engagementRate: 7.0, niche: 'Travel', avgLikes: 5200, avgComments: 260, rate: 1000, status: 'accepted' },
    ]
  },
  { 
    id: 2, 
    name: 'Tech Product Launch', 
    brand: 'GadgetWorld', 
    startDate: '2023-09-01', 
    endDate: '2023-10-01', 
    budget: 35000, 
    status: 'pending',
    creators: 8,
    accepted: 5,
    rejected: 1,
    pending: 2,
    invitedCreators: [
      { id: 13, name: 'Taylor Smith', followers: 140000, engagementRate: 7.2, niche: 'Tech', avgLikes: 10100, avgComments: 380, rate: 1800, status: 'accepted' },
      { id: 14, name: 'Jordan Thompson', followers: 115000, engagementRate: 6.8, niche: 'Lifestyle', avgLikes: 7800, avgComments: 310, rate: 1300, status: 'rejected' },
      { id: 15, name: 'Casey Garcia', followers: 95000, engagementRate: 7.0, niche: 'Tech', avgLikes: 6600, avgComments: 290, rate: 1500, status: 'pending' },
      { id: 16, name: 'Morgan Rodriguez', followers: 180000, engagementRate: 6.5, niche: 'Tech', avgLikes: 11700, avgComments: 410, rate: 2000, status: 'accepted' },
      { id: 17, name: 'Riley Lopez', followers: 85000, engagementRate: 7.3, niche: 'Tech', avgLikes: 6200, avgComments: 270, rate: 1400, status: 'pending' },
      { id: 18, name: 'Jordan Hill', followers: 125000, engagementRate: 6.9, niche: 'Tech', avgLikes: 8600, avgComments: 320, rate: 1600, status: 'accepted' },
      { id: 19, name: 'Casey Scott', followers: 100000, engagementRate: 7.1, niche: 'Tech', avgLikes: 7100, avgComments: 300, rate: 1500, status: 'accepted' },
      { id: 20, name: 'Morgan Green', followers: 135000, engagementRate: 6.7, niche: 'Tech', avgLikes: 9000, avgComments: 340, rate: 1700, status: 'accepted' },
    ]
  },
  { 
    id: 3, 
    name: 'Wellness Challenge', 
    brand: 'HealthyLife', 
    startDate: '2023-08-20', 
    endDate: '2023-09-20', 
    budget: 18000, 
    status: 'pending',
    creators: 15,
    accepted: 10,
    rejected: 3,
    pending: 2,
    invitedCreators: [
      { id: 21, name: 'Alex Rivera', followers: 75000, engagementRate: 8.1, niche: 'Fitness', avgLikes: 6000, avgComments: 250, rate: 1000, status: 'accepted' },
      { id: 22, name: 'Sam Carter', followers: 90000, engagementRate: 7.8, niche: 'Fitness', avgLikes: 7000, avgComments: 280, rate: 1100, status: 'accepted' },
      { id: 23, name: 'Taylor Mitchell', followers: 120000, engagementRate: 7.5, niche: 'Fitness', avgLikes: 9000, avgComments: 330, rate: 1300, status: 'accepted' },
      { id: 24, name: 'Jordan Perez', followers: 85000, engagementRate: 8.2, niche: 'Fitness', avgLikes: 6900, avgComments: 270, rate: 1000, status: 'accepted' },
      { id: 25, name: 'Casey Roberts', followers: 110000, engagementRate: 7.9, niche: 'Fitness', avgLikes: 8700, avgComments: 310, rate: 1200, status: 'accepted' },
      { id: 26, name: 'Morgan Turner', followers: 65000, engagementRate: 8.5, niche: 'Fitness', avgLikes: 5500, avgComments: 230, rate: 900, status: 'accepted' },
      { id: 27, name: 'Riley Phillips', followers: 95000, engagementRate: 7.7, niche: 'Fitness', avgLikes: 7300, avgComments: 290, rate: 1100, status: 'rejected' },
      { id: 28, name: 'Jordan Campbell', followers: 105000, engagementRate: 7.6, niche: 'Fitness', avgLikes: 7900, avgComments: 300, rate: 1200, status: 'pending' },
      { id: 29, name: 'Casey Parker', followers: 80000, engagementRate: 8.0, niche: 'Fitness', avgLikes: 6400, avgComments: 260, rate: 1000, status: 'accepted' },
      { id: 30, name: 'Morgan Evans', followers: 115000, engagementRate: 7.4, niche: 'Fitness', avgLikes: 8500, avgComments: 320, rate: 1200, status: 'accepted' },
      { id: 31, name: 'Riley Edwards', followers: 70000, engagementRate: 8.3, niche: 'Fitness', avgLikes: 5800, avgComments: 240, rate: 900, status: 'pending' },
      { id: 32, name: 'Jordan Collins', followers: 95000, engagementRate: 7.8, niche: 'Fitness', avgLikes: 7400, avgComments: 290, rate: 1100, status: 'accepted' },
      { id: 33, name: 'Casey Stewart', followers: 85000, engagementRate: 8.1, niche: 'Fitness', avgLikes: 6900, avgComments: 270, rate: 1000, status: 'rejected' },
      { id: 34, name: 'Morgan Sanchez', followers: 100000, engagementRate: 7.9, niche: 'Fitness', avgLikes: 7900, avgComments: 310, rate: 1200, status: 'accepted' },
      { id: 35, name: 'Riley Morris', followers: 75000, engagementRate: 8.4, niche: 'Fitness', avgLikes: 6300, avgComments: 250, rate: 1000, status: 'rejected' },
    ]
  },
];

export default function UpcomingCampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewCreatorsModal, setShowViewCreatorsModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCampaigns = campaigns.filter(campaign =>
    campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campaign.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewCreators = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setShowViewCreatorsModal(true);
    setShowEditModal(false);
    setShowInviteModal(false);
  };

  const handleEditCampaign = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setShowEditModal(true);
    setShowViewCreatorsModal(false);
    setShowInviteModal(false);
  };

  const handleCloseModal = () => {
    setSelectedCampaign(null);
    setShowViewCreatorsModal(false);
    setShowEditModal(false);
    setShowInviteModal(false);
  };

  const handleAcceptOffer = (creatorId: number) => {
    if (!selectedCampaign) return;

    const updatedCampaign = {
      ...selectedCampaign,
      invitedCreators: selectedCampaign.invitedCreators.map(creator => 
        creator.id === creatorId ? { ...creator, status: 'accepted' as const } : creator
      ),
      accepted: selectedCampaign.accepted + 1,
      pending: selectedCampaign.pending - 1
    };

    setCampaigns(campaigns.map(c => c.id === updatedCampaign.id ? updatedCampaign : c));
    setSelectedCampaign(updatedCampaign);
  };

  const handleRejectOffer = (creatorId: number) => {
    if (!selectedCampaign) return;

    const updatedCampaign = {
      ...selectedCampaign,
      invitedCreators: selectedCampaign.invitedCreators.map(creator => 
        creator.id === creatorId ? { ...creator, status: 'rejected' as const } : creator
      ),
      rejected: selectedCampaign.rejected + 1,
      pending: selectedCampaign.pending - 1
    };

    setCampaigns(campaigns.map(c => c.id === updatedCampaign.id ? updatedCampaign : c));
    setSelectedCampaign(updatedCampaign);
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
                
                <Link href="/brand/upcoming-campaigns" className="flex items-center px-3 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-md">
                  <svg className="mr-3 h-5 w-5 text-indigo-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  Upcoming Campaigns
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
                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H3a1 1 0 01-1-1V7zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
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
              <h1 className="text-2xl font-bold text-gray-900">Upcoming Campaigns</h1>
              <p className="text-gray-600">Campaigns created but not yet started</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 sm:mb-0">Campaign Overview</h2>
                <div className="w-full sm:w-auto">
                  <input
                    type="text"
                    placeholder="Search campaigns..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Invited</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Accepted</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rejected</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pending</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredCampaigns.map((campaign) => (
                      <tr key={campaign.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                          <div className="text-sm text-gray-500">{campaign.brand}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{campaign.startDate}</div>
                          <div className="text-sm text-gray-500">to {campaign.endDate}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{campaign.creators}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-green-600 font-medium">{campaign.accepted}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-red-600 font-medium">{campaign.rejected}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-yellow-600 font-medium">{campaign.pending}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <button 
                            className="text-indigo-600 hover:text-indigo-900 font-medium mr-3 px-3 py-1 rounded hover:bg-indigo-50 transition-colors"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleViewCreators(campaign);
                            }}
                          >
                            View Creators
                          </button>
                          <button 
                            className="text-indigo-600 hover:text-indigo-900 font-medium px-3 py-1 rounded hover:bg-indigo-50 transition-colors"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditCampaign(campaign);
                            }}
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                {filteredCampaigns.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No upcoming campaigns found</p>
                  </div>
                )}
              </div>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-sm font-medium text-gray-500">Total Upcoming</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">{campaigns.length}</p>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-sm font-medium text-gray-500">Total Invited</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">{campaigns.reduce((sum, camp) => sum + camp.creators, 0)}</p>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-sm font-medium text-gray-500">Total Accepted</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">{campaigns.reduce((sum, camp) => sum + camp.accepted, 0)}</p>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-sm font-medium text-gray-500">Avg. Acceptance Rate</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {campaigns.length > 0 
                    ? Math.round((campaigns.reduce((sum, camp) => sum + camp.accepted, 0) / 
                                campaigns.reduce((sum, camp) => sum + camp.creators, 0)) * 100) + '%' 
                    : '0%'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for viewing creators */}
      {showViewCreatorsModal && selectedCampaign && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75" onClick={handleCloseModal}></div>
            </div>
            
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg leading-6 font-medium text-gray-900">
                        {selectedCampaign.name} - Invited Creators
                      </h3>
                      <button
                        type="button"
                        className="text-gray-400 hover:text-gray-500"
                        onClick={handleCloseModal}
                      >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    
                    <div className="mb-6">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <p className="text-sm text-gray-500">Total Invited</p>
                          <p className="text-xl font-bold text-gray-900">{selectedCampaign.creators}</p>
                        </div>
                        <div className="bg-green-50 p-4 rounded-lg">
                          <p className="text-sm text-green-600">Accepted</p>
                          <p className="text-xl font-bold text-green-600">{selectedCampaign.accepted}</p>
                        </div>
                        <div className="bg-red-50 p-4 rounded-lg">
                          <p className="text-sm text-red-600">Rejected</p>
                          <p className="text-xl font-bold text-red-600">{selectedCampaign.rejected}</p>
                        </div>
                        <div className="bg-yellow-50 p-4 rounded-lg">
                          <p className="text-sm text-yellow-600">Pending</p>
                          <p className="text-xl font-bold text-yellow-600">{selectedCampaign.pending}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <div className="flex justify-between mb-4">
                        <h4 className="text-md font-medium text-gray-900">Creator List</h4>
                        <button
                          className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700"
                          onClick={() => setShowInviteModal(true)}
                        >
                          Invite More Creators
                        </button>
                      </div>
                      
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Creator</th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Followers</th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Engagement</th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {selectedCampaign.invitedCreators.map((creator) => (
                              <tr key={creator.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm font-medium text-gray-900">{creator.name}</div>
                                  <div className="text-sm text-gray-500">{creator.niche}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-gray-900">{Math.round(creator.followers / 1000)}K</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-gray-900">{creator.engagementRate}%</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                    creator.status === 'accepted' ? 'bg-green-100 text-green-800' :
                                    creator.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                    'bg-yellow-100 text-yellow-800'
                                  }`}>
                                    {creator.status.charAt(0).toUpperCase() + creator.status.slice(1)}
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  <button className="text-indigo-600 hover:text-indigo-900 mr-3">View Profile</button>
                                  {creator.status === 'pending' && (
                                    <>
                                      <button 
                                        className="text-green-600 hover:text-green-900 mr-2"
                                        onClick={() => handleAcceptOffer(creator.id)}
                                      >
                                        Accept
                                      </button>
                                      <button 
                                        className="text-red-600 hover:text-red-900"
                                        onClick={() => handleRejectOffer(creator.id)}
                                      >
                                        Reject
                                      </button>
                                    </>
                                  )}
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
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={handleCloseModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal for inviting more creators */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75" onClick={handleCloseModal}></div>
            </div>
            
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                      Invite More Creators to {selectedCampaign?.name}
                    </h3>
                    
                    <div className="mb-4">
                      <label htmlFor="searchCreator" className="block text-sm font-medium text-gray-700 mb-1">
                        Search Creators
                      </label>
                      <input
                        type="text"
                        id="searchCreator"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="Search by name, niche, etc."
                      />
                    </div>
                    
                    <div className="mt-6">
                      <h4 className="text-md font-medium text-gray-900 mb-2">Available Creators</h4>
                      <div className="space-y-3 max-h-60 overflow-y-auto">
                        <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div>
                            <div className="font-medium">Alex Johnson</div>
                            <div className="text-sm text-gray-500">Fashion • 125K followers • 6.8% engagement</div>
                          </div>
                          <button className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700">
                            Invite
                          </button>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div>
                            <div className="font-medium">Sam Smith</div>
                            <div className="text-sm text-gray-500">Lifestyle • 89K followers • 7.2% engagement</div>
                          </div>
                          <button className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700">
                            Invite
                          </button>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div>
                            <div className="font-medium">Taylor Reed</div>
                            <div className="text-sm text-gray-500">Tech • 210K followers • 5.4% engagement</div>
                          </div>
                          <button className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700">
                            Invite
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={handleCloseModal}
                >
                  Done
                </button>
                <button
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={handleCloseModal}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal for editing campaign */}
      {showEditModal && selectedCampaign && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75" onClick={handleCloseModal}></div>
            </div>
            
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg leading-6 font-medium text-gray-900">
                        Edit Campaign: {selectedCampaign.name}
                      </h3>
                      <button
                        type="button"
                        className="text-gray-400 hover:text-gray-500"
                        onClick={handleCloseModal}
                      >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    
                    <form className="space-y-4">
                      <div>
                        <label htmlFor="campaignName" className="block text-sm font-medium text-gray-700 mb-1">
                          Campaign Name
                        </label>
                        <input
                          type="text"
                          id="campaignName"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                          defaultValue={selectedCampaign.name}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                            Start Date
                          </label>
                          <input
                            type="date"
                            id="startDate"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            defaultValue={selectedCampaign.startDate}
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
                            End Date
                          </label>
                          <input
                            type="date"
                            id="endDate"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            defaultValue={selectedCampaign.endDate}
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-1">
                          Budget (₹)
                        </label>
                        <input
                          type="number"
                          id="budget"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                          defaultValue={selectedCampaign.budget}
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                          Description
                        </label>
                        <textarea
                          id="description"
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                          placeholder="Describe your campaign goals and requirements"
                        ></textarea>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={handleCloseModal}
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={handleCloseModal}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}