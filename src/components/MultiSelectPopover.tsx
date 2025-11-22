import svgPaths from "../imports/svg-g3e6v9xov1";

interface Annotation {
  id: number;
  label: string;
  color: 'orange' | 'blue';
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

interface ItemProps {
  label: string;
  type: 'verified' | 'suggested';
  onRemove: () => void;
}

function Item({ label, type, onRemove }: ItemProps) {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-full" data-name=".🛠️ item">
      <div className="box-border content-stretch flex flex-col gap-[4px] items-start px-0 py-[4px] relative shrink-0 w-full" data-name="Content">
        <div className="relative shrink-0 w-full" data-name="Top">
          <div className="size-full">
            <div className="box-border content-stretch flex items-start px-[10px] py-0 relative w-full">
              <div className="basis-0 content-stretch flex gap-[6px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Content">
                <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Content">
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Header">
                    <div className="basis-0 content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px relative shrink-0" data-name="Title info">
                      <p className="[white-space-collapse:collapse] font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(255,255,255,0.95)] text-nowrap tracking-[-0.084px] w-full">
                        {label}
                      </p>
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Subheader">
                        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] text-[rgba(255,255,255,0.72)] text-nowrap whitespace-pre">
                          {type === 'verified' ? 'Verified annotation' : 'Suggested annotation'}
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-name="Sub Action 1">
                      <button 
                        className="bg-[rgba(0,0,0,0)] box-border content-stretch flex h-[28px] items-center justify-center px-[6px] py-0 relative rounded-[4px] shrink-0 hover:bg-white/10 transition-colors" 
                        data-name="🛠️ Technical icon button (standard)"
                        onClick={onRemove}
                      >
                        <ClearAll />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface MultiSelectPopoverProps {
  annotations: Annotation[];
  onRemoveAnnotation: (id: number) => void;
  onVerify?: () => void;
  onReject?: () => void;
}

export default function MultiSelectPopover({ 
  annotations, 
  onRemoveAnnotation, 
  onVerify, 
  onReject 
}: MultiSelectPopoverProps) {
  const hasSuggestedAnnotations = annotations.some(a => a.color === 'orange');
  
  return (
    <div className="content-stretch flex flex-col items-start relative w-[280px]" data-name="✅New Popover">
      <div className="box-border content-stretch flex flex-col items-start relative shadow-[0px_1px_16px_4px_rgba(79,82,104,0.1),0px_1px_8px_0px_rgba(79,82,104,0.08),0px_1px_2px_0px_rgba(79,82,104,0.24)] shrink-0 w-full" data-name="🔸 Popover">
        <div className="bg-[#18191f] content-stretch flex flex-col items-start relative rounded-[8px] shrink-0 w-full" data-name="Top & bottom beaks + content">
          <div className="box-border content-stretch flex flex-col items-start justify-center pb-0 pt-[4px] px-0 relative shrink-0 w-full" data-name="Content">
            <div className="box-border content-stretch flex items-start pb-[4px] pt-0 px-0 relative shrink-0 w-full" data-name="Body">
              <div className="basis-0 content-stretch flex grow items-start max-h-[300px] min-h-px min-w-px overflow-y-auto relative shrink-0" data-name="🛠️ Popover placeholder">
                <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="List">
                  <div className="relative shrink-0 w-full" data-name="Main Label">
                    <div className="flex flex-row items-center size-full">
                      <div className="box-border content-stretch flex items-center pb-0 pt-[4px] px-[10px] relative w-full">
                        <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow h-[16px] justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] text-[rgba(255,255,255,0.82)] text-nowrap">
                          <p className="[white-space-collapse:collapse] leading-[16px] overflow-ellipsis overflow-hidden">
                            {annotations.length} {annotations.length === 1 ? 'item' : 'items'} selected
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Items">
                    {annotations.map((annotation) => (
                      <Item
                        key={annotation.id}
                        label={annotation.label}
                        type={annotation.color === 'blue' ? 'verified' : 'suggested'}
                        onRemove={() => onRemoveAnnotation(annotation.id)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-name="Buttons">
              <div className="flex flex-row items-center size-full">
                <div className="box-border content-stretch flex gap-[4px] items-center pb-[10px] pt-0 px-[10px] relative w-full">
                  {hasSuggestedAnnotations && (
                    <button 
                      className="basis-0 bg-white grow h-[28px] min-h-px min-w-px relative rounded-[4px] shrink-0 hover:bg-white/90 transition-colors" 
                      data-name="CTA button"
                      onClick={onVerify}
                    >
                      <div className="flex flex-row items-center justify-center size-full">
                        <div className="box-border content-stretch flex gap-[6px] h-[28px] items-center justify-center px-[8px] py-0 relative w-full">
                          <div className="relative shrink-0 size-[16px]" data-name="CheckmarkAlternative">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                              <g id="CheckmarkAlternative">
                                <path clipRule="evenodd" d={svgPaths.pcbbbc80} fill="var(--fill-0, #262626)" fillRule="evenodd" id="Vector" />
                              </g>
                            </svg>
                          </div>
                          <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Button label">
                            <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-center text-neutral-800 text-nowrap tracking-[-0.084px]">
                              <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Verify</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>
                  )}
                  <button 
                    className="basis-0 bg-[rgba(0,0,0,0)] grow h-[28px] min-h-px min-w-px relative rounded-[4px] shrink-0 hover:bg-white/10 transition-colors" 
                    data-name="🛠️ Technical label button (standard)"
                    onClick={onReject}
                  >
                    <div className="flex flex-row items-center justify-center size-full">
                      <div className="box-border content-stretch flex gap-[6px] h-[28px] items-center justify-center px-[8px] py-0 relative w-full">
                        <div className="relative shrink-0 size-[16px]" data-name="Close">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <g id="Close">
                              <path clipRule="evenodd" d={svgPaths.p22fef2f0} fill="var(--fill-0, #FB868A)" fillRule="evenodd" id="Vector" />
                            </g>
                          </svg>
                        </div>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Button label">
                          <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#fb868a] text-[14px] text-center text-nowrap tracking-[-0.084px]">
                            <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Reject</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center relative shrink-0 w-full h-[8px]" data-name="Bottom beak">
          <Beak />
        </div>
      </div>
    </div>
  );
}