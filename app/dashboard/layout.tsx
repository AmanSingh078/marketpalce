"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/brand/dashboard' },
    { name: 'Create Campaign', href: '/brand/create-campaign' },
    { name: 'Upcoming Campaigns', href: '/brand/upcoming-campaigns' },
    { name: 'Live Campaigns', href: '/brand/live-campaigns' },
    { name: 'Previous Campaigns', href: '/brand/previous-campaigns' },
    { name: 'Analytics', href: '/brand/analytics' },
    { name: 'Recommendations', href: '/brand/recommendations' },
  ];

  return (
    <div className="flex h-screen text-gray-900">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-6">
          <h1 className="text-xl font-bold text-indigo-600">CreatorHub</h1>
        </div>
        
        <nav className="flex-1 px-4 py-6">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block px-4 py-2 rounded-lg text-sm font-medium transition ${
                    pathname === item.href
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
              <span className="text-indigo-600 font-medium">AC</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800">Admin Company</p>
              <p className="text-xs text-gray-500">admin@company.com</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-gray-50">
        <div className="container mx-auto px-6 py-8">
          {children}
        </div>
      </div>
    </div>
  );
}