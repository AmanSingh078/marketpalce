'use client';

import { useState } from 'react';
import Link from 'next/link';

// Mock data for creators
const mockCreators = [
  {
    id: 1,
    name: "Sarah Johnson",
    photo: "https://randomuser.me/api/portraits/women/32.jpg",
    age: 28,
    city: "New York",
    language: "English",
    engagement: 4.8,
    category: "Fashion",
    isRecommended: true,
    followers: "85K",
    storyCompletion: 76.0
  },
  {
    id: 2,
    name: "Michael Chen",
    photo: "https://randomuser.me/api/portraits/men/22.jpg",
    age: 24,
    city: "Los Angeles",
    language: "English",
    engagement: 6.2,
    category: "Tech",
    isRecommended: true,
    followers: "62K",
    storyCompletion: 77.9
  },
  {
    id: 3,
    name: "Priya Sharma",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    age: 26,
    city: "Mumbai",
    language: "Hindi",
    engagement: 5.1,
    category: "Lifestyle",
    isRecommended: true,
    followers: "78K",
    storyCompletion: 78.5
  },
  {
    id: 4,
    name: "Emma Rodriguez",
    photo: "https://randomuser.me/api/portraits/women/68.jpg",
    age: 30,
    city: "Miami",
    language: "Spanish",
    engagement: 3.9,
    category: "Food",
    isRecommended: false,
    followers: "92K",
    storyCompletion: 79.9
  },
  {
    id: 5,
    name: "David Kim",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    age: 25,
    city: "San Francisco",
    language: "English",
    engagement: 7.3,
    category: "Gaming",
    isRecommended: true,
    followers: "56K",
    storyCompletion: 75.7
  },
  {
    id: 6,
    name: "Aisha Patel",
    photo: "https://randomuser.me/api/portraits/women/65.jpg",
    age: 27,
    city: "London",
    language: "English",
    engagement: 4.5,
    category: "Health",
    isRecommended: false,
    followers: "68K",
    storyCompletion: 81.2
  }
];

export default function RecommendationsPage() {
  const [selectedCreators, setSelectedCreators] = useState<number[]>([]);
  const [dealLocked, setDealLocked] = useState(false);

  const toggleCreatorSelection = (creatorId: number) => {
    setSelectedCreators(prev => 
      prev.includes(creatorId) 
        ? prev.filter(id => id !== creatorId) 
        : [...prev, creatorId]
    );
  };

  const handleLockDeal = () => {
    if (selectedCreators.length > 0) {
      setDealLocked(true);
    }
  };

  // Calculate total price based on selected creators
  const totalPrice = selectedCreators.length * 2875; // ₹2,875 per creator
  const downPayment = totalPrice * 0.3; // 30% down payment

  return (
    <div className="text-gray-900">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Creator Recommendations</h1>
        <p className="text-gray-600">Based on your campaign criteria, here are our top recommendations</p>
      </div>

      {/* Selected Creators Summary */}
      {selectedCreators.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-blue-800">Selected Creators</h3>
              <p className="text-blue-600 text-sm">{selectedCreators.length} creator(s) selected for your campaign</p>
            </div>
            <div className="text-right">
              <p className="text-blue-800 font-medium">Total: ₹{totalPrice.toLocaleString()}</p>
              <p className="text-blue-600 text-sm">Down Payment: ₹{downPayment.toLocaleString()}</p>
            </div>
          </div>
        </div>
      )}

      {/* Creator Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {mockCreators.map(creator => (
          <div 
            key={creator.id} 
            className={`bg-white rounded-xl shadow-sm overflow-hidden border-2 ${
              selectedCreators.includes(creator.id) ? 'border-indigo-500 bg-indigo-50' : 'border-transparent'
            }`}
            onClick={() => toggleCreatorSelection(creator.id)}
          >
            <div className="p-6">
              <div className="flex items-center mb-4">
                <img 
                  src={creator.photo} 
                  alt={creator.name} 
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="ml-4">
                  <h3 className="font-bold text-gray-800">{creator.name}</h3>
                  <div className="flex items-center text-sm text-gray-600">
                    <span>{creator.age} years</span>
                    <span className="mx-2">•</span>
                    <span>{creator.city}</span>
                  </div>
                </div>
                <div className="ml-auto">
                  <input 
                    type="checkbox" 
                    checked={selectedCreators.includes(creator.id)}
                    onChange={() => toggleCreatorSelection(creator.id)}
                    className="h-5 w-5 text-indigo-600 rounded focus:ring-indigo-500"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Language</p>
                  <p className="font-medium">{creator.language}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Category</p>
                  <p className="font-medium">{creator.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Engagement</p>
                  <p className="font-medium">{creator.engagement}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Followers</p>
                  <p className="font-medium">{creator.followers}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Story Comp.</p>
                  <p className="font-medium">{creator.storyCompletion}%</p>
                </div>
              </div>
              
              {creator.isRecommended && (
                <div className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                  Recommended
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Deal Lock Section */}
      {selectedCreators.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Deal Summary</h2>
          
          <div className="mb-6">
            <h3 className="font-semibold text-gray-800">Price Summary</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Creator Fee ({selectedCreators.length} creators × ₹2,500)</span>
                <span className="font-medium">₹{(selectedCreators.length * 2500).toLocaleString()}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Platform Fee (15%)</span>
                <span className="font-medium">₹{(selectedCreators.length * 2500 * 0.15).toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-bold text-lg mt-3 pt-3 border-t border-gray-200">
                <span>Total</span>
                <span>₹{totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>
          
          <div className="mb-6 p-4 bg-yellow-50 rounded-lg">
            <p className="text-yellow-800">
              <span className="font-semibold">30% down payment required to lock deal</span> - ₹{downPayment.toLocaleString()}
            </p>
          </div>
          
          {!dealLocked ? (
            <button
              onClick={handleLockDeal}
              className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition"
            >
              Lock Deal for {selectedCreators.length} Creator{selectedCreators.length !== 1 ? 's' : ''}
            </button>
          ) : (
            <div className="text-center py-6">
              <div className="text-green-500 text-4xl mb-3">✓</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Deal Locked!</h3>
              <p className="text-gray-600">Your deal with {selectedCreators.length} creator{selectedCreators.length !== 1 ? 's' : ''} has been successfully locked.</p>
              <button className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                View Campaign Details
              </button>
            </div>
          )}
        </div>
      )}

      {selectedCreators.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm">
          <p className="text-gray-600">Select creators to see deal options</p>
        </div>
      )}
    </div>
  );
}