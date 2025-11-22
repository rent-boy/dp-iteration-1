import svgPaths from "./svg-07kuhv5jns";

function Status() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Status">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Status">
          <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Vector" opacity="0.15" r="7" />
          <g id="Vector_2">
            <path d={svgPaths.p10453ef0} fill="white" />
            <path clipRule="evenodd" d={svgPaths.p3831b780} fill="white" fillRule="evenodd" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Frame">
      <Status />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-center text-nowrap text-white tracking-[-0.039px]">
        <p className="leading-[18px] whitespace-pre">Resize and move annotations</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[#18191f] box-border content-stretch flex gap-[4px] h-full items-start justify-center overflow-clip px-[10px] py-[2px] relative rounded-bl-[8px] rounded-br-[8px] shrink-0">
      <Frame />
    </div>
  );
}

function StatusHeaderChip() {
  return (
    <div className="absolute content-stretch flex h-[28px] items-start left-[calc(50%+6px)] top-[4px] translate-x-[-50%]" data-name="Status header chip">
      <div className="relative shrink-0 size-[8px]" data-name="Subtract">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(24, 25, 31, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
            <path d={svgPaths.p260fff00} fill="var(--fill-0, #18191F)" id="Subtract" />
          </svg>
        </div>
      </div>
      <Frame1 />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="relative size-[8px]" data-name="Subtract">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(24, 25, 31, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                <path d={svgPaths.p260fff00} fill="var(--fill-0, #18191F)" id="Subtract" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Selected() {
  return (
    <div className="content-stretch flex font-['Inter:Medium',sans-serif] font-medium gap-[2px] items-center leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.95)] tracking-[-0.084px]" data-name="Selected">
      <p className="relative shrink-0">1</p>
      <p className="relative shrink-0">annotation edited</p>
    </div>
  );
}

function SelectedText() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-center not-italic pl-[4px] pr-0 py-0 relative shrink-0 text-nowrap whitespace-pre" data-name="Selected text">
      <Selected />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[10px] text-[rgba(255,255,255,0.72)] tracking-[0.1px]">Unsaved edit on page 1</p>
    </div>
  );
}

function SelectedElements() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Selected elements">
      <SelectedText />
    </div>
  );
}

function LeftContentSelection() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Left content: selection">
      <SelectedElements />
    </div>
  );
}

function ButtonLabel() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[4px] py-0 relative shrink-0" data-name="Button label">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(255,255,255,0.95)] text-center text-nowrap tracking-[-0.084px]">
        <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Exit</p>
      </div>
    </div>
  );
}

function TechnicalLabelButtonStandard() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] box-border content-stretch flex gap-[4px] h-[36px] items-center justify-center px-[12px] py-0 relative rounded-[6px] shrink-0" data-name="🛠️ Technical label button (standard)">
      <ButtonLabel />
    </div>
  );
}

function CheckmarkAlternative() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="CheckmarkAlternative">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="CheckmarkAlternative">
          <path clipRule="evenodd" d={svgPaths.pcbbbc80} fill="var(--fill-0, #262626)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ButtonLabel1() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[4px] py-0 relative shrink-0" data-name="Button label">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-center text-neutral-800 text-nowrap tracking-[-0.084px]">
        <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Save edits</p>
      </div>
    </div>
  );
}

function PrimaryAction() {
  return (
    <div className="bg-white box-border content-stretch flex gap-[4px] h-[36px] items-center justify-center px-[12px] py-0 relative rounded-[6px] shrink-0" data-name="Primary action">
      <CheckmarkAlternative />
      <ButtonLabel1 />
    </div>
  );
}

function RightContentActionItems() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center justify-end min-h-px min-w-px relative shrink-0" data-name="Right content: action items">
      <TechnicalLabelButtonStandard />
      <PrimaryAction />
    </div>
  );
}

function ActionToolbar() {
  return (
    <div className="absolute bg-[#18191f] bottom-[28px] box-border content-stretch flex h-[56px] items-center justify-between left-1/2 max-w-[1200px] min-w-[400px] px-[12px] py-0 rounded-[8px] shadow-[0px_1px_1px_1px_rgba(79,82,104,0.06),0px_1px_2px_1px_rgba(79,82,104,0.04)] translate-x-[-50%] w-[560px]" data-name="🔸 Action toolbar">
      <LeftContentSelection />
      <RightContentActionItems />
    </div>
  );
}

export default function ActionFrame() {
  return (
    <div className="relative rounded-[8px] size-full" data-name="🩷 Action frame">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <StatusHeaderChip />
        <ActionToolbar />
      </div>
      <div aria-hidden="true" className="absolute border-4 border-[#18191f] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}