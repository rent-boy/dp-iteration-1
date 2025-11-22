import svgPaths from "./svg-ow0hi57hfc";

function Beak() {
  return (
    <div className="h-[8px] relative shrink-0 w-[16px]" data-name="Beak">
      <div className="absolute bottom-0 left-[-12.5%] right-[-12.5%] top-[-12.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 9">
          <g id="Beak">
            <path d={svgPaths.p27068480} fill="var(--fill-0, #18191F)" id="Vector" />
            <path d={svgPaths.p2f94f3c0} id="Vector_2" stroke="var(--stroke-0, #18191F)" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function LeftCenterBeak() {
  return (
    <div className="box-border content-stretch flex flex-col h-full items-center px-[6px] py-0 relative w-[34px]" data-name="Left center beak">
      <Beak />
    </div>
  );
}

function Content() {
  return (
    <div className="box-border content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Content [↹ 𝙎𝙀𝙏 𝙏𝙊 𝙁𝙄𝙇𝙇]">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] max-w-[420px] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.95)] text-nowrap tracking-[-0.039px]">
        <p className="leading-[18px] whitespace-pre">{`Resize & move annotations`}</p>
      </div>
    </div>
  );
}

function TopBottomBeaksContent() {
  return (
    <div className="bg-[#18191f] content-stretch flex flex-col items-start justify-center relative rounded-[4px] shrink-0" data-name="Top & bottom beaks + content [↹ 𝙎𝙀𝙏 𝙏𝙊 𝙁𝙄𝙇𝙇]">
      <Content />
    </div>
  );
}

export default function Tooltip() {
  return (
    <div className="box-border content-stretch flex items-start relative shadow-[0px_1px_16px_4px_rgba(79,82,104,0.1),0px_1px_8px_0px_rgba(79,82,104,0.08),0px_1px_2px_0px_rgba(79,82,104,0.24)] size-full" data-name="🔹 Tooltip">
      <div className="flex items-center justify-center relative self-stretch shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "34", "--transform-inner-height": "34" } as React.CSSProperties}>
        <div className="flex-none h-full rotate-[90deg]">
          <LeftCenterBeak />
        </div>
      </div>
      <TopBottomBeaksContent />
    </div>
  );
}