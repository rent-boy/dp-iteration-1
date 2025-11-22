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
    <div className="box-border content-stretch flex items-center justify-center p-[4px] relative shrink-0 w-[54px]" data-name="Annotation">
      <div className="absolute bg-[#6daaff] inset-0 opacity-50" data-name="Background" />
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[#f6f7fb] h-[64px] relative rounded-[4px] shrink-0 w-full" data-name="Frame">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex h-[64px] items-center justify-center px-[24px] py-[4px] relative w-full">
          <Annotation />
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[2px] items-start justify-center leading-[0] not-italic relative shrink-0 w-full" data-name="Frame">
      <div className="flex flex-col justify-center relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] tracking-[-0.084px] w-full">
        <p className="leading-[20px]">FZZ-PN-120-10191</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#8c8c8c] text-[13px] tracking-[-0.039px] w-full">
        <p className="leading-[18px]">Verified annotation</p>
      </div>
    </div>
  );
}

function MappingRow() {
  return (
    <div className="relative rounded-[6px] shrink-0 w-full" data-name="./Mapping row">
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[12px] items-start justify-center p-[8px] relative w-full">
          <Frame1 />
          <Frame2 />
        </div>
      </div>
    </div>
  );
}

function Annotation1() {
  return (
    <div className="relative shrink-0 size-[54px]" data-name="Annotation">
      <div className="absolute bg-[#e76522] inset-0 opacity-50" data-name="Background" />
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-[#f6f7fb] h-[64px] relative rounded-[4px] shrink-0 w-full" data-name="Frame">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex h-[64px] items-center justify-center px-[24px] py-[4px] relative w-full">
          <Annotation1 />
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[2px] items-start justify-center leading-[0] not-italic relative shrink-0 w-full" data-name="Frame">
      <div className="flex flex-col justify-center relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] tracking-[-0.084px] w-full">
        <p className="leading-[20px]">FZZ-PN-120-10191</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#8c8c8c] text-[13px] tracking-[-0.039px] w-full">
        <p className="leading-[18px]">Suggested annotation</p>
      </div>
    </div>
  );
}

function MappingRow1() {
  return (
    <div className="relative rounded-[6px] shrink-0 w-full" data-name="./Mapping row">
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[12px] items-start justify-center p-[8px] relative w-full">
          <Frame3 />
          <Frame4 />
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute h-[36px] left-[13px] top-[7px] w-[24px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-1/2 top-[18px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative text-[#6f6f73] text-[12px] text-center text-nowrap tracking-[-0.04px] whitespace-pre">PY</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative text-[#6f6f73] text-[12px] text-center text-nowrap tracking-[-0.04px] whitespace-pre">116</p>
        </div>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(231, 101, 34, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #E76522)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame5 />
    </div>
  );
}

function Icons() {
  return (
    <div className="content-stretch flex items-start relative" data-name="Icons">
      <Icon />
    </div>
  );
}

function IconsInMCTab() {
  return (
    <div className="box-border content-stretch flex items-center p-[2px] relative shrink-0" data-name="Icons in m & c tab">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons />
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-[#f6f7fb] h-[64px] relative rounded-[4px] shrink-0 w-full" data-name="Frame">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex h-[64px] items-center justify-center px-[24px] py-[4px] relative w-full">
          <IconsInMCTab />
        </div>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[2px] items-start justify-center leading-[0] not-italic relative shrink-0 w-full" data-name="Frame">
      <div className="flex flex-col justify-center relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] tracking-[-0.084px] w-full">
        <p className="leading-[20px]">FZZ-PN-120-10191</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#8c8c8c] text-[13px] tracking-[-0.039px] w-full">
        <p className="leading-[18px]">Suggested mapping</p>
      </div>
    </div>
  );
}

function MappingRow2() {
  return (
    <div className="relative rounded-[6px] shrink-0 w-full" data-name="./Mapping row">
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[12px] items-start justify-center p-[8px] relative w-full">
          <Frame6 />
          <Frame7 />
        </div>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Frame">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[4px] items-start px-[8px] py-0 relative w-full">
          <MappingRow />
          <MappingRow />
          <MappingRow1 />
          <MappingRow />
          <MappingRow1 />
          <MappingRow />
          <MappingRow1 />
          {[...Array(2).keys()].map((_, i) => (
            <MappingRow2 key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function MappingPanel() {
  return (
    <div className="bg-white relative size-full" data-name="Mapping panel">
      <div className="box-border content-stretch flex flex-col items-start pb-[24px] pt-0 px-0 relative size-full">
        <ToolTab />
      </div>
      <div aria-hidden="true" className="absolute border-[0px_1px_0px_0px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}