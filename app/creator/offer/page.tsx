'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Offer {
  id: number;
  brandName: string;
  campaignDetails: string;
  paymentAmount: number;
  status: 'new' | 'accepted' | 'rejected' | 'expired';
  timeLeft?: string;
  description: string;
  requirements: string[];
  viewsExpected: number;
  earningsPerThousandViews: number;
  campaignType: string;
  duration: string;
  deliverables: string[];
  brandCategory: string;
  targetAudience: string;
  storyPostsRequired: number;
  storyFrequency: string;
  priority: 'high' | 'medium' | 'low';
  trending: boolean;
  createdAt: Date;
}

export default function OffersPage() {
  const [offers, setOffers] = useState<Offer[]>([
    {
      id: 1,
      brandName: 'Fashion Forward',
      campaignDetails: 'Flash Sale Story Campaign - One Day Only',
      paymentAmount: 5000,
      status: 'new',
      timeLeft: '6 hours',
      description: 'Promote our flash sale through Instagram stories today. Target audience is women aged 18-35 interested in fashion.',
      requirements: [
        'Must post at least 5 stories during business hours (10AM-8PM)',
        'Stories must feature our flash sale products prominently',
        'Use campaign hashtags in each story'
      ],
      viewsExpected: 10000,
      earningsPerThousandViews: 500, // Earn ₹500 for every 1000 story views
      campaignType: 'One-Day Story Promotion',
      duration: '1 day',
      deliverables: [
        'Minimum 5 stories during business hours',
        'Add swipe-up links to sale pages',
        'Include branded stickers in stories'
      ],
      brandCategory: 'Fashion & Apparel',
      targetAudience: 'Women aged 18-35',
      storyPostsRequired: 5, // 5 stories in one day
      storyFrequency: '5 stories/today',
      priority: 'high',
      trending: true,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
    },
    {
      id: 2,
      brandName: 'Glow Beauty',
      campaignDetails: 'New Product Launch - One Day Story Blitz',
      paymentAmount: 4000,
      status: 'new',
      timeLeft: '4 hours',
      description: 'Showcase our new moisturizer through a series of stories today. Perfect for beauty influencers.',
      requirements: [
        'Create morning routine story featuring our moisturizer',
        'Show before/after skin shots',
        'Include product application process'
      ],
      viewsExpected: 8000,
      earningsPerThousandViews: 500, // Earn ₹500 for every 1000 story views
      campaignType: 'One-Day Story Promotion',
      duration: '1 day',
      deliverables: [
        'Morning routine story',
        'Before/after comparison',
        'Application tutorial',
        'Evening results story'
      ],
      brandCategory: 'Beauty & Cosmetics',
      targetAudience: 'Beauty enthusiasts aged 18-40',
      storyPostsRequired: 4, // 4 stories in one day
      storyFrequency: '4 stories/today',
      priority: 'high',
      trending: false,
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000) // 4 hours ago
    },
    {
      id: 3,
      brandName: 'FitLife Nutrition',
      campaignDetails: 'Workout Challenge Story - Single Day Event',
      paymentAmount: 3000,
      status: 'new',
      timeLeft: '8 hours',
      description: 'Share your workout routine and how our supplements support your fitness journey through stories today.',
      requirements: [
        'Document your workout routine in stories today',
        'Show supplement consumption',
        'Share fitness tips with our products'
      ],
      viewsExpected: 6000,
      earningsPerThousandViews: 500, // Earn ₹500 for every 1000 story views
      campaignType: 'One-Day Story Promotion',
      duration: '1 day',
      deliverables: [
        'Pre-workout story',
        'During workout story',
        'Post-workout story',
        'Recovery nutrition story'
      ],
      brandCategory: 'Health & Wellness',
      targetAudience: 'Fitness enthusiasts aged 20-45',
      storyPostsRequired: 4, // 4 stories in one day
      storyFrequency: '4 stories/today',
      priority: 'medium',
      trending: true,
      createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000) // 6 hours ago
    }
  ]);

  const [expandedOfferId, setExpandedOfferId] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'new' | 'accepted' | 'rejected' | 'expired'>('all');
  const [sortBy, setSortBy] = useState<'payment' | 'timeLeft' | 'priority' | 'newest' | 'relevance'>('timeLeft');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock creator preferences
  const creatorPreferences = {
    preferredCategories: ['Fashion & Apparel', 'Beauty & Cosmetics'],
    preferredCampaignTypes: ['One-Day Story Promotion'],
    minPayment: 3000
  };

  const filteredAndSortedOffers = offers
    .filter(offer => {
      if (filter === 'all') return true;
      return offer.status === filter;
    })
    .filter(offer => {
      return offer.brandName.toLowerCase().includes(searchTerm.toLowerCase()) || 
             offer.campaignDetails.toLowerCase().includes(searchTerm.toLowerCase()) ||
             offer.description.toLowerCase().includes(searchTerm.toLowerCase());
    })
    .sort((a, b) => {
      if (sortBy === 'payment') {
        return b.paymentAmount - a.paymentAmount;
      } else if (sortBy === 'timeLeft') {
        // Sort by time left - closest to expiring first
        const timeA = parseInt(a.timeLeft?.split(' ')[0] || '0');
        const timeB = parseInt(b.timeLeft?.split(' ')[0] || '0');
        return timeA - timeB;
      } else if (sortBy === 'priority') {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      } else if (sortBy === 'relevance') {
        // Calculate relevance based on preferences
        const aRelevance = calculateRelevance(a);
        const bRelevance = calculateRelevance(b);
        return bRelevance - aRelevance; // Higher relevance first
      } else { // newest
        return b.createdAt.getTime() - a.createdAt.getTime();
      }
    });
    
  // Function to calculate relevance based on creator preferences
  const calculateRelevance = (offer: Offer) => {
    let relevance = 0;
    
    // Check if brand category matches preferences
    if (creatorPreferences.preferredCategories.includes(offer.brandCategory)) {
      relevance += 30;
    }
    
    // Check if campaign type matches preferences
    if (creatorPreferences.preferredCampaignTypes.includes(offer.campaignType)) {
      relevance += 20;
    }
    
    // Check if payment is above minimum
    if (offer.paymentAmount >= creatorPreferences.minPayment) {
      relevance += 15;
    }
    
    // Check if target audience matches creator's audience
    if (offer.targetAudience.includes('Women aged 18-35')) {
      relevance += 10;
    }
    
    // Check if priority is high
    if (offer.priority === 'high') {
      relevance += 25;
    }
    
    return relevance;
  };

  const toggleExpand = (id: number) => {
    setExpandedOfferId(expandedOfferId === id ? null : id);
  };

  const handleAccept = (id: number) => {
    setOffers(offers.map(offer => 
      offer.id === id ? { ...offer, status: 'accepted' } : offer
    ));
    // Show additional details after acceptance
    setTimeout(() => {
      alert(`Offer accepted successfully!

Additional details will be shared shortly:
- Campaign guidelines document
- Brand assets and logos
- Specific posting schedule
- Tracking links and promo codes
- Contact information for campaign manager`);
    }, 500);
  };

  const handleReject = (id: number) => {
    setOffers(offers.map(offer => 
      offer.id === id ? { ...offer, status: 'rejected' } : offer
    ));
    alert('Offer rejected.');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Campaign Offers</h1>
          <p className="text-gray-600">Available campaigns from brands</p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <input
                type="text"
                placeholder="Search by brand, campaign, or description..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Status</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
              >
                <option value="all">All Offers</option>
                <option value="new">New</option>
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
                <option value="expired">Expired</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sort by</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
              >
                <option value="relevance">Most Relevant</option>
                <option value="timeLeft">Time Remaining</option>
                <option value="payment">Payment Amount</option>
                <option value="priority">Priority</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-sm text-gray-600">Total Offers</p>
            <p className="text-2xl font-bold text-gray-800">{offers.length}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-sm text-gray-600">New Offers</p>
            <p className="text-2xl font-bold text-indigo-600">{offers.filter(o => o.status === 'new').length}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-sm text-gray-600">Accepted</p>
            <p className="text-2xl font-bold text-green-600">{offers.filter(o => o.status === 'accepted').length}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-sm text-gray-600">Potential Earnings</p>
            <p className="text-2xl font-bold text-purple-600">₹{offers.reduce((sum, offer) => sum + offer.paymentAmount, 0).toLocaleString()}</p>
          </div>
        </div>

        {/* Offers List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
          {filteredAndSortedOffers.length > 0 ? (
            filteredAndSortedOffers.map((offer) => (
              <div key={offer.id} className={`bg-white rounded-xl shadow-md overflow-hidden border border-gray-200`}>
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">{offer.brandName}</h2>
                      <h3 className="font-semibold text-gray-700">{offer.campaignDetails}</h3>
                      <p className="text-gray-600 text-sm mt-1">{offer.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-indigo-600">₹{offer.paymentAmount.toLocaleString()}</p>
                      <p className="text-sm text-gray-500">For {offer.viewsExpected.toLocaleString()} views</p>
                      <p className="text-sm font-semibold text-green-600">₹{offer.earningsPerThousandViews}/1000 views</p>
                    </div>
                  </div>

                  <div className="mt-4 flex space-x-3">
                    <button
                      onClick={() => toggleExpand(offer.id)}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg transition-colors"
                    >
                      {expandedOfferId === offer.id ? 'Hide Details' : 'View Full Details'}
                    </button>
                    {offer.status === 'new' && (
                      <>
                        <button
                          onClick={() => handleAccept(offer.id)}
                          disabled={offer.status !== 'new'}
                          className={`flex-1 py-2 px-4 rounded-lg transition-colors ${
                            offer.status === 'new' 
                              ? 'bg-green-600 hover:bg-green-700 text-white' 
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleReject(offer.id)}
                          disabled={offer.status !== 'new'}
                          className={`flex-1 py-2 px-4 rounded-lg transition-colors ${
                            offer.status === 'new' 
                              ? 'bg-red-600 hover:bg-red-700 text-white' 
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {offer.status === 'accepted' && (
                      <button className="flex-1 bg-green-100 text-green-800 py-2 px-4 rounded-lg cursor-not-allowed">
                        Accepted
                      </button>
                    )}
                    {offer.status === 'rejected' && (
                      <button className="flex-1 bg-red-100 text-red-800 py-2 px-4 rounded-lg cursor-not-allowed">
                        Rejected
                      </button>
                    )}
                  </div>
                </div>

                {expandedOfferId === offer.id && (
                  <div className="border-t border-gray-200 bg-gray-50 p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Campaign Details</h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                          <li><span className="font-medium">Brand Category:</span> {offer.brandCategory}</li>
                          <li><span className="font-medium">Target Audience:</span> {offer.targetAudience}</li>
                          <li><span className="font-medium">Duration:</span> {offer.duration}</li>
                          <li><span className="font-medium">Stories Required:</span> {offer.storyPostsRequired} today</li>
                          <li><span className="font-medium">Posting Frequency:</span> {offer.storyFrequency}</li>
                        </ul>

                        <h4 className="font-semibold text-gray-800 mt-4 mb-2">Earnings Structure</h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                          <li><span className="font-medium">Total Payment:</span> ₹{offer.paymentAmount.toLocaleString()}</li>
                          <li><span className="font-medium">Expected Views:</span> {offer.viewsExpected.toLocaleString()}</li>
                          <li><span className="font-medium">Earnings per 1000 Views:</span> ₹{offer.earningsPerThousandViews}</li>
                          <li><span className="font-medium">Estimated Earnings:</span> ₹{(offer.earningsPerThousandViews * (offer.viewsExpected / 1000)).toLocaleString()}</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Requirements</h4>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
                          {offer.requirements.map((req, index) => (
                            <li key={index}>{req}</li>
                          ))}
                        </ul>

                        <h4 className="font-semibold text-gray-800 mt-4 mb-2">Deliverables</h4>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
                          {offer.deliverables.map((deliverable, index) => (
                            <li key={index}>{deliverable}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="text-gray-400 text-5xl mb-4">📋</div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">No offers found</h3>
              <p className="text-gray-500">Try adjusting your filters or search term</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}