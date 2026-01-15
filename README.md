# Creator Marketplace Frontend

A Next.js frontend application for a creator marketplace that connects brands with authentic creators.

## Features

- **Landing Page**: Clean landing page with company onboarding CTA
- **Company Onboarding**: Form to collect company details for verification
- **Brand Dashboard**: Comprehensive dashboard with campaign management
- **Campaign Creation**: Form to create new marketing campaigns
- **Creator Recommendations**: System to recommend suitable creators
- **Deal Management**: Interface to lock deals with creators
- **Campaign Tracking**: Sections for live and previous campaigns
- **Analytics**: Performance metrics and reporting

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Mock data only (no backend)

## Pages

- `/` - Landing page with "Join as a Company" CTA
- `/onboard` - Company onboarding form
- `/dashboard` - Main dashboard with quick stats and actions
- `/create-campaign` - Form to create new campaigns
- `/recommendations` - Creator recommendation interface
- `/live-campaigns` - Active campaign management
- `/previous-campaigns` - Completed campaign history
- `/analytics` - Performance analytics
- `/campaign/[id]` - Individual campaign details

## How to Run

1. Install dependencies: `npm install`
2. Start the development server: `npm run dev`
3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Architecture

- Uses Next.js App Router for routing
- Tailwind CSS for styling with a clean SaaS dashboard design
- Responsive layout for all device sizes
- Mock data for all functionality
- Client-side state management with React hooks