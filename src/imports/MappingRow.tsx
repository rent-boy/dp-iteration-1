function Annotation({ color }: { color: 'orange' | 'blue' }) {
  const bgColor = color === 'blue' ? '#6daaff' : '#be95ff';
  return (
    <div className="relative shrink-0 size-[54px]" data-name="Annotation">
      <div aria-hidden="true" className="absolute border-2 border-dashed inset-[3px] pointer-events-none" style={{ borderColor: bgColor }} />
      <div className="absolute inset-[3px] opacity-[0.16]" style={{ backgroundColor: bgColor }} data-name="Background" />
    </div>
  );
}

function Frame({ color }: { color: 'orange' | 'blue' }) {
  return (
    <div className="bg-[#f6f7fb] h-[64px] relative rounded-[4px] shrink-0 w-full" data-name="Frame">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex h-[64px] items-center justify-center px-[24px] py-[4px] relative w-full">
          <Annotation color={color} />
        </div>
      </div>
    </div>
  );
}

function Frame1({ label, status }: { label: string; status: string }) {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[2px] items-start justify-center leading-[0] not-italic relative shrink-0 w-full" data-name="Frame">
      <div className="flex flex-col justify-center relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] tracking-[-0.084px] w-full">
        <p className="leading-[20px]">{label}</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#8c8c8c] text-[13px] tracking-[-0.039px] w-full">
        <p className="leading-[18px]">{status}</p>
      </div>
    </div>
  );
}

export default function MappingRow({ 
  label, 
  status = "Verified annotation", 
  color,
  isSelected,
  isHovered,
  onSelect,
  onHover
}: { 
  label: string; 
  status?: string; 
  color: 'orange' | 'blue';
  isSelected?: boolean;
  isHovered?: boolean;
  onSelect?: () => void;
  onHover?: () => void;
}) {
  return (
    <div 
      className={`relative rounded-[6px] cursor-pointer transition-colors ${
        isSelected ? 'bg-[rgba(52,128,247,0.08)]' : isHovered ? 'bg-[rgba(88,91,107,0.04)]' : ''
      }`}
      data-name="./Mapping row"
      onClick={onSelect}
      onMouseEnter={onHover}
      onMouseLeave={() => {}}
    >
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[12px] items-stretch justify-center p-[8px] relative w-full">
          <Frame color={color} />
          <Frame1 label={label} status={status} />
        </div>
      </div>
    </div>
  );
}