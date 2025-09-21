'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import * as L from 'leaflet';

// Dynamically import react-leaflet components to avoid SSR issues
const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);

const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);

const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
);

interface MapComponentProps {
  className?: string;
}

export const MapComponent = ({ className = '' }: MapComponentProps) => {
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    // Fix for default markers in react-leaflet
    import('leaflet').then((L) => {
      delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      });
    });
  }, []);

  // Center of Japan coordinates
  const center: [number, number] = [35.6762, 139.6503]; // Tokyo, Japan
  const zoom = 6;

  // Sample locations in Japan (from itinerary)
  const locations = [
    { id: 1, name: 'Tokyo Sakura Hotel', position: [35.6598, 139.7006] as [number, number] },
    { id: 2, name: 'Sensoji Temple', position: [35.7148, 139.7967] as [number, number] },
    { id: 3, name: 'Fushimi Inari Shrine', position: [34.9671, 135.7727] as [number, number] },
    { id: 4, name: 'Bamboo Grove', position: [35.0170, 135.6684] as [number, number] },
    { id: 5, name: 'Tokyo Skytree', position: [35.7101, 139.8107] as [number, number] },
    { id: 6, name: 'Lake Kawaguchi', position: [35.5131, 138.7640] as [number, number] },
    { id: 7, name: 'Chureito Pagoda', position: [35.5006, 138.7947] as [number, number] },
  ];

  return (
    <div className={`relative ${className}`}>
      <div className="w-full h-full rounded-lg overflow-hidden">
        <MapContainer
          center={center}
          zoom={zoom}
          style={{ height: '100%', width: '100%' }}
          ref={mapRef}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {locations.map((location) => (
            <Marker key={location.id} position={location.position}>
              <Popup>
                <div className="text-center">
                  <h3 className="font-semibold">{location.name}</h3>
                  <p className="text-sm text-gray-600">Part of your Japan itinerary</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
      
      {/* Map Controls Overlay */}
      <div className="absolute top-4 right-4 bg-white rounded-lg shadow-md p-2 space-y-2">
        <button className="block w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded text-sm font-medium">
          +
        </button>
        <button className="block w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded text-sm font-medium">
          −
        </button>
      </div>
    </div>
  );
};
