import svgPaths from '../imports/svg-6dj19l297e';
import deleteSvgPaths from '../imports/svg-8plcwljid4';
import verifySvgPaths from '../imports/svg-a2cbd4j52a';

function ChevronLeft({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[16px]"}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <path clipRule="evenodd" d={svgPaths.p1c8cc200} fill="black" fillOpacity="0.9" fillRule="evenodd" />
      </svg>
    </div>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[16px]"}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <path clipRule="evenodd" d={svgPaths.p739c900} fill="black" fillOpacity="0.9" fillRule="evenodd" />
      </svg>
    </div>
  );
}

function ToolTab({ onClose }: { onClose?: () => void }) {
  return (
    <div className="box-border content-stretch flex flex-col items-start px-0 py-[16px] relative shrink-0 w-full" data-name="Tool tab">
      <div aria-hidden="true" className="absolute border-[0px_0px_1px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
      <div className="h-[16px] relative shrink-0 w-full" data-name="Frame">
        <div className="flex flex-row items-center size-full">
          <div className="box-border content-stretch flex font-['Inter:Medium',sans-serif] font-medium h-[16px] items-center justify-between leading-[16px] not-italic px-[16px] py-0 relative text-[12px] text-nowrap w-full whitespace-pre">
            <p className="relative shrink-0 text-[rgba(0,0,0,0.55)]">Symbol</p>
            <p className="relative shrink-0 text-[rgba(0,0,0,0.9)]">Mapping</p>
            <p className="relative shrink-0 text-[rgba(0,0,0,0.55)]">Connection</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnnotationPreview({ color }: { color: 'orange' | 'blue' }) {
  const bgColor = color === 'blue' ? '#6daaff' : '#be95ff';
  return (
    <div className="relative shrink-0 w-full" data-name="Padding">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start pb-0 pt-[16px] px-[16px] relative w-full">
          <div className="bg-[#f6f7fb] h-[64px] relative rounded-[4px] shrink-0 w-full" data-name="Box">
            <div className="flex flex-row items-center justify-center size-full">
              <div className="box-border content-stretch flex h-[64px] items-center justify-center px-[24px] py-[4px] relative w-full">
                <div className="h-[38px] relative shrink-0 w-[80px]" data-name="Annotation">
                  <div aria-hidden="true" className="absolute border-2 border-dashed inset-0 pointer-events-none" style={{ borderColor: bgColor }} />
                  <div className="absolute inset-0 opacity-[0.16]" style={{ backgroundColor: bgColor }} data-name="Background" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DeleteIcon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Delete">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <path clipRule="evenodd" d={deleteSvgPaths.p3d5b1f00} fill="black" fillOpacity="0.7" fillRule="evenodd" />
      </svg>
    </div>
  );
}

function CheckmarkToggleIcon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="CheckmarkToggle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <path clipRule="evenodd" d={verifySvgPaths.pf00b100} fill="#3F56B5" fillRule="evenodd" />
      </svg>
    </div>
  );
}

function AnnotationDetails({ 
  label, 
  isVerified, 
  onDelete 
}: { 
  label: string; 
  isVerified: boolean;
  onDelete?: () => void;
}) {
  const status = isVerified ? 'Annotation' : 'Suggested annotation';
  
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="./Add mapping">
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start justify-center p-[16px] relative w-full">
          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Frame">
            {/* Status heading with optional delete button */}
            <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Frame">
              <p className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[18px] min-h-px min-w-px not-italic relative shrink-0 text-[13px] text-[rgba(0,0,0,0.9)] tracking-[-0.039px]">
                {status}
              </p>
              {isVerified && onDelete && (
                <button
                  onClick={onDelete}
                  className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[6px] py-[4px] rounded-[4px] shrink-0 hover:bg-[rgba(83,88,127,0.08)] transition-colors"
                  data-name="💠 Button"
                >
                  <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Icon Only">
                    <DeleteIcon />
                  </div>
                </button>
              )}
            </div>
            
            {/* Label - just plain text for now, can be enhanced with segments later */}
            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Frame">
              <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Frame">
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.9)] text-nowrap whitespace-pre">
                  {label}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BottomActions({ 
  onPrevious, 
  onNext, 
  onVerify,
  isVerified,
  hasPrevious,
  hasNext 
}: { 
  onPrevious?: () => void; 
  onNext?: () => void; 
  onVerify?: () => void;
  isVerified?: boolean;
  hasPrevious?: boolean;
  hasNext?: boolean;
}) {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white" data-name="Verify">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[16px] py-[12px] relative size-full">
          {/* Previous Button */}
          <button
            onClick={onPrevious}
            disabled={!hasPrevious}
            className="bg-[rgba(83,88,127,0.08)] box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative rounded-[6px] shrink-0 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[rgba(83,88,127,0.12)] transition-colors"
          >
            <ChevronLeft className="relative shrink-0 size-[16px]" />
          </button>
          
          {/* Verify/Verified Button */}
          {isVerified ? (
            <div className="basis-0 bg-[rgba(74,103,251,0.08)] grow h-[36px] min-h-px min-w-px relative rounded-[6px] shrink-0">
              <div className="flex flex-row items-center justify-center size-full">
                <div className="box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative w-full">
                  <div className="box-border content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0" data-name="Left Icon">
                    <CheckmarkToggleIcon />
                  </div>
                  <div className="box-border content-stretch flex items-center justify-center px-[6px] py-0 relative shrink-0" data-name="Text">
                    <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#3f56b5] text-[14px] text-nowrap tracking-[-0.09px]">
                      <p className="leading-[20px] whitespace-pre">Verified</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={onVerify}
              className="basis-0 bg-[#4a67fb] grow h-[36px] min-h-px min-w-px relative rounded-[6px] shrink-0 hover:bg-[#3d5ae0] transition-colors"
            >
              <div className="flex flex-row items-center justify-center size-full">
                <div className="box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative w-full">
                  <div className="box-border content-stretch flex items-center justify-center px-[6px] py-0 relative shrink-0">
                    <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white tracking-[-0.09px]">
                      <p className="leading-[20px] whitespace-pre">Verify</p>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          )}
          
          {/* Next Button */}
          <button
            onClick={onNext}
            disabled={!hasNext}
            className="bg-[rgba(83,88,127,0.08)] box-border content-stretch flex h-[36px] items-center justify-center px-[10px] py-0 relative rounded-[6px] shrink-0 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[rgba(83,88,127,0.12)] transition-colors"
          >
            <ChevronRight className="relative shrink-0 size-[16px]" />
          </button>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[1px_0px_0px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

export default function AnnotationDetailPanel({
  annotation,
  onClose,
  onPrevious,
  onNext,
  onVerify,
  onDelete,
  hasPrevious,
  hasNext
}: {
  annotation: {
    id: number;
    label: string;
    color: 'orange' | 'blue';
    subtitle?: string;
  };
  onClose?: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  onVerify?: () => void;
  onDelete?: () => void;
  hasPrevious?: boolean;
  hasNext?: boolean;
}) {
  const isVerified = annotation.color === 'blue';
  
  return (
    <div className="bg-white relative size-full" data-name="Annotation Detail Panel">
      <div className="box-border content-stretch flex flex-col items-start pb-[80px] pt-0 px-0 relative size-full">
        <ToolTab onClose={onClose} />
        
        <AnnotationPreview color={annotation.color} />
        <AnnotationDetails 
          label={annotation.label} 
          isVerified={isVerified}
          onDelete={onDelete}
        />
      </div>
      
      <BottomActions 
        onPrevious={onPrevious}
        onNext={onNext}
        onVerify={onVerify}
        isVerified={isVerified}
        hasPrevious={hasPrevious}
        hasNext={hasNext}
      />
      
      <div aria-hidden="true" className="absolute border-[0px_1px_0px_0px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}