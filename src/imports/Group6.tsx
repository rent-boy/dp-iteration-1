import svgPaths from "./svg-7m7zz31ofi";

function BoundingBox() {
  return (
    <div className="absolute bg-[rgba(52,128,247,0.16)] inset-[-2px]" data-name="🩷 Bounding box">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-[-0.5px] pointer-events-none" />
    </div>
  );
}

function NewAnnotation() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[2px] top-[2px] w-[34px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#6daaff] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#6daaff] border-solid inset-0 pointer-events-none" />
      </div>
      <BoundingBox />
    </div>
  );
}

function BoundingBox1() {
  return (
    <div className="absolute bg-[rgba(52,128,247,0.16)] inset-[-2px]" data-name="🩷 Bounding box">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-[-0.5px] pointer-events-none" />
    </div>
  );
}

function NewAnnotation1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[88px] top-[251px] w-[34px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#6daaff] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#6daaff] border-solid inset-0 pointer-events-none" />
      </div>
      <BoundingBox1 />
    </div>
  );
}

function BoundingBox2() {
  return (
    <div className="absolute bg-[rgba(52,128,247,0.16)] inset-[-2px]" data-name="🩷 Bounding box">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-[-0.5px] pointer-events-none" />
    </div>
  );
}

function NewAnnotation2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[2px] top-[419px] w-[34px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#6daaff] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#6daaff] border-solid inset-0 pointer-events-none" />
      </div>
      <BoundingBox2 />
    </div>
  );
}

function BoundingBox3() {
  return (
    <div className="absolute bg-[rgba(52,128,247,0.16)] h-[449px] left-[calc(50%-156px)] top-1/2 translate-x-[-50%] translate-y-[-50%] w-[124px]" data-name="🩷 Bounding box">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-[-0.5px] pointer-events-none" />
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
    <div className="box-border content-stretch flex flex-col h-full items-center px-[6px] py-0 relative w-[198px]" data-name="Left center beak">
      <Beak />
    </div>
  );
}

function MainLabel() {
  return (
    <div className="relative shrink-0 w-full" data-name="Main Label">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pb-0 pt-[4px] px-[10px] relative w-full">
          <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow h-[16px] justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] text-[rgba(255,255,255,0.82)] text-nowrap">
            <p className="[white-space-collapse:collapse] leading-[16px] overflow-ellipsis overflow-hidden">3 items selected</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Subheader() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Subheader">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] text-[rgba(255,255,255,0.72)] text-nowrap whitespace-pre">Verified annotation</p>
    </div>
  );
}

function TitleInfo() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px relative shrink-0" data-name="Title info">
      <p className="[white-space-collapse:collapse] font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(255,255,255,0.95)] text-nowrap tracking-[-0.084px] w-full">FT088</p>
      <Subheader />
    </div>
  );
}

function ClearAll() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="ClearAll">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ClearAll">
          <path clipRule="evenodd" d={svgPaths.p2114a580} fill="var(--fill-0, white)" fillOpacity="0.82" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TechnicalIconButtonStandard() {
  return (
    <div className="bg-[rgba(0,0,0,0)] box-border content-stretch flex h-[28px] items-center justify-center px-[6px] py-0 relative rounded-[4px] shrink-0" data-name="🛠️ Technical icon button (standard)">
      <ClearAll />
    </div>
  );
}

function SubAction() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Sub Action 1">
      <TechnicalIconButtonStandard />
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Header">
      <TitleInfo />
      <SubAction />
    </div>
  );
}

function Content() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Content">
      <Header />
    </div>
  );
}

function Content1() {
  return (
    <div className="basis-0 content-stretch flex gap-[6px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Content">
      <Content />
    </div>
  );
}

function Top() {
  return (
    <div className="relative shrink-0 w-full" data-name="Top">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start px-[10px] py-0 relative w-full">
          <Content1 />
        </div>
      </div>
    </div>
  );
}

function Content2() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[4px] items-start px-0 py-[4px] relative shrink-0 w-full" data-name="Content">
      <Top />
    </div>
  );
}

function Item() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-full" data-name=".🛠️ item">
      <Content2 />
    </div>
  );
}

function Subheader1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Subheader">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] text-[rgba(255,255,255,0.72)] text-nowrap whitespace-pre">Verified annotation</p>
    </div>
  );
}

function TitleInfo1() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px relative shrink-0" data-name="Title info">
      <p className="[white-space-collapse:collapse] font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(255,255,255,0.95)] text-nowrap tracking-[-0.084px] w-full">FO3463</p>
      <Subheader1 />
    </div>
  );
}

function ClearAll1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="ClearAll">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ClearAll">
          <path clipRule="evenodd" d={svgPaths.p2114a580} fill="var(--fill-0, white)" fillOpacity="0.82" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TechnicalIconButtonStandard1() {
  return (
    <div className="bg-[rgba(0,0,0,0)] box-border content-stretch flex h-[28px] items-center justify-center px-[6px] py-0 relative rounded-[4px] shrink-0" data-name="🛠️ Technical icon button (standard)">
      <ClearAll1 />
    </div>
  );
}

function SubAction1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Sub Action 1">
      <TechnicalIconButtonStandard1 />
    </div>
  );
}

function Header1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Header">
      <TitleInfo1 />
      <SubAction1 />
    </div>
  );
}

function Content3() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Content">
      <Header1 />
    </div>
  );
}

function Content4() {
  return (
    <div className="basis-0 content-stretch flex gap-[6px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Content">
      <Content3 />
    </div>
  );
}

function Top1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Top">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start px-[10px] py-0 relative w-full">
          <Content4 />
        </div>
      </div>
    </div>
  );
}

function Content5() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[4px] items-start px-0 py-[4px] relative shrink-0 w-full" data-name="Content">
      <Top1 />
    </div>
  );
}

function Item1() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-full" data-name=".🛠️ item">
      <Content5 />
    </div>
  );
}

function Subheader2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Subheader">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] text-[rgba(255,255,255,0.72)] text-nowrap whitespace-pre">Verified annotation</p>
    </div>
  );
}

function TitleInfo2() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px relative shrink-0" data-name="Title info">
      <p className="[white-space-collapse:collapse] font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(255,255,255,0.95)] text-nowrap tracking-[-0.084px] w-full">FE3464</p>
      <Subheader2 />
    </div>
  );
}

function ClearAll2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="ClearAll">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ClearAll">
          <path clipRule="evenodd" d={svgPaths.p2114a580} fill="var(--fill-0, white)" fillOpacity="0.82" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TechnicalIconButtonStandard2() {
  return (
    <div className="bg-[rgba(0,0,0,0)] box-border content-stretch flex h-[28px] items-center justify-center px-[6px] py-0 relative rounded-[4px] shrink-0" data-name="🛠️ Technical icon button (standard)">
      <ClearAll2 />
    </div>
  );
}

function SubAction2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Sub Action 1">
      <TechnicalIconButtonStandard2 />
    </div>
  );
}

function Header2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Header">
      <TitleInfo2 />
      <SubAction2 />
    </div>
  );
}

function Content6() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Content">
      <Header2 />
    </div>
  );
}

function Content7() {
  return (
    <div className="basis-0 content-stretch flex gap-[6px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Content">
      <Content6 />
    </div>
  );
}

function Top2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Top">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start px-[10px] py-0 relative w-full">
          <Content7 />
        </div>
      </div>
    </div>
  );
}

function Content8() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[4px] items-start px-0 py-[4px] relative shrink-0 w-full" data-name="Content">
      <Top2 />
    </div>
  );
}

function Item2() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-full" data-name=".🛠️ item">
      <Content8 />
    </div>
  );
}

function Items() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Items">
      <Item />
      <Item1 />
      <Item2 />
    </div>
  );
}

function List() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px overflow-clip relative shrink-0" data-name="List">
      <MainLabel />
      <Items />
    </div>
  );
}

function PopoverPlaceholder() {
  return (
    <div className="basis-0 content-stretch flex grow items-start max-h-[300px] min-h-px min-w-px overflow-clip relative shrink-0" data-name="🛠️ Popover placeholder">
      <List />
    </div>
  );
}

function Body() {
  return (
    <div className="box-border content-stretch flex items-start pb-[4px] pt-0 px-0 relative shrink-0 w-full" data-name="Body">
      <PopoverPlaceholder />
    </div>
  );
}

function Close() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Close">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Close">
          <path clipRule="evenodd" d={svgPaths.p22fef2f0} fill="var(--fill-0, #FB868A)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ButtonLabel() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Button label">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#fb868a] text-[14px] text-center text-nowrap tracking-[-0.084px]">
        <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Reject</p>
      </div>
    </div>
  );
}

function TechnicalLabelButtonStandard() {
  return (
    <div className="basis-0 bg-[rgba(0,0,0,0)] grow h-[28px] min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="🛠️ Technical label button (standard)">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[6px] h-[28px] items-center justify-center px-[8px] py-0 relative w-full">
          <Close />
          <ButtonLabel />
        </div>
      </div>
    </div>
  );
}

function Buttons() {
  return (
    <div className="relative shrink-0 w-full" data-name="Buttons">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[4px] items-center pb-[10px] pt-0 px-[10px] relative w-full">
          <TechnicalLabelButtonStandard />
        </div>
      </div>
    </div>
  );
}

function Content9() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-center pb-0 pt-[4px] px-0 relative shrink-0 w-full" data-name="Content">
      <Body />
      <Buttons />
    </div>
  );
}

function TopBottomBeaksContent() {
  return (
    <div className="basis-0 bg-[#18191f] content-stretch flex flex-col grow items-start min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Top & bottom beaks + content">
      <Content9 />
    </div>
  );
}

function Popover() {
  return (
    <div className="basis-0 box-border content-stretch flex grow items-start max-w-[600px] min-h-px min-w-[256px] relative shadow-[0px_1px_16px_4px_rgba(79,82,104,0.1),0px_1px_8px_0px_rgba(79,82,104,0.08),0px_1px_2px_0px_rgba(79,82,104,0.24)] shrink-0" data-name="🔸 Popover">
      <div className="flex items-center justify-center relative self-stretch shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "198", "--transform-inner-height": "198" } as React.CSSProperties}>
        <div className="flex-none h-full rotate-[90deg]">
          <LeftCenterBeak />
        </div>
      </div>
      <TopBottomBeaksContent />
    </div>
  );
}

function NewPopover() {
  return (
    <div className="absolute content-stretch flex items-start left-[calc(50%+68px)] top-[calc(50%+0.5px)] translate-x-[-50%] translate-y-[-50%] w-[300px]" data-name="✅New Popover">
      <Popover />
    </div>
  );
}

export default function Group() {
  return (
    <div className="relative size-full">
      <NewAnnotation />
      <NewAnnotation1 />
      <NewAnnotation2 />
      <BoundingBox3 />
      <NewPopover />
    </div>
  );
}