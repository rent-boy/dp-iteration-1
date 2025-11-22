import svgPaths from "./svg-m4boqc9my";

function Content() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Content">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="AddLarge">
          <path clipRule="evenodd" d={svgPaths.p2f1d4100} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function DefaultButton() {
  return (
    <div className="bg-[rgba(24,25,31,0.06)] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[36px]" data-name="Default button">
      <Content />
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[6px] shrink-0" data-name="Button 2">
      <DefaultButton />
    </div>
  );
}

function Content1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Content">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="GrabAlternative">
          <g id="Vector">
            <path d={svgPaths.p170a000} fill="var(--fill-0, black)" fillOpacity="0.7" />
            <path d={svgPaths.p2e848580} fill="var(--fill-0, black)" fillOpacity="0.7" />
            <path d={svgPaths.p15edbd00} fill="var(--fill-0, black)" fillOpacity="0.7" />
            <path d={svgPaths.p2999b800} fill="var(--fill-0, black)" fillOpacity="0.7" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function DefaultButton1() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex h-[36px] items-center justify-center relative rounded-[6px] shrink-0 w-[28px]" data-name="Default button">
      <Content1 />
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex h-[28px] items-center justify-center relative rounded-[6px] shrink-0 w-[36px]" data-name="Button 3">
      <DefaultButton1 />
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
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex h-[36px] items-center justify-center relative rounded-[6px] shrink-0 w-[28px]" data-name="Default button">
      <Content2 />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex h-[28px] items-center justify-center relative rounded-[6px] shrink-0 w-[36px]" data-name="Button 4">
      <DefaultButton2 />
    </div>
  );
}

function Default() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center justify-center relative shrink-0" data-name="- 𝗦𝗘𝗖𝗧𝗜𝗢𝗡 𝟯 - Default">
      <Button1 />
      <Button2 />
      <Button />
    </div>
  );
}

function Toolbar() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[4px] items-start left-0 p-[4px] rounded-[6px] shadow-[0px_1px_16px_4px_rgba(79,82,104,0.1),0px_1px_8px_0px_rgba(79,82,104,0.08),0px_1px_2px_0px_rgba(79,82,104,0.24)] top-0" data-name="🔹 Toolbar">
      <Default />
    </div>
  );
}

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

function Content3() {
  return (
    <div className="box-border content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Content [↹ 𝙎𝙀𝙏 𝙏𝙊 𝙁𝙄𝙇𝙇]">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] max-w-[420px] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.95)] text-nowrap tracking-[-0.039px]">
        <p className="leading-[18px] whitespace-pre">Add new mapping</p>
      </div>
    </div>
  );
}

function TopBottomBeaksContent() {
  return (
    <div className="bg-[#18191f] content-stretch flex flex-col items-start justify-center relative rounded-[4px] shrink-0" data-name="Top & bottom beaks + content [↹ 𝙎𝙀𝙏 𝙏𝙊 𝙁𝙄𝙇𝙇]">
      <Content3 />
    </div>
  );
}

function Tooltip() {
  return (
    <div className="absolute box-border content-stretch flex items-start left-[56.5px] shadow-[0px_1px_16px_4px_rgba(79,82,104,0.1),0px_1px_8px_0px_rgba(79,82,104,0.08),0px_1px_2px_0px_rgba(79,82,104,0.24)] top-[5px]" data-name="🔹 Tooltip">
      <div className="flex items-center justify-center relative self-stretch shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "34", "--transform-inner-height": "34" } as React.CSSProperties}>
        <div className="flex-none h-full rotate-[90deg]">
          <LeftCenterBeak />
        </div>
      </div>
      <TopBottomBeaksContent />
    </div>
  );
}

export default function Group() {
  return (
    <div className="relative size-full">
      <Toolbar />
      <Tooltip />
    </div>
  );
}