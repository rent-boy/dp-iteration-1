import svgPaths from "./svg-dh1r2kg82a";

function SymbolIdentifiedNew() {
  return (
    <div className="h-[226px] relative shrink-0 w-[300px]" data-name="Symbol-Identified-New">
      <video autoPlay className="absolute max-w-none object-cover size-full" controlsList="nodownload" loop playsInline>
        <source src="/_videos/v1/126e4df1ffc9633404c536aeee135bf8046b7be4" />
      </video>
    </div>
  );
}

function CloseLarge() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="CloseLarge">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="CloseLarge">
          <path clipRule="evenodd" d={svgPaths.p1de97500} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconOnly() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Icon Only">
      <CloseLarge />
    </div>
  );
}

function ButtonGhostSmallTrueDefaultFalseFalse() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[6px] py-[4px] relative rounded-[4px] shrink-0" data-name="Button/Ghost/Small/True/Default/False/False">
      <IconOnly />
    </div>
  );
}

function IconButton() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon button">
      <ButtonGhostSmallTrueDefaultFalseFalse />
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Header">
      <p className="basis-0 font-['Inter:Semi_Bold',sans-serif] font-semibold grow h-[20px] leading-[20px] min-h-px min-w-px not-italic relative shrink-0 text-[14px] text-white tracking-[-0.084px]">Identify something as symbols</p>
      <IconButton />
    </div>
  );
}

function Body() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Body">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.084px] w-full">Mark unidentified symbols. Add new geometry to existing symbols, or create a new one.</p>
    </div>
  );
}

function Of() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[8px] items-start px-[2px] py-0 relative shrink-0" data-name="of">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white tracking-[-0.084px]">
        <p className="leading-[20px] whitespace-pre">of</p>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white tracking-[-0.084px]">
        <p className="leading-[20px] whitespace-pre">1</p>
      </div>
      <Of />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white tracking-[-0.084px]">
        <p className="leading-[20px] whitespace-pre">3</p>
      </div>
    </div>
  );
}

function Counter() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0" data-name="Counter">
      <Text />
    </div>
  );
}

function Text1() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white tracking-[-0.084px]">
        <p className="leading-[20px] whitespace-pre">Back</p>
      </div>
    </div>
  );
}

function GhostButton() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[6px] py-[4px] relative rounded-[4px] shrink-0" data-name="Ghost button">
      <Text1 />
    </div>
  );
}

function GhostButtonOverride() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name=".ghost_button_override">
      <GhostButton />
    </div>
  );
}

function Text2() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#3c5ffb] text-[14px] text-nowrap tracking-[-0.09px]">
        <p className="leading-[20px] whitespace-pre">Next</p>
      </div>
    </div>
  );
}

function SecondaryButton() {
  return (
    <div className="bg-white box-border content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[6px] py-[4px] relative rounded-[4px] shrink-0" data-name="Secondary button">
      <Text2 />
    </div>
  );
}

function SecondaryButtonOverride() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name=".secondary_button_override">
      <SecondaryButton />
    </div>
  );
}

function Buttons() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-start justify-end min-h-px min-w-px relative shrink-0" data-name="Buttons">
      <GhostButtonOverride />
      <SecondaryButtonOverride />
    </div>
  );
}

function FooterCounterButtons() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Footer (counter + buttons)">
      <Counter />
      <Buttons />
    </div>
  );
}

function Inner() {
  return (
    <div className="relative shrink-0 w-full" data-name="Inner">
      <div className="flex flex-col items-end size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-end p-[16px] relative w-full">
          <Header />
          <Body />
          <FooterCounterButtons />
        </div>
      </div>
    </div>
  );
}

function Beak() {
  return (
    <div className="h-[8px] relative shrink-0 w-[16px]" data-name="Beak">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 8">
        <g clipPath="url(#clip0_6005_5252)" id="Beak">
          <path d={svgPaths.pbc20800} fill="var(--fill-0, #3C5FFB)" id="Vector" />
          <path d={svgPaths.p198cde00} id="Vector_2" stroke="var(--stroke-0, #3C5FFB)" strokeLinecap="round" />
        </g>
        <defs>
          <clipPath id="clip0_6005_5252">
            <rect fill="white" height="8" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function BottomCenterBeak() {
  return (
    <div className="h-[0.001px] relative shrink-0 w-full" data-name="bottom center beak">
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col h-[0.001px] items-center px-[6px] py-0 relative w-full">
          <Beak />
        </div>
      </div>
    </div>
  );
}

function Vertical() {
  return (
    <div className="basis-0 bg-[#3c5ffb] grow min-h-px min-w-px relative rounded-[12px] shrink-0" data-name="Vertical">
      <div className="content-stretch flex flex-col items-center overflow-clip relative rounded-[inherit] w-full">
        <SymbolIdentifiedNew />
        <Inner />
        <BottomCenterBeak />
      </div>
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex items-center relative size-full" data-name="Container">
      <Vertical />
    </div>
  );
}