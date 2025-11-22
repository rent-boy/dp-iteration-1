import svgPaths from "./svg-vfqliaqth6";

function Frame() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Frame">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex font-['Inter:Medium',sans-serif] font-medium h-[16px] items-center justify-between leading-[16px] not-italic px-[16px] py-0 relative text-[12px] text-nowrap w-full whitespace-pre">
          <p className="relative shrink-0 text-[rgba(0,0,0,0.55)]">Symbol</p>
          <p className="relative shrink-0 text-[rgba(0,0,0,0.9)]">Mapping</p>
          <p className="relative shrink-0 text-[rgba(0,0,0,0.55)]">Connection</p>
        </div>
      </div>
    </div>
  );
}

function ToolTab() {
  return (
    <div className="box-border content-stretch flex flex-col items-start px-0 py-[16px] relative shrink-0 w-full" data-name="Tool tab">
      <div aria-hidden="true" className="absolute border-[0px_0px_1px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
      <Frame />
    </div>
  );
}

function Annotation() {
  return (
    <div className="h-[38px] relative shrink-0 w-[80px]" data-name="Annotation">
      <div className="absolute bg-[#e76522] inset-0 opacity-50" data-name="Background" />
    </div>
  );
}

function Box() {
  return (
    <div className="bg-[#f6f7fb] h-[64px] relative rounded-[4px] shrink-0 w-full" data-name="Box">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex h-[64px] items-center justify-center px-[24px] py-[4px] relative w-full">
          <Annotation />
        </div>
      </div>
    </div>
  );
}

function Padding() {
  return (
    <div className="relative shrink-0 w-full" data-name="Padding">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start pb-0 pt-[16px] px-[16px] relative w-full">
          <Box />
        </div>
      </div>
    </div>
  );
}

function Button() {
  return <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[6px] py-[4px] rounded-[4px] shrink-0" data-name="💠 Button" />;
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Frame">
      <p className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[18px] min-h-px min-w-px not-italic relative shrink-0 text-[13px] text-[rgba(0,0,0,0.9)] tracking-[-0.039px]">Suggested annotation</p>
      <Button />
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-start px-[4px] py-px relative rounded-[4px] shrink-0" data-name="Frame">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.9)] text-nowrap whitespace-pre">FT</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-white box-border content-stretch flex gap-[8px] items-start px-[4px] py-px relative rounded-[4px] shrink-0" data-name="Frame">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.9)] text-nowrap whitespace-pre">089</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Frame">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.9)] text-nowrap whitespace-pre">FZZ-</p>
      <Frame2 />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.9)] text-nowrap whitespace-pre">-</p>
      <Frame3 />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.9)] text-nowrap whitespace-pre">-10191</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Frame">
      <Frame4 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-w-full not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.55)] w-[min-content]">Field Observer Interface</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Frame">
      <Frame1 />
      <Frame5 />
    </div>
  );
}

function AddMapping() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="./Add mapping">
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start justify-center p-[16px] relative w-full">
          <Frame6 />
        </div>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Frame">
      <ToolTab />
      <Padding />
      <AddMapping />
    </div>
  );
}

function ChevronLeft() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="ChevronLeft">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ChevronLeft">
          <path clipRule="evenodd" d={svgPaths.p1c8cc200} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconOnly() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Icon Only">
      <ChevronLeft />
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[rgba(83,88,127,0.08)] box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative rounded-[6px] shrink-0" data-name="💠 Button">
      <IconOnly />
    </div>
  );
}

function Text() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[6px] py-0 relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white tracking-[-0.09px]">
        <p className="leading-[20px] whitespace-pre">Verify</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="basis-0 bg-[#4a67fb] grow h-[36px] min-h-px min-w-px relative rounded-[6px] shrink-0" data-name="💠 Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative w-full">
          <Text />
        </div>
      </div>
    </div>
  );
}

function ChevronRight() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="ChevronRight">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ChevronRight">
          <path clipRule="evenodd" d={svgPaths.p739c900} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconOnly1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Icon Only">
      <ChevronRight />
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[rgba(83,88,127,0.08)] box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative rounded-[6px] shrink-0" data-name="💠 Button">
      <IconOnly1 />
    </div>
  );
}

function Verify() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Verify">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[16px] py-[12px] relative w-full">
          <Button1 />
          <Button2 />
          <Button3 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[1px_0px_0px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

export default function MappingPanel() {
  return (
    <div className="bg-white relative size-full" data-name="Mapping panel">
      <div className="content-stretch flex flex-col items-start justify-between relative size-full">
        <Frame7 />
        <Verify />
      </div>
      <div aria-hidden="true" className="absolute border-[0px_1px_0px_0px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}