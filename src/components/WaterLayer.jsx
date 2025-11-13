import { TileLayer } from 'react-leaflet';
import { buildWMTSUrl, getTileLayerOptions } from '../api/nasa';
import { NASA_GIBS_CONFIG } from '../constants/nasa';

export default function WaterLayer({ date }) {
  const url = buildWMTSUrl(NASA_GIBS_CONFIG.layers.waterMask, date);
  const options = getTileLayerOptions(date);

  return (
    <TileLayer
      key={date.toISOString()}
      url={url}
      {...options}
    />
  );
}

