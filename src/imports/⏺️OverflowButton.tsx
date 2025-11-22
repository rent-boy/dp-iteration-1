import svgPaths from "./svg-jhneqvh0c1";
import { CustomTooltip } from "../components/CustomTooltip";

function LightBulb() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="LightBulb">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="LightBulb">
          <g id="Vector">
            <path d={svgPaths.p1608f180} fill="black" fillOpacity="0.9" />
            <path clipRule="evenodd" d={svgPaths.p2d0a580} fill="black" fillOpacity="0.9" fillRule="evenodd" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default function OverflowButton({ onClick }: { onClick?: () => void }) {
  return (
    <CustomTooltip text="Quick product tour">
      <div 
        className="bg-[rgba(88,91,107,0.08)] box-border content-stretch flex gap-[6px] h-[28px] items-center justify-center px-[8px] py-0 rounded-[4px] cursor-pointer hover:bg-[rgba(88,91,107,0.12)] transition-colors" 
        data-name="⏺️ Overflow button"
        onClick={onClick}
      >
        <LightBulb />
      </div>
    </CustomTooltip>
  );
}