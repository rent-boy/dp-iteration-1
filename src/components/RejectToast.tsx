import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import svgPaths from "../imports/svg-28kpclcp3y";

interface RejectToastProps {
  count: number;
  onUndo: () => void;
  onDismiss: () => void;
}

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

function Body({ count }: { count: number }) {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[2px] grow items-start justify-center min-h-px min-w-px relative shrink-0" data-name="Body">
      <div className="-webkit-box flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#f1f2f3] text-[14px] tracking-[-0.084px] w-full">
        <p className="leading-[20px]">
          {count} {count === 1 ? 'annotation' : 'annotations'} rejected
        </p>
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

function Button({ onClick }: { onClick: () => void }) {
  return (
    <div 
      className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[6px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[4px] shrink-0 cursor-pointer hover:bg-[rgba(255,255,255,0.1)] transition-colors" 
      data-name="Button"
      onClick={onClick}
    >
      <ButtonLabel />
    </div>
  );
}

export default function RejectToast({ count, onUndo, onDismiss }: RejectToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      // Wait for animation to complete before calling onDismiss
      setTimeout(() => {
        onDismiss();
      }, 300);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onDismiss]);

  const handleUndo = () => {
    setIsVisible(false);
    setTimeout(() => {
      onUndo();
    }, 300);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 100, y: 0 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="absolute top-6 right-6 z-[10000]"
        >
          <div className="bg-[#111213] relative rounded-[6px]" data-name="Toast">
            <div className="flex flex-row items-center">
              <div className="box-border content-stretch flex gap-[8px] items-center p-[16px] relative">
                <StatusIcons />
                <Body count={count} />
                <Button onClick={handleUndo} />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}