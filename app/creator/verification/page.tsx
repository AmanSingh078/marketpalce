'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function CreatorVerificationPage() {
  const [panCard, setPanCard] = useState<File | null>(null);
  const [facebookProfile, setFacebookProfile] = useState('');
  const [instagramConnected, setInstagramConnected] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState<'pending' | 'verified' | 'rejected'>('pending');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPanCard(e.target.files[0]);
    }
  };

  const handleInstagramConnect = () => {
    setInstagramConnected(true);
    alert('Instagram connected successfully!');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to an API
    alert('Verification details submitted. Your profile is under review.');
    setVerificationStatus('pending');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-800">Creator Verification</h1>
              <p className="text-gray-600 mt-2">Complete your verification to access all features</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="border border-gray-200 rounded-xl p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">PAN Card Verification</h2>
                <p className="text-gray-600 mb-4">Upload a clear image of your PAN card</p>
                
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg className="w-10 h-10 mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                      </svg>
                      <p className="mb-2 text-sm text-gray-500">
                        <span className="font-semibold">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">PNG, JPG (MAX. 5MB)</p>
                    </div>
                    <input 
                      type="file" 
                      className="hidden" 
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                  </label>
                </div>
                
                {panCard && (
                  <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-700">✓ {panCard.name} uploaded successfully</p>
                  </div>
                )}
              </div>

              <div className="border border-gray-200 rounded-xl p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Facebook Profile</h2>
                <p className="text-gray-600 mb-4">Provide your Facebook profile link for verification</p>
                
                <div className="flex">
                  <input
                    type="text"
                    value={facebookProfile}
                    onChange={(e) => setFacebookProfile(e.target.value)}
                    placeholder="https://facebook.com/yourprofile"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white text-gray-900"
                  />
                  <button 
                    type="button" 
                    className="bg-indigo-600 text-white px-4 py-2 rounded-r-lg hover:bg-indigo-700"
                    onClick={() => alert('Facebook profile link saved!')}
                  >
                    Save
                  </button>
                </div>
              </div>

              <div className="border border-gray-200 rounded-xl p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Instagram Login</h2>
                <p className="text-gray-600 mb-4">Connect your Instagram account to verify your profile</p>
                
                <div className="flex items-center">
                  <div className="mr-4 text-3xl">📱</div>
                  <div className="flex-1">
                    <p className="text-gray-700">Connect your Instagram account to verify your profile</p>
                    {!instagramConnected ? (
                      <button
                        type="button"
                        onClick={handleInstagramConnect}
                        className="mt-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-2 px-6 rounded-lg hover:opacity-90 transition"
                      >
                        Connect Instagram
                      </button>
                    ) : (
                      <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg inline-block">
                        <p className="text-green-700">✓ Instagram connected successfully</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-xl p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Verification Status</h2>
                
                {verificationStatus === 'pending' && (
                  <div className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center">
                      <div className="text-2xl mr-3">⏳</div>
                      <div>
                        <p className="font-medium text-gray-800">Pending</p>
                        <p className="text-sm text-gray-600">Your profile is under review</p>
                      </div>
                    </div>
                    <div className="text-yellow-600 text-sm font-medium">In Progress</div>
                  </div>
                )}
                
                {verificationStatus === 'verified' && (
                  <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center">
                      <div className="text-2xl mr-3">✅</div>
                      <div>
                        <p className="font-medium text-gray-800">Verified</p>
                        <p className="text-sm text-gray-600">Your profile has been approved</p>
                      </div>
                    </div>
                    <div className="text-green-600 text-sm font-medium">Approved</div>
                  </div>
                )}
                
                {verificationStatus === 'rejected' && (
                  <div className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center">
                      <div className="text-2xl mr-3">❌</div>
                      <div>
                        <p className="font-medium text-gray-800">Rejected</p>
                        <p className="text-sm text-gray-600">Your profile was not approved</p>
                      </div>
                    </div>
                    <div className="text-red-600 text-sm font-medium">Not Approved</div>
                  </div>
                )}
                
                <div className="mt-4 text-sm text-gray-600">
                  <p>Our team will review your documents within 24-48 hours.</p>
                  <p>You will receive an email notification once your verification is complete.</p>
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition"
                >
                  Submit for Verification
                </button>
              </div>
            </form>

            <div className="mt-6 text-center">
              <Link href="/creator/join" className="text-indigo-600 hover:text-indigo-800 text-sm">
                ← Back to Previous Step
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}