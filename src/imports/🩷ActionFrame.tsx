import svgPaths from "./svg-yro6s7ilcy";
import tooltipSvgPaths from "./svg-m4boqc9my";
import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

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

function Selected({ editCount }: { editCount: number }) {
  return (
    <div className="content-stretch flex font-['Inter:Medium',sans-serif] font-medium gap-[2px] items-center leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.95)] tracking-[-0.084px]" data-name="Selected">
      <p className="relative shrink-0">{editCount}</p>
      <p className="relative shrink-0">{editCount === 1 ? 'annotation edited' : 'annotations edited'}</p>
    </div>
  );
}

function SelectedText({ editCount }: { editCount: number }) {
  const hasEdits = editCount > 0;
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-center not-italic pl-[4px] pr-0 py-0 relative shrink-0 text-nowrap whitespace-pre" data-name="Selected text">
      <Selected editCount={editCount} />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[10px] text-[rgba(255,255,255,0.72)] tracking-[0.1px]">
        {hasEdits ? 'Unsaved edit on page 1' : 'Editing on page 1'}
      </p>
    </div>
  );
}

function SelectedElements({ editCount }: { editCount: number }) {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Selected elements">
      <SelectedText editCount={editCount} />
    </div>
  );
}

function LeftContentSelection({ editCount }: { editCount: number }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Left content: selection">
      <SelectedElements editCount={editCount} />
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

function DuplicateButton({ onExit }: { onExit?: () => void }) {
  return (
    <div 
      onClick={onExit}
      className="bg-[rgba(255,255,255,0.1)] box-border content-stretch flex gap-[4px] h-[36px] items-center justify-center px-[12px] py-0 relative rounded-[6px] shrink-0 cursor-pointer hover:bg-[rgba(255,255,255,0.15)] transition-colors" 
      data-name="Duplicate button"
    >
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

function PrimaryAction({ onSave }: { onSave?: () => void }) {
  return (
    <div 
      onClick={onSave}
      className="bg-white box-border content-stretch flex gap-[4px] h-[36px] items-center justify-center px-[12px] py-0 relative rounded-[6px] shrink-0 cursor-pointer hover:bg-gray-100 transition-colors" 
      data-name="Primary action"
    >
      <CheckmarkAlternative />
      <ButtonLabel1 />
    </div>
  );
}

function RightContentActionItems({ editCount, onExit, onSave }: { editCount: number; onExit?: () => void; onSave?: () => void }) {
  const hasEdits = editCount > 0;
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center justify-end min-h-px min-w-px relative shrink-0" data-name="Right content: action items">
      <DuplicateButton onExit={onExit} />
      {hasEdits && <PrimaryAction onSave={onSave} />}
    </div>
  );
}

function SquarePlus() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquarePlus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <path 
          fillRule="evenodd" 
          clipRule="evenodd" 
          d="M3.25 2A1.25 1.25 0 002 3.25v9.5A1.25 1.25 0 003.25 14h9.5A1.25 1.25 0 0014 12.75v-9.5A1.25 1.25 0 0012.75 2h-9.5zM8 4.5a.75.75 0 01.75.75v2h2a.75.75 0 010 1.5h-2v2a.75.75 0 01-1.5 0v-2h-2a.75.75 0 010-1.5h2v-2A.75.75 0 018 4.5z" 
          fill="white"
        />
      </svg>
    </div>
  );
}

