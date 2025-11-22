import { useState, useRef, useEffect } from 'react';

interface CustomTooltipProps {
  children: React.ReactNode;
  text: string;
}

function Beak() {
  return (
    <div className="h-[8px] relative shrink-0 w-[16px]" data-name="Beak">
      <div className="absolute bottom-0 left-[-12.5%] right-[-12.5%] top-[-12.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 9">
          <g id="Beak">
            <path d="M9.61589 7.53907L4.23287 1.07945C3.66289 0.395469 2.81855 0 1.92821 0H18.0718C17.1815 0 16.3371 0.395469 15.7671 1.07945L10.3841 7.53907C10.1842 7.77894 9.81579 7.77894 9.61589 7.53907Z" fill="white" />
            <path d="M2.5 0.5C3.44427 0.5 4.33344 0.944583 4.9 1.7L9.2 7.43333C9.6 7.96667 10.4 7.96667 10.8 7.43333L15.1 1.7C15.6666 0.944583 16.5557 0.5 17.5 0.5" stroke="white" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function TopCenterBeak() {
  return (
    <div className="h-0 relative w-full" data-name="Top center beak">
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col h-0 items-center px-[6px] py-0 relative w-full">
          <div className="rotate-[180deg]">
            <Beak />
          </div>
        </div>
      </div>
    </div>
  );
}

function Content({ text }: { text: string }) {
  return (
    <div className="box-border content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Content">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] max-w-[420px] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.95)] text-nowrap tracking-[-0.039px]">
        <p className="leading-[18px] whitespace-pre">{text}</p>
      </div>
    </div>
  );
}

function TopBottomBeaksContent({ text }: { text: string }) {
  return (
    <div className="bg-[#18191f] content-stretch flex flex-col items-start justify-center relative rounded-[4px] shrink-0" data-name="Top & bottom beaks + content">
      <div className="flex items-center justify-center relative shrink-0 w-full">
        <div className="flex-none rotate-[180deg] w-full">
          <TopCenterBeak />
        </div>
      </div>
      <Content text={text} />
    </div>
  );
}

export function CustomTooltip({ children, text }: CustomTooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isVisible && triggerRef.current && tooltipRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const tooltipRect = tooltipRef.current.getBoundingClientRect();
      
      setPosition({
        top: rect.bottom + 9, // Position below the button with gap
        left: rect.left + rect.width / 2 - tooltipRect.width / 2, // Center the tooltip
      });
    }
  }, [isVisible]);

  return (
    <>
      <div
        ref={triggerRef}
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        className="relative"
      >
        {children}
      </div>
      {isVisible && (
        <div
          ref={tooltipRef}
          className="fixed z-[200] box-border content-stretch flex items-start shadow-[0px_1px_16px_4px_rgba(79,82,104,0.1),0px_1px_8px_0px_rgba(79,82,104,0.08),0px_1px_2px_0px_rgba(79,82,104,0.24)] pointer-events-none"
          style={{
            top: `${position.top}px`,
            left: `${position.left}px`,
          }}
          data-name="Tooltip"
        >
          <TopBottomBeaksContent text={text} />
        </div>
      )}
    </>
  );
}