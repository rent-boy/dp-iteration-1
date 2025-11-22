import svgPaths from "./svg-l52x9pqixv";

function PushRight() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="PushRight">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="PushRight">
          <g id="Vector">
            <path clipRule="evenodd" d={svgPaths.p1e12280} fill="var(--fill-0, white)" fillOpacity="0.82" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p16327400} fill="var(--fill-0, white)" fillOpacity="0.82" fillRule="evenodd" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Expand() {
  return (
    <div className="bg-[rgba(0,0,0,0)] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[28px]" data-name="Expand">
      <PushRight />
    </div>
  );
}

function CogniteLogo() {
  return (
    <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="🔹 Cognite logo">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="ð¹ Cognite logo">
          <path clipRule="evenodd" d={svgPaths.p64a6400} fill="var(--fill-0, #14151B)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function WorkspaceLogo() {
  return (
    <div className="bg-[#39bbb8] overflow-clip relative rounded-[4px] shrink-0 size-[28px]" data-name=". workspace-logo">
      <CogniteLogo />
    </div>
  );
}

function WorkspaceSwitcher() {
  return (
    <div className="basis-0 bg-[rgba(0,0,0,0)] content-stretch flex gap-[6px] grow items-center justify-center min-h-px min-w-px relative rounded-[6px] shrink-0" data-name="Workspace switcher">
      <WorkspaceLogo />
    </div>
  );
}

function WorkspaceSwitcher1() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full" data-name="Workspace switcher">
      <WorkspaceSwitcher />
    </div>
  );
}

function TopContent() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-name="top content">
      <Expand />
      <WorkspaceSwitcher1 />
    </div>
  );
}

function World() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="World">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="World">
          <path clipRule="evenodd" d={svgPaths.p167e7600} fill="var(--fill-0, white)" fillOpacity="0.82" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ProjectSelector() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] relative rounded-[4px] shrink-0 w-full" data-name=". project-selector">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.08)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[12px] items-center p-[6px] relative w-full">
          <World />
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[24px] items-center px-[14px] py-0 relative w-full">
          <TopContent />
          <ProjectSelector />
        </div>
      </div>
    </div>
  );
}

function SubappIcon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="🌻 Subapp icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ð» Subapp icon">
          <path d={svgPaths.p3e8df480} fill="var(--fill-0, #6F6F73)" id="Union" />
          <path d={svgPaths.p13c52c00} fill="var(--fill-0, #C6C6C6)" id="Union_2" opacity="0.8" />
          <path d={svgPaths.p11b58b00} fill="var(--fill-0, #C6C6C6)" id="Rectangle" opacity="0.8" />
        </g>
      </svg>
    </div>
  );
}

function Icons() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icons">
      <SubappIcon />
    </div>
  );
}

function Home() {
  return (
    <div className="bg-[rgba(0,0,0,0)] box-border content-stretch flex gap-[12px] h-[36px] items-center px-[20px] py-0 relative rounded-[4px] shrink-0 w-[40px]" data-name="Home">
      <Icons />
    </div>
  );
}

function SubappIcon1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="🌻 Subapp icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_27966)" id="ð» Subapp icon">
          <path d={svgPaths.p36d63800} fill="var(--fill-0, #6F6F73)" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p32dc1f00} fill="var(--fill-0, #C6C6C6)" fillRule="evenodd" id="Vector_2" opacity="0.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_27966">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icons1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icons">
      <SubappIcon1 />
    </div>
  );
}

function DataExplorer() {
  return (
    <div className="bg-[rgba(0,0,0,0)] h-[36px] relative rounded-[4px] shrink-0 w-full" data-name="Data explorer">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[12px] h-[36px] items-center px-[20px] py-0 relative w-full">
          <Icons1 />
        </div>
      </div>
    </div>
  );
}

function SubappIcon2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="🌻 Subapp icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ð» Subapp icon">
          <path clipRule="evenodd" d={svgPaths.p1139d700} fill="var(--fill-0, #C6C6C6)" fillRule="evenodd" id="Vector" opacity="0.8" />
          <path d={svgPaths.p7cfca70} fill="var(--fill-0, #C6C6C6)" id="Vector_2" opacity="0.8" />
          <path clipRule="evenodd" d={svgPaths.p3740900} fill="var(--fill-0, #6F6F73)" fillRule="evenodd" id="Vector_3" opacity="0.8" />
        </g>
      </svg>
    </div>
  );
}

function Icons2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icons">
      <SubappIcon2 />
    </div>
  );
}

function DataCatalog() {
  return (
    <div className="bg-[rgba(0,0,0,0)] h-[36px] relative rounded-[4px] shrink-0 w-full" data-name="Data catalog">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[12px] h-[36px] items-center px-[20px] py-0 relative w-full">
          <Icons2 />
        </div>
      </div>
    </div>
  );
}

function SubappIcon3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="🌻 Subapp icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_27948)" id="ð» Subapp icon">
          <ellipse cx="7.66667" cy="5" fill="var(--fill-0, #6F6F73)" id="Vector" rx="4.33333" ry="4.33333" />
          <ellipse cx="11" cy="8.33333" fill="var(--fill-0, #C6C6C6)" id="Vector_2" opacity="0.8" rx="4.33333" ry="4.33333" />
          <ellipse cx="7.66667" cy="11" fill="var(--fill-0, #6F6F73)" id="Vector_3" rx="4.33333" ry="4.33333" />
          <ellipse cx="5" cy="8.33333" fill="var(--fill-0, #C6C6C6)" id="Vector_4" opacity="0.8" rx="4.33333" ry="4.33333" />
        </g>
        <defs>
          <clipPath id="clip0_1_27948">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icons3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icons">
      <SubappIcon3 />
    </div>
  );
}

function DataModels() {
  return (
    <div className="bg-[rgba(0,0,0,0)] h-[36px] relative rounded-[4px] shrink-0 w-full" data-name="Data models">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[12px] h-[36px] items-center px-[20px] py-0 relative w-full">
          <Icons3 />
        </div>
      </div>
    </div>
  );
}

function TopSection() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[4px] items-start pb-[16px] pt-0 px-0 relative shrink-0 w-full" data-name="Top section">
      <Home />
      <DataExplorer />
      <DataCatalog />
      <DataModels />
    </div>
  );
}

function Folder() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Folder">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Folder">
          <path clipRule="evenodd" d={svgPaths.p355e5980} fill="var(--fill-0, white)" fillOpacity="0.95" fillRule="evenodd" id="Vector (Stroke)" />
        </g>
      </svg>
    </div>
  );
}

function Title() {
  return (
    <div className="relative shrink-0 w-full" data-name="Title">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex items-center justify-center px-[8px] py-0 relative w-full">
          <div className="basis-0 flex flex-col font-['Inter:Medium',sans-serif] font-medium grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[8px] text-[rgba(255,255,255,0.82)] text-center text-nowrap tracking-[0.08px]">
            <p className="[white-space-collapse:collapse] leading-[normal] overflow-ellipsis overflow-hidden">Integrate</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Collapsed() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-center justify-center relative shrink-0 w-[56px]" data-name="Collapsed">
      <Folder />
      <Title />
    </div>
  );
}

function Integrate() {
  return (
    <div className="bg-[rgba(0,0,0,0)] content-stretch flex items-start relative rounded-[4px] shrink-0" data-name="Integrate">
      <Collapsed />
    </div>
  );
}

function Integrate1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Integrate">
      <Integrate />
    </div>
  );
}

function Folder1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Folder">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Folder">
          <path clipRule="evenodd" d={svgPaths.p355e5980} fill="var(--fill-0, #39BBB8)" fillRule="evenodd" id="Vector (Stroke)" />
        </g>
      </svg>
    </div>
  );
}

function Title1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Title">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex items-center justify-center px-[8px] py-0 relative w-full">
          <div className="basis-0 flex flex-col font-['Inter:Medium',sans-serif] font-medium grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#39bbb8] text-[8px] text-center text-nowrap tracking-[0.08px]">
            <p className="[white-space-collapse:collapse] leading-[normal] overflow-ellipsis overflow-hidden">Contextualize</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Shine() {
  return <div className="absolute bg-[#39bbb8] h-[36px] left-0 rounded-br-[2px] rounded-tr-[2px] top-0 w-[4px]" data-name="shine" />;
}

function Collapsed1() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col gap-[4px] h-[36px] items-center justify-center relative shrink-0 w-[56px]" data-name="Collapsed">
      <Folder1 />
      <Title1 />
      <Shine />
    </div>
  );
}

function NavrailFolderItemCollapsed() {
  return (
    <div className="bg-[rgba(0,0,0,0)] content-stretch flex items-start relative rounded-[4px] shrink-0" data-name="⛔️ navrail_folder_item_collapsed">
      <Collapsed1 />
    </div>
  );
}

function Contextualize() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Contextualize">
      <NavrailFolderItemCollapsed />
    </div>
  );
}

function Folder2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Folder">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Folder">
          <path clipRule="evenodd" d={svgPaths.p355e5980} fill="var(--fill-0, white)" fillOpacity="0.95" fillRule="evenodd" id="Vector (Stroke)" />
        </g>
      </svg>
    </div>
  );
}

function Title2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Title">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex items-center justify-center px-[8px] py-0 relative w-full">
          <div className="basis-0 flex flex-col font-['Inter:Medium',sans-serif] font-medium grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[8px] text-[rgba(255,255,255,0.82)] text-center text-nowrap tracking-[0.08px]">
            <p className="[white-space-collapse:collapse] leading-[normal] overflow-ellipsis overflow-hidden">Build solutions</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Collapsed2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-center justify-center relative shrink-0 w-[56px]" data-name="Collapsed">
      <Folder2 />
      <Title2 />
    </div>
  );
}

function BuildSolutions() {
  return (
    <div className="bg-[rgba(0,0,0,0)] content-stretch flex items-start relative rounded-[4px] shrink-0" data-name="Build solutions">
      <Collapsed2 />
    </div>
  );
}

function BuildSolutions1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Build solutions">
      <BuildSolutions />
    </div>
  );
}

function Folder3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Folder">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Folder">
          <path clipRule="evenodd" d={svgPaths.p355e5980} fill="var(--fill-0, white)" fillOpacity="0.95" fillRule="evenodd" id="Vector (Stroke)" />
        </g>
      </svg>
    </div>
  );
}

function Title3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Title">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex items-center justify-center px-[8px] py-0 relative w-full">
          <div className="basis-0 flex flex-col font-['Inter:Medium',sans-serif] font-medium grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[8px] text-[rgba(255,255,255,0.82)] text-center text-nowrap tracking-[0.08px]">
            <p className="[white-space-collapse:collapse] leading-[normal] overflow-ellipsis overflow-hidden">Configure</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Collapsed3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-center justify-center relative shrink-0 w-[56px]" data-name="Collapsed">
      <Folder3 />
      <Title3 />
    </div>
  );
}

function Configure() {
  return (
    <div className="bg-[rgba(0,0,0,0)] content-stretch flex items-start relative rounded-[4px] shrink-0" data-name="Configure">
      <Collapsed3 />
    </div>
  );
}

function Configure1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Configure">
      <Configure />
    </div>
  );
}

function SubappsList() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Subapps list">
      <TopSection />
      <Integrate1 />
      <Contextualize />
      <BuildSolutions1 />
      <Configure1 />
    </div>
  );
}

function Filler() {
  return <div className="basis-0 grow min-h-px min-w-px shrink-0 w-full" data-name="filler" />;
}

function Bell() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Bell">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Bell">
          <path clipRule="evenodd" d={svgPaths.p32ce7180} fill="var(--fill-0, white)" fillOpacity="0.82" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icons4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icons">
      <Bell />
    </div>
  );
}

function NotificationDot() {
  return (
    <div className="absolute bg-[#fa4d56] left-[28px] rounded-[4px] size-[12px] top-[6px]" data-name="🔹 Notification dot">
      <div aria-hidden="true" className="absolute border-2 border-[#18191f] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Notifications() {
  return (
    <div className="bg-[rgba(0,0,0,0)] h-[36px] relative rounded-[4px] shrink-0 w-full" data-name="Notifications">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[12px] h-[36px] items-center px-[20px] py-0 relative w-full">
          <Icons4 />
          <NotificationDot />
        </div>
      </div>
    </div>
  );
}

function Help() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Help">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Help">
          <path clipRule="evenodd" d={svgPaths.p244a6c80} fill="var(--fill-0, white)" fillOpacity="0.82" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icons5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icons">
      <Help />
    </div>
  );
}

function Help1() {
  return (
    <div className="bg-[rgba(0,0,0,0)] h-[36px] relative rounded-[4px] shrink-0 w-full" data-name="Help">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[12px] h-[36px] items-center px-[20px] py-0 relative w-full">
          <Icons5 />
        </div>
      </div>
    </div>
  );
}

function User() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="User">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="User">
          <path clipRule="evenodd" d={svgPaths.p22506700} fill="var(--fill-0, white)" fillOpacity="0.82" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icons6() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[16px]" data-name="Icons">
      <User />
    </div>
  );
}

