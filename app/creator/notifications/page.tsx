'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
  category: string;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: 'New Campaign Offer',
      message: 'Fashion Forward has sent you a new campaign offer worth ₹5,000',
      type: 'info',
      timestamp: '2 hours ago',
      read: false,
      category: 'Campaign'
    },
    {
      id: 2,
      title: 'Payment Received',
      message: 'Payment of ₹3,500 for "Summer Fashion Campaign" has been processed',
      type: 'success',
      timestamp: '1 day ago',
      read: true,
      category: 'Payment'
    },
    {
      id: 3,
      title: 'Campaign Completed',
      message: 'Your campaign "Wellness Challenge" has been marked as completed',
      type: 'success',
      timestamp: '2 days ago',
      read: true,
      category: 'Campaign'
    },
    {
      id: 4,
      title: 'Profile Update Required',
      message: 'Please update your profile information to maintain account status',
      type: 'warning',
      timestamp: '3 days ago',
      read: false,
      category: 'Account'
    },
    {
      id: 5,
      title: 'New Message',
      message: 'Brand "Glow Beauty" has sent you a message regarding your campaign',
      type: 'info',
      timestamp: '4 days ago',
      read: true,
      category: 'Message'
    },
    {
      id: 6,
      title: 'Campaign Deadline Approaching',
      message: 'Your campaign "Tech Product Launch" ends in 2 days. Please submit final deliverables',
      type: 'warning',
      timestamp: '5 days ago',
      read: true,
      category: 'Campaign'
    }
  ]);

  const [filter, setFilter] = useState<'all' | 'unread' | 'info' | 'success' | 'warning' | 'error'>('all');

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.read;
    if (filter === 'info' || filter === 'success' || filter === 'warning' || filter === 'error') return notification.type === filter;
    return true;
  });

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'success': return 'bg-green-100 text-green-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'error': return 'bg-red-100 text-red-800';
      case 'info': 
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'error': return '❌';
      case 'info': 
      default: return 'ℹ️';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Notifications</h1>
          <p className="text-gray-600">Stay updated with your account activity</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl font-semibold text-gray-800">Your Notifications</h2>
              {unreadCount > 0 && (
                <span className="bg-indigo-100 text-indigo-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
                  {unreadCount} unread
                </span>
              )}
            </div>
            
            <div className="flex flex-wrap gap-3">
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
              >
                <option value="all">All Notifications</option>
                <option value="unread">Unread</option>
                <option value="info">Information</option>
                <option value="success">Success</option>
                <option value="warning">Warnings</option>
                <option value="error">Errors</option>
              </select>
              
              <button
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  unreadCount === 0 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                Mark All Read
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`bg-white rounded-xl shadow-sm border p-6 transition-all ${
                  notification.read 
                    ? 'border-gray-200' 
                    : 'border-indigo-200 bg-indigo-50 ring-1 ring-indigo-100'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${getTypeColor(notification.type)}`}>
                      <span className="text-lg">{getTypeIcon(notification.type)}</span>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className={`font-semibold ${
                          notification.read ? 'text-gray-800' : 'text-indigo-800'
                        }`}>
                          {notification.title}
                        </h3>
                        {!notification.read && (
                          <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2 py-0.5 rounded-full">
                            Unread
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-gray-600">{notification.message}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {notification.category}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {notification.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-2">
                    <button
                      onClick={() => markAsRead(notification.id)}
                      disabled={notification.read}
                      className={`text-sm font-medium ${
                        notification.read 
                          ? 'text-gray-400 cursor-not-allowed' 
                          : 'text-indigo-600 hover:text-indigo-800'
                      }`}
                    >
                      {notification.read ? 'Read' : 'Mark as read'}
                    </button>
                    
                    <Link href="#" className="text-sm text-gray-500 hover:text-indigo-600">
                      View details
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="text-gray-400 text-5xl mb-4">🔔</div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">No notifications</h3>
              <p className="text-gray-500">You're all caught up! Check back later for updates</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}