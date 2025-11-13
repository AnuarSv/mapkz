export default function Header() {
  return (
    <div className="absolute top-3 left-3 sm:top-6 sm:left-6 z-[1000]">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-slate-200/80 overflow-hidden">
        <div className="px-3 py-3 sm:px-6 sm:py-5">
          <h1 className="text-base sm:text-xl font-bold text-slate-900 mb-1.5 sm:mb-2 tracking-tight">
            Water Bodies KZ
          </h1>
          <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs">
            <span className="inline-flex items-center gap-1 sm:gap-1.5 px-1.5 py-0.5 sm:px-2 sm:py-1 bg-blue-50 text-blue-700 rounded-md font-medium">
              <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-blue-500 rounded-full"></span>
              <span className="hidden xs:inline sm:inline">NASA GIBS</span>
              <span className="xs:hidden sm:hidden">NASA</span>
            </span>
            <span className="px-1.5 py-0.5 sm:px-2 sm:py-1 bg-slate-100 text-slate-600 rounded-md font-medium">
              2013-2024
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

