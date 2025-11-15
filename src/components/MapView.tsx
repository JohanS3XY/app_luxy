import { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';

interface Location {
  id: string;
  name: string;
  lat: number;
  lng: number;
  image: string;
}

const mockLocations: Location[] = [
  {
    id: '1',
    name: 'Osaka Castle, Japan',
    lat: 34.6873,
    lng: 135.5262,
    image: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=400&h=300&fit=crop',
  },
  {
    id: '2',
    name: 'Mount Fuji, Japan',
    lat: 35.3606,
    lng: 138.7274,
    image: 'https://images.unsplash.com/photo-1578271887552-5ac3a72752bc?w=400&h=300&fit=crop',
  },
  {
    id: '3',
    name: 'Kyoto Temple, Japan',
    lat: 35.0116,
    lng: 135.7681,
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&h=300&fit=crop',
  },
  {
    id: '4',
    name: 'Tokyo Tower, Japan',
    lat: 35.6586,
    lng: 139.7454,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
  },
];

export function MapView() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<any>(null);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Dynamically import Leaflet
    import('leaflet').then((L) => {
      // Fix for default marker icon
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      });

      // Initialize map centered on Japan
      const mapInstance = L.map(mapRef.current!).setView([35.6762, 139.6503], 6);

      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(mapInstance);

      // Add custom markers
      mockLocations.forEach((location) => {
        const customIcon = L.divIcon({
          className: 'custom-marker',
          html: `
            <div style="
              width: 40px;
              height: 40px;
              background: linear-gradient(135deg, #a855f7 0%, #f59e0b 50%, #eab308 100%);
              border-radius: 50%;
              border: 3px solid white;
              box-shadow: 0 4px 12px rgba(0,0,0,0.3);
              display: flex;
              align-items: center;
              justify-content: center;
              cursor: pointer;
              transition: transform 0.2s;
            ">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
          `,
          iconSize: [40, 40],
          iconAnchor: [20, 40],
        });

        const marker = L.marker([location.lat, location.lng], { icon: customIcon }).addTo(mapInstance);
        
        marker.on('click', () => {
          setSelectedLocation(location);
          mapInstance.setView([location.lat, location.lng], 10, { animate: true });
        });
      });

      setMap(mapInstance);

      // Cleanup
      return () => {
        mapInstance.remove();
      };
    });
  }, []);

  const centerOnLocation = (location: Location) => {
    if (map) {
      map.setView([location.lat, location.lng], 12, { animate: true });
      setSelectedLocation(location);
    }
  };

  return (
    <div className="relative w-full h-full">
      {/* Leaflet CSS */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/leaflet.css"
      />
      
      {/* Map container */}
      <div ref={mapRef} className="w-full h-full rounded-3xl overflow-hidden" />

      {/* Location cards overlay */}
      <div className="absolute bottom-20 left-0 right-0 px-4 z-[900]">
        <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
          {mockLocations.map((location) => (
            <button
              key={location.id}
              onClick={() => centerOnLocation(location)}
              className="flex-shrink-0 snap-center"
            >
              <div className={`w-48 bg-white/95 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg transition-all ${
                selectedLocation?.id === location.id 
                  ? 'ring-4 ring-purple-500 scale-105' 
                  : 'hover:scale-105'
              }`}>
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-full h-32 object-cover"
                />
                <div className="p-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-purple-600 flex-shrink-0 mt-1" />
                    <span className="text-sm text-gray-800">{location.name}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Recenter button */}
      <button
        onClick={() => {
          if (map) {
            map.setView([35.6762, 139.6503], 6, { animate: true });
            setSelectedLocation(null);
          }
        }}
        className="absolute top-4 right-4 z-[1000] p-3 bg-white/95 backdrop-blur-md rounded-full shadow-lg hover:bg-white transition-all"
      >
        <Navigation className="w-5 h-5 text-purple-600" />
      </button>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .custom-marker:hover > div {
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
}