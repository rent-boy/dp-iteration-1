import svgPaths from "./svg-wuglzgc3en";

function InfoFilled() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="InfoFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="InfoFilled">
          <path clipRule="evenodd" d={svgPaths.p3599df70} fill="var(--fill-0, #7CC6FF)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function StatusIcons() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-name="Status icons">
      <InfoFilled />
    </div>
  );
}

function Body() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[2px] grow items-start justify-center min-h-px min-w-px relative shrink-0" data-name="Body">
      <div className="-webkit-box flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#f1f2f3] text-[14px] tracking-[-0.084px] w-full">
        <p className="leading-[20px]">3 verified annotations rejected</p>
      </div>
    </div>
  );
}

function ButtonLabel() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Button label">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#e4e6e8] text-[14px] text-center text-nowrap tracking-[-0.084px]">
        <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Undo</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[6px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[4px] shrink-0" data-name="Button">
      <ButtonLabel />
    </div>
  );
}

export default function Toast() {
  return (
    <div className="bg-[#111213] relative rounded-br-[6px] rounded-tr-[6px] size-full" data-name="Toast">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center p-[16px] relative size-full">
          <StatusIcons />
          <Body />
          <Button />
        </div>
      </div>
    </div>
  );
}