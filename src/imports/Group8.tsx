import svgPaths from "./svg-wnbnv5ly9z";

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

function TopCenterBeak() {
  return (
    <div className="h-0 relative w-full" data-name="Top center beak">
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col h-0 items-center px-[6px] py-0 relative w-full">
          <Beak />
        </div>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="box-border content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Content [↹ 𝙎𝙀𝙏 𝙏𝙊 𝙁𝙄𝙇𝙇]">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] max-w-[420px] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.95)] text-nowrap tracking-[-0.039px]">
        <p className="leading-[18px] whitespace-pre">Quick product tour</p>
      </div>
    </div>
  );
}

function TopBottomBeaksContent() {
  return (
    <div className="bg-[#18191f] content-stretch flex flex-col items-start justify-center relative rounded-[4px] shrink-0" data-name="Top & bottom beaks + content [↹ 𝙎𝙀𝙏 𝙏𝙊 𝙁𝙄𝙇𝙇]">
      <div className="flex items-center justify-center relative shrink-0 w-full">
        <div className="flex-none rotate-[180deg] w-full">
          <TopCenterBeak />
        </div>
      </div>
      <Content />
    </div>
  );
}

function Tooltip() {
  return (
    <div className="absolute box-border content-stretch flex items-start left-0 shadow-[0px_1px_16px_4px_rgba(79,82,104,0.1),0px_1px_8px_0px_rgba(79,82,104,0.08),0px_1px_2px_0px_rgba(79,82,104,0.24)] top-[37px]" data-name="🔹 Tooltip">
      <TopBottomBeaksContent />
    </div>
  );
}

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

function TechnicalLabelButtonStandard() {
  return (
    <div className="absolute bg-[rgba(88,91,107,0.08)] box-border content-stretch flex gap-[6px] h-[28px] items-center justify-center left-[49px] px-[8px] py-0 rounded-[4px] top-0" data-name="🛠️ Technical label button (standard)">
      <LightBulb />
    </div>
  );
}

export default function Group() {
  return (
    <div className="relative size-full">
      <Tooltip />
      <TechnicalLabelButtonStandard />
    </div>
  );
}