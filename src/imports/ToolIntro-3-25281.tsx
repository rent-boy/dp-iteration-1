import svgPaths from "./svg-zmx17pyjug";

export default function ToolIntro() {
  return (
    <div className="flex h-screen bg-[#1e1e1e]">
      {/* Navrail - Left Sidebar */}
      <div className="w-[40px] bg-[#1e1e1e] flex flex-col items-center border-r border-[#2d2d2d] relative z-10">
        {/* Collapse button */}
        <button className="w-[40px] h-[40px] flex items-center justify-center text-white/60 hover:text-white/80 transition-colors">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={svgPaths.p16327400} fill="currentColor" />
          </svg>
        </button>

        {/* Icon Separator */}
        <div className="w-full h-px bg-[#2d2d2d] my-1" />

        {/* Navigation Icons */}
        <button className="w-[40px] h-[40px] flex items-center justify-center text-[#0dd3af] hover:text-[#0dd3af]/80 transition-colors">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={svgPaths.p3e8df480} fill="currentColor" fillOpacity="0.9" />
            <path d={svgPaths.p11b58b00} fill="currentColor" fillOpacity="0.9" />
            <path d={svgPaths.p13c52c00} fill="currentColor" fillOpacity="0.9" />
          </svg>
        </button>

        <button className="w-[40px] h-[40px] flex items-center justify-center text-white/40 hover:text-white/60 transition-colors">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={svgPaths.p241c1b00} fill="currentColor" />
          </svg>
        </button>

        <button className="w-[40px] h-[40px] flex items-center justify-center text-white/40 hover:text-white/60 transition-colors">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={svgPaths.p205a9500} fill="currentColor" />
          </svg>
        </button>

        <button className="w-[40px] h-[40px] flex items-center justify-center text-white/40 hover:text-white/60 transition-colors">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={svgPaths.p167e7600} fill="currentColor" />
          </svg>
        </button>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Bottom Navigation Icons */}
        <button className="w-[40px] h-[40px] flex items-center justify-center text-white/40 hover:text-white/60 transition-colors">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={svgPaths.p355e5980} fill="currentColor" />
          </svg>
        </button>

        <button className="w-[40px] h-[40px] flex items-center justify-center text-white/40 hover:text-white/60 transition-colors">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={svgPaths.p355e5980} fill="currentColor" />
          </svg>
        </button>

        <button className="w-[40px] h-[40px] flex items-center justify-center text-white/40 hover:text-white/60 transition-colors">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={svgPaths.p355e5980} fill="currentColor" />
          </svg>
        </button>

        <button className="w-[40px] h-[40px] flex items-center justify-center text-white/40 hover:text-white/60 transition-colors relative">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={svgPaths.p32ce7180} fill="currentColor" />
          </svg>
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
        </button>

        <button className="w-[40px] h-[40px] flex items-center justify-center text-white/40 hover:text-white/60 transition-colors">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={svgPaths.p244a6c80} fill="currentColor" />
          </svg>
        </button>

        <button className="w-[40px] h-[40px] flex items-center justify-center text-white/40 hover:text-white/60 transition-colors">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={svgPaths.p22506700} fill="currentColor" />
          </svg>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col bg-[#f5f5f5]">
        {/* Top Bar */}
        <div className="h-[44px] bg-[#1e1e1e] border-b border-[#2d2d2d] flex items-center px-3 justify-between">
          <div className="flex items-center gap-3">
            {/* Project Icon and Name */}
            <button className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d={svgPaths.p36d63800} fill="#0dd3af" />
              </svg>
              <span className="text-sm">Diagram parsing</span>
            </button>

            {/* File Selector */}
            <button className="flex items-center gap-2 bg-[#2d2d2d] hover:bg-[#353535] transition-colors rounded px-2 py-1">
              <span className="text-sm text-white/90">LER.J3P152603.pdf</span>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                <path d={svgPaths.pf9864c0} fill="currentColor" className="text-white/40" />
              </svg>
            </button>

            {/* Badge */}
            <span className="px-2 py-0.5 bg-[#3d3520] text-[#f5c842] rounded text-xs">
              Raster
            </span>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/50">Parsed 7 mins ago</span>
            <button className="px-3 py-1 bg-white text-black hover:bg-white/90 transition-colors rounded text-sm">
              Run parsing
            </button>
          </div>
        </div>

        {/* Content will go here */}
        <div className="flex-1 bg-[#f5f5f5]"></div>
      </div>
    </div>
  );
}
