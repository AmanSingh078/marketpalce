'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardRedirect() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to brand dashboard
    router.push('/brand/dashboard');
  }, [router]);

  return null; // Render nothing since we're redirecting
}