function Account() {
  return (
    <div className="bg-[rgba(0,0,0,0)] h-[36px] relative rounded-[4px] shrink-0 w-full" data-name="Account">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[12px] h-[36px] items-center px-[20px] py-0 relative w-full">
          <Icons6 />
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[4px] items-start pb-[12px] pt-0 px-0 relative rounded-[6px] shrink-0 w-full" data-name="Footer">
      <Notifications />
      <Help1 />
      <Account />
    </div>
  );
}

function NavrailDesktop() {
  return (
    <div className="basis-0 bg-[#18191f] box-border content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px pb-0 pt-[6px] px-0 relative shrink-0 w-full" data-name="Navrail desktop">
      <Header />
      <SubappsList />
      <Filler />
      <Footer />
    </div>
  );
}

function Navrail() {
  return (
    <div className="content-stretch flex flex-col h-full items-center overflow-clip relative shrink-0 w-[56px]" data-name="🌻 Navrail">
      <NavrailDesktop />
    </div>
  );
}

function Component() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="- 𝗦𝗨𝗕𝗔𝗣𝗣 𝗜𝗖𝗢𝗡 -">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="- ð¦ð¨ððð£ð£ ððð¢ð¡ -">
          <path d={svgPaths.p205a9500} fill="var(--fill-0, #007D7C)" id="Vector" />
          <g id="Vector_2" opacity="0.8">
            <path d={svgPaths.pe176c00} fill="var(--fill-0, #6AD7D6)" />
            <path d={svgPaths.p2f71900} fill="var(--fill-0, #6AD7D6)" />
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
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] max-w-[160px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]">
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
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] max-w-[220px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]">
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
    <div className="bg-[#dafce6] box-border content-stretch flex gap-[4px] h-[20px] items-center px-[6px] py-0 relative rounded-[1000px] shrink-0" data-name="Tag chip 1">
      <div aria-hidden="true" className="absolute border border-[#77daa3] border-solid inset-0 pointer-events-none rounded-[1000px]" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#042c19] text-[12px] text-nowrap">
        <p className="leading-[16px] whitespace-pre">Vector</p>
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

function Filler1() {
  return <div className="h-[48px] min-w-[16px] shrink-0 w-[16px]" data-name="Filler" />;
}

function AdditionalMetadata() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[2px] items-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]" data-name="↪ Additional metadata">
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

function ButtonLabel() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Button label">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-center text-nowrap text-white tracking-[-0.084px]">
        <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Run parsing</p>
      </div>
    </div>
  );
}

function TechnicalLabelButtonStandard() {
  return (
    <div className="bg-[#18191f] box-border content-stretch flex gap-[6px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[4px] shrink-0" data-name="🛠️ Technical label button (standard)">
      <ButtonLabel />
    </div>
  );
}

function Component3() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow h-full items-center justify-end min-h-px min-w-px relative shrink-0" data-name="- 𝗟𝗢𝗖𝗔𝗟 𝗔𝗖𝗧𝗜𝗢𝗡𝗦 -">
      <AdditionalMetadata1 />
      <TechnicalLabelButtonStandard />
    </div>
  );
}

function LocalActionsGlobalActions() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Local actions + global actions">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="box-border content-stretch flex gap-[4px] items-center justify-end pl-0 pr-[4px] py-0 relative size-full">
          <Component3 />
        </div>
      </div>
    </div>
  );
}

function Topbar() {
  return (
    <div className="basis-0 bg-white grow h-[48px] min-h-px min-w-px relative rounded-tl-[8px] rounded-tr-[8px] shrink-0" data-name="🌻 Topbar">
      <div aria-hidden="true" className="absolute border-[#e3e4eb] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-tl-[8px] rounded-tr-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] h-[48px] items-center px-[8px] py-0 relative w-full">
          <SubappIconBreadcrumb />
          <Filler1 />
          <LocalActionsGlobalActions />
        </div>
      </div>
    </div>
  );
}

function ContextTopbar() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="🩷 Context topbar">
      <Topbar />
    </div>
  );
}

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

function Search() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Search">
          <path clipRule="evenodd" d={svgPaths.p241c1b00} fill="var(--fill-0, black)" fillOpacity="0.55" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Component4() {
  return (
    <div className="box-border content-stretch flex items-center pl-[6px] pr-0 py-0 relative shrink-0" data-name="⬅️ 𝗟𝗘𝗔𝗗𝗜𝗡𝗚 𝗖𝗢𝗡𝗧𝗘𝗡𝗧">
      <Search />
    </div>
  );
}

function Text() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex items-center justify-center pl-0 pr-[6px] py-0 relative w-full">
          <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(0,0,0,0.55)] text-nowrap tracking-[-0.084px]">
            <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">Search mapping</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Component5() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="📄 𝗖𝗢𝗡𝗧𝗘𝗡𝗧 (𝘂𝘀𝗲 𝘃𝗮𝗿𝗶𝗮𝗯𝗹𝗲𝘀)">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pl-[6px] pr-0 py-0 relative w-full">
          <Text />
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-white content-stretch flex h-[28px] items-center relative rounded-[4px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Component4 />
      <Component5 />
    </div>
  );
}

function Input1() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="🔹 Input">
      <Input />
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

function TechnicalIconButtonStandard() {
  return (
    <div className="bg-[#585b6b] box-border content-stretch flex h-[28px] items-center justify-center px-[6px] py-0 relative rounded-[4px] shrink-0" data-name="🛠️ Technical icon button (standard)">
      <Filter />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="🔹 Button">
      <TechnicalIconButtonStandard />
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Frame">
      <div className="size-full">
        <div className="box-border content-stretch flex gap-[8px] items-start px-[10px] py-0 relative w-full">
          <Input1 />
          <Button />
        </div>
      </div>
    </div>
  );
}

function Search1() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[268px]" data-name="Search">
      <Frame1 />
    </div>
  );
}

function CaretButton() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="Caret button" />;
}

function SquareFilled() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquareFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquareFilled">
          <path clipRule="evenodd" d={svgPaths.p17634200} fill="var(--fill-0, #A5C8FF)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <SquareFilled />
    </div>
  );
}

function Content() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Content ↹ [𝙎𝙀𝙏 𝙏𝙊 𝙃𝙐𝙂]">
      <Icon />
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">PY-116</p>
      </div>
    </div>
  );
}

function LeadingContent() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Leading content">
      <Content />
    </div>
  );
}

function ExpandedButtonLeadingContent() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Expanded button + leading content">
      <CaretButton />
      <LeadingContent />
    </div>
  );
}

function LeadingContent1() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="⬅️ Leading content">
      <ExpandedButtonLeadingContent />
    </div>
  );
}

function TreeViewItem() {
  return (
    <div className="basis-0 grow h-[28px] min-h-px min-w-px relative shrink-0" data-name="Tree view item">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] h-[28px] items-center pl-[4px] pr-[8px] py-0 relative w-full">
          <LeadingContent1 />
        </div>
      </div>
    </div>
  );
}

function Component6() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="🚣 𝗥𝗢𝗪 𝟮">
      <TreeViewItem />
    </div>
  );
}

function CaretButton1() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="Caret button" />;
}

function SquareFilled1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquareFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquareFilled">
          <path clipRule="evenodd" d={svgPaths.p17634200} fill="var(--fill-0, #A5C8FF)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <SquareFilled1 />
    </div>
  );
}

function Content1() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Content ↹ [𝙎𝙀𝙏 𝙏𝙊 𝙃𝙐𝙂]">
      <Icon1 />
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">FT088</p>
      </div>
    </div>
  );
}

function LeadingContent2() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Leading content">
      <Content1 />
    </div>
  );
}

function ExpandedButtonLeadingContent1() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Expanded button + leading content">
      <CaretButton1 />
      <LeadingContent2 />
    </div>
  );
}

function LeadingContent3() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="⬅️ Leading content">
      <ExpandedButtonLeadingContent1 />
    </div>
  );
}

function TreeViewItem1() {
  return (
    <div className="basis-0 grow h-[28px] min-h-px min-w-px relative shrink-0" data-name="Tree view item">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] h-[28px] items-center pl-[4px] pr-[8px] py-0 relative w-full">
          <LeadingContent3 />
        </div>
      </div>
    </div>
  );
}

function Component7() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="🚣 𝗥𝗢𝗪 𝟯">
      <TreeViewItem1 />
    </div>
  );
}

function CaretButton2() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="Caret button" />;
}

function SquareFilled2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquareFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquareFilled">
          <path clipRule="evenodd" d={svgPaths.p17634200} fill="var(--fill-0, #FDB5A5)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <SquareFilled2 />
    </div>
  );
}

function Content2() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Content ↹ [𝙎𝙀𝙏 𝙏𝙊 𝙃𝙐𝙂]">
      <Icon2 />
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">FO3463</p>
      </div>
    </div>
  );
}

function LeadingContent4() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Leading content">
      <Content2 />
    </div>
  );
}

function ExpandedButtonLeadingContent2() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Expanded button + leading content">
      <CaretButton2 />
      <LeadingContent4 />
    </div>
  );
}

function LeadingContent5() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="⬅️ Leading content">
      <ExpandedButtonLeadingContent2 />
    </div>
  );
}

function TreeViewItem2() {
  return (
    <div className="basis-0 grow h-[28px] min-h-px min-w-px relative shrink-0" data-name="Tree view item">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] h-[28px] items-center pl-[4px] pr-[8px] py-0 relative w-full">
          <LeadingContent5 />
        </div>
      </div>
    </div>
  );
}

function Component8() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="🚣 𝗥𝗢𝗪 𝟰">
      <TreeViewItem2 />
    </div>
  );
}

function CaretButton3() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="Caret button" />;
}

function SquareFilled3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquareFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquareFilled">
          <path clipRule="evenodd" d={svgPaths.p17634200} fill="var(--fill-0, #FDB5A5)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <SquareFilled3 />
    </div>
  );
}

function Content3() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Content ↹ [𝙎𝙀𝙏 𝙏𝙊 𝙃𝙐𝙂]">
      <Icon3 />
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">FE3464</p>
      </div>
    </div>
  );
}

function LeadingContent6() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Leading content">
      <Content3 />
    </div>
  );
}

function ExpandedButtonLeadingContent3() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Expanded button + leading content">
      <CaretButton3 />
      <LeadingContent6 />
    </div>
  );
}

function LeadingContent7() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="⬅️ Leading content">
      <ExpandedButtonLeadingContent3 />
    </div>
  );
}

function TreeViewItem3() {
  return (
    <div className="basis-0 grow h-[28px] min-h-px min-w-px relative shrink-0" data-name="Tree view item">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] h-[28px] items-center pl-[4px] pr-[8px] py-0 relative w-full">
          <LeadingContent7 />
        </div>
      </div>
    </div>
  );
}

function Component9() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="🚣 𝗥𝗢𝗪 𝟱">
      <TreeViewItem3 />
    </div>
  );
}

function CaretButton4() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="Caret button" />;
}

function SquareFilled4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquareFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquareFilled">
          <path clipRule="evenodd" d={svgPaths.p17634200} fill="var(--fill-0, #A5C8FF)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <SquareFilled4 />
    </div>
  );
}

function Content4() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Content ↹ [𝙎𝙀𝙏 𝙏𝙊 𝙃𝙐𝙂]">
      <Icon4 />
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">PI2647</p>
      </div>
    </div>
  );
}

function LeadingContent8() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Leading content">
      <Content4 />
    </div>
  );
}

function ExpandedButtonLeadingContent4() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Expanded button + leading content">
      <CaretButton4 />
      <LeadingContent8 />
    </div>
  );
}

function LeadingContent9() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="⬅️ Leading content">
      <ExpandedButtonLeadingContent4 />
    </div>
  );
}

function TreeViewItem4() {
  return (
    <div className="basis-0 grow h-[28px] min-h-px min-w-px relative shrink-0" data-name="Tree view item">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] h-[28px] items-center pl-[4px] pr-[8px] py-0 relative w-full">
          <LeadingContent9 />
        </div>
      </div>
    </div>
  );
}

function TreeViewRowDefault() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name=".tree_view_row_default">
      <TreeViewItem4 />
    </div>
  );
}

function CaretButton5() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="Caret button" />;
}

function SquareFilled5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquareFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquareFilled">
          <path clipRule="evenodd" d={svgPaths.p17634200} fill="var(--fill-0, #FDB5A5)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon5() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <SquareFilled5 />
    </div>
  );
}

function Content5() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Content ↹ [𝙎𝙀𝙏 𝙏𝙊 𝙃𝙐𝙂]">
      <Icon5 />
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">FE3464</p>
      </div>
    </div>
  );
}

function LeadingContent10() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Leading content">
      <Content5 />
    </div>
  );
}

function ExpandedButtonLeadingContent5() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Expanded button + leading content">
      <CaretButton5 />
      <LeadingContent10 />
    </div>
  );
}

function LeadingContent11() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="⬅️ Leading content">
      <ExpandedButtonLeadingContent5 />
    </div>
  );
}

function TreeViewItem5() {
  return (
    <div className="basis-0 grow h-[28px] min-h-px min-w-px relative shrink-0" data-name="Tree view item">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] h-[28px] items-center pl-[4px] pr-[8px] py-0 relative w-full">
          <LeadingContent11 />
        </div>
      </div>
    </div>
  );
}

function Component10() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="🚣 𝗥𝗢𝗪 𝟳">
      <TreeViewItem5 />
    </div>
  );
}

function CaretButton6() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="Caret button" />;
}

function SquareFilled6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquareFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquareFilled">
          <path clipRule="evenodd" d={svgPaths.p17634200} fill="var(--fill-0, #FDB5A5)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon6() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <SquareFilled6 />
    </div>
  );
}

function Content6() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Content ↹ [𝙎𝙀𝙏 𝙏𝙊 𝙃𝙐𝙂]">
      <Icon6 />
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">FO3463</p>
      </div>
    </div>
  );
}

function LeadingContent12() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Leading content">
      <Content6 />
    </div>
  );
}

function ExpandedButtonLeadingContent6() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Expanded button + leading content">
      <CaretButton6 />
      <LeadingContent12 />
    </div>
  );
}

function LeadingContent13() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="⬅️ Leading content">
      <ExpandedButtonLeadingContent6 />
    </div>
  );
}

function TreeViewItem6() {
  return (
    <div className="basis-0 grow h-[28px] min-h-px min-w-px relative shrink-0" data-name="Tree view item">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] h-[28px] items-center pl-[4px] pr-[8px] py-0 relative w-full">
          <LeadingContent13 />
        </div>
      </div>
    </div>
  );
}

function Component11() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="🚣 𝗥𝗢𝗪 𝟴">
      <TreeViewItem6 />
    </div>
  );
}

function CaretButton7() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="Caret button" />;
}

function SquareFilled7() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquareFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquareFilled">
          <path clipRule="evenodd" d={svgPaths.p17634200} fill="var(--fill-0, #A5C8FF)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon7() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <SquareFilled7 />
    </div>
  );
}

function Content7() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Content ↹ [𝙎𝙀𝙏 𝙏𝙊 𝙃𝙐𝙂]">
      <Icon7 />
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">PY-117</p>
      </div>
    </div>
  );
}

function LeadingContent14() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Leading content">
      <Content7 />
    </div>
  );
}

function ExpandedButtonLeadingContent7() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Expanded button + leading content">
      <CaretButton7 />
      <LeadingContent14 />
    </div>
  );
}

function LeadingContent15() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="⬅️ Leading content">
      <ExpandedButtonLeadingContent7 />
    </div>
  );
}

function TreeViewItem7() {
  return (
    <div className="basis-0 grow h-[28px] min-h-px min-w-px relative shrink-0" data-name="Tree view item">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] h-[28px] items-center pl-[4px] pr-[8px] py-0 relative w-full">
          <LeadingContent15 />
        </div>
      </div>
    </div>
  );
}

function Component12() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="🚣 𝗥𝗢𝗪 𝟵">
      <TreeViewItem7 />
    </div>
  );
}

function CaretButton8() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="Caret button" />;
}

function SquareFilled8() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquareFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquareFilled">
          <path clipRule="evenodd" d={svgPaths.p17634200} fill="var(--fill-0, #FDB5A5)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon8() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <SquareFilled8 />
    </div>
  );
}

function Content8() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Content ↹ [𝙎𝙀𝙏 𝙏𝙊 𝙃𝙐𝙂]">
      <Icon8 />
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">FE1164</p>
      </div>
    </div>
  );
}

function LeadingContent16() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Leading content">
      <Content8 />
    </div>
  );
}

function ExpandedButtonLeadingContent8() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Expanded button + leading content">
      <CaretButton8 />
      <LeadingContent16 />
    </div>
  );
}

function LeadingContent17() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="⬅️ Leading content">
      <ExpandedButtonLeadingContent8 />
    </div>
  );
}

function TreeViewItem8() {
  return (
    <div className="basis-0 grow h-[28px] min-h-px min-w-px relative shrink-0" data-name="Tree view item">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] h-[28px] items-center pl-[4px] pr-[8px] py-0 relative w-full">
          <LeadingContent17 />
        </div>
      </div>
    </div>
  );
}

function Component13() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="🚣 𝗥𝗢𝗪 𝟭𝟬">
      <TreeViewItem8 />
    </div>
  );
}

function CaretButton9() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="Caret button" />;
}

function SquareFilled9() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquareFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquareFilled">
          <path clipRule="evenodd" d={svgPaths.p17634200} fill="var(--fill-0, #FDB5A5)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon9() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <SquareFilled9 />
    </div>
  );
}

function Content9() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Content ↹ [𝙎𝙀𝙏 𝙏𝙊 𝙃𝙐𝙂]">
      <Icon9 />
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">JA-2536</p>
      </div>
    </div>
  );
}

function LeadingContent18() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Leading content">
      <Content9 />
    </div>
  );
}

function ExpandedButtonLeadingContent9() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Expanded button + leading content">
      <CaretButton9 />
      <LeadingContent18 />
    </div>
  );
}

function LeadingContent19() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="⬅️ Leading content">
      <ExpandedButtonLeadingContent9 />
    </div>
  );
}

function TreeViewItem9() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Tree view item">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] items-center pl-[4px] pr-[8px] py-0 relative size-full">
          <LeadingContent19 />
        </div>
      </div>
    </div>
  );
}

function Component14() {
  return (
    <div className="content-stretch flex h-[28px] items-center relative shrink-0 w-full" data-name="🚣 𝗥𝗢𝗪 𝟭𝟭">
      <TreeViewItem9 />
    </div>
  );
}

function CaretButton10() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="Caret button" />;
}

function SquareFilled10() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquareFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquareFilled">
          <path clipRule="evenodd" d={svgPaths.p17634200} fill="var(--fill-0, #A5C8FF)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon10() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <SquareFilled10 />
    </div>
  );
}

function Content10() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Content ↹ [𝙎𝙀𝙏 𝙏𝙊 𝙃𝙐𝙂]">
      <Icon10 />
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">FT088</p>
      </div>
    </div>
  );
}

function LeadingContent20() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Leading content">
      <Content10 />
    </div>
  );
}

function ExpandedButtonLeadingContent10() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Expanded button + leading content">
      <CaretButton10 />
      <LeadingContent20 />
    </div>
  );
}

function LeadingContent21() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="⬅️ Leading content">
      <ExpandedButtonLeadingContent10 />
    </div>
  );
}

function TreeViewItem10() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Tree view item">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] items-center pl-[4px] pr-[8px] py-0 relative size-full">
          <LeadingContent21 />
        </div>
      </div>
    </div>
  );
}

function Component15() {
  return (
    <div className="content-stretch flex h-[28px] items-center relative shrink-0 w-full" data-name="🚣 𝗥𝗢𝗪 𝟭𝟮">
      <TreeViewItem10 />
    </div>
  );
}

function CaretButton11() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="Caret button" />;
}

function SquareFilled11() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquareFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquareFilled">
          <path clipRule="evenodd" d={svgPaths.p17634200} fill="var(--fill-0, #FDB5A5)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon11() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <SquareFilled11 />
    </div>
  );
}

function Content11() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Content ↹ [𝙎𝙀𝙏 𝙏𝙊 𝙃𝙐𝙂]">
      <Icon11 />
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">PY3464</p>
      </div>
    </div>
  );
}

function LeadingContent22() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Leading content">
      <Content11 />
    </div>
  );
}

function ExpandedButtonLeadingContent11() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Expanded button + leading content">
      <CaretButton11 />
      <LeadingContent22 />
    </div>
  );
}

function LeadingContent23() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="⬅️ Leading content">
      <ExpandedButtonLeadingContent11 />
    </div>
  );
}

function TreeViewItem11() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Tree view item">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] items-center pl-[4px] pr-[8px] py-0 relative size-full">
          <LeadingContent23 />
        </div>
      </div>
    </div>
  );
}

function Component16() {
  return (
    <div className="content-stretch flex h-[28px] items-center relative shrink-0 w-full" data-name="🚣 𝗥𝗢𝗪 𝟭𝟯">
      <TreeViewItem11 />
    </div>
  );
}

function CaretButton12() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="Caret button" />;
}

function SquareFilled12() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquareFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquareFilled">
          <path clipRule="evenodd" d={svgPaths.p17634200} fill="var(--fill-0, #FDB5A5)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon12() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <SquareFilled12 />
    </div>
  );
}

function Content12() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Content ↹ [𝙎𝙀𝙏 𝙏𝙊 𝙃𝙐𝙂]">
      <Icon12 />
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">FO3463</p>
      </div>
    </div>
  );
}

function LeadingContent24() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Leading content">
      <Content12 />
    </div>
  );
}

function ExpandedButtonLeadingContent12() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Expanded button + leading content">
      <CaretButton12 />
      <LeadingContent24 />
    </div>
  );
}

function LeadingContent25() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="⬅️ Leading content">
      <ExpandedButtonLeadingContent12 />
    </div>
  );
}

function TreeViewItem12() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Tree view item">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] items-center pl-[4px] pr-[8px] py-0 relative size-full">
          <LeadingContent25 />
        </div>
      </div>
    </div>
  );
}

function Component17() {
  return (
    <div className="content-stretch flex h-[28px] items-center relative shrink-0 w-full" data-name="🚣 𝗥𝗢𝗪 𝟭𝟰">
      <TreeViewItem12 />
    </div>
  );
}

function CaretButton13() {
  return <div className="content-stretch flex gap-[8px] items-center shrink-0" data-name="Caret button" />;
}

function SquareFilled13() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquareFilled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquareFilled">
          <path clipRule="evenodd" d={svgPaths.p17634200} fill="var(--fill-0, #A5C8FF)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon13() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <SquareFilled13 />
    </div>
  );
}

function Content13() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Content ↹ [𝙎𝙀𝙏 𝙏𝙊 𝙃𝙐𝙂]">
      <Icon13 />
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">FT088</p>
      </div>
    </div>
  );
}

function LeadingContent26() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Leading content">
      <Content13 />
    </div>
  );
}

function ExpandedButtonLeadingContent13() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Expanded button + leading content">
      <CaretButton13 />
      <LeadingContent26 />
    </div>
  );
}

function LeadingContent27() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center min-h-px min-w-px relative shrink-0" data-name="⬅️ Leading content">
      <ExpandedButtonLeadingContent13 />
    </div>
  );
}

function TreeViewItem13() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Tree view item">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] items-center pl-[4px] pr-[8px] py-0 relative size-full">
          <LeadingContent27 />
        </div>
      </div>
    </div>
  );
}

function Component18() {
  return (
    <div className="content-stretch flex h-[28px] items-center relative shrink-0 w-full" data-name="🚣 𝗥𝗢𝗪 𝟭𝟱">
      <TreeViewItem13 />
    </div>
  );
}

function TreeView() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="⏳ Tree view">
      <Component6 />
      <Component7 />
      <Component8 />
      <Component9 />
      <TreeViewRowDefault />
      <Component10 />
      <Component11 />
      <Component12 />
      <Component13 />
      <Component14 />
      <Component15 />
      <Component16 />
      <Component17 />
      <Component18 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[272px]">
      <TreeView />
    </div>
  );
}

function MappingPanel() {
  return (
    <div className="bg-white h-full relative shrink-0 w-[272px]" data-name="Mapping panel">
      <div className="box-border content-stretch flex flex-col gap-[16px] h-full items-start overflow-clip pb-[24px] pt-0 px-0 relative rounded-[inherit] w-[272px]">
        <ToolTab />
        <Search1 />
        <Frame11 />
      </div>
      <div aria-hidden="true" className="absolute border-[0px_1px_0px_0px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Icon14() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[25px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 16">
        <g id="Icon">
          <path d={svgPaths.p2422fa80} fill="var(--fill-0, #8E8E91)" id="Polygon" />
        </g>
      </svg>
    </div>
  );
}

function Icons7() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative w-[23px]" data-name=".🛠️ Icons">
      <Icon14 />
    </div>
  );
}

function Icon15() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[25px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 16">
        <g id="Icon">
          <path d={svgPaths.p2422fa80} fill="var(--fill-0, #8E8E91)" id="Polygon" />
        </g>
      </svg>
    </div>
  );
}

function Icons8() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon15 />
    </div>
  );
}

function DiagramIcons() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center p-[2px] relative w-[23px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons8 />
        </div>
      </div>
    </div>
  );
}

function Icon16() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[25px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 16">
        <g id="Icon">
          <path d={svgPaths.p2422fa80} fill="var(--fill-0, #8E8E91)" id="Polygon" />
        </g>
      </svg>
    </div>
  );
}

function Icons9() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon16 />
    </div>
  );
}

function DiagramIcons1() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[507px] p-[2px] top-[9px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons9 />
        </div>
      </div>
    </div>
  );
}

function Arrows() {
  return (
    <div className="absolute h-[748px] left-[312px] top-[89px] w-[719px]" data-name="Arrows">
      <div className="absolute flex items-center justify-center left-[140px] top-[46px] w-[23px]">
        <div className="flex-none scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[155px] top-[11px] w-[23px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[219px] top-[381px] w-[23px]">
        <div className="flex-none scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[604px] top-[381px] w-[23px]">
        <div className="flex-none scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[139px] top-[475px] w-[23px]">
        <div className="flex-none scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[508px] top-[475px] w-[23px]">
        <div className="flex-none scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[49px] top-[605px] w-[23px]">
        <div className="flex-none scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[420px] top-[681px] w-[23px]">
        <div className="flex-none scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[360px] top-[732px] w-[23px]">
        <div className="flex-none scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[325px] top-[433px] w-[23px]">
        <div className="flex-none scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[683px] top-[433px] w-[23px]">
        <div className="flex-none scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[338px] top-[433px] w-[23px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[439px] top-[380px] w-[23px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[68px] top-[380px] w-[23px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[696px] top-[433px] w-[23px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[63px] top-[605px] w-[23px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[433px] top-[681px] w-[23px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[153px] top-[475px] w-[23px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[522px] top-[475px] w-[23px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-0 top-[598px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "23", "--transform-inner-height": "16" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[369px] top-[653px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "23", "--transform-inner-height": "16" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[66px] top-[466px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "23", "--transform-inner-height": "16" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[435px] top-[466px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "23", "--transform-inner-height": "16" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[149px] top-[370px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "23", "--transform-inner-height": "16" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[518px] top-[370px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "23", "--transform-inner-height": "16" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[229px] top-[466px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "23", "--transform-inner-height": "16" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[368px] top-[-3px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "23", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] scale-y-[-100%]">
          <DiagramIcons />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[614px] top-[466px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "23", "--transform-inner-height": "16" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[149px] top-[627px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "23", "--transform-inner-height": "16" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[518px] top-[817px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "23", "--transform-inner-height": "16" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[509px] top-[46px] w-[23px]">
        <div className="flex-none scale-y-[-100%]">
          <Icons7 />
        </div>
      </div>
      <DiagramIcons1 />
    </div>
  );
}

function Lines() {
  return (
    <div className="absolute h-[976px] left-[237px] top-0 w-[778px]" data-name="Lines">
      <div className="absolute bottom-0 left-[-7.2%] right-[-6.94%] top-0">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 888 976">
          <g id="Lines">
            <path d="M395 0.000244141L395 89.0002" id="Editable line" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M830 0.000244141L830 447" id="Editable line_2" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M288 108L288 172" id="Editable line_3" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M408 108H430" id="Editable line_4" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M444 108H521" id="Editable line_5" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M535 108H544" id="Editable line_6" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M657 109L657 172" id="Editable line_7" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M395 127L395 404" id="Editable line_8" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M729 157L729 243" id="Editable line_9" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M289 158H361" id="Editable line_10" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M360 158L360 243" id="Editable line_11" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M656 158H729" id="Editable line_12" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M288 199L288 244" id="Editable line_13" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M657 199L657 244" id="Editable line_14" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M288 215H304" id="Editable line_15" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M656 215H674" id="Editable line_16" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d={svgPaths.p2e896ec0} id="Editable line_17" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d={svgPaths.p1964d640} id="Editable line_18" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M163 257H269" id="Editable line_19" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M532 257H637" id="Editable line_20" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M657 268L657 311" id="Editable line_21" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M360 269L360 358" id="Editable line_22" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M729 269L729 358" id="Editable line_23" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M288 270L288 311" id="Editable line_24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M712 295L712 309" id="Editable line_25" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M713 296H720" id="Editable line_26" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M288 302H304" id="Editable line_27" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M656 302H674" id="Editable line_28" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M701 302H713" id="Editable line_29" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M713 308H720" id="Editable line_30" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M288 338L288 382" id="Editable line_31" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M657 338L657 381" id="Editable line_32" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M289 358H361" id="Editable line_33" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M657 358H730" id="Editable line_34" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M253 388H275" id="Editable line_35" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M300 388H322" id="Editable line_36" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M623 388H645" id="Editable line_37" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M669 388H693" id="Editable line_38" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M266 430H287" id="Editable line_39" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M635 430H656" id="Editable line_40" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M396 431L396 449" id="Editable line_41" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M675 447L675 477" id="Editable line_42" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M305 448H310" id="Editable line_43" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M306 448L306 477" id="Editable line_44" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M337 448H357" id="Editable line_45" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M383 448H397" id="Editable line_46" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M674 448H691" id="Editable line_47" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M718 448H752" id="Editable line_48" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M778 448H793" id="Editable line_49" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M820 448H831" id="Editable line_50" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M382 463L382 483" id="Editable line_51" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M777 463L777 483" id="Editable line_52" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M205 478L205 513" id="Editable line_53" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M259 478H313" id="Editable line_54" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M368 478L368 513" id="Editable line_55" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M574 478L574 513" id="Editable line_56" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M629 478H698" id="Editable line_57" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M753 479L753 513" id="Editable line_58" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M383 482H476" id="Editable line_59" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M778 482H834" id="Editable line_60" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M475 483L475 545" id="Editable line_61" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M833 483L833 545" id="Editable line_62" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M217 519H233" id="Editable line_63" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M339 519H355" id="Editable line_64" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M586 519H605" id="Editable line_65" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M723 519H741" id="Editable line_66" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M206 572H233" id="Editable line_67" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M346 572H369" id="Editable line_68" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M575 572H602" id="Editable line_69" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M724 572H752" id="Editable line_70" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M288 573L288 651" id="Editable line_71" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M657 573L657 699" id="Editable line_72" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M227 609H251" id="Editable line_73" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M278 609H287" id="Editable line_74" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M246 610L246 619" id="Editable line_75" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d={svgPaths.p37e66cc0} id="Editable line_76" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M598 638H620" id="Editable line_77" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M647 638H656" id="Editable line_78" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M615 639L615 649" id="Editable line_79" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d={svgPaths.p16060700} id="Editable line_80" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M163 668H197" id="Editable line_81" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M211 668H243" id="Editable line_82" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M270 668H287" id="Editable line_83" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M198 674L198 717" id="Editable line_84" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M533 722H568" id="Editable line_85" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M582 722H605" id="Editable line_86" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M632 722H656" id="Editable line_87" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M569 729L569 793" id="Editable line_88" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M57 734H288" id="Editable line_89" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M139 745L139 812" id="Editable line_90" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M139 840L139 914" id="Editable line_91" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M56 924H657" id="Editable line_92" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M139 936L139 976" id="Editable line_93" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M288 715L288 660" id="Line" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M657 905L657 708" id="Line_2" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M852 530L888 530" id="Line_3" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M588 778L624 778" id="Line_4" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M217 702L231 702" id="Line_5" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M306 572L319 572" id="Line_6" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M676 572L697 572" id="Line_7" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M307 108L322 108" id="Line_8" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M139 723L139 710" id="Line_9" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M508 829L508 765" id="Line_10" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M205 527L205 554" id="Line_11" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M574 526L574 554" id="Line_12" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M368 527L368 554" id="Line_13" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M753 527L753 554" id="Line_14" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M288 396L288 458" id="Line_15" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M657 394L657 458" id="Line_16" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M509 66.9998L509 87.9998" id="Line_17" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M779 530L814 530" id="Line_18" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M515 778L550 778" id="Line_19" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M160 702L179 702" id="Line_20" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M259 572L269 572" id="Line_21" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M629 572L639 572" id="Line_22" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M67 829L490 829" id="Line_23" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M724 478L735 478" id="Line_24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M245 143L270 143" id="Line_25" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M614 143L639 143" id="Line_26" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M630 108L639 108" id="Line_27" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M494 530L530 530" id="Line_28" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M421 530L456 530" id="Line_29" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M154 388L201 388" id="Line_30" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M4.57764e-05 256L112 256" id="Line_31" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M4.57764e-05 596L64 596" id="Line_32" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M413 650L462 650" id="Line_33" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M488 596L509 596" id="Line_34" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M412 257L481 257" id="Line_35" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M546 388L571 388" id="Line_36" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M94 542L140 542" id="Line_37" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M1.00005 257L1 597" id="Line_38" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M67 569L67 597" id="Line_39" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M461 623L461 649" id="Line_40" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M508 597L508 695" id="Line_41" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M413 257L413 472" id="Line_42" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M413 494L413 651" id="Line_43" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M139 545L139 641" id="Line_44" stroke="var(--stroke-0, #8E8E91)" strokeDasharray="4 4" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="h-[29px] relative w-[90px]" data-name="Group">
      <div className="absolute inset-[-3.45%_-1.11%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 92 31">
          <g id="Group">
            <path d={svgPaths.p34d0e5c0} fill="var(--fill-0, #8E8E91)" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
            <path d={svgPaths.p2b0ac080} fill="var(--fill-0, #8E8E91)" id="Vector_2" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
            <path d={svgPaths.p17e07080} fill="var(--fill-0, white)" id="Vector_3" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Icons10() {
  return (
    <div className="content-stretch flex items-center relative" data-name=".🛠️ Icons">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Group />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-1/2 top-[calc(50%-8.5px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">H 1 1/2</p>
        </div>
      </div>
    </div>
  );
}

function DiagramIcons2() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[499px] p-[2px] top-[91px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons10 />
        </div>
      </div>
    </div>
  );
}

function Bottom() {
  return (
    <div className="relative self-stretch shrink-0 w-[8px]" data-name="Bottom">
      <div className="absolute flex items-center justify-center left-[calc(50%-0.5px)] top-[25px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Bottom1() {
  return (
    <div className="h-[16px] mb-[-6px] relative shrink-0 w-full" data-name="Bottom">
      <div className="absolute flex items-center justify-center left-1/2 top-[-2px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">FO</p>
        </div>
      </div>
    </div>
  );
}

function Icon17() {
  return (
    <div className="h-[28px] mb-[-6px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute h-[14px] left-px top-px w-[24px]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-4.17%]" style={{ "--stroke-0": "rgba(142, 142, 145, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 16">
            <path d="M1 1L25 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[12px] items-center justify-center left-[13px] top-[8px] w-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="h-[12px] relative w-0" data-name="Vector">
            <div className="absolute bottom-0 left-[-1px] right-[-1px] top-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 12">
                <path d="M1 12V0" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[8.5px] items-center justify-center left-1/2 top-[19.5px] translate-x-[-50%] w-[16px]">
        <div className="flex-none scale-y-[-100%]">
          <div className="h-[8.5px] relative w-[16px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 9">
                <path d={svgPaths.p1c453980} id="Ellipse" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[6px] pt-0 px-0 relative shrink-0 w-[26px]" data-name="Frame">
      <Bottom1 />
      <Icon17 />
    </div>
  );
}

function Icons11() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Bottom />
      <Frame2 />
    </div>
  );
}

function DiagramIcons3() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center p-[2px] relative" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons11 />
        </div>
      </div>
    </div>
  );
}

function Icon18() {
  return (
    <div className="h-[16px] mb-[-2px] relative shrink-0 w-[26px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 16">
        <g id="Icon">
          <circle cx="7" cy="7" fill="var(--fill-0, #8E8E91)" id="Ellipse" r="7" transform="matrix(1 0 0 -1 6 15)" />
          <path d="M1 1V15L13 8L1 1Z" fill="var(--fill-0, #8E8E91)" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
          <path d="M25 1V15L13 8L25 1Z" fill="var(--fill-0, #8E8E91)" id="Vector_2" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top() {
  return (
    <div className="h-[20px] mb-[-2px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons12() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[2px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon18 />
      <Top />
    </div>
  );
}

function DiagramIcons4() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center p-[2px] relative" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons12 />
        </div>
      </div>
    </div>
  );
}

function Icon19() {
  return (
    <div className="h-[16px] mb-[-10px] relative shrink-0 w-full" data-name="Icon">
      <div className="absolute h-[14px] left-px top-px w-[25px]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-4%]" style={{ "--fill-0": "rgba(142, 142, 145, 1)", "--fill-1": "rgba(255, 255, 255, 1)", "--stroke-0": "rgba(142, 142, 145, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
            <g id="Vector">
              <path d={svgPaths.pa08d100} fill="var(--fill-0, #8E8E91)" />
              <path d="M1 1L26 15V1L1 15V1Z" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="box-border content-stretch flex flex-col items-center mb-[-4px] pb-[10px] pt-0 px-0 relative shrink-0 w-[27px]" data-name="Frame">
      <Icon19 />
    </div>
  );
}

function Top1() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons13() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Frame3 />
      <Top1 />
    </div>
  );
}

function DiagramIcons5() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[492px] p-[2px] top-[452px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons13 />
        </div>
      </div>
    </div>
  );
}

function Icon20() {
  return (
    <div className="h-[16px] mb-[-10px] relative shrink-0 w-full" data-name="Icon">
      <div className="absolute h-[14px] left-px top-px w-[25px]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-4%]" style={{ "--fill-0": "rgba(142, 142, 145, 1)", "--fill-1": "rgba(255, 255, 255, 1)", "--stroke-0": "rgba(142, 142, 145, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
            <g id="Vector">
              <path d={svgPaths.pa08d100} fill="var(--fill-0, #8E8E91)" />
              <path d="M1 1L26 15V1L1 15V1Z" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="box-border content-stretch flex flex-col items-center mb-[-4px] pb-[10px] pt-0 px-0 relative shrink-0 w-[27px]" data-name="Frame">
      <Icon20 />
    </div>
  );
}

function Top2() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons14() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Frame4 />
      <Top2 />
    </div>
  );
}

function DiagramIcons6() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center p-[2px] relative" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons14 />
        </div>
      </div>
    </div>
  );
}

function Icon21() {
  return (
    <div className="h-[16px] mb-[-10px] relative shrink-0 w-full" data-name="Icon">
      <div className="absolute h-[14px] left-px top-px w-[25px]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-4%]" style={{ "--fill-0": "rgba(142, 142, 145, 1)", "--fill-1": "rgba(255, 255, 255, 1)", "--stroke-0": "rgba(142, 142, 145, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
            <g id="Vector">
              <path d={svgPaths.pa08d100} fill="var(--fill-0, #8E8E91)" />
              <path d="M1 1L26 15V1L1 15V1Z" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="box-border content-stretch flex flex-col items-center mb-[-4px] pb-[10px] pt-0 px-0 relative shrink-0 w-[27px]" data-name="Frame">
      <Icon21 />
    </div>
  );
}

function Top3() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons15() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Frame5 />
      <Top3 />
    </div>
  );
}

function DiagramIcons7() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[876px] p-[2px] top-[452px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons15 />
        </div>
      </div>
    </div>
  );
}

function Bottom2() {
  return (
    <div className="h-[20px] mb-[-10px] relative shrink-0 w-full" data-name="Bottom">
      <div className="absolute flex items-center justify-center left-1/2 top-[-4px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">D</p>
        </div>
      </div>
    </div>
  );
}

function Icon22() {
  return (
    <div className="h-[16px] mb-[-10px] relative shrink-0 w-full" data-name="Icon">
      <div className="absolute h-[14px] left-px top-px w-[25px]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-4%]" style={{ "--fill-0": "rgba(142, 142, 145, 1)", "--fill-1": "rgba(255, 255, 255, 1)", "--stroke-0": "rgba(142, 142, 145, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
            <g id="Vector">
              <path d={svgPaths.pa08d100} fill="var(--fill-0, #8E8E91)" />
              <path d="M1 1L26 15V1L1 15V1Z" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="box-border content-stretch flex flex-col items-center mb-[-4px] pb-[10px] pt-0 px-0 relative shrink-0 w-[27px]" data-name="Frame">
      <Bottom2 />
      <Icon22 />
    </div>
  );
}

function Top4() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Top">
      <div className="absolute flex items-center justify-center left-1/2 top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">3/4</p>
        </div>
      </div>
    </div>
  );
}

function Icons16() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Frame6 />
      <Top4 />
    </div>
  );
}

function DiagramIcons8() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[853px] p-[2px] top-[276px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons16 />
        </div>
      </div>
    </div>
  );
}

function Bottom3() {
  return (
    <div className="h-[20px] mb-[-10px] relative shrink-0 w-full" data-name="Bottom">
      <div className="absolute flex items-center justify-center left-1/2 top-[-4px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">D</p>
        </div>
      </div>
    </div>
  );
}

function Icon23() {
  return (
    <div className="h-[16px] mb-[-10px] relative shrink-0 w-full" data-name="Icon">
      <div className="absolute h-[14px] left-px top-px w-[25px]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-4%]" style={{ "--fill-0": "rgba(142, 142, 145, 1)", "--fill-1": "rgba(255, 255, 255, 1)", "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
            <g id="Vector">
              <path d={svgPaths.pa08d100} fill="var(--fill-0, #8E8E91)" />
              <path d="M1 1L26 15V1L1 15V1Z" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="box-border content-stretch flex flex-col items-center mb-[-4px] pb-[10px] pt-0 px-0 relative shrink-0 w-[27px]" data-name="Frame">
      <Bottom3 />
      <Icon23 />
    </div>
  );
}

function Top5() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Top">
      <div className="absolute flex items-center justify-center left-1/2 top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">3/4</p>
        </div>
      </div>
    </div>
  );
}

function Icons17() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Frame7 />
      <Top5 />
    </div>
  );
}

function DiagramIcons9() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[483px] p-[2px] top-[276px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons17 />
        </div>
      </div>
    </div>
  );
}

function Bottom4() {
  return (
    <div className="h-[20px] mb-[-10px] relative shrink-0 w-full" data-name="Bottom">
      <div className="absolute flex items-center justify-center left-1/2 top-[-4px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">D</p>
        </div>
      </div>
    </div>
  );
}

function Icon24() {
  return (
    <div className="h-[16px] mb-[-10px] relative shrink-0 w-full" data-name="Icon">
      <div className="absolute h-[14px] left-px top-px w-[25px]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-4%]" style={{ "--fill-0": "rgba(142, 142, 145, 1)", "--fill-1": "rgba(255, 255, 255, 1)", "--stroke-0": "rgba(142, 142, 145, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
            <g id="Vector">
              <path d={svgPaths.pa08d100} fill="var(--fill-0, #8E8E91)" />
              <path d="M1 1L26 15V1L1 15V1Z" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="box-border content-stretch flex flex-col items-center mb-[-4px] pb-[10px] pt-0 px-0 relative shrink-0 w-[27px]" data-name="Frame">
      <Bottom4 />
      <Icon24 />
    </div>
  );
}

function Top6() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Top">
      <div className="absolute flex items-center justify-center left-1/2 top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">3/4</p>
        </div>
      </div>
    </div>
  );
}

function Icons18() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Frame8 />
      <Top6 />
    </div>
  );
}

function DiagramIcons10() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[853px] p-[2px] top-[189px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons18 />
        </div>
      </div>
    </div>
  );
}

function Bottom5() {
  return (
    <div className="h-[20px] mb-[-10px] relative shrink-0 w-full" data-name="Bottom">
      <div className="absolute flex items-center justify-center left-1/2 top-[-4px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">D</p>
        </div>
      </div>
    </div>
  );
}

function Icon25() {
  return (
    <div className="h-[16px] mb-[-10px] relative shrink-0 w-full" data-name="Icon">
      <div className="absolute h-[14px] left-px top-px w-[25px]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-4%]" style={{ "--fill-0": "rgba(142, 142, 145, 1)", "--fill-1": "rgba(255, 255, 255, 1)", "--stroke-0": "rgba(142, 142, 145, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
            <g id="Vector">
              <path d={svgPaths.pa08d100} fill="var(--fill-0, #8E8E91)" />
              <path d="M1 1L26 15V1L1 15V1Z" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="box-border content-stretch flex flex-col items-center mb-[-4px] pb-[10px] pt-0 px-0 relative shrink-0 w-[27px]" data-name="Frame">
      <Bottom5 />
      <Icon25 />
    </div>
  );
}

function Top7() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Top">
      <div className="absolute flex items-center justify-center left-1/2 top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">3/4</p>
        </div>
      </div>
    </div>
  );
}

function Icons19() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Frame9 />
      <Top7 />
    </div>
  );
}

function DiagramIcons11() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[483px] p-[2px] top-[189px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons19 />
        </div>
      </div>
    </div>
  );
}

function Icon26() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[33px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 16">
        <g clipPath="url(#clip0_69_46520)" id="Icon">
          <rect height="6" id="Rectangle" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" transform="matrix(1 0 0 -1 0 10)" width="6" x="1" y="-1" />
          <path d="M7 1V15L20 8L7 1Z" fill="var(--fill-0, #8E8E91)" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
          <path d="M32 1V15L20 8L32 1Z" fill="var(--fill-0, #8E8E91)" id="Vector_2" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_69_46520">
            <rect fill="white" height="16" width="33" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Top8() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+1px)] top-[2px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons20() {
  return (
    <div className="box-border content-stretch flex flex-col items-end pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon26 />
      <Top8 />
    </div>
  );
}

function DiagramIcons12() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[412px] p-[2px] top-[404px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons20 />
        </div>
      </div>
    </div>
  );
}

function Icon27() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[33px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 16">
        <g clipPath="url(#clip0_69_46528)" id="Icon">
          <rect height="6" id="Rectangle" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" transform="matrix(1 0 0 -1 0 10)" width="6" x="1" y="-1" />
          <path d="M7 1V15L20 8L7 1Z" fill="var(--fill-0, #8E8E91)" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
          <path d="M32 1V15L20 8L32 1Z" fill="var(--fill-0, #8E8E91)" id="Vector_2" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_69_46528">
            <rect fill="white" height="16" width="33" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Top9() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+1px)] top-[2px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons21() {
  return (
    <div className="box-border content-stretch flex flex-col items-end pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon27 />
      <Top9 />
    </div>
  );
}

function DiagramIcons13() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[781px] p-[2px] top-[404px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons21 />
        </div>
      </div>
    </div>
  );
}

function Icon28() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top10() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons22() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon28 />
      <Top10 />
    </div>
  );
}

function DiagramIcons14() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[411px] p-[2px] top-[452px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons22 />
        </div>
      </div>
    </div>
  );
}

function Icon29() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top11() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons23() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon29 />
      <Top11 />
    </div>
  );
}

function DiagramIcons15() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[781px] p-[2px] top-[452px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons23 />
        </div>
      </div>
    </div>
  );
}

function Icon30() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top12() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons24() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon30 />
      <Top12 />
    </div>
  );
}

function DiagramIcons16() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[411px] p-[2px] top-[546px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons24 />
        </div>
      </div>
    </div>
  );
}

function Icon31() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top13() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons25() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon31 />
      <Top13 />
    </div>
  );
}

function DiagramIcons17() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[498px] p-[2px] top-[546px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons25 />
        </div>
      </div>
    </div>
  );
}

function Icon32() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top14() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons26() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon32 />
      <Top14 />
    </div>
  );
}

function DiagramIcons18() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[430px] p-[2px] top-[583px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons26 />
        </div>
      </div>
    </div>
  );
}

function Icon33() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top15() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons27() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon33 />
      <Top15 />
    </div>
  );
}

function DiagramIcons19() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[422px] p-[2px] top-[642px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons27 />
        </div>
      </div>
    </div>
  );
}

function Icon34() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top16() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons28() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon34 />
      <Top16 />
    </div>
  );
}

function DiagramIcons20() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[784px] p-[2px] top-[696px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons28 />
        </div>
      </div>
    </div>
  );
}

function Icon35() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top17() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons29() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon35 />
      <Top17 />
    </div>
  );
}

function DiagramIcons21() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[799px] p-[2px] top-[612px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons29 />
        </div>
      </div>
    </div>
  );
}

function Icon36() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top18() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons30() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon36 />
      <Top18 />
    </div>
  );
}

function DiagramIcons22() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[781px] p-[2px] top-[546px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons30 />
        </div>
      </div>
    </div>
  );
}

function Icon37() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top19() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons31() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon37 />
      <Top19 />
    </div>
  );
}

function DiagramIcons23() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[876px] p-[2px] top-[546px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons31 />
        </div>
      </div>
    </div>
  );
}

function Icon38() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top20() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-1/2 top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">3/4</p>
        </div>
      </div>
    </div>
  );
}

function Icons32() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon38 />
      <Top20 />
    </div>
  );
}

function DiagramIcons24() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[489px] p-[2px] top-[422px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons32 />
        </div>
      </div>
    </div>
  );
}

function Icon39() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top21() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-1/2 top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">3/4</p>
        </div>
      </div>
    </div>
  );
}

function Icons33() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon39 />
      <Top21 />
    </div>
  );
}

function DiagramIcons25() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[870px] p-[2px] top-[422px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons33 />
        </div>
      </div>
    </div>
  );
}

function Icon40() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top22() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-1/2 top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">3/4</p>
        </div>
      </div>
    </div>
  );
}

function Icons34() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon40 />
      <Top22 />
    </div>
  );
}

function DiagramIcons26() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[972px] p-[2px] top-[422px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons34 />
        </div>
      </div>
    </div>
  );
}

function Icon41() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top23() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1</p>
        </div>
      </div>
    </div>
  );
}

function Icons35() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon41 />
      <Top23 />
    </div>
  );
}

function DiagramIcons27() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center p-[2px] relative" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons35 />
        </div>
      </div>
    </div>
  );
}

function Icon42() {
  return (
    <div className="h-[16px] mb-[-4px] relative shrink-0 w-[27px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 16">
        <g id="Icon">
          <path d="M1 1L26 15V1L1 15V1Z" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top24() {
  return (
    <div className="h-[20px] mb-[-4px] relative shrink-0 w-full" data-name="Top">
      <div className="absolute flex items-center justify-center left-1/2 top-[calc(50%-8px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">3/4</p>
        </div>
      </div>
    </div>
  );
}

function Icons36() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[4px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon42 />
      <Top24 />
    </div>
  );
}

function DiagramIcons28() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center p-[2px] relative" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons36 />
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="h-[29px] relative w-[90px]" data-name="Group">
      <div className="absolute inset-[-3.45%_-1.11%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 92 31">
          <g id="Group">
            <path d={svgPaths.p34d0e5c0} fill="var(--fill-0, #8E8E91)" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
            <path d={svgPaths.p2b0ac080} fill="var(--fill-0, #8E8E91)" id="Vector_2" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
            <path d={svgPaths.p17e07080} fill="var(--fill-0, white)" id="Vector_3" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Icons37() {
  return (
    <div className="content-stretch flex items-center relative" data-name=".🛠️ Icons">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Group1 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-1/2 top-[calc(50%-8.5px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">H 1 1/2</p>
        </div>
      </div>
    </div>
  );
}

function DiagramIcons29() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[721px] p-[2px] top-[91px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons37 />
        </div>
      </div>
    </div>
  );
}

function Icon43() {
  return (
    <div className="h-[22px] mb-[-3px] relative shrink-0 w-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 22">
        <g id="Icon">
          <path d={svgPaths.p35d63780} id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top25() {
  return (
    <div className="h-[20px] mb-[-3px] relative shrink-0 w-[32px]" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">2x1</p>
        </div>
      </div>
    </div>
  );
}

function Icons38() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-center pb-[3px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon43 />
      <Top25 />
    </div>
  );
}

function DiagramIcons30() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[600px] p-[2px] top-[78px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons38 />
        </div>
      </div>
    </div>
  );
}

function Icon44() {
  return (
    <div className="h-[22px] mb-[-3px] relative shrink-0 w-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 22">
        <g id="Icon">
          <path d={svgPaths.p35d63780} id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top26() {
  return (
    <div className="h-[20px] mb-[-3px] relative shrink-0 w-[32px]" data-name="Top">
      <div className="absolute flex items-center justify-center left-1/2 top-[2px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1x3/8</p>
        </div>
      </div>
    </div>
  );
}

function Icons39() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-center pb-[3px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon44 />
      <Top26 />
    </div>
  );
}

function DiagramIcons31() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[367px] p-[2px] top-[638px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons39 />
        </div>
      </div>
    </div>
  );
}

function Icon45() {
  return (
    <div className="h-[22px] mb-[-3px] relative shrink-0 w-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 22">
        <g id="Icon">
          <path d={svgPaths.p35d63780} id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top27() {
  return (
    <div className="h-[20px] mb-[-3px] relative shrink-0 w-[32px]" data-name="Top">
      <div className="absolute flex items-center justify-center left-1/2 top-[2px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">1x3/8</p>
        </div>
      </div>
    </div>
  );
}

function Icons40() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-center pb-[3px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon45 />
      <Top27 />
    </div>
  );
}

function DiagramIcons32() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[738px] p-[2px] top-[692px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons40 />
        </div>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[calc(50%-24px)] mt-[7px] place-items-start relative" data-name="Text">
      <div className="[grid-area:1_/_1] flex items-center justify-center ml-[24.5px] mt-[20px] relative translate-x-[-50%] w-[34.152px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[34.152px]">FI</p>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex items-center justify-center ml-[24.5px] mt-0 relative translate-x-[-50%] w-[49px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[49px]">088</p>
        </div>
      </div>
    </div>
  );
}

function Lines1() {
  return (
    <div className="[grid-area:1_/_1] ml-0 mt-0 relative size-[50px]" data-name="Lines">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
        <g id="Lines">
          <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" transform="matrix(1 0 0 -1 0 50)" />
          <rect fill="var(--fill-0, #8E8E91)" height="48.5" id="Rectangle" stroke="var(--stroke-0, #8E8E91)" strokeWidth="0.5" transform="matrix(-4.37114e-08 -1 -1 4.37114e-08 49.5 25.5)" width="1.5" x="-0.25" y="-0.25" />
          <rect height="48" id="Rectangle_2" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" transform="matrix(1 0 0 -1 0 48)" width="48" x="1" y="-1" />
        </g>
      </svg>
    </div>
  );
}

function Group2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Group">
      <Text1 />
      <Lines1 />
    </div>
  );
}

function Icons41() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative" data-name=".🛠️ Icons">
      <Group2 />
    </div>
  );
}

function DiagramIcons33() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[281px] p-[2px] top-[361px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons41 />
        </div>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[calc(50%-24px)] mt-[7px] place-items-start relative" data-name="Text">
      <div className="[grid-area:1_/_1] flex items-center justify-center ml-[24.5px] mt-[20px] relative translate-x-[-50%] w-[34.152px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[34.152px]">FI</p>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex items-center justify-center ml-[24.5px] mt-0 relative translate-x-[-50%] w-[49px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[49px]">089</p>
        </div>
      </div>
    </div>
  );
}

function Lines2() {
  return (
    <div className="[grid-area:1_/_1] ml-0 mt-0 relative size-[50px]" data-name="Lines">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
        <g id="Lines">
          <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" transform="matrix(1 0 0 -1 0 50)" />
          <rect fill="var(--fill-0, #8E8E91)" height="48.5" id="Rectangle" stroke="var(--stroke-0, #8E8E91)" strokeWidth="0.5" transform="matrix(-4.37114e-08 -1 -1 4.37114e-08 49.5 25.5)" width="1.5" x="-0.25" y="-0.25" />
          <rect height="48" id="Rectangle_2" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" transform="matrix(1 0 0 -1 0 48)" width="48" x="1" y="-1" />
        </g>
      </svg>
    </div>
  );
}

function Group3() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Group">
      <Text2 />
      <Lines2 />
    </div>
  );
}

function Icons42() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative" data-name=".🛠️ Icons">
      <Group3 />
    </div>
  );
}

function DiagramIcons34() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[673px] p-[2px] top-[361px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons42 />
        </div>
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[calc(50%-24px)] mt-[7px] place-items-start relative" data-name="Text">
      <div className="[grid-area:1_/_1] flex items-center justify-center ml-[24.5px] mt-[20px] relative translate-x-[-50%] w-[34.152px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[34.152px]">PC</p>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex items-center justify-center ml-[24.5px] mt-0 relative translate-x-[-50%] w-[49px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[49px]">116</p>
        </div>
      </div>
    </div>
  );
}

function Lines3() {
  return (
    <div className="[grid-area:1_/_1] ml-0 mt-0 relative size-[50px]" data-name="Lines">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
        <g id="Lines">
          <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" transform="matrix(1 0 0 -1 0 50)" />
          <rect fill="var(--fill-0, #8E8E91)" height="48.5" id="Rectangle" stroke="var(--stroke-0, #8E8E91)" strokeWidth="0.5" transform="matrix(-4.37114e-08 -1 -1 4.37114e-08 49.5 25.5)" width="1.5" x="-0.25" y="-0.25" />
          <rect height="48" id="Rectangle_2" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" transform="matrix(1 0 0 -1 0 48)" width="48" x="1" y="-1" />
        </g>
      </svg>
    </div>
  );
}

function Group4() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Group">
      <Text3 />
      <Lines3 />
    </div>
  );
}

function Icons43() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative" data-name=".🛠️ Icons">
      <Group4 />
    </div>
  );
}

function DiagramIcons35() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[221px] p-[2px] top-[515px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons43 />
        </div>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[calc(50%-24px)] mt-[7px] place-items-start relative" data-name="Text">
      <div className="[grid-area:1_/_1] flex items-center justify-center ml-[24.5px] mt-[20px] relative translate-x-[-50%] w-[34.152px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[34.152px]">PC</p>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex items-center justify-center ml-[24.5px] mt-0 relative translate-x-[-50%] w-[49px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[49px]">117</p>
        </div>
      </div>
    </div>
  );
}

function Lines4() {
  return (
    <div className="[grid-area:1_/_1] ml-0 mt-0 relative size-[50px]" data-name="Lines">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
        <g id="Lines">
          <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" transform="matrix(1 0 0 -1 0 50)" />
          <rect fill="var(--fill-0, #8E8E91)" height="48.5" id="Rectangle" stroke="var(--stroke-0, #8E8E91)" strokeWidth="0.5" transform="matrix(-4.37114e-08 -1 -1 4.37114e-08 49.5 25.5)" width="1.5" x="-0.25" y="-0.25" />
          <rect height="48" id="Rectangle_2" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" transform="matrix(1 0 0 -1 0 48)" width="48" x="1" y="-1" />
        </g>
      </svg>
    </div>
  );
}

function Group5() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Group">
      <Text4 />
      <Lines4 />
    </div>
  );
}

function Icons44() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative" data-name=".🛠️ Icons">
      <Group5 />
    </div>
  );
}

function DiagramIcons36() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[615px] p-[2px] top-[569px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons44 />
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">FT</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">088</p>
        </div>
      </div>
    </div>
  );
}

function Icon46() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame10 />
    </div>
  );
}

function Right() {
  return (
    <div className="h-[53px] relative shrink-0 w-[5px]" data-name="Right">
      <div className="absolute flex items-center justify-center left-[calc(50%-6px)] top-[40px] translate-x-[-50%] w-[21px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[21px]">TS</p>
        </div>
      </div>
    </div>
  );
}

function Icons45() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon46 />
      <Right />
    </div>
  );
}

function DiagramIcons37() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[382px] p-[2px] top-[357px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons45 />
        </div>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">FT</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">089</p>
        </div>
      </div>
    </div>
  );
}

function Icon47() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame12 />
    </div>
  );
}

function Right1() {
  return (
    <div className="h-[53px] relative shrink-0 w-[5px]" data-name="Right">
      <div className="absolute flex items-center justify-center left-[calc(50%-6px)] top-[40px] translate-x-[-50%] w-[21px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[21px]">TS</p>
        </div>
      </div>
    </div>
  );
}

function Icons46() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon47 />
      <Right1 />
    </div>
  );
}

function DiagramIcons38() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[752px] p-[2px] top-[357px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons46 />
        </div>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">PT</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">116</p>
        </div>
      </div>
    </div>
  );
}

function Icon48() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame13 />
    </div>
  );
}

function Right2() {
  return (
    <div className="h-[53px] relative shrink-0 w-[5px]" data-name="Right">
      <div className="absolute flex items-center justify-center left-[calc(50%-6px)] top-[40px] translate-x-[-50%] w-[21px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[21px]">TS</p>
        </div>
      </div>
    </div>
  );
}

function Icons47() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon48 />
      <Right2 />
    </div>
  );
}

function DiagramIcons39() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[292px] p-[2px] top-[638px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons47 />
        </div>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">PT</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">117</p>
        </div>
      </div>
    </div>
  );
}

function Icon49() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame14 />
    </div>
  );
}

function Right3() {
  return (
    <div className="h-[53px] relative shrink-0 w-[5px]" data-name="Right">
      <div className="absolute flex items-center justify-center left-[calc(50%-6px)] top-[40px] translate-x-[-50%] w-[21px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[21px]">TS</p>
        </div>
      </div>
    </div>
  );
}

function Icons48() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon49 />
      <Right3 />
    </div>
  );
}

function DiagramIcons40() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[662px] p-[2px] top-[692px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons48 />
        </div>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">PY</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">116</p>
        </div>
      </div>
    </div>
  );
}

function Icon50() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame15 />
    </div>
  );
}

function Icons49() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon50 />
    </div>
  );
}

function DiagramIcons41() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[293px] p-[2px] top-[229px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons49 />
        </div>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">PV</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">116</p>
        </div>
      </div>
    </div>
  );
}

function Icon51() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame16 />
    </div>
  );
}

function Icons50() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon51 />
    </div>
  );
}

function DiagramIcons42() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[394px] p-[2px] top-[175px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons50 />
        </div>
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">PV</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">117</p>
        </div>
      </div>
    </div>
  );
}

function Icon52() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame17 />
    </div>
  );
}

function Icons51() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon52 />
    </div>
  );
}

function DiagramIcons43() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[763px] p-[2px] top-[175px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons51 />
        </div>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">FE</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">088</p>
        </div>
      </div>
    </div>
  );
}

function Icon53() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame18 />
    </div>
  );
}

function Icons52() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon53 />
    </div>
  );
}

function DiagramIcons44() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[501px] p-[2px] top-[361px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons52 />
        </div>
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">PI</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">2647</p>
        </div>
      </div>
    </div>
  );
}

function Icon54() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame19 />
    </div>
  );
}

function Icons53() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon54 />
    </div>
  );
}

function DiagramIcons45() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[357px] p-[2px] top-[581px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons53 />
        </div>
      </div>
    </div>
  );
}

function Frame20() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">PI</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">2653</p>
        </div>
      </div>
    </div>
  );
}

function Icon55() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame20 />
    </div>
  );
}

function Icons54() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon55 />
    </div>
  );
}

function DiagramIcons46() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[728px] p-[2px] top-[611px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons54 />
        </div>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">FO</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">3463</p>
        </div>
      </div>
    </div>
  );
}

function Icon56() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame21 />
    </div>
  );
}

function Icons55() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon56 />
    </div>
  );
}

function DiagramIcons47() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[413px] p-[2px] top-[492px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons55 />
        </div>
      </div>
    </div>
  );
}

function Frame22() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">FE</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">3464</p>
        </div>
      </div>
    </div>
  );
}

function Icon57() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame22 />
    </div>
  );
}

function Icons56() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon57 />
    </div>
  );
}

function DiagramIcons48() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[468px] p-[2px] top-[492px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons56 />
        </div>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">FO</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">3472</p>
        </div>
      </div>
    </div>
  );
}

function Icon58() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame23 />
    </div>
  );
}

function Icons57() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon58 />
    </div>
  );
}

function DiagramIcons49() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[782px] p-[2px] top-[492px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons57 />
        </div>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">FO</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">3473</p>
        </div>
      </div>
    </div>
  );
}

function Icon59() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame24 />
    </div>
  );
}

function Icons58() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon59 />
    </div>
  );
}

function DiagramIcons50() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[853px] p-[2px] top-[492px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons58 />
        </div>
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">FE</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">089</p>
        </div>
      </div>
    </div>
  );
}

function Icon60() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame25 />
    </div>
  );
}

function Icons59() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon60 />
    </div>
  );
}

function DiagramIcons51() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[871px] p-[2px] top-[360px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons59 />
        </div>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="absolute left-[7px] overflow-clip size-[36px] top-[7px]" data-name="Frame">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[18px] translate-x-[-50%] w-[25px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[25px]">PY</p>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%] w-[39px]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center tracking-[-0.039px] w-[39px]">117</p>
        </div>
      </div>
    </div>
  );
}

function Icon61() {
  return (
    <div className="overflow-clip relative shrink-0 size-[50px]" data-name="Icon">
      <div className="absolute flex items-center justify-center left-0 size-[50px] top-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[50px]" data-name="Ellipse">
            <div className="absolute inset-0" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
                <circle cx="25" cy="25" id="Ellipse" r="24" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame26 />
    </div>
  );
}

function Icons60() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <Icon61 />
    </div>
  );
}

function DiagramIcons52() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[662px] p-[2px] top-[229px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons60 />
        </div>
      </div>
    </div>
  );
}

function Icons61() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative" data-name=".🛠️ Icons">
      <div className="absolute flex items-center justify-center right-[12.5px] top-[4px] translate-x-[50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">ST</p>
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[26px]" data-name="Rectangle">
            <div aria-hidden="true" className="absolute border-2 border-[#8e8e91] border-solid inset-0 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}

function DiagramIcons53() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[931px] p-[2px] top-[433px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons61 />
        </div>
      </div>
    </div>
  );
}

function Icons62() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative" data-name=".🛠️ Icons">
      <div className="absolute flex items-center justify-center right-[12.5px] top-[4px] translate-x-[50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">ST</p>
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="relative size-[26px]" data-name="Rectangle">
            <div aria-hidden="true" className="absolute border-2 border-[#8e8e91] border-solid inset-0 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}

function DiagramIcons54() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[536px] p-[2px] top-[433px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons62 />
        </div>
      </div>
    </div>
  );
}

function Icon62() {
  return (
    <div className="h-[22px] mb-[-3px] relative shrink-0 w-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 22">
        <g id="Icon">
          <path d={svgPaths.p26b08800} id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Top28() {
  return (
    <div className="h-[20px] mb-[-3px] relative shrink-0 w-[32px]" data-name="Top">
      <div className="absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[2px] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">2x1</p>
        </div>
      </div>
    </div>
  );
}

function Icons63() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-center pb-[3px] pt-0 px-0 relative" data-name=".🛠️ Icons">
      <Icon62 />
      <Top28 />
    </div>
  );
}

function DiagramIcons55() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[691px] p-[2px] top-[78px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons63 />
        </div>
      </div>
    </div>
  );
}

function Group6() {
  return (
    <div className="h-[29px] relative w-[90px]" data-name="Group">
      <div className="absolute inset-[-3.45%_-1.11%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 92 31">
          <g id="Group">
            <path d={svgPaths.p34d0e5c0} fill="var(--fill-0, #8E8E91)" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
            <path d={svgPaths.p2b0ac080} fill="var(--fill-0, #8E8E91)" id="Vector_2" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
            <path d={svgPaths.p17e07080} fill="var(--fill-0, white)" id="Vector_3" stroke="var(--stroke-0, #8E8E91)" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Icons64() {
  return (
    <div className="content-stretch flex items-center relative" data-name=".🛠️ Icons">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Group6 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-1/2 top-[calc(50%-8.5px)] translate-x-[-50%]">
        <div className="flex-none scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">H 1 1/2</p>
        </div>
      </div>
    </div>
  );
}

function DiagramIcons56() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center p-[2px] relative" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons64 />
        </div>
      </div>
    </div>
  );
}

function Lines5() {
  return (
    <div className="h-[38px] overflow-clip relative w-[193px]" data-name="Lines">
      <div className="absolute h-[38px] left-0 top-0 w-[193px]" data-name="Vector">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)", "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 193 38">
            <path d={svgPaths.p10116080} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[122px] top-[2px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "34", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[34px]" data-name="Line">
            <div className="absolute bottom-[-1px] left-0 right-0 top-[-1px]" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 2">
                <path d="M0 1H34" id="Line" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[71px] not-italic text-[#8e8e91] text-[13px] text-center text-nowrap top-[16px] tracking-[-0.039px] translate-x-[-50%] whitespace-pre">MF _10</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[147px] not-italic text-[#8e8e91] text-[13px] text-center text-nowrap top-[10px] tracking-[-0.039px] translate-x-[-50%] whitespace-pre">M</p>
    </div>
  );
}

function Icons65() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Lines5 />
        </div>
      </div>
    </div>
  );
}

function DiagramIcons57() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[55px] p-[2px] top-[808px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons65 />
        </div>
      </div>
    </div>
  );
}

function Lines6() {
  return (
    <div className="h-[38px] overflow-clip relative w-[193px]" data-name="Lines">
      <div className="absolute flex h-[38px] items-center justify-center left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] w-[193px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[38px] relative w-[193px]" data-name="Vector">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)", "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 193 38">
                <path d={svgPaths.p7377200} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[72px] top-[2px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "34", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[34px]" data-name="Line">
            <div className="absolute bottom-[-1px] left-0 right-0 top-[-1px]" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 2">
                <path d="M0 1H34" id="Line" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-[22px] flex items-center justify-center left-[122px] translate-x-[-50%] translate-y-[100%]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">MF _10</p>
        </div>
      </div>
      <div className="absolute bottom-[28px] flex items-center justify-center left-[45.5px] translate-x-[-50%] translate-y-[100%]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">R</p>
        </div>
      </div>
    </div>
  );
}

function Icons66() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg]">
          <Lines6 />
        </div>
      </div>
    </div>
  );
}

function DiagramIcons58() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[55px] p-[2px] top-[713px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons66 />
        </div>
      </div>
    </div>
  );
}

function Lines7() {
  return (
    <div className="h-[38px] overflow-clip relative w-[193px]" data-name="Lines">
      <div className="absolute flex h-[38px] items-center justify-center left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] w-[193px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[38px] relative w-[193px]" data-name="Vector">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)", "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 193 38">
                <path d={svgPaths.p7377200} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[72px] top-[2px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "34", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[34px]" data-name="Line">
            <div className="absolute bottom-[-1px] left-0 right-0 top-[-1px]" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 2">
                <path d="M0 1H34" id="Line" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-[22px] flex items-center justify-center left-[122px] translate-x-[-50%] translate-y-[100%]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">MF _10</p>
        </div>
      </div>
      <div className="absolute bottom-[28px] flex items-center justify-center left-[46px] translate-x-[-50%] translate-y-[100%]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">N</p>
        </div>
      </div>
    </div>
  );
}

function Icons67() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg]">
          <Lines7 />
        </div>
      </div>
    </div>
  );
}

function DiagramIcons59() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[55px] p-[2px] top-[903px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons67 />
        </div>
      </div>
    </div>
  );
}

function Lines8() {
  return (
    <div className="h-[48px] relative w-[60.759px]" data-name="Lines">
      <div className="absolute h-[48px] left-0 top-0 w-[54px]" data-name="Vector">
        <div className="absolute inset-[-2.08%_-2.12%]" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 57 50">
            <path d={svgPaths.p3fb4fb20} id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-0 top-[24px] w-[54px]" data-name="Line">
        <div className="absolute bottom-[-1px] left-0 right-0 top-[-1px]" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 54 2">
            <path d="M0 1H54" id="Line" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[7.5%_-4.94%_55%_16.06%] leading-[18px] not-italic text-[#8e8e91] text-[13px] text-nowrap tracking-[-0.039px] whitespace-pre">JA-2536</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[49.89%_36.73%_12.61%_23.77%] leading-[18px] not-italic text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">11-1</p>
    </div>
  );
}

function Icons68() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Lines8 />
        </div>
      </div>
    </div>
  );
}

function DiagramIcons60() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[493px] p-[2px] top-[606px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons68 />
        </div>
      </div>
    </div>
  );
}

function Lines9() {
  return (
    <div className="h-[48px] relative w-[60.759px]" data-name="Lines">
      <div className="absolute h-[48px] left-0 top-0 w-[54px]" data-name="Vector">
        <div className="absolute inset-[-2.08%_-2.12%]" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 57 50">
            <path d={svgPaths.p3fb4fb20} id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-0 top-[24px] w-[54px]" data-name="Line">
        <div className="absolute bottom-[-1px] left-0 right-0 top-[-1px]" style={{ "--stroke-0": "rgba(142, 142, 145, 1)", "--stroke-1": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 54 2">
            <path d="M0 1H54" id="Line" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[7.5%_-4.94%_55%_16.06%] leading-[18px] not-italic text-[#8e8e91] text-[13px] text-nowrap tracking-[-0.039px] whitespace-pre">JA-2536</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[49.89%_35.08%_12.61%_22.13%] leading-[18px] not-italic text-[#8e8e91] text-[13px] text-center text-nowrap tracking-[-0.039px] whitespace-pre">11-2</p>
    </div>
  );
}

function Icons69() {
  return (
    <div className="content-stretch flex items-start relative" data-name=".🛠️ Icons">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Lines9 />
        </div>
      </div>
    </div>
  );
}

function DiagramIcons61() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[884px] p-[2px] top-[635px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons69 />
        </div>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="h-[14px] relative shrink-0 w-[28px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 14">
        <g id="Frame">
          <path d={svgPaths.p2e5f6700} id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M1 1H27" id="Vector_2" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M1 13H27" id="Vector_3" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Icons70() {
  return (
    <div className="content-stretch flex flex-col items-start relative" data-name=".🛠️ Icons">
      <Frame27 />
    </div>
  );
}

function DiagramIcons62() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[370px] p-[2px] top-[511px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons70 />
        </div>
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="h-[14px] relative shrink-0 w-[28px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 14">
        <g id="Frame">
          <path d={svgPaths.p2e5f6700} id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M1 1H27" id="Vector_2" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M1 13H27" id="Vector_3" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Icons71() {
  return (
    <div className="content-stretch flex flex-col items-start relative" data-name=".🛠️ Icons">
      <Frame28 />
    </div>
  );
}

function DiagramIcons63() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[533px] p-[2px] top-[511px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons71 />
        </div>
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="h-[14px] relative shrink-0 w-[28px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 14">
        <g id="Frame">
          <path d={svgPaths.p2e5f6700} id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M1 1H27" id="Vector_2" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M1 13H27" id="Vector_3" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Icons72() {
  return (
    <div className="content-stretch flex flex-col items-start relative" data-name=".🛠️ Icons">
      <Frame29 />
    </div>
  );
}

function DiagramIcons64() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[739px] p-[2px] top-[510px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons72 />
        </div>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="h-[14px] relative shrink-0 w-[28px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 14">
        <g id="Frame">
          <path d={svgPaths.p2e5f6700} id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M1 1H27" id="Vector_2" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M1 13H27" id="Vector_3" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Icons73() {
  return (
    <div className="content-stretch flex flex-col items-start relative" data-name=".🛠️ Icons">
      <Frame30 />
    </div>
  );
}

function DiagramIcons65() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[918px] p-[2px] top-[510px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons73 />
        </div>
      </div>
    </div>
  );
}

function Frame31() {
  return (
    <div className="h-[14px] relative shrink-0 w-[28px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 14">
        <g id="Frame">
          <path d={svgPaths.p2e5f6700} id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M1 1H27" id="Vector_2" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M1 13H27" id="Vector_3" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Icons74() {
  return (
    <div className="content-stretch flex flex-col items-start relative" data-name=".🛠️ Icons">
      <Frame31 />
    </div>
  );
}

function DiagramIcons66() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[822px] p-[2px] top-[379px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons74 />
        </div>
      </div>
    </div>
  );
}

function Frame32() {
  return (
    <div className="h-[14px] relative shrink-0 w-[28px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 14">
        <g id="Frame">
          <path d={svgPaths.p2e5f6700} id="Vector" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M1 1H27" id="Vector_2" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M1 13H27" id="Vector_3" stroke="var(--stroke-0, #8E8E91)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Icons75() {
  return (
    <div className="content-stretch flex flex-col items-start relative" data-name=".🛠️ Icons">
      <Frame32 />
    </div>
  );
}

function DiagramIcons67() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[453px] p-[2px] top-[380px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons75 />
        </div>
      </div>
    </div>
  );
}

function Icons76() {
  return (
    <div className="h-[7px] relative w-[20px]" data-name=".🛠️ Icons">
      <div className="absolute bottom-[-14.29%] left-0 right-0 top-[-14.29%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 9">
          <g id=".ð ï¸ Icons">
            <path d="M0 1H20" id="Line" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M0 8H20" id="Line_2" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function DiagramIcons68() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[826px] p-[2px] top-[698px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons76 />
        </div>
      </div>
    </div>
  );
}

function Icons77() {
  return (
    <div className="h-[7px] relative w-[20px]" data-name=".🛠️ Icons">
      <div className="absolute bottom-[-14.29%] left-0 right-0 top-[-14.29%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 9">
          <g id=".ð ï¸ Icons">
            <path d="M0 1H20" id="Line" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
            <path d="M0 8H20" id="Line_2" stroke="var(--stroke-0, #8E8E91)" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function DiagramIcons69() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center left-[457px] p-[2px] top-[650px]" data-name="🩷 Diagram Icons">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <Icons77 />
        </div>
      </div>
    </div>
  );
}

function Components() {
  return (
    <div className="absolute contents left-[55px] top-[-23px]" data-name="Components">
      <DiagramIcons2 />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[447px] top-[242px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "38", "--transform-inner-height": "42" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          {[...Array(2).keys()].map((_, i) => (
            <DiagramIcons3 key={i} />
          ))}
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[816px] top-[242px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "38", "--transform-inner-height": "42" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[513px] top-[241px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "30", "--transform-inner-height": "38" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          {[...Array(2).keys()].map((_, i) => (
            <DiagramIcons4 key={i} />
          ))}
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[882px] top-[241px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "30", "--transform-inner-height": "38" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
      <DiagramIcons5 />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[401px] top-[617px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "31", "--transform-inner-height": "36" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          {[...Array(2).keys()].map((_, i) => (
            <DiagramIcons6 key={i} />
          ))}
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[770px] top-[647px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "31", "--transform-inner-height": "36" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
      <DiagramIcons7 />
      <DiagramIcons8 />
      <DiagramIcons9 />
      <DiagramIcons10 />
      <DiagramIcons11 />
      <DiagramIcons12 />
      <DiagramIcons13 />
      <DiagramIcons14 />
      <DiagramIcons15 />
      <DiagramIcons16 />
      <DiagramIcons17 />
      <DiagramIcons18 />
      <DiagramIcons19 />
      <DiagramIcons20 />
      <DiagramIcons21 />
      <DiagramIcons22 />
      <DiagramIcons23 />
      <DiagramIcons24 />
      <DiagramIcons25 />
      <DiagramIcons26 />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[443px] top-[170px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "31", "--transform-inner-height": "36" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          {[...Array(4).keys()].map((_, i) => (
            <DiagramIcons27 key={i} />
          ))}
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[443px] top-[309px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "31", "--transform-inner-height": "36" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[812px] top-[309px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "31", "--transform-inner-height": "36" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[812px] top-[170px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "31", "--transform-inner-height": "36" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[551px] top-[402px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "31", "--transform-inner-height": "36" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <DiagramIcons28 />
        </div>
      </div>
      <DiagramIcons29 />
      <DiagramIcons30 />
      <DiagramIcons31 />
      <DiagramIcons32 />
      <DiagramIcons33 />
      <DiagramIcons34 />
      <DiagramIcons35 />
      <DiagramIcons36 />
      <DiagramIcons37 />
      <DiagramIcons38 />
      <DiagramIcons39 />
      <DiagramIcons40 />
      <DiagramIcons41 />
      <DiagramIcons42 />
      <DiagramIcons43 />
      <DiagramIcons44 />
      <DiagramIcons45 />
      <DiagramIcons46 />
      <DiagramIcons47 />
      <DiagramIcons48 />
      <DiagramIcons49 />
      <DiagramIcons50 />
      <DiagramIcons51 />
      <DiagramIcons52 />
      <DiagramIcons53 />
      <DiagramIcons54 />
      <DiagramIcons55 />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[674px] top-[-23px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "94", "--transform-inner-height": "33" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <DiagramIcons56 />
        </div>
      </div>
      <DiagramIcons57 />
      <DiagramIcons58 />
      <DiagramIcons59 />
      <DiagramIcons60 />
      <DiagramIcons61 />
      <DiagramIcons62 />
      <DiagramIcons63 />
      <DiagramIcons64 />
      <DiagramIcons65 />
      <DiagramIcons66 />
      <DiagramIcons67 />
      <DiagramIcons68 />
      <DiagramIcons69 />
    </div>
  );
}

function NewAnnotation() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[407px] opacity-0 top-[186px] w-[27px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#e76522] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#e76522] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function NewAnnotation1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[776px] opacity-0 top-[187px] w-[27px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#e76522] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#e76522] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function NewAnnotation2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[301px] top-[241px] w-[34px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#6daaff] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#6daaff] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function NewAnnotation3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[673px] opacity-0 top-[241px] w-[34px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#6daaff] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#6daaff] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function NewAnnotation4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[39px] items-start left-[301px] top-[647px] w-[34px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#6daaff] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#6daaff] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function NewAnnotation5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[39px] items-start left-[622px] opacity-0 top-[579px] w-[34px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#6daaff] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#6daaff] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function NewAnnotation6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[394px] top-[371px] w-[27px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#6daaff] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#6daaff] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function NewAnnotation7() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[766px] opacity-0 top-[371px] w-[27px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#6daaff] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#6daaff] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function NewAnnotation8() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[481px] opacity-0 top-[505px] w-[27px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#6daaff] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#6daaff] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function NewAnnotation9() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[867px] opacity-0 top-[505px] w-[27px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#e76522] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#e76522] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function NewAnnotation10() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[429px] opacity-0 top-[505px] w-[27px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#e76522] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#e76522] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function NewAnnotation11() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[801px] opacity-0 top-[505px] w-[27px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#e76522] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#e76522] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function Annotations() {
  return (
    <div className="absolute contents left-[301px] top-[186px]" data-name="Annotations">
      <NewAnnotation />
      <NewAnnotation1 />
      <NewAnnotation2 />
      <NewAnnotation3 />
      <NewAnnotation4 />
      <NewAnnotation5 />
      <NewAnnotation6 />
      <NewAnnotation7 />
      <NewAnnotation8 />
      <NewAnnotation9 />
      <NewAnnotation10 />
      <NewAnnotation11 />
    </div>
  );
}

function NewAnnotation12() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[29px] items-start left-[88px] opacity-0 top-[726px] w-[143px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#e76522] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#e76522] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function NewAnnotation13() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[29px] items-start left-[88px] top-[820px] w-[143px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#e76522] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#e76522] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function Content14() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Content">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ZoomOut">
          <path clipRule="evenodd" d={svgPaths.p18c95f80} fill="var(--fill-0, black)" fillOpacity="0.7" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function DefaultButton() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-center justify-center relative rounded-[6px] shrink-0 w-[28px]" data-name="Default button">
      <Content14 />
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex h-[28px] items-center justify-center relative rounded-[6px] shrink-0 w-[36px]" data-name="Button 1">
      <DefaultButton />
    </div>
  );
}

function Button2() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[4px] py-[5px] relative shrink-0" data-name="Button 2">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-black text-center text-nowrap tracking-[-0.039px]">
        <p className="leading-[18px] whitespace-pre">97%</p>
      </div>
    </div>
  );
}

function Content15() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Content">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ZoomIn">
          <path clipRule="evenodd" d={svgPaths.pa7fa600} fill="var(--fill-0, black)" fillOpacity="0.7" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function DefaultButton1() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-center justify-center relative rounded-[6px] shrink-0 w-[28px]" data-name="Default button">
      <Content15 />
    </div>
  );
}

function Button3() {
  return (
    <div className="content-stretch flex h-[28px] items-center justify-center relative rounded-[6px] shrink-0 w-[36px]" data-name="Button 3">
      <DefaultButton1 />
    </div>
  );
}

function Component19() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="- 𝗦𝗘𝗖𝗧𝗜𝗢𝗡 𝟭 -">
      <Button1 />
      <Button2 />
      <Button3 />
    </div>
  );
}

function Toolbar() {
  return (
    <div className="absolute bg-white bottom-[32px] box-border content-stretch flex gap-[4px] items-center p-[4px] right-[32px] rounded-[6px] shadow-[0px_1px_16px_4px_rgba(79,82,104,0.1),0px_1px_8px_0px_rgba(79,82,104,0.08),0px_1px_2px_0px_rgba(79,82,104,0.24)]" data-name="🔹 Toolbar">
      <Component19 />
    </div>
  );
}

function Content16() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Content">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="AddLarge">
          <path clipRule="evenodd" d={svgPaths.p2f1d4100} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ToggledButton() {
  return (
    <div className="bg-[#4a67fb] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[36px]" data-name="Toggled button">
      <Content16 />
    </div>
  );
}

function Button5() {
  return (
    <div className="content-stretch flex h-[28px] items-center justify-center relative rounded-[6px] shrink-0" data-name="Button 2">
      <ToggledButton />
    </div>
  );
}

function Content17() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Content">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="GrabAlternative">
          <g id="Vector">
            <path d={svgPaths.p170a000} fill="var(--fill-0, black)" fillOpacity="0.7" />
            <path d={svgPaths.p2e848580} fill="var(--fill-0, black)" fillOpacity="0.7" />
            <path d={svgPaths.p15edbd00} fill="var(--fill-0, black)" fillOpacity="0.7" />
            <path d={svgPaths.p2999b800} fill="var(--fill-0, black)" fillOpacity="0.7" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function DefaultButton2() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-center justify-center relative rounded-[6px] shrink-0 w-[28px]" data-name="Default button">
      <Content17 />
    </div>
  );
}

function Button6() {
  return (
    <div className="content-stretch flex h-[28px] items-center justify-center relative rounded-[6px] shrink-0 w-[36px]" data-name="Button 3">
      <DefaultButton2 />
    </div>
  );
}

function Content18() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Content">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Layers">
          <path clipRule="evenodd" d={svgPaths.p1b39d000} fill="var(--fill-0, black)" fillOpacity="0.7" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function DefaultButton3() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-center justify-center relative rounded-[6px] shrink-0 w-[28px]" data-name="Default button">
      <Content18 />
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex h-[28px] items-center justify-center relative rounded-[6px] shrink-0 w-[36px]" data-name="Button 4">
      <DefaultButton3 />
    </div>
  );
}

function Default() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center justify-center relative shrink-0" data-name="- 𝗦𝗘𝗖𝗧𝗜𝗢𝗡 𝟯 - Default">
      <Button5 />
      <Button6 />
      <Button4 />
    </div>
  );
}

function Toolbar1() {
  return (
    <div className="absolute bg-white bottom-[32px] box-border content-stretch flex flex-col gap-[4px] items-start left-[32px] p-[4px] rounded-[6px] shadow-[0px_1px_16px_4px_rgba(79,82,104,0.1),0px_1px_8px_0px_rgba(79,82,104,0.08),0px_1px_2px_0px_rgba(79,82,104,0.24)]" data-name="🔹 Toolbar">
      <Default />
    </div>
  );
}

function Image() {
  return (
    <div className="basis-0 bg-white grow h-full min-h-px min-w-px overflow-clip relative shrink-0" data-name="🩷 Image">
      <Arrows />
      <Lines />
      <Components />
      <Annotations />
      <NewAnnotation12 />
      <NewAnnotation13 />
      <Toolbar />
      <Toolbar1 />
    </div>
  );
}

function Circle() {
  return (
    <div className="absolute left-[calc(50%-0.06px)] size-[18px] top-[calc(50%+7px)] translate-x-[-50%] translate-y-[-50%]" data-name="circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="circle">
          <path clipRule="evenodd" d={svgPaths.p1520db80} fill="url(#paint0_linear_69_46210)" fillRule="evenodd" id="circle_2" />
          <path clipRule="evenodd" d={svgPaths.p39954470} fill="var(--fill-0, white)" fillRule="evenodd" id="cross" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_69_46210" x1="0" x2="0" y1="0" y2="18">
            <stop stopColor="#5CD331" />
            <stop offset="1" stopColor="#078C04" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Arrow() {
  return (
    <div className="absolute h-[16px] left-[calc(50%-4.26px)] top-[calc(50%-7.5px)] translate-x-[-50%] translate-y-[-50%] w-[11.6px]" data-name="arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 16">
        <g id="arrow">
          <path clipRule="evenodd" d={svgPaths.p24cea960} fill="var(--fill-0, white)" fillRule="evenodd" id="arrow-border" />
          <path clipRule="evenodd" d={svgPaths.p26176f00} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="arrow_2" />
        </g>
      </svg>
    </div>
  );
}

function Add() {
  return (
    <div className="absolute contents left-[calc(50%-0.56px)] top-[calc(50%+0.25px)] translate-x-[-50%] translate-y-[-50%]" data-name="add">
      <Circle />
      <Arrow />
    </div>
  );
}

function Cursors() {
  return (
    <div className="absolute h-[32px] left-[1008px] top-[272px] w-[32.115px]" data-name="🧰 Cursors">
      <Add />
    </div>
  );
}

function Frame33() {
  return (
    <div className="basis-0 content-stretch flex grow items-start justify-between min-h-px min-w-px relative shrink-0 w-full" data-name="Frame">
      <MappingPanel />
      <Image />
      <Cursors />
    </div>
  );
}

function ContentArea() {
  return (
    <div className="basis-0 bg-white content-stretch flex flex-col grow items-start min-h-px min-w-px overflow-clip relative rounded-[8px] shrink-0 w-full" data-name="Content area">
      <ContextTopbar />
      <Frame33 />
    </div>
  );
}

function ContentFrame() {
  return (
    <div className="basis-0 bg-white grow h-[1024px] min-h-px min-w-px relative shrink-0" data-name="Content frame">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col h-[1024px] items-start pl-0 pr-[8px] py-[8px] relative w-full">
          <ContentArea />
        </div>
      </div>
    </div>
  );
}

export default function CreateAnnotation() {
  return (
    <div className="content-stretch flex items-center relative size-full" data-name="🩷 Create annotation">
      <Navrail />
      <ContentFrame />
    </div>
  );
}