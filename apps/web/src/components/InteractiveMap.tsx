"use client";

import React, { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';

interface Establishment {
  id: number;
  name: string;
  zone: string;
  category: string;
  rating: number;
}

// Map zones to real GPS coordinates for Dakar
const zoneCoords: { [key: string]: [number, number] } = {
  'Plateau': [14.6677, -17.4333],
  'Almadies': [14.7473, -17.5147],
  'Corniche Ouest': [14.6850, -17.4600],
  'Ouakam': [14.7214, -17.4878],
  'Point E': [14.6942, -17.4526],
  'Ngor': [14.7505, -17.5140],
  'Saly': [14.4422, -16.9855],
};

// Dynamic import for Leaflet to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false });

export default function InteractiveMap({ establishments }: { establishments: Establishment[] }) {
  const [isClient, setIsClient] = useState(false);
  const [L, setL] = useState<any>(null);

  useEffect(() => {
    setIsClient(true);
    // Import Leaflet directly for icons
    import('leaflet').then((leaflet) => {
      setL(leaflet);
    });
  }, []);

  const customIcon = useMemo(() => {
    if (!L) return null;
    return (color: string) => L.divIcon({
      className: 'custom-marker',
      html: `<div style="background-color: ${color}; width: 22px; height: 22px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 15px rgba(255,255,255,0.5); transition: all 0.5s ease;"></div>`,
      iconSize: [22, 22],
      iconAnchor: [11, 11],
    });
  }, [L]);

  if (!isClient || !L) {
    return (
      <div className="w-full h-full bg-slate-900 flex items-center justify-center">
         <div className="flex flex-col items-center gap-6">
            <div className="w-12 h-12 border-4 border-teranga-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Génération des pépites sur la carte...</p>
         </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-slate-900 translate-z-0">
      <MapContainer 
        center={[14.7167, -17.4677]} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
        doubleClickZoom={true}
        touchZoom={true}
      >
        <TileLayer
          attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EBP, and the GIS User Community'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        />
        {establishments.map((est) => {
          const coords = zoneCoords[est.zone] || [14.7167, -17.4677];
          const color = est.category === 'HÔTEL' ? '#0f172a' : (est.category === 'RESTAURANT' ? '#ff4d00' : '#3b82f6');
          
          return (
            <Marker 
              key={est.id} 
              position={coords} 
              icon={customIcon ? customIcon(color) : undefined}
            >
              <Popup className="premium-popup">
                <div className="p-4 min-w-[200px] flex flex-col gap-3">
                   <div className="flex items-center justify-between gap-4">
                      <span className="text-[8px] font-black uppercase tracking-widest text-teranga-500">{est.category}</span>
                      <span className="text-[10px] font-black">★ {est.rating}</span>
                   </div>
                   <h3 className="text-sm font-display font-black text-slate-900 tracking-tighter uppercase">{est.name}</h3>
                   <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{est.zone}</p>
                   <button className="w-full bg-slate-900 text-white py-2 text-[9px] font-black uppercase tracking-widest rounded-lg hover:bg-teranga-500 transition-colors">
                      VOIR LE PROFIL
                   </button>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Floating Map Labels Overlay */}
      <div className="absolute top-12 left-12 z-[1000] pointer-events-none">
          <h2 className="text-3xl font-display font-black tracking-tighter text-slate-950 flex items-center gap-3 drop-shadow-sm">
             CARTE INTERACTIVE <span className="text-[10px] font-black bg-slate-900 text-white px-3 py-1 rounded-full uppercase tracking-widest">LIVE</span>
          </h2>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-2">Exploration en temps réel du Sénégal</p>
      </div>

      <style jsx global>{`
        .leaflet-container {
          background: #0f172a !important;
        }
        .premium-popup .leaflet-popup-content-wrapper {
          border-radius: 20px;
          padding: 0;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0,0,0,0.2);
        }
        .premium-popup .leaflet-popup-content {
          margin: 0;
        }
        .premium-popup .leaflet-popup-tip {
          background: white;
        }
      `}</style>
    </div>
  );
}
