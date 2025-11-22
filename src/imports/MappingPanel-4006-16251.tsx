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
        </div>
      </div>
    </div>
  );
}

export default function MappingPanel() {
  return (
    <div className="bg-white relative size-full" data-name="Mapping panel">
      <div className="box-border content-stretch flex flex-col gap-[16px] items-start pb-[24px] pt-0 px-0 relative size-full">
        <ToolTab />
        <Frame5 />
      </div>
      <div aria-hidden="true" className="absolute border-[0px_1px_0px_0px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}