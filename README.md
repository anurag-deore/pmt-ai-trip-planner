# PlanMyTrip - Trip Planning App

A modern, modular trip planning application built with Next.js 15, TypeScript, and shadcn/ui.

## Features

- 🎯 **Trip Planning Form**: Clean, intuitive form for destination and date selection
- 📅 **Date Management**: Flexible date input with validation
- 🗺️ **Interactive Itinerary**: Comprehensive itinerary page with multiple sections
- 🗂️ **Modular Sidebar**: Overview, explore, itinerary, and notes sections
- 🗺️ **Interactive Map**: Leaflet-based map with location markers (easily replaceable with Google Maps)
- 📸 **Explore Section**: Image carousel for recommendations and activities
- 🏨 **Reservations**: Accommodation and transportation booking management
- 📍 **Places to Visit**: Expandable categories with saved places functionality
- 📅 **Daily Itinerary**: Expandable/collapsible day-by-day planning
- 💰 **Budget Tracking**: Comprehensive budgeting with category breakdown
- 🎨 **Modern UI**: Built with shadcn/ui components and Tailwind CSS v4
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile
- 🔧 **Modular Architecture**: Clean separation of concerns with organized folder structure

## Project Structure

```
├── app/
│   ├── components/
│   │   ├── forms/           # Form components
│   │   │   └── TripPlanningForm.tsx
│   │   ├── itinerary/       # Itinerary page components
│   │   │   ├── Sidebar.tsx
│   │   │   ├── MapComponent.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ExploreSection.tsx
│   │   │   ├── ReservationsSection.tsx
│   │   │   ├── PlacesToVisit.tsx
│   │   │   ├── ItineraryDays.tsx
│   │   │   └── BudgetingSection.tsx
│   │   ├── layout/          # Layout components
│   │   │   ├── Header.tsx
│   │   │   └── SimpleHeader.tsx
│   │   └── ui/              # shadcn/ui components
│   ├── itinerary/[id]/      # Dynamic itinerary pages
│   │   └── page.tsx
│   ├── results/             # Results page (legacy)
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── types/                   # TypeScript type definitions
│   ├── trip.ts
│   └── index.ts
├── utils/                   # Utility functions
│   ├── date.ts
│   ├── validation.ts
│   └── index.ts
├── hooks/                   # Custom React hooks
│   ├── useTripForm.ts
│   ├── useLocalStorage.ts
│   └── index.ts
├── lib/                     # Library configurations
│   ├── actions/
│   │   └── tripActions.ts   # Action functions for state mutations
│   ├── api/
│   │   └── mockData.ts      # Mock API data
│   ├── constants.ts
│   └── utils.ts
├── stores/                  # Zustand state management
│   ├── tripStore.ts         # Trip and itinerary state
│   ├── budgetStore.ts       # Budget and expense state
│   ├── placesStore.ts       # Places and explore state
│   ├── uiStore.ts           # UI and interaction state
│   └── index.ts
└── components.json          # shadcn/ui configuration
```

## Architecture Principles

- **DRY (Don't Repeat Yourself)**: Reusable components and utilities
- **SOLID Principles**: Single responsibility, open/closed, dependency inversion
- **Clean Code**: Clear naming, small functions, proper separation of concerns
- **Modular Design**: Easy to extend and maintain

## Getting Started

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Run the development server:
   ```bash
   pnpm dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **State Management**: Zustand with Immer and persistence
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (latest)
- **Maps**: Leaflet (easily replaceable with Google Maps)
- **Icons**: Lucide React
- **Package Manager**: pnpm

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Future Enhancements

The results page is currently a placeholder ready for backend integration. The modular architecture makes it easy to add:

- Backend API integration
- Real-time itinerary generation
- User authentication
- Trip collaboration features
- Advanced filtering and search
- Mobile app support

## Contributing

This project follows clean code practices and modular architecture. When adding new features:

1. Create appropriate types in `/types`
2. Add utility functions in `/utils`
3. Create custom hooks in `/hooks`
4. Build reusable components in `/app/components`
5. Follow the existing folder structure and naming conventions