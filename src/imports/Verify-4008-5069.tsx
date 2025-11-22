import svgPaths from "./svg-a2cbd4j52a";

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

function Button() {
  return (
    <div className="bg-[rgba(83,88,127,0.08)] box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative rounded-[6px] shrink-0" data-name="💠 Button">
      <IconOnly />
    </div>
  );
}

function CheckmarkToggle() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="CheckmarkToggle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="CheckmarkToggle">
          <path clipRule="evenodd" d={svgPaths.pf00b100} fill="var(--fill-0, #3F56B5)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function LeftIcon() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0" data-name="Left Icon">
      <CheckmarkToggle />
    </div>
  );
}

function Text() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[6px] py-0 relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#3f56b5] text-[14px] text-nowrap tracking-[-0.09px]">
        <p className="leading-[20px] whitespace-pre">Verified</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="basis-0 bg-[rgba(74,103,251,0.08)] grow h-[36px] min-h-px min-w-px relative rounded-[6px] shrink-0" data-name="💠 Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative w-full">
          <LeftIcon />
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

function Button2() {
  return (
    <div className="bg-[rgba(83,88,127,0.08)] box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative rounded-[6px] shrink-0" data-name="💠 Button">
      <IconOnly1 />
    </div>
  );
}

export default function Verify() {
  return (
    <div className="bg-white relative size-full" data-name="Verify">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[16px] py-[12px] relative size-full">
          <Button />
          <Button1 />
          <Button2 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[1px_0px_0px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}