function CreateAnnotationButton({ onClick, isActive }: { onClick?: () => void; isActive?: boolean }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (showTooltip && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setTooltipPosition({
        top: rect.top + rect.height / 2,
        left: rect.right + 4, // 4px gap (ml-1)
      });
    }
  }, [showTooltip]);

  return (
    <>
      <div 
        ref={buttonRef}
        onClick={(e) => {
          console.log('Create annotation button clicked!', { onClick, isActive });
          e.stopPropagation();
          if (onClick) {
            onClick();
          }
        }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className={`${isActive ? 'bg-[#3c5ffb]' : 'bg-[rgba(255,255,255,0.1)]'} box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative rounded-[6px] shrink-0 cursor-pointer hover:bg-[#3c5ffb] transition-colors`}
        data-name="Create annotation button"
        style={{ pointerEvents: 'auto' }}
      >
        <SquarePlus />
      </div>
      
      {/* Tooltip - rendered via portal */}
      {showTooltip && createPortal(
        <div 
          className="fixed z-[9999] pointer-events-none"
          style={{
            top: `${tooltipPosition.top}px`,
            left: `${tooltipPosition.left}px`,
            transform: 'translateY(-50%)',
          }}
        >
          <div className="box-border content-stretch flex items-start relative shadow-[0px_1px_16px_4px_rgba(79,82,104,0.1),0px_1px_8px_0px_rgba(79,82,104,0.08),0px_1px_2px_0px_rgba(79,82,104,0.24)]">
            {/* Left pointing beak */}
            <div className="flex items-center justify-center relative self-stretch shrink-0 w-[34px]">
              <div className="flex-none h-full rotate-[90deg]">
                <div className="box-border content-stretch flex flex-col h-full items-center px-[6px] py-0 relative w-[34px]">
                  <div className="h-[8px] relative shrink-0 w-[16px]">
                    <div className="absolute bottom-0 left-[-12.5%] right-[-12.5%] top-[-12.5%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 9">
                        <g>
                          <path d={tooltipSvgPaths.p27068480} fill="var(--fill-0, #18191F)" />
                          <path d={tooltipSvgPaths.p2f94f3c0} stroke="var(--stroke-0, #18191F)" strokeLinecap="round" />
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Tooltip content */}
            <div className="bg-[#18191f] content-stretch flex flex-col items-start justify-center relative rounded-[4px] shrink-0">
              <div className="box-border content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0">
                <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] max-w-[420px] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.95)] text-nowrap tracking-[-0.039px]">
                  <p className="leading-[18px] whitespace-pre">Add new annotation</p>
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

function ActionToolbar({ editCount, onExit, onSave, onCreateAnnotation, isCreating }: { editCount: number; onExit?: () => void; onSave?: () => void; onCreateAnnotation?: () => void; isCreating?: boolean }) {
  return (
    <div className="absolute bg-[#18191f] bottom-[28px] box-border content-stretch flex h-[56px] items-center justify-between left-1/2 max-w-[1200px] min-w-[400px] px-[12px] py-0 rounded-[8px] shadow-[0px_1px_1px_1px_rgba(79,82,104,0.06),0px_1px_2px_1px_rgba(79,82,104,0.04)] translate-x-[-50%] w-[560px]" data-name="🔸 Action toolbar">
      <div className="flex items-center gap-3">
        <CreateAnnotationButton onClick={onCreateAnnotation} isActive={isCreating} />
        <LeftContentSelection editCount={editCount} />
      </div>
      <RightContentActionItems editCount={editCount} onExit={onExit} onSave={onSave} />
    </div>
  );
}

export default function ActionFrame({ editCount, onExit, onSave, onCreateAnnotation, isCreating }: { editCount?: number; onExit?: () => void; onSave?: () => void; onCreateAnnotation?: () => void; isCreating?: boolean }) {
  return (
    <div className="relative rounded-[8px] size-full" data-name="🩷 Action frame">
      <div className="overflow-clip relative rounded-[inherit] size-full pointer-events-none">
        <StatusHeaderChip />
        {editCount !== undefined && (
          <div className="pointer-events-auto">
            <ActionToolbar editCount={editCount} onExit={onExit} onSave={onSave} onCreateAnnotation={onCreateAnnotation} isCreating={isCreating} />
          </div>
        )}
      </div>
      <div aria-hidden="true" className="absolute border-4 border-[#18191f] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}