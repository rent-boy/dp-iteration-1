import svgPaths from "./svg-r1w725apb7";

function Component() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="- 𝗦𝗨𝗕𝗔𝗣𝗣 𝗜𝗖𝗢𝗡 -">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="- ð¦ð¨ððð£ð£ ððð¢ð¡ -">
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

export default function SubappIconBreadcrumb() {
  return (
    <div className="relative size-full" data-name="Subapp icon + breadcrumb">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[4px] items-center pl-[4px] pr-0 py-[12px] relative size-full">
          <Component1 />
          <Component2 />
        </div>
      </div>
    </div>
  );
}