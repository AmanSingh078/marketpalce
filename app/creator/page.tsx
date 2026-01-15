'use client';

import Link from 'next/link';

export default function CreatorLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800">Welcome, Content Creator!</h1>
              <p className="text-gray-600 mt-2">Join our platform to connect with brands and grow your income</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
              <h2 className="text-xl font-semibold text-blue-800 mb-2">Creator Benefits</h2>
              <ul className="space-y-2 text-left text-gray-700">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Earn money from brand partnerships</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Access to exclusive campaigns</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Track your performance metrics</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Get paid securely and on time</li>
              </ul>
            </div>

            <div className="space-y-4">
              <Link 
                href="/creator/join" 
                className="block bg-indigo-600 text-white text-lg font-semibold py-3 rounded-xl hover:bg-indigo-700 transition transform hover:-translate-y-0.5"
              >
                Get Started as Creator
              </Link>
              
              <div className="text-gray-600 text-sm mt-4">
                Already have an account? <Link href="/login" className="text-indigo-600 hover:underline">Sign in</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}