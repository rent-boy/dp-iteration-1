import svgPaths from "./svg-r1w725apb7";
import OverflowButton from "./⏺️OverflowButton";

function Component() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="- 𝗦𝗨𝗕𝗔𝗣𝗣 𝗜𝗖𝗢𝗡 -">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="- ð¦ð¨ððð£ð£ ððð¢ð¡ -">
          <path d={svgPaths.p205a9500} fill="var(--fill-0, #3C5FFB)" id="Vector" />
          <g id="Vector_2" opacity="0.8">
            <path d={svgPaths.pe176c00} fill="var(--fill-0, #A5C8FF)" />
            <path d={svgPaths.p2f71900} fill="var(--fill-0, #A5C8FF)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Component1() {
  return (
    <div className="bg-[#f3f3f3] box-border content-stretch flex items-center justify-center p-[4px] relative rounded-[1000px] shrink-0 size-[24px]" data-name="- 𝗦𝗨𝗕𝗔𝗣𝗣 𝗜𝗖𝗢𝗡 -">
      <Component />
    </div>
  );
}

function BreadcrumbItem() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="↪ Breadcrumb item 1">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] max-w-[160px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(0,0,0,0.7)] text-nowrap tracking-[-0.084px]">
        <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Diagram parsing</p>
      </div>
    </div>
  );
}

function Slash() {
  return (
    <div className="box-border content-stretch flex items-start overflow-clip px-[5px] py-0 relative shrink-0" data-name="Slash">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#e3e4eb] text-[14px] text-nowrap tracking-[-0.084px]">
        <p className="leading-[20px] whitespace-pre">/</p>
      </div>
    </div>
  );
}

function ChevronDown() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="ChevronDown">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ChevronDown">
          <path clipRule="evenodd" d={svgPaths.pf9864c0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function CurrentBreadcrumbDetails() {
  return (
    <div className="box-border content-stretch flex gap-[2px] items-center justify-center px-[4px] py-0 relative shrink-0" data-name="↪ Current breadcrumb details">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] max-w-[220px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] text-nowrap tracking-[-0.084px]">
        <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">LER_13PT52601.pdf</p>
      </div>
      <ChevronDown />
    </div>
  );
}

function BreadcrumbChevron() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Breadcrumb + chevron">
      <CurrentBreadcrumbDetails />
    </div>
  );
}

function TagChip() {
  return (
    <div className="bg-[#fff3d5] box-border content-stretch flex gap-[4px] h-[20px] items-center px-[6px] py-0 relative rounded-[1000px] shrink-0" data-name="Tag chip 1">
      <div aria-hidden="true" className="absolute border border-[#ffdc7f] border-solid inset-0 pointer-events-none rounded-[1000px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#6e3900] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Raster</p>
      </div>
    </div>
  );
}

function BreadcrumbChip() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="⛔️ breadcrumb_chip">
      <TagChip />
    </div>
  );
}

function BreadcrumbChevronChip() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-name="Breadcrumb + chevron + chip">
      <BreadcrumbChevron />
      <BreadcrumbChip />
    </div>
  );
}

function BreadcrumbItemDescription() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0" data-name="Breadcrumb item + description">
      <BreadcrumbChevronChip />
    </div>
  );
}

function CurrentBreadcrumbItem() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="↪ Current breadcrumb item">
      <div className="flex flex-row items-center self-stretch">
        <BreadcrumbItemDescription />
      </div>
    </div>
  );
}

function Component2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="- 𝗕𝗥𝗘𝗔𝗗𝗖𝗥𝗨𝗠𝗕 -">
      <BreadcrumbItem />
      <Slash />
      <CurrentBreadcrumbItem />
    </div>
  );
}

function SubappIconBreadcrumb() {
  return (
    <div className="box-border content-stretch flex gap-[4px] items-center pl-[4px] pr-0 py-[12px] relative shrink-0" data-name="Subapp icon + breadcrumb">
      <Component1 />
      <Component2 />
    </div>
  );
}

function Filler() {
  return <div className="h-[48px] min-w-[16px] shrink-0 w-[16px]" data-name="Filler" />;
}

function AdditionalMetadata() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[2px] items-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.55)] text-nowrap tracking-[-0.084px]" data-name="↪ Additional metadata">
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px] text-nowrap whitespace-pre">Parsed</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px] text-nowrap whitespace-pre">7 mins ago</p>
      </div>
    </div>
  );
}

function Divider() {
  return <div className="bg-[#e3e4eb] h-[16px] rounded-[1000px] shrink-0 w-px" data-name="🔹 Divider" />;
}

function AdditionalMetadata1() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-center relative shrink-0" data-name="Additional metadata">
      <AdditionalMetadata />
      <Divider />
    </div>
  );
}

function ButtonLabel({ disabled }: { disabled?: boolean }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Button label">
      <div
        className={`flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-center text-nowrap tracking-[-0.084px] ${
          disabled ? 'text-[rgba(255,255,255,0.3)]' : 'text-white'
        }`}
      >
        <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Run parsing</p>
      </div>
    </div>
  );
}

function TechnicalLabelButtonStandard({ disabled }: { disabled?: boolean }) {
  return (
    <div
      className={`box-border content-stretch flex gap-[6px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[4px] shrink-0 ${
        disabled
          ? 'bg-[rgba(24,25,31,0.3)] cursor-not-allowed'
          : 'bg-[#18191f] cursor-pointer hover:bg-[#2a2b31] transition-colors'
      }`}
      data-name="🛠️ Technical label button (standard)"
    >
      <ButtonLabel disabled={disabled} />
    </div>
  );
}

function Component3({ disabled, onTourClick }: { disabled?: boolean; onTourClick?: () => void }) {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow h-full items-center justify-end min-h-px min-w-px relative shrink-0" data-name="- 𝗟𝗢𝗖𝗔𝗟 𝗔𝗖𝗧𝗜𝗢𝗡𝗦 -">
      <AdditionalMetadata1 />
      <div className="h-[28px] w-[28px]">
        <OverflowButton onClick={onTourClick} />
      </div>
      <TechnicalLabelButtonStandard disabled={disabled} />
    </div>
  );
}

function LocalActionsGlobalActions({ disabled, onTourClick }: { disabled?: boolean; onTourClick?: () => void }) {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Local actions + global actions">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="box-border content-stretch flex gap-[4px] items-center justify-end pl-0 pr-[4px] py-0 relative size-full">
          <Component3 disabled={disabled} onTourClick={onTourClick} />
        </div>
      </div>
    </div>
  );
}

function Topbar({ disabled, onTourClick }: { disabled?: boolean; onTourClick?: () => void }) {
  return (
    <div className="basis-0 bg-white grow h-[48px] min-h-px min-w-px relative rounded-tl-[8px] rounded-tr-[8px] shrink-0" data-name="🌻 Topbar">
      <div aria-hidden="true" className="absolute border-[#e3e4eb] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-tl-[8px] rounded-tr-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] h-[48px] items-center px-[8px] py-0 relative w-full">
          <SubappIconBreadcrumb />
          <Filler />
          <LocalActionsGlobalActions disabled={disabled} onTourClick={onTourClick} />
        </div>
      </div>
    </div>
  );
}

export default function ContextTopbar({ annotationMode, onToggleAnnotationMode, onTourClick }: { annotationMode?: boolean; onToggleAnnotationMode?: (mode: boolean) => void; onTourClick?: () => void }) {
  return (
    <div className="content-stretch flex items-start relative size-full" data-name="🩷 Context topbar">
      <Topbar disabled={annotationMode} onTourClick={onTourClick} />
    </div>
  );
}