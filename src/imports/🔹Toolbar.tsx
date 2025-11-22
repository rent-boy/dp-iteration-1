import svgPaths from "./svg-pbjgsjd23r";
import svgPathsTooltip from "./svg-hs0e5k92nq";
import { useState } from "react";

function Content() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Content">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="AddLarge">
          <path clipRule="evenodd" d={svgPaths.p2f1d4100} fill="var(--fill-0, black)" fillOpacity="0.7" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function DefaultButton({ isHovered }: { isHovered?: boolean }) {
  return (
    <div 
      className={`content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 transition-colors ${
        isHovered 
          ? 'bg-[rgba(24,25,31,0.06)] size-[36px]' 
          : 'bg-[rgba(255,255,255,0)] h-[36px] w-[28px]'
      }`}
      data-name="Default button"
    >
      <Content />
    </div>
  );
}

function Button1() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div 
      className="content-stretch flex h-[36px] items-center justify-center relative rounded-[6px] shrink-0 w-[36px] cursor-pointer" 
      data-name="Button 2"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <DefaultButton isHovered={showTooltip} />
      
      {/* Tooltip */}
      {showTooltip && (
        <div 
          className="absolute left-full ml-2 z-50 pointer-events-none flex items-center"
          style={{
            top: '50%',
            transform: 'translateY(-50%)',
          }}
        >
          {/* Left pointing arrow */}
          <svg width="8" height="16" viewBox="0 0 8 16" fill="none" className="shrink-0">
            <path d="M0 8L8 0V16L0 8Z" fill="#18191F" />
          </svg>
          
          {/* Content */}
          <div className="bg-[#18191f] rounded-[8px] px-3 py-2 shadow-[0px_2px_8px_rgba(0,0,0,0.24)]">
            <p className="text-white text-[13px] leading-[18px] whitespace-nowrap font-['Inter',sans-serif]">
              Add new annotation
            </p>
          </div>
        </div>
      )}
    </div>
  );
}





function Content2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Content">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Layers">
          <path clipRule="evenodd" d={svgPaths.p1b39d000} fill="var(--fill-0, black)" fillOpacity="0.7" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function DefaultButton2() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex h-[28px] items-center justify-center relative rounded-[6px] shrink-0 w-[28px]" data-name="Default button">
      <Content2 />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex h-[36px] items-center justify-center relative rounded-[6px] shrink-0 w-[36px]" data-name="Button 4">
      <DefaultButton2 />
    </div>
  );
}

function Default() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center justify-center relative shrink-0" data-name="- 𝗦𝗘𝗖𝗧𝗜𝗢𝗡 𝟯 - Default">
      <Button1 />
      <Button />
    </div>
  );
}

export default function Toolbar() {
  return (
    <div className="bg-white relative rounded-[6px] shadow-[0px_1px_16px_4px_rgba(79,82,104,0.1),0px_1px_8px_0px_rgba(79,82,104,0.08),0px_1px_2px_0px_rgba(79,82,104,0.24)] size-full" data-name="🔹 Toolbar">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[4px] items-center p-[4px] relative size-full">
          <Default />
        </div>
      </div>
    </div>
  );
}