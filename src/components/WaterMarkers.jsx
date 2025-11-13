import { Marker, useMap } from 'react-leaflet';
import { WATER_BODIES_KZ } from '../constants/nasa';
import { icon } from 'leaflet';

const waterIcon = icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzYiIGhlaWdodD0iMzYiIHZpZXdCb3g9IjAgMCAzNiAzNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIxOCIgY3k9IjE4IiByPSIxNCIgZmlsbD0iIzM4ODdkOCIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjMiLz48Y2lyY2xlIGN4PSIxOCIgY3k9IjE4IiByPSI2IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjUiLz48L3N2Zz4=',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  className: 'water-marker'
});

export default function WaterMarkers({ onSelect }) {
  const map = useMap();

  const handleMarkerClick = (body) => {
    console.log('Clicked on:', body.name);
    onSelect(body);
    map.fitBounds(body.bounds, { padding: [50, 50], duration: 0.5 });
  };

  return (
    <>
      {WATER_BODIES_KZ.map(body => (
        <Marker
          key={body.id}
          position={body.coordinates}
          icon={waterIcon}
          eventHandlers={{
            click: () => handleMarkerClick(body)
          }}
          zIndexOffset={1000}
        />
      ))}
    </>
  );
}

