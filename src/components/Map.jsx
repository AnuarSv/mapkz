import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import { KAZAKHSTAN_BOUNDS, BASEMAP_STYLES } from '../constants/map';

function BoundsController() {
  const map = useMap();

  useEffect(() => {
    map.setMaxBounds(KAZAKHSTAN_BOUNDS.bounds);
    map.fitBounds(KAZAKHSTAN_BOUNDS.bounds);
  }, [map]);

  return null;
}

export default function Map({ children }) {
  return (
    <div className="w-full h-full relative">
      <MapContainer
        center={KAZAKHSTAN_BOUNDS.center}
        zoom={KAZAKHSTAN_BOUNDS.zoom}
        minZoom={KAZAKHSTAN_BOUNDS.minZoom}
        maxZoom={KAZAKHSTAN_BOUNDS.maxZoom}
        className="w-full h-full"
        zoomControl={true}
        preferCanvas={true}
      >
        <BoundsController />
        <TileLayer
          url={BASEMAP_STYLES.light}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        {children}
      </MapContainer>
    </div>
  );
}

