import { formatDate } from '../utils/date';
import { NASA_GIBS_CONFIG } from '../constants/nasa';

export default function TimeSlider({ currentDate, onDateChange, isPlaying, onPlayToggle }) {
  const startDate = new Date(NASA_GIBS_CONFIG.dateRange.start);
  const endDate = new Date(NASA_GIBS_CONFIG.dateRange.end);
  
  const totalMonths = (endDate.getFullYear() - startDate.getFullYear()) * 12 +
    (endDate.getMonth() - startDate.getMonth());
  
  const currentMonths = (currentDate.getFullYear() - startDate.getFullYear()) * 12 +
    (currentDate.getMonth() - startDate.getMonth());

  const handleSliderChange = (e) => {
    const months = parseInt(e.target.value);
    const newDate = new Date(startDate);
    newDate.setMonth(newDate.getMonth() + months);
    onDateChange(newDate);
  };

  return (
    <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[720px] z-[1000]">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-slate-200/80 overflow-hidden">
        <div className="px-3 py-3 sm:px-7 sm:py-6">
          <div className="flex items-center gap-2.5 sm:gap-5 mb-4 sm:mb-6">
            <button
              onClick={onPlayToggle}
              className="flex-shrink-0 w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-95 text-white flex items-center justify-center transition-all shadow-sm"
            >
              <span className="text-sm sm:text-base">{isPlaying ? '⏸' : '▶'}</span>
            </button>
            
            <div className="flex-1 min-w-0">
              <div className="text-xs sm:text-sm font-semibold text-slate-900 mb-0.5 truncate">
                {formatDate(currentDate)}
              </div>
              <div className="text-[10px] sm:text-xs text-slate-500 hidden sm:block">
                Historical Timeline
              </div>
            </div>

            <div className="text-right hidden sm:block">
              <div className="text-xs text-slate-500 mb-0.5">
                Data Range
              </div>
              <div className="text-sm font-semibold text-slate-900">
                2013 - 2024
              </div>
            </div>
          </div>

          <div className="space-y-2 sm:space-y-3">
            <input
              type="range"
              min="0"
              max={totalMonths}
              value={currentMonths}
              onChange={handleSliderChange}
              className="w-full h-1.5 sm:h-2 bg-slate-200 rounded-full appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between px-0.5 sm:px-1">
              <span className="text-[10px] sm:text-xs font-medium text-slate-600">2013</span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-600">2018</span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-600">2024</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

