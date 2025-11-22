import svgPaths from "./svg-c45ylc5rku";

function Content() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Content">
      <div className="flex flex-col font-['Inter:Semi-bold',sans-serif] justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[16px] text-[rgba(0,0,0,0.9)] text-nowrap tracking-[-0.176px] w-full">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">Reject annotation</p>
      </div>
    </div>
  );
}

function HeaderContent() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-center max-h-[40px] min-h-[36px] min-w-px relative shrink-0" data-name="Header content">
      <Content />
    </div>
  );
}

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

function TechnicalIconButtonStandard() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[36px]" data-name="🛠️ Technical icon button (standard)">
      <Close />
    </div>
  );
}

function Header() {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between px-[16px] py-[14px] relative w-full">
          <HeaderContent />
          <TechnicalIconButtonStandard />
        </div>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="max-h-[700px] relative shrink-0 w-full" data-name="👉 𝗣𝗟𝗔𝗖𝗘 𝗖𝗢𝗡𝗧𝗘𝗡𝗧 𝗢𝗡 𝗧𝗛𝗜𝗦 𝗟𝗔𝗬𝗘𝗥 👈">
      <div className="max-h-inherit overflow-x-clip overflow-y-auto size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start max-h-inherit px-[16px] py-0 relative w-full">
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] tracking-[-0.084px] w-full">
            <p className="leading-[20px]">This action cannot be undone. This will delete the annotation to the asset or file.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Fillter() {
  return <div className="basis-0 bg-[rgba(255,255,255,0)] grow h-full min-h-px min-w-px shrink-0" data-name="Fillter" />;
}

function ButtonLabel() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[4px] py-0 relative shrink-0" data-name="Button label">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(0,0,0,0.7)] text-center text-nowrap tracking-[-0.084px]">
        <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Cancel</p>
      </div>
    </div>
  );
}

function CancelButton() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[4px] h-[36px] items-center justify-center px-[12px] py-0 relative rounded-[6px] shrink-0" data-name="🔘 Cancel button">
      <ButtonLabel />
    </div>
  );
}

function ButtonLabel1() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[4px] py-0 relative shrink-0" data-name="Button label">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-center text-nowrap text-white tracking-[-0.084px]">
        <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Reject annotation</p>
      </div>
    </div>
  );
}

function TechnicalLabelButtonStandard() {
  return (
    <div className="bg-[#d52936] box-border content-stretch flex gap-[4px] h-[36px] items-center justify-center px-[12px] py-0 relative rounded-[6px] shrink-0" data-name="🛠️ Technical label button (standard)">
      <ButtonLabel1 />
    </div>
  );
}

function RightActions() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Right actions">
      <CancelButton />
      <TechnicalLabelButtonStandard />
    </div>
  );
}

function Actions() {
  return (
    <div className="relative shrink-0 w-full" data-name="Actions">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pb-0 pt-[14px] px-[16px] relative w-full">
          <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
            <Fillter />
          </div>
          <RightActions />
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="Footer">
      <Actions />
    </div>
  );
}

export default function Content1() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col items-start justify-center pb-[14px] pt-0 px-0 relative rounded-[12px] shadow-[0px_1px_16px_4px_rgba(79,82,104,0.1),0px_1px_8px_0px_rgba(79,82,104,0.08),0px_1px_2px_0px_rgba(79,82,104,0.24)] size-full" data-name="Content">
      <Header />
      <Component />
      <Footer />
    </div>
  );
}