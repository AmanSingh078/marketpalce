'use client';

import { useState } from 'react';
import Link from 'next/link';
import LoadingButton from '../../../components/LoadingButton';

export default function CreatorJoinPage() {
  // State for step control
  const [currentStep, setCurrentStep] = useState(1); // 1 = personal info, 2 = verification & payment, 3 = connection
  
  // State for personal info (Step 1)
  const [step1Info, setStep1Info] = useState({
    name: '',
    mobileNo: '',
    email: '',
    city: '',
    instagramAccount: '',
    language: [] as string[],
    contentTypes: [] as string[]
  });
  
  // State for verification info (Step 2)
  const [step2Info, setStep2Info] = useState({
    panCardImage: null as File | null,
  });
  
  // State for connection info (Step 3)
  const [step3Info, setStep3Info] = useState({
    facebookConnected: false,
    instagramConnected: false,
  });
  
  // Filter states
  const [languageFilter, setLanguageFilter] = useState('');
  const [contentTypeFilter, setContentTypeFilter] = useState('');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showContentTypeDropdown, setShowContentTypeDropdown] = useState(false);
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [paymentAmount] = useState(199); // Fixed payment amount

  // Content type options
  const contentTypeOptions = [
    'Lifestyle', 'Fashion', 'Beauty', 'Food', 'Travel', 'Fitness', 
    'Tech', 'Education', 'Entertainment', 'Sports', 'Music', 'Art', 'Comedy', 'Other'
  ];

  // Language options
  const languageOptions = [
    'English', 'Hindi', 'Bengali', 'Telugu', 'Marathi', 'Tamil', 
    'Urdu', 'Gujarati', 'Kannada', 'Odia', 'Malayalam', 'Punjabi', 'Other'
  ];

  // Filtered options
  const filteredLanguageOptions = languageOptions.filter(lang => 
    lang.toLowerCase().includes(languageFilter.toLowerCase())
  );

  const filteredContentTypeOptions = contentTypeOptions.filter(type => 
    type.toLowerCase().includes(contentTypeFilter.toLowerCase())
  );

  const handleStep1Change = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setStep1Info(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleLanguageChange = (selectedOption: string) => {
    if (step1Info.language.includes(selectedOption)) {
      // Remove if already selected
      setStep1Info(prev => ({
        ...prev,
        language: prev.language.filter(lang => lang !== selectedOption)
      }));
    } else {
      // Add if not selected
      setStep1Info(prev => ({
        ...prev,
        language: [...prev.language, selectedOption]
      }));
    }
  };

  const handleContentTypeChange = (selectedOption: string) => {
    if (step1Info.contentTypes.includes(selectedOption)) {
      // Remove if already selected
      setStep1Info(prev => ({
        ...prev,
        contentTypes: prev.contentTypes.filter(type => type !== selectedOption)
      }));
    } else {
      // Add if not selected
      setStep1Info(prev => ({
        ...prev,
        contentTypes: [...prev.contentTypes, selectedOption]
      }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setStep2Info(prev => ({ ...prev, panCardImage: e.target.files![0] }));
    }
  };

  // Function to simulate connecting to Instagram
  const connectToInstagram = () => {
    setStep3Info(prev => ({ ...prev, instagramConnected: true }));
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors.instagramUsername;
      return newErrors;
    });
  };

  // Function to simulate connecting to Facebook
  const connectToFacebook = () => {
    setStep3Info(prev => ({ ...prev, facebookConnected: true }));
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors.facebookLink;
      return newErrors;
    });
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!step1Info.name) {
      newErrors.name = 'Name is required';
    }
    
    if (!step1Info.mobileNo) {
      newErrors.mobileNo = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(step1Info.mobileNo)) {
      newErrors.mobileNo = 'Mobile number must be 10 digits';
    }
    
    if (!step1Info.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(step1Info.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!step1Info.city) {
      newErrors.city = 'City is required';
    }
    
    if (!step1Info.instagramAccount) {
      newErrors.instagramAccount = 'Instagram account is required';
    }
    
    if (step1Info.language.length === 0) {
      newErrors.language = 'At least one language is required';
    }
    
    if (step1Info.contentTypes.length === 0) {
      newErrors.contentTypes = 'At least one content type is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!step2Info.panCardImage) {
      newErrors.panCardImage = 'PAN Card image is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!step3Info.facebookConnected) {
      newErrors.facebookLink = 'Please connect your Facebook account';
    }
    
    if (!step3Info.instagramConnected) {
      newErrors.instagramUsername = 'Please connect your Instagram account';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handleNextToStep3 = () => {
    if (validateStep2()) {
      setCurrentStep(3);
    }
  };

  const handleBackToStep1 = () => {
    setCurrentStep(1);
  };

  const handleBackToStep2 = () => {
    setCurrentStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep3()) return;
    
    setIsLoading(true);
    
    try {
      // Simulate API call for payment processing and verification
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // On success, redirect to dashboard
      window.location.href = '/creator/dashboard';
    } catch (error) {
      console.error('Registration failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Join as Creator</h1>
          <p className="text-gray-600 mt-2">Create your profile and start earning from brand partnerships</p>
          
          {/* Progress indicator */}
          <div className="mt-6 flex justify-center">
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 1 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                1
              </div>
              <div className={`w-16 h-1 ${currentStep >= 2 ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 2 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                2
              </div>
              <div className={`w-16 h-1 ${currentStep >= 3 ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 3 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                3
              </div>
            </div>
          </div>
          <div className="mt-2 text-sm text-gray-600">
            {currentStep === 1 ? 'Step 1: Personal Information & Content Details' : 
             currentStep === 2 ? 'Step 2: Verification & Payment' : 
             'Step 3: Verification & Connection'}
          </div>
        </div>
        
        {currentStep === 1 ? (
          // Step 1: Personal Information & Content Details
          <form onSubmit={(e) => { e.preventDefault(); handleNext(); }} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={step1Info.name}
                  onChange={handleStep1Change}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 text-black placeholder-gray-500 ${
                    errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'
                  }`}
                  placeholder="Enter your name"
                />
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
              </div>
              
              <div>
                <label htmlFor="mobileNo" className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                <input
                  type="tel"
                  id="mobileNo"
                  name="mobileNo"
                  value={step1Info.mobileNo}
                  onChange={handleStep1Change}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 text-black placeholder-gray-500 ${
                    errors.mobileNo ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'
                  }`}
                  placeholder="Enter 10-digit mobile number"
                />
                {errors.mobileNo && <p className="mt-1 text-sm text-red-600">{errors.mobileNo}</p>}
              </div>
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={step1Info.email}
                onChange={handleStep1Change}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 text-black placeholder-gray-500 ${
                  errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'
                }`}
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={step1Info.city}
                  onChange={handleStep1Change}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 text-black placeholder-gray-500 ${
                    errors.city ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'
                  }`}
                  placeholder="Enter your city"
                />
                {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city}</p>}
              </div>
              
              <div>
                <label htmlFor="instagramAccount" className="block text-sm font-medium text-gray-700 mb-1">Instagram Account Name</label>
                <input
                  type="text"
                  id="instagramAccount"
                  name="instagramAccount"
                  value={step1Info.instagramAccount}
                  onChange={handleStep1Change}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 text-black placeholder-gray-500 ${
                    errors.instagramAccount ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'
                  }`}
                  placeholder="@username"
                />
                {errors.instagramAccount && <p className="mt-1 text-sm text-red-600">{errors.instagramAccount}</p>}
              </div>
            </div>
            
            <div className="relative">
              <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-1">Languages (Select multiple if applicable)</label>
              <div className="relative">
                <div 
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 text-gray-900 border-indigo-200 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 cursor-pointer ${
                    step1Info.language.length > 0 ? 'bg-white' : 'bg-gray-50'
                  }`}
                  onClick={() => {
                    setShowLanguageDropdown(!showLanguageDropdown);
                    setShowContentTypeDropdown(false);
                  }}
                >
                  {step1Info.language.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {step1Info.language.map((lang, index) => (
                        <span 
                          key={index} 
                          className="inline-flex items-center px-2 py-1 bg-indigo-100 text-gray-900 rounded-full text-xs font-medium"
                        >
                          {lang}
                          <button 
                            type="button" 
                            className="ml-1 text-indigo-600 hover:text-indigo-800 font-bold"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleLanguageChange(lang);
                            }}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="text-gray-700">Select languages...</span>
                  )}
                </div>
                
                {showLanguageDropdown && (
                  <div className="absolute z-20 mt-2 w-full bg-white border border-indigo-200 rounded-xl shadow-xl max-h-60 overflow-auto">
                    <input
                      type="text"
                      value={languageFilter}
                      onChange={(e) => setLanguageFilter(e.target.value)}
                      className="w-full px-4 py-3 border-b border-gray-200 focus:outline-none text-gray-900 placeholder-gray-500"
                      placeholder="Search languages..."
                      onClick={(e) => e.stopPropagation()}
                    />
                    {filteredLanguageOptions.map(lang => (
                      <div
                        key={lang}
                        className={`px-4 py-3 cursor-pointer transition-all duration-150 flex items-center ${
                          step1Info.language.includes(lang) 
                            ? 'bg-indigo-100 text-indigo-800 font-medium' 
                            : 'hover:bg-indigo-50'
                        }`}
                        onClick={() => handleLanguageChange(lang)}
                      >
                        <div className={`w-5 h-5 flex items-center justify-center border rounded mr-3 ${
                          step1Info.language.includes(lang) 
                            ? 'bg-indigo-600 border-indigo-600' 
                            : 'border-gray-300'
                        }`}>
                          {step1Info.language.includes(lang) && (
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                          )}
                        </div>
                        {lang}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {errors.language && <p className="mt-1 text-sm text-red-600">{errors.language}</p>}
            </div>
            
            <div className="relative">
              <label htmlFor="contentTypes" className="block text-sm font-medium text-gray-700 mb-1">Content Types (Select multiple if applicable)</label>
              <div className="relative">
                <div 
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 text-gray-900 border-indigo-200 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 cursor-pointer ${
                    step1Info.contentTypes.length > 0 ? 'bg-white' : 'bg-gray-50'
                  }`}
                  onClick={() => {
                    setShowContentTypeDropdown(!showContentTypeDropdown);
                    setShowLanguageDropdown(false);
                  }}
                >
                  {step1Info.contentTypes.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {step1Info.contentTypes.map((type, index) => (
                        <span 
                          key={index} 
                          className="inline-flex items-center px-2 py-1 bg-indigo-100 text-gray-900 rounded-full text-xs font-medium"
                        >
                          {type}
                          <button 
                            type="button" 
                            className="ml-1 text-indigo-600 hover:text-indigo-800 font-bold"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleContentTypeChange(type);
                            }}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="text-gray-700">Select content types...</span>
                  )}
                </div>
                
                {showContentTypeDropdown && (
                  <div className="absolute z-20 mt-2 w-full bg-white border border-indigo-200 rounded-xl shadow-xl max-h-60 overflow-auto">
                    <input
                      type="text"
                      value={contentTypeFilter}
                      onChange={(e) => setContentTypeFilter(e.target.value)}
                      className="w-full px-4 py-3 border-b border-gray-200 focus:outline-none text-gray-900 placeholder-gray-500"
                      placeholder="Search content types..."
                      onClick={(e) => e.stopPropagation()}
                    />
                    {filteredContentTypeOptions.map(type => (
                      <div
                        key={type}
                        className={`px-4 py-3 cursor-pointer transition-all duration-150 flex items-center ${
                          step1Info.contentTypes.includes(type) 
                            ? 'bg-indigo-100 text-indigo-800 font-medium' 
                            : 'hover:bg-indigo-50'
                        }`}
                        onClick={() => handleContentTypeChange(type)}
                      >
                        <div className={`w-5 h-5 flex items-center justify-center border rounded mr-3 ${
                          step1Info.contentTypes.includes(type) 
                            ? 'bg-indigo-600 border-indigo-600' 
                            : 'border-gray-300'
                        }`}>
                          {step1Info.contentTypes.includes(type) && (
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                          )}
                        </div>
                        {type}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {errors.contentTypes && <p className="mt-1 text-sm text-red-600">{errors.contentTypes}</p>}
            </div>
            
            <div className="flex justify-end">
              <LoadingButton 
                type="submit"
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
              >
                Continue to Verification
              </LoadingButton>
            </div>
          </form>
        ) : currentStep === 2 ? (
          // Step 2: Verification & Payment
          <form onSubmit={(e) => { e.preventDefault(); handleNextToStep3(); }} className="space-y-6">
            <div>
              <label htmlFor="panCardImage" className="block text-sm font-medium text-gray-700 mb-1">Upload PAN Card Image</label>
              <input
                type="file"
                id="panCardImage"
                name="panCardImage"
                accept="image/*"
                onChange={handleFileChange}
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 text-black placeholder-gray-500 ${
                  errors.panCardImage ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'
                }`}
              />
              {errors.panCardImage && <p className="mt-1 text-sm text-red-600">{errors.panCardImage}</p>}
            </div>
            
            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="font-semibold text-yellow-800 text-lg mb-1">Payment Information</h3>
                  <p className="text-gray-700 mb-3">Complete your payment to activate your creator account.</p>
                  <div className="bg-white rounded-lg p-4 border border-yellow-300">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-800">Annual Subscription</p>
                        <p className="text-sm text-gray-600">Access to all features for one year</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-800">₹{paymentAmount}</p>
                        <p className="text-sm text-gray-600">One-time payment</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
              <LoadingButton 
                type="button"
                onClick={handleBackToStep1}
                variant="outline"
                size="md"
                className="w-full sm:w-auto"
              >
                ← Back to Step 1
              </LoadingButton>
              
              <LoadingButton 
                type="submit"
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
              >
                Proceed to Payment
              </LoadingButton>
            </div>
          </form>
        ) : (
          // Step 3: Verification & Connection
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Connect Your Accounts</h3>
              
              {/* Instagram Connection */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4z"/>
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-medium text-gray-800">Instagram</h4>
                      <p className="text-sm text-gray-600">Connect your Instagram account</p>
                    </div>
                  </div>
                  
                  {!step3Info.instagramConnected ? (
                    <LoadingButton 
                      type="button"
                      onClick={connectToInstagram}
                      variant="primary"
                      size="md"
                      className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                    >
                      Connect
                    </LoadingButton>
                  ) : (
                    <div className="flex items-center">
                      <span className="text-green-600 font-medium mr-2">Connected</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Facebook Connection */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-medium text-gray-800">Facebook</h4>
                      <p className="text-sm text-gray-600">Connect your Facebook account</p>
                    </div>
                  </div>
                  
                  {!step3Info.facebookConnected ? (
                    <LoadingButton 
                      type="button"
                      onClick={connectToFacebook}
                      variant="primary"
                      size="md"
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
                    >
                      Connect
                    </LoadingButton>
                  ) : (
                    <div className="flex items-center">
                      <span className="text-green-600 font-medium mr-2">Connected</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {errors.facebookLink || errors.instagramUsername ? (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">
                      {errors.facebookLink && errors.instagramUsername 
                        ? 'Please connect both Facebook and Instagram accounts' 
                        : errors.facebookLink 
                          ? 'Please connect your Facebook account' 
                          : 'Please connect your Instagram account'}
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
            
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4 shadow-sm">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-semibold text-blue-800 mb-1">Verification Process</h3>
                  <p className="text-sm text-blue-700">
                    After connecting your accounts and submitting this form, our team will verify your documents and social media accounts. 
                    You will receive an email notification once your account is verified and activated.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
              <LoadingButton 
                type="button"
                onClick={handleBackToStep2}
                variant="outline"
                size="md"
                className="w-full sm:w-auto"
              >
                ← Back to Step 2
              </LoadingButton>
              
              <LoadingButton 
                type="submit"
                isLoading={isLoading}
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
              >
                Complete Registration
              </LoadingButton>
            </div>
          </form>
        )}
        
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>By joining, you agree to our <Link href="/terms" className="text-indigo-600 hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-indigo-600 hover:underline">Privacy Policy</Link>.</p>
        </div>
      </div>
    </div>
  );
}