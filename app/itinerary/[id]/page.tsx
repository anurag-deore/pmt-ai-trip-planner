import { ItineraryClient } from './ItineraryClient';

// Generate static params for static export
export async function generateStaticParams() {
  // Return some sample IDs for static generation
  return [
    { id: 'japan-tokyo-kyoto' },
    { id: 'sample-itinerary-1' },
    { id: 'sample-itinerary-2' }
  ];
}

export default async function ItineraryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ItineraryClient id={id} />;
}
