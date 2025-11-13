import { formatArea } from '../utils/geo';
import { formatDate, getSeasonLabel } from '../utils/date';

export default function DetailCard({ waterBody, waterData, currentDate, onClose }) {
  if (!waterBody) return null;
  if (!waterData || !waterData.area) {
    console.log('Missing waterData:', waterData);
  }

  return (
    <div className="absolute top-0 right-0 w-full sm:w-96 h-full bg-white shadow-2xl z-[1000] animate-slide-in overflow-y-auto">
      <div className="relative bg-slate-900 p-4 sm:p-6 text-white">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white/70 hover:text-white w-8 h-8 flex items-center justify-center transition-colors text-xl"
        >
          ×
        </button>
        
        <div>
          <div className="text-slate-400 text-[10px] sm:text-xs uppercase tracking-wider mb-2">
            Water Body
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold mb-2 pr-8">{waterBody.name}</h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            {waterBody.description}
          </p>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
        <div>
          <h3 className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2 sm:mb-3">
            Overview
          </h3>
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <InfoCard label="Type" value={waterBody.type} />
            <InfoCard label="Region" value={waterBody.region} />
          </div>
        </div>

        <div>
          <h3 className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2 sm:mb-3">
            Local Name
          </h3>
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-slate-200">
            <p className="text-base sm:text-xl font-semibold text-slate-800">
              {waterBody.localName}
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2 sm:mb-3">
            Water Properties
          </h3>
          <div className="space-y-1.5 sm:space-y-2">
            <InfoRow label="Max Depth" value={waterBody.maxDepth} />
            <InfoRow label="Salinity" value={waterBody.salinity} />
            <InfoRow label="Main Inflow" value={waterBody.mainInflow} />
            <InfoRow label="Established" value={waterBody.established} />
          </div>
        </div>

        <div>
          <h3 className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2 sm:mb-3">
            Metrics
          </h3>
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <MetricCard
              label="Area"
              value={waterData?.area ? formatArea(waterData.area) : 'Calculating...'}
              icon="📏"
            />
            <MetricCard
              label="Season"
              value={getSeasonLabel(currentDate)}
              icon="🌤️"
            />
          </div>
        </div>

        <div>
          <h3 className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2 sm:mb-3">
            Observation Date
          </h3>
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-slate-200">
            <p className="text-lg sm:text-2xl font-bold text-slate-800 font-mono tracking-tight">
              {formatDate(currentDate)}
            </p>
            <p className="text-[10px] sm:text-xs text-slate-500 mt-1">
              {getSeasonLabel(currentDate)} {currentDate.getFullYear()}
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2 sm:mb-3">
            Geographic Location
          </h3>
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-slate-200 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs sm:text-sm font-medium text-slate-600">Latitude</span>
              <span className="text-sm sm:text-base font-mono font-semibold text-slate-900">
                {waterBody.coordinates[0].toFixed(4)}°
              </span>
            </div>
            <div className="h-px bg-slate-200"></div>
            <div className="flex justify-between items-center">
              <span className="text-xs sm:text-sm font-medium text-slate-600">Longitude</span>
              <span className="text-sm sm:text-base font-mono font-semibold text-slate-900">
                {waterBody.coordinates[1].toFixed(4)}°
              </span>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg sm:rounded-xl p-3 sm:p-4">
          <h4 className="text-xs sm:text-sm font-semibold text-amber-900 mb-1.5 sm:mb-2">Significance</h4>
          <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
            {waterBody.significance}
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-lg sm:rounded-xl p-3 sm:p-4">
          <div className="flex items-start gap-2 sm:gap-3">
            <div className="text-xl sm:text-2xl">🛰️</div>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-blue-900 mb-0.5 sm:mb-1">
                NASA GIBS Data
              </p>
              <p className="text-[10px] sm:text-xs text-blue-700 leading-relaxed">
                Satellite imagery from MODIS Terra true color spanning 2013-2024
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

function MetricCard({ label, value, icon }) {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-slate-200">
      <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
        <span className="text-base sm:text-xl">{icon}</span>
        <span className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">
          {label}
        </span>
      </div>
      <p className="text-base sm:text-xl font-bold text-slate-900 truncate">{value}</p>
    </div>
  );
}

function InfoCard({ label, value }) {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg sm:rounded-xl p-2.5 sm:p-3 border border-slate-200">
      <div className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
        {label}
      </div>
      <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">{value}</p>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-2.5 sm:p-3 border border-slate-200 flex justify-between items-center gap-2">
      <span className="text-xs sm:text-sm font-medium text-slate-600">{label}</span>
      <span className="text-xs sm:text-sm font-semibold text-slate-900 text-right">{value}</span>
    </div>
  );
}

