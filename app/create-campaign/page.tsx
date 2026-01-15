'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function CreateCampaignPage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    targetAge: '',
    targetCity: '',
    targetLanguage: '',
    targetCategory: '',
    budget: '',
    timeline: ''
  });

  // State for selected creators
  const [selectedCreators, setSelectedCreators] = useState<number[]>([]);

  // Mock creators data
  const creators = [
    { id: 1, name: 'Sarah Johnson', category: 'Fashion', followers: '85K', engagement: '7.6%', completion: '76.0%' },
    { id: 2, name: 'Michael Chen', category: 'Lifestyle', followers: '62K', engagement: '7.9%', completion: '77.9%' },
    { id: 3, name: 'Priya Sharma', category: 'Beauty', followers: '78K', engagement: '7.6%', completion: '78.5%' },
    { id: 4, name: 'Emma Rodriguez', category: 'Travel', followers: '92K', engagement: '7.8%', completion: '79.9%' },
    { id: 5, name: 'David Kim', category: 'Tech', followers: '56K', engagement: '7.5%', completion: '75.7%' },
    { id: 6, name: 'Olivia Smith', category: 'Fitness', followers: '68K', engagement: '8.1%', completion: '81.2%' }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleCreatorSelection = (creatorId: number) => {
    setSelectedCreators(prev => 
      prev.includes(creatorId) 
        ? prev.filter(id => id !== creatorId) 
        : [...prev, creatorId]
    );
  };

  const [showRecommendations, setShowRecommendations] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Check if form is filled to show recommendations
    if (formData.title && formData.description && formData.targetCategory && formData.budget) {
      setShowRecommendations(true);
      // In a real app, you would send this data to an API
      console.log('Form submitted, showing recommendations:', { ...formData });
    } else {
      alert('Please fill in the required fields: title, description, category, and budget.');
    }
  };

  return (
    <div className="text-gray-900">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Create New Campaign</h1>
          <p className="text-gray-600">Fill in the details for your new campaign</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6">
          <div className="mb-6">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Campaign Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white text-gray-900"
              placeholder="Enter campaign title"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Campaign Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white text-gray-900"
              placeholder="Describe your campaign goals and requirements"
            ></textarea>
          </div>

          {/* AI Suggestion Helper */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-start">
              <div className="text-blue-500 text-xl mr-3">🤖</div>
              <div>
                <h3 className="font-semibold text-blue-800">AI Suggestion Helper</h3>
                <p className="text-blue-600 text-sm mt-1">
                  Our AI suggests targeting fashion and lifestyle creators aged 18-35 in major cities for higher engagement.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Target Creators</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="targetAge" className="block text-sm font-medium text-gray-700 mb-1">
                  Age Range
                </label>
                <select
                  id="targetAge"
                  name="targetAge"
                  value={formData.targetAge}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white text-gray-900"
                >
                  <option value="">Select age range</option>
                  <option value="13-17">13-17 (Gen Alpha)</option>
                  <option value="18-24">18-24 (Gen Z)</option>
                  <option value="25-34">25-34 (Young Millennials)</option>
                  <option value="35-44">35-44 (Older Millennials)</option>
                  <option value="45-54">45-54 (Gen X)</option>
                  <option value="55+">55+ (Boomers)</option>
                </select>
              </div>

              <div>
                <label htmlFor="targetCity" className="block text-sm font-medium text-gray-700 mb-1">
                  City
                </label>
                <input
                  type="text"
                  id="targetCity"
                  name="targetCity"
                  value={formData.targetCity}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white text-gray-900"
                  placeholder="Enter city"
                />
              </div>

              <div>
                <label htmlFor="targetLanguage" className="block text-sm font-medium text-gray-700 mb-1">
                  Language
                </label>
                <select
                  id="targetLanguage"
                  name="targetLanguage"
                  value={formData.targetLanguage}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white text-gray-900"
                >
                  <option value="">Select language</option>
                  <option value="english">English</option>
                  <option value="spanish">Spanish</option>
                  <option value="french">French</option>
                  <option value="german">German</option>
                  <option value="hindi">Hindi</option>
                  <option value="chinese">Chinese</option>
                  <option value="japanese">Japanese</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="targetCategory" className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  id="targetCategory"
                  name="targetCategory"
                  value={formData.targetCategory}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white text-gray-900"
                >
                  <option value="">Select category</option>
                  <option value="fashion">Fashion</option>
                  <option value="tech">Technology</option>
                  <option value="food">Food & Beverage</option>
                  <option value="health">Health & Wellness</option>
                  <option value="travel">Travel & Tourism</option>
                  <option value="finance">Finance</option>
                  <option value="education">Education</option>
                  <option value="gaming">Gaming</option>
                  <option value="lifestyle">Lifestyle</option>
                  <option value="fitness">Fitness</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-1">
                Budget (₹)
              </label>
              <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                    ₹
                  </span>
                  <input
                    type="number"
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white text-gray-900"
                    placeholder="Enter budget"
                  />
                </div>
            </div>

            <div>
              <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-1">
                Timeline (days)
              </label>
              <input
                type="number"
                id="timeline"
                name="timeline"
                value={formData.timeline}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white text-gray-900"
                placeholder="Enter duration in days"
              />
            </div>
          </div>

          <div className="mb-6 p-4 bg-green-50 rounded-lg">
            <div className="flex items-start">
              <div className="text-green-500 text-xl mr-3">🤖</div>
              <div>
                <h3 className="font-semibold text-green-800">AI Creator Recommendations</h3>
                <p className="text-green-600 text-sm mt-1">
                  Fill in the details above to get personalized creator recommendations based on your campaign criteria.
                </p>
              </div>
            </div>
          </div>

          {/* Recommended Creators Section */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Recommend the creator after fill the details</h2>
            <p className="text-gray-600 text-sm mb-4">Choose multiple creators to include in your campaign</p>
            
            {showRecommendations ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Render creator cards dynamically */}
                {creators.map(creator => (
                  <div 
                    key={creator.id} 
                    className={`border rounded-lg p-4 transition cursor-pointer ${
                      selectedCreators.includes(creator.id) 
                        ? 'border-indigo-500 bg-indigo-50' 
                        : 'border-gray-200 hover:border-indigo-300 bg-white'
                    }`}
                    onClick={() => toggleCreatorSelection(creator.id)}
                  >
                    <div className="flex items-center space-x-3">
                      <input 
                        type="checkbox" 
                        checked={selectedCreators.includes(creator.id)}
                        onChange={() => toggleCreatorSelection(creator.id)}
                        className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                      />
                      <div className="flex items-center space-x-3">
                        <img 
                          className="h-10 w-10 rounded-full" 
                          src={`https://randomuser.me/api/portraits/${creator.category === 'Lifestyle' || creator.category === 'Tech' ? 'men' : 'women'}/${creator.id === 1 ? 32 : creator.id === 2 ? 22 : creator.id === 3 ? 44 : creator.id === 4 ? 68 : creator.id === 5 ? 41 : 65}.jpg`} 
                          alt={creator.name} 
                        />
                        <div>
                          <div className="font-medium text-gray-900">{creator.name}</div>
                          <div className="text-xs text-gray-500">{creator.category} • {creator.followers} followers</div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 text-xs text-gray-600">
                      <div>Engagement: {creator.engagement}</div>
                      <div>Story Completion: {creator.completion}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                Fill in the campaign details and click "Show Recommendations" to see creators tailored to your campaign.
              </div>
            )}
          </div>

          {/* Price Summary Section - shown when creators are selected */}
          {showRecommendations && selectedCreators.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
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
                    <span>₹{(selectedCreators.length * 2875).toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              <div className="mb-6 p-4 bg-yellow-50 rounded-lg">
                <p className="text-yellow-800">
                  <span className="font-semibold">30% down payment required to lock deal</span> - ₹{(selectedCreators.length * 2875 * 0.3).toLocaleString()}
                </p>
              </div>
              
              <button
                onClick={() => {
                  alert(`Deal locked successfully! Down payment of ₹${(selectedCreators.length * 2875 * 0.3).toLocaleString()} has been processed.`);
                  window.location.href = '/dashboard';
                }}
                className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition"
              >
                Lock Deal for {selectedCreators.length} Creator{selectedCreators.length !== 1 ? 's' : ''}
              </button>
            </div>
          )}

          {showRecommendations && selectedCreators.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              Please select at least one creator to see pricing details.
            </div>
          )}
          
          <div className="flex justify-end space-x-4">
            <Link href="/dashboard" className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              Cancel
            </Link>
            {!showRecommendations && (
              <button
                type="submit"
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Show Recommendations
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}