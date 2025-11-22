import svgPaths from "../imports/svg-6si5han5sm";
import Symbols from "../imports/Symbols";
import Mappings from "../imports/Mappings";
import Connections from "../imports/Connections";

interface ProductTourContainerProps {
  step: number;
  onClose: () => void;
  onNext: () => void;
  onBack: () => void;
}

const tourContent = [
  {
    title: "Identify something as symbols",
    description: "Mark unidentified symbols. Add new geometry to existing symbols, or create a new one.",
  },
  {
    title: "Map symbols to assets",
    description: "Map identified symbols to assets in your asset hiearchy",
  },
  {
    title: "Connect symbols",
    description: "In the final step, connect the system by selecting and linking two symbols, like an instrument and a pipe",
  },
];

function VideoPlaceholder() {
  return (
    <div className="h-[226px] relative shrink-0 w-[300px]" data-name="Symbol-Identified-New">
      <div className="absolute inset-0 bg-gradient-to-br from-[#5c7cfa] to-[#4263eb] flex items-center justify-center">
        <svg className="w-16 h-16 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      </div>
    </div>
  );
}

function VideoFrame({ step }: { step: number }) {
  // Show the actual videos for all three steps
  if (step === 0) {
    return (
      <div className="h-[226px] relative shrink-0 w-[300px] overflow-hidden">
        <Symbols />
      </div>
    );
  }
  
  if (step === 1) {
    return (
      <div className="h-[226px] relative shrink-0 w-[300px] overflow-hidden">
        <Mappings />
      </div>
    );
  }
  
  if (step === 2) {
    return (
      <div className="h-[226px] relative shrink-0 w-[300px] overflow-hidden">
        <Connections />
      </div>
    );
  }
  
  return <VideoPlaceholder />;
}

function CloseLarge() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="CloseLarge">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="CloseLarge">
          <path clipRule="evenodd" d={svgPaths.p1de97500} fill="white" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconOnly() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Icon Only">
      <CloseLarge />
    </div>
  );
}

function ButtonGhostSmallTrueDefaultFalseFalse({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[6px] py-[4px] relative rounded-[4px] shrink-0 cursor-pointer hover:bg-white/10 transition-colors" 
      data-name="Button/Ghost/Small/True/Default/False/False"
      onClick={onClick}
    >
      <IconOnly />
    </div>
  );
}

function IconButton({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Icon button">
      <ButtonGhostSmallTrueDefaultFalseFalse onClick={onClick} />
    </div>
  );
}

function Header({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Header">
      <p className="basis-0 font-['Inter:Semi_Bold',sans-serif] font-semibold grow h-[20px] leading-[20px] min-h-px min-w-px not-italic relative shrink-0 text-[14px] text-white tracking-[-0.084px]">{title}</p>
      <IconButton onClick={onClose} />
    </div>
  );
}

function Body({ description }: { description: string }) {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Body">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.084px] w-full">{description}</p>
    </div>
  );
}

function Of() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[8px] items-start px-[2px] py-0 relative shrink-0" data-name="of">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white tracking-[-0.084px]">
        <p className="leading-[20px] whitespace-pre">of</p>
      </div>
    </div>
  );
}

function Text({ step }: { step: number }) {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white tracking-[-0.084px]">
        <p className="leading-[20px] whitespace-pre">{step + 1}</p>
      </div>
      <Of />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white tracking-[-0.084px]">
        <p className="leading-[20px] whitespace-pre">3</p>
      </div>
    </div>
  );
}

function Counter({ step }: { step: number }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0" data-name="Counter">
      <Text step={step} />
    </div>
  );
}

function Text1() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white tracking-[-0.084px]">
        <p className="leading-[20px] whitespace-pre">Back</p>
      </div>
    </div>
  );
}

function GhostButton({ onClick, disabled }: { onClick?: () => void; disabled?: boolean }) {
  return (
    <div 
      className={`bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[6px] py-[4px] relative rounded-[4px] shrink-0 ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-white/10'
      } transition-colors`}
      data-name="Ghost button"
      onClick={disabled ? undefined : onClick}
    >
      <Text1 />
    </div>
  );
}

