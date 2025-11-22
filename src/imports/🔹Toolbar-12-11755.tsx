import svgPaths from "./svg-8u82d92a0b";

function Content() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Content">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ZoomOut">
          <path clipRule="evenodd" d={svgPaths.p18c95f80} fill="var(--fill-0, black)" fillOpacity="0.7" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function DefaultButton({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="bg-[rgba(255,255,255,0)] content-stretch flex h-[36px] items-center justify-center relative rounded-[6px] shrink-0 w-[28px] cursor-pointer hover:bg-[rgba(0,0,0,0.04)] active:bg-[rgba(0,0,0,0.08)] transition-colors" 
      data-name="Default button"
      onClick={onClick}
    >
      <Content />
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex h-[28px] items-center justify-center relative rounded-[6px] shrink-0 w-[36px]" data-name="Button 1">
      <DefaultButton onClick={onClick} />
    </div>
  );
}

function Button1({ zoom }: { zoom: number }) {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[4px] py-[5px] relative shrink-0" data-name="Button 2">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-[rgba(0,0,0,0.7)] text-center text-nowrap tracking-[-0.039px]">
        <p className="leading-[18px] whitespace-pre">{Math.round(zoom * 100)}%</p>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Content">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ZoomIn">
          <path clipRule="evenodd" d={svgPaths.pa7fa600} fill="var(--fill-0, black)" fillOpacity="0.7" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function DefaultButton1({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="bg-[rgba(255,255,255,0)] content-stretch flex h-[36px] items-center justify-center relative rounded-[6px] shrink-0 w-[28px] cursor-pointer hover:bg-[rgba(0,0,0,0.04)] active:bg-[rgba(0,0,0,0.08)] transition-colors" 
      data-name="Default button"
      onClick={onClick}
    >
      <Content1 />
    </div>
  );
}

function Button2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex h-[28px] items-center justify-center relative rounded-[6px] shrink-0 w-[36px]" data-name="Button 3">
      <DefaultButton1 onClick={onClick} />
    </div>
  );
}

function Component({ zoom, onZoomOut, onZoomIn }: { zoom: number; onZoomOut: () => void; onZoomIn: () => void }) {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="- 𝗦𝗘𝗖𝗧𝗜𝗢𝗡 𝟭 -">
      <Button onClick={onZoomOut} />
      <Button1 zoom={zoom} />
      <Button2 onClick={onZoomIn} />
    </div>
  );
}

interface ZoomToolbarProps {
  zoom?: number;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
}

export default function ZoomToolbar({ zoom = 0.75, onZoomIn, onZoomOut }: ZoomToolbarProps) {
  return (
    <div className="bg-white relative rounded-[6px] shadow-[0px_1px_16px_4px_rgba(79,82,104,0.1),0px_1px_8px_0px_rgba(79,82,104,0.08),0px_1px_2px_0px_rgba(79,82,104,0.24)] size-full" data-name="🔹 Toolbar">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[4px] items-center p-[4px] relative size-full">
          <Component zoom={zoom} onZoomOut={onZoomOut || (() => {})} onZoomIn={onZoomIn || (() => {})} />
        </div>
      </div>
    </div>
  );
}