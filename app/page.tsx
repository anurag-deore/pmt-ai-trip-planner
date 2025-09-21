'use client';

import { Header } from './components/layout/Header';
import { TripPlanningForm } from './components/forms/TripPlanningForm';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <TripPlanningForm />
    </div>
  );
}