function GhostButtonOverride({ onClick, disabled }: { onClick?: () => void; disabled?: boolean }) {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name=".ghost_button_override">
      <GhostButton onClick={onClick} disabled={disabled} />
    </div>
  );
}

function Text2({ step }: { step: number }) {
  const buttonText = step === 2 ? 'Finish' : 'Next';
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#3c5ffb] text-[14px] text-nowrap tracking-[-0.09px]">
        <p className="leading-[20px] whitespace-pre">{buttonText}</p>
      </div>
    </div>
  );
}

function SecondaryButton({ onClick, step }: { onClick?: () => void; step: number }) {
  return (
    <div 
      className="bg-white box-border content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[6px] py-[4px] relative rounded-[4px] shrink-0 cursor-pointer hover:bg-white/90 transition-colors" 
      data-name="Secondary button"
      onClick={onClick}
    >
      <Text2 step={step} />
    </div>
  );
}

function SecondaryButtonOverride({ onClick, step }: { onClick?: () => void; step: number }) {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name=".secondary_button_override">
      <SecondaryButton onClick={onClick} step={step} />
    </div>
  );
}

function Buttons({ onBack, onNext, step }: { onBack: () => void; onNext: () => void; step: number }) {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-start justify-end min-h-px min-w-px relative shrink-0" data-name="Buttons">
      {step !== 2 && <GhostButtonOverride onClick={onBack} disabled={step === 0} />}
      <SecondaryButtonOverride onClick={onNext} step={step} />
    </div>
  );
}

function FooterCounterButtons({ step, onBack, onNext }: { step: number; onBack: () => void; onNext: () => void }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Footer (counter + buttons)">
      <Counter step={step} />
      <Buttons onBack={onBack} onNext={onNext} step={step} />
    </div>
  );
}

function Inner({ step, onClose, onBack, onNext }: { step: number; onClose: () => void; onBack: () => void; onNext: () => void }) {
  const content = tourContent[step];
  
  return (
    <div className="relative shrink-0 w-full" data-name="Inner">
      <div className="flex flex-col items-end size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-end p-[16px] relative w-full">
          <Header title={content.title} onClose={onClose} />
          <Body description={content.description} />
          <FooterCounterButtons step={step} onBack={onBack} onNext={onNext} />
        </div>
      </div>
    </div>
  );
}

function Beak() {
  return (
    <div className="h-[8px] relative shrink-0 w-[16px]" data-name="Beak">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 8">
        <g clipPath="url(#clip0_6005_5252)" id="Beak">
          <path d={svgPaths.pbc20800} fill="#3C5FFB" id="Vector" />
          <path d={svgPaths.p198cde00} id="Vector_2" stroke="#3C5FFB" strokeLinecap="round" />
        </g>
        <defs>
          <clipPath id="clip0_6005_5252">
            <rect fill="white" height="8" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function BottomCenterBeak() {
  return (
    <div className="h-[0.001px] relative shrink-0 w-full" data-name="bottom center beak">
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col h-[0.001px] items-center px-[6px] py-0 relative w-full">
          <Beak />
        </div>
      </div>
    </div>
  );
}

function Vertical({ step, onClose, onBack, onNext }: { step: number; onClose: () => void; onBack: () => void; onNext: () => void }) {
  return (
    <div className="basis-0 bg-[#3c5ffb] grow min-h-px min-w-px relative rounded-[12px] shrink-0" data-name="Vertical">
      <div className="content-stretch flex flex-col items-center overflow-clip relative rounded-[inherit] w-full">
        <VideoFrame step={step} />
        <Inner step={step} onClose={onClose} onBack={onBack} onNext={onNext} />
        <BottomCenterBeak />
      </div>
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

export default function ProductTourContainer({ step, onClose, onNext, onBack }: ProductTourContainerProps) {
  return (
    <div className="content-stretch flex items-center relative size-full" data-name="Container">
      <Vertical step={step} onClose={onClose} onNext={onNext} onBack={onBack} />
    </div>
  );
}