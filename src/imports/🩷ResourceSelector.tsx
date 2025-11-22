import svgPaths from "./svg-556twajxzg";

function Close() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Close">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Close">
          <path clipRule="evenodd" d={svgPaths.p22fef2f0} fill="var(--fill-0, black)" fillOpacity="0.7" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconOnly() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Icon Only">
      <Close />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative rounded-[6px] shrink-0" data-name="💠 Button">
      <IconOnly />
    </div>
  );
}

function Header() {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-center justify-between px-[16px] py-[10px] relative w-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[16px] text-[rgba(0,0,0,0.9)] text-nowrap tracking-[-0.176px] whitespace-pre">Explore and select your data</p>
          <Button />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[0px_0px_1px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Search() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Search">
          <path clipRule="evenodd" d={svgPaths.p241c1b00} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Left() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Left">
      <Search />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] text-nowrap tracking-[-0.084px] whitespace-pre">20PT</p>
    </div>
  );
}

function ClearAll() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="ClearAll">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ClearAll">
          <path clipRule="evenodd" d={svgPaths.p2114a580} fill="var(--fill-0, black)" fillOpacity="0.7" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconOnlyButton() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative rounded-[6px] shrink-0" data-name="⭐️ Icon only button">
      <ClearAll />
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="🔹 Button">
      <IconOnlyButton />
    </div>
  );
}

function Divider() {
  return <div className="bg-[rgba(83,88,127,0.16)] h-[16px] rounded-[1000px] shrink-0 w-px" data-name="🔹 Divider" />;
}

function List() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="List">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="List">
          <path clipRule="evenodd" d={svgPaths.p36cdeb80} fill="var(--fill-0, black)" fillOpacity="0.7" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ButtonLabel() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Button label">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] text-nowrap tracking-[-0.084px]">
        <p className="leading-[20px] whitespace-pre">List</p>
      </div>
    </div>
  );
}

function ButtonWithLabel() {
  return (
    <div className="bg-white box-border content-stretch flex gap-[6px] h-[32px] items-center justify-center px-[12px] py-0 relative rounded-[6px] shrink-0" data-name="🏷️ Button with label">
      <List />
      <ButtonLabel />
    </div>
  );
}

function Component() {
  return (
    <div className="box-border content-stretch flex items-center relative rounded-[6px] shadow-[0px_1px_1px_1px_rgba(79,82,104,0.06),0px_1px_2px_1px_rgba(79,82,104,0.04)] shrink-0" data-name="🕹️ 𝗕𝗨𝗧𝗧𝗢𝗡 𝟭">
      <ButtonWithLabel />
    </div>
  );
}

function Cube() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Cube">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Cube">
          <path clipRule="evenodd" d={svgPaths.pd461b40} fill="var(--fill-0, black)" fillOpacity="0.7" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ButtonLabel1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Button label">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.7)] text-nowrap tracking-[-0.084px]">
        <p className="leading-[20px] whitespace-pre">3D</p>
      </div>
    </div>
  );
}

function ButtonWithLabel1() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[6px] h-[32px] items-center justify-center px-[12px] py-0 relative rounded-[6px] shrink-0" data-name="🏷️ Button with label">
      <Cube />
      <ButtonLabel1 />
    </div>
  );
}

function Component1() {
  return (
    <div className="content-stretch flex items-center relative rounded-[6px] shrink-0" data-name="🕹️ 𝗕𝗨𝗧𝗧𝗢𝗡 𝟮">
      <ButtonWithLabel1 />
    </div>
  );
}

function SegmentedControl() {
  return (
    <div className="bg-[rgba(83,88,127,0.08)] box-border content-stretch flex gap-[2px] items-center p-[2px] relative rounded-[6px] shrink-0" data-name="🔹 Segmented control">
      <Component />
      <Component1 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Frame">
      <Divider />
      <SegmentedControl />
    </div>
  );
}

function Right() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Right">
      <Button1 />
      <Frame />
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[rgba(235,238,247,0.32)] relative rounded-[8px] shrink-0 w-full" data-name="Frame">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-center justify-between pl-[16px] pr-[8px] py-[8px] relative w-full">
          <Left />
          <Right />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Search1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Search">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start px-[32px] py-[24px] relative w-full">
          <Frame1 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[0px_0px_1px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function ButtonLabel2() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[4px] py-0 relative shrink-0" data-name="Button label">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(0,0,0,0.7)] text-center text-nowrap tracking-[-0.084px]">
        <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Search results from Frankfurt</p>
      </div>
    </div>
  );
}

function ChevronDown() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="ChevronDown">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ChevronDown">
          <path clipRule="evenodd" d={svgPaths.pf9864c0} fill="var(--fill-0, black)" fillOpacity="0.7" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ButtonWithLabel2() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[4px] h-[36px] items-center justify-center px-[12px] py-0 relative rounded-[6px] shrink-0" data-name="🏷️ Button with label">
      <ButtonLabel2 />
      <ChevronDown />
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="🔹 Button">
      <ButtonWithLabel2 />
    </div>
  );
}

function Filter() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Filter">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Filter">
          <path clipRule="evenodd" d={svgPaths.p1bc2af70} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ButtonLabel3() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[4px] py-0 relative shrink-0" data-name="Button label">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] text-center text-nowrap tracking-[-0.084px]">
        <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Filters</p>
      </div>
    </div>
  );
}

function ButtonWithLabel3() {
  return (
    <div className="bg-[rgba(83,88,127,0.08)] box-border content-stretch flex gap-[4px] h-[36px] items-center justify-center px-[12px] py-0 relative rounded-[6px] shrink-0" data-name="🏷️ Button with label">
      <Filter />
      <ButtonLabel3 />
    </div>
  );
}

function Button3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="🔹 Button">
      <ButtonWithLabel3 />
    </div>
  );
}

function Divider1() {
  return <div className="bg-[rgba(83,88,127,0.16)] h-[16px] rounded-[1000px] shrink-0 w-px" data-name="🔹 Divider" />;
}

function Columns() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Columns">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Columns">
          <path clipRule="evenodd" d={svgPaths.p3a5206f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconOnlyButton1() {
  return (
    <div className="bg-[rgba(83,88,127,0.08)] box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative rounded-[6px] shrink-0" data-name="⭐️ Icon only button">
      <Columns />
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="🔹 Button">
      <IconOnlyButton1 />
    </div>
  );
}

function ReorderDefault() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="ReorderDefault">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ReorderDefault">
          <g id="Vector">
            <path d={svgPaths.p323f9700} fill="var(--fill-0, black)" fillOpacity="0.9" />
            <path d={svgPaths.p1e7a5400} fill="var(--fill-0, black)" fillOpacity="0.9" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconOnlyButton2() {
  return (
    <div className="bg-[rgba(83,88,127,0.08)] box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative rounded-[6px] shrink-0" data-name="⭐️ Icon only button">
      <ReorderDefault />
    </div>
  );
}

function Button5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="🔹 Button">
      <IconOnlyButton2 />
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Actions">
      <Button3 />
      <Divider1 />
      <Button4 />
      <Button5 />
    </div>
  );
}

function Filters() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Filters">
      <Button2 />
      <Actions />
    </div>
  );
}

function Engine() {
  return (
    <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Engine">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Engine">
          <path clipRule="evenodd" d={svgPaths.p1a90bf0} fill="var(--fill-0, #2C6935)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="bg-[rgba(57,162,99,0.1)] overflow-clip relative rounded-[6px] shrink-0 size-[36px]" data-name="Icon">
      <Engine />
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0" data-name="Text">
      <p className="font-['Inter:Semi-bold',sans-serif] leading-[20px] relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] tracking-[-0.084px] w-[481px]">Equipment</p>
      <p className="[white-space-collapse:collapse] font-['Inter:Regular',sans-serif] font-normal leading-[16px] overflow-ellipsis overflow-hidden relative shrink-0 text-[#8c8c8c] text-[12px] text-nowrap w-[481px]">{`Cognite and Celanese are teaming up to streamline your data, including equipment details, sensor data, files, P&IDs, and more, from various sources like SAP and Osisoft PI. Our aim is to simplify data access for your daily tasks, whether you're at the office or in the field. We'll help you find and connect relevant data, like matching documents to a specific pump, sensor tags, P&ID locations, and 3D model positions. Today, we're showcasing Data Exploration features and need your honest feedback to improve. Formal training and documentation will follow, but for now, we value your candid opinions!`}</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Frame">
      <div className="size-full">
        <div className="box-border content-stretch flex gap-[12px] items-start pl-[8px] pr-0 py-0 relative w-full">
          <Icon />
          <Text />
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Frame">
      <Filters />
      <Frame2 />
    </div>
  );
}

function RadioElement() {
  return (
    <div className="bg-white relative rounded-[30px] shrink-0 size-[16px]" data-name=".radio_element">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(83,88,127,0.24)] border-solid inset-0 pointer-events-none rounded-[30px]" />
    </div>
  );
}

function RadioButtonFrame() {
  return (
    <div className="box-border content-stretch flex flex-col items-start overflow-clip px-0 py-[2px] relative shrink-0" data-name="Radio button frame">
      <RadioElement />
    </div>
  );
}

function Component2() {
  return (
    <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="🔘 𝗥𝗔𝗗𝗜𝗢 𝗕𝗨𝗧𝗧𝗢𝗡 𝟭">
      <RadioButtonFrame />
    </div>
  );
}

function RadioButtons() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Radio buttons">
      <Component2 />
    </div>
  );
}

function Radio() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[36px]" data-name="🔹 Radio">
      <RadioButtons />
    </div>
  );
}

function TagChip1() {
  return (
    <div className="bg-[#f3f3f3] box-border content-stretch flex gap-[4px] h-[20px] items-center px-[6px] py-[2px] relative rounded-[1000px] shrink-0" data-name="Tag chip 1">
      <div aria-hidden="true" className="absolute border border-[#c6c6c6] border-solid inset-0 pointer-events-none rounded-[1000px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#25252a] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">SAP</p>
      </div>
    </div>
  );
}

function TagChip() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0" data-name="🔹 Tag chip">
      <TagChip1 />
    </div>
  );
}

function Header1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Header">
      <p className="font-['Inter:Semi-bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] text-justify text-nowrap tracking-[-0.084px] whitespace-pre">22PT1019-MF_22_0132_P007</p>
      <TagChip />
    </div>
  );
}

function Text1() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Text">
      <Header1 />
      <p className="-webkit-box font-['Inter:Regular',sans-serif] font-normal h-[36px] leading-[18px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#8c8c8c] text-[13px] tracking-[-0.039px] w-full">{`Cognite and Celanese are teaming up to streamline your data, including equipment details, sensor data, files, P&IDs, and more, from various sources like SAP and Osisoft PI. Our aim is to simplify data access for your daily tasks, whether you're at the office or in the field. We'll help you find and connect relevant data, like matching documents to a specific pump, sensor tags, P&ID locations, and 3D model positions. Today, we're showcasing Data Exploration features and need your honest feedback to improve. Formal training and documentation will follow, but for now, we value your candid opinions!`}</p>
    </div>
  );
}

function LeftSide() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Left side">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center pl-[8px] pr-0 py-0 relative w-full">
          <Radio />
          <Text1 />
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 text-nowrap w-[132px] whitespace-pre" data-name="Frame">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#8c8c8c] text-[12px]">Title</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] tracking-[-0.084px]">Name</p>
    </div>
  );
}

function RightSide() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Right side">
      {[...Array(2).keys()].map((_, i) => (
        <Frame4 key={i} />
      ))}
    </div>
  );
}

function Row() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="🩷 Row">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[56px] items-center p-[16px] relative w-full">
          <LeftSide />
          <RightSide />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[0px_0px_1px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function RadioElement1() {
  return (
    <div className="bg-white relative rounded-[30px] shrink-0 size-[16px]" data-name=".radio_element">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(83,88,127,0.24)] border-solid inset-0 pointer-events-none rounded-[30px]" />
    </div>
  );
}

function RadioButtonFrame1() {
  return (
    <div className="box-border content-stretch flex flex-col items-start overflow-clip px-0 py-[2px] relative shrink-0" data-name="Radio button frame">
      <RadioElement1 />
    </div>
  );
}

function Component3() {
  return (
    <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="🔘 𝗥𝗔𝗗𝗜𝗢 𝗕𝗨𝗧𝗧𝗢𝗡 𝟭">
      <RadioButtonFrame1 />
    </div>
  );
}

