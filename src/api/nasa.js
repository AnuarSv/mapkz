import { NASA_GIBS_CONFIG } from '../constants/nasa';
import { formatDate } from '../utils/date';

export const buildWMTSUrl = (layer, date) => {
  const dateStr = formatDate(date);
  return `https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/${layer}/default/${dateStr}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg`;
};

export const fetchWaterMaskTile = (date, z, x, y) => {
  const url = buildWMTSUrl(NASA_GIBS_CONFIG.layers.waterMask, date)
    .replace('{z}', z)
    .replace('{x}', x)
    .replace('{y}', y);
  return url;
};

export const getTileLayerOptions = (date) => {
  return {
    attribution: '&copy; NASA GIBS MODIS',
    maxZoom: 9,
    minZoom: 1,
    tileSize: 256,
    opacity: 0.7,
    crossOrigin: true
  };
};