function RadioButtons1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Radio buttons">
      <Component3 />
    </div>
  );
}

function Radio1() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[36px]" data-name="🔹 Radio">
      <RadioButtons1 />
    </div>
  );
}

function TagChip2() {
  return (
    <div className="bg-[#f3f3f3] box-border content-stretch flex gap-[4px] h-[20px] items-center px-[6px] py-[2px] relative rounded-[1000px] shrink-0" data-name="Tag chip 1">
      <div aria-hidden="true" className="absolute border border-[#c6c6c6] border-solid inset-0 pointer-events-none rounded-[1000px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#25252a] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">SAP</p>
      </div>
    </div>
  );
}

function TagChip3() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0" data-name="🔹 Tag chip">
      <TagChip2 />
    </div>
  );
}

function Header2() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Header">
      <p className="font-['Inter:Semi-bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] text-justify text-nowrap tracking-[-0.084px] whitespace-pre">22PT1019-MF_22_0132_P007</p>
      <TagChip3 />
    </div>
  );
}

function Text2() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Text">
      <Header2 />
      <p className="-webkit-box font-['Inter:Regular',sans-serif] font-normal h-[36px] leading-[18px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#8c8c8c] text-[13px] tracking-[-0.039px] w-full">{`Cognite and Celanese are teaming up to streamline your data, including equipment details, sensor data, files, P&IDs, and more, from various sources like SAP and Osisoft PI. Our aim is to simplify data access for your daily tasks, whether you're at the office or in the field. We'll help you find and connect relevant data, like matching documents to a specific pump, sensor tags, P&ID locations, and 3D model positions. Today, we're showcasing Data Exploration features and need your honest feedback to improve. Formal training and documentation will follow, but for now, we value your candid opinions!`}</p>
    </div>
  );
}

function LeftSide1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Left side">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center pl-[8px] pr-0 py-0 relative w-full">
          <Radio1 />
          <Text2 />
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 text-nowrap w-[132px] whitespace-pre" data-name="Frame">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#8c8c8c] text-[12px]">Title</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] tracking-[-0.084px]">Name</p>
    </div>
  );
}

function RightSide1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Right side">
      {[...Array(2).keys()].map((_, i) => (
        <Frame5 key={i} />
      ))}
    </div>
  );
}

function Row1() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="🩷 Row">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[56px] items-center p-[16px] relative w-full">
          <LeftSide1 />
          <RightSide1 />
        </div>
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="List">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        {[...Array(8).keys()].map((_, i) => (
          <Row key={i} />
        ))}
        <Row1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Right1() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[16px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Right">
      <Frame3 />
      <List1 />
    </div>
  );
}

function Content() {
  return (
    <div className="basis-0 bg-[rgba(235,238,247,0.32)] grow min-h-px min-w-px relative shrink-0 w-full" data-name="Content">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[24px] items-start px-[32px] py-[20px] relative size-full">
          <Right1 />
        </div>
      </div>
    </div>
  );
}

function DragHandleVertical() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="DragHandleVertical">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="DragHandleVertical">
          <g id="Vector">
            <path d={svgPaths.p5160b00} fill="black" fillOpacity="0.55" />
            <path d={svgPaths.p1e1d5800} fill="black" fillOpacity="0.55" />
            <path d={svgPaths.p45343f0} fill="black" fillOpacity="0.55" />
            <path d={svgPaths.p31616500} fill="black" fillOpacity="0.55" />
            <path d={svgPaths.p3141f380} fill="black" fillOpacity="0.55" />
            <path d={svgPaths.pd81b700} fill="black" fillOpacity="0.55" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ContainerResizingHandle() {
  return (
    <div className="absolute bg-neutral-100 box-border content-stretch flex gap-[8px] items-center justify-center left-[-6px] px-0 py-[2px] rounded-[1px] top-1/2 translate-y-[-50%]" data-name="🛠️ container_resizing_handle">
      <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-[-1px] pointer-events-none rounded-[2px]" />
      <DragHandleVertical />
    </div>
  );
}

export default function ResourceSelector() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="🩷 Resource selector">
      <div aria-hidden="true" className="absolute border-[0px_0px_0px_1px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
      <Header />
      <Search1 />
      <Content />
      <ContainerResizingHandle />
    </div>
  );
}