import svgPaths from "./svg-tn7qn6jdre";
import svgPathsIcons from "./svg-bfvhw4wae5";
import { MappingListItem } from "../components/MappingListItem";
import MappingRow from "./MappingRow";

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

function Component() {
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
            <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">Search for mappings</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Component1() {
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
      <Component />
      <Component1 />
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
    <div className="bg-[rgba(88,91,107,0.08)] box-border content-stretch flex h-[28px] items-center justify-center px-[6px] py-0 relative rounded-[4px] shrink-0" data-name="🛠️ Technical icon button (standard)">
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
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="Search">
      <Frame1 />
    </div>
  );
}

function MappingItem({ label, iconType, annotationId, isSelected, isHovered, onSelect, onHover }: { 
  label: string; 
  iconType: 'blue-square' | 'blue-copy' | 'coral-square' | 'orange-copy';
  annotationId: number;
  isSelected?: boolean;
  isHovered?: boolean;
  onSelect?: (id: number, metaKey: boolean, ctrlKey: boolean) => void;
  onHover?: (id: number | null) => void;
}) {
  return (
    <div 
      className={`box-border content-stretch flex gap-[6px] h-[28px] items-center pl-[16px] pr-[8px] py-0 relative shrink-0 w-full cursor-pointer transition-colors ${
        isSelected ? 'bg-[rgba(52,128,247,0.16)]' : isHovered ? 'bg-[rgba(88,91,107,0.08)]' : 'hover:bg-[rgba(88,91,107,0.08)]'
      }`}
      onClick={(e) => onSelect?.(annotationId, e.metaKey, e.ctrlKey)}
      onMouseEnter={() => onHover?.(annotationId)}
      onMouseLeave={() => onHover?.(null)}
    >
      {/* Icon */}
      <div className="content-stretch flex h-[16px] items-start justify-start relative shrink-0 w-[16px]">
        <div className="relative shrink-0 size-[16px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            {iconType === 'blue-square' && (
              <path clipRule="evenodd" d={svgPathsIcons.p17634200} fill={isSelected ? "#A5C8FF" : "#8EBBFF"} fillRule="evenodd" />
            )}
            {iconType === 'blue-copy' && (
              <path clipRule="evenodd" d={svgPathsIcons.p3921800} fill={isSelected ? "#A5C8FF" : "#4D9FFF"} fillRule="evenodd" />
            )}
            {iconType === 'coral-square' && (
              <path clipRule="evenodd" d={svgPathsIcons.p17634200} fill={isSelected ? "#FFBCB0" : "#FF9E8F"} fillRule="evenodd" />
            )}
            {iconType === 'orange-copy' && (
              <path clipRule="evenodd" d={svgPathsIcons.p3921800} fill={isSelected ? "#FFBCB0" : "#E76522"} fillRule="evenodd" />
            )}
          </svg>
        </div>
      </div>
      
      {/* Label */}
      <div className="basis-0 flex flex-col font-['Inter:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] text-nowrap tracking-[-0.084px]">
        <p className="[white-space-collapse:collapse] leading-[20px] overflow-ellipsis overflow-hidden">{label}</p>
      </div>
    </div>
  );
}

function TagsContent({ annotations, selectedAnnotation, hoveredAnnotation, onSelectAnnotation, onHoverAnnotation }: { 
  annotations: { id: number; label: string; color: 'orange' | 'blue' }[];
  selectedAnnotation?: number[]; 
  hoveredAnnotation?: number | null;
  onSelectAnnotation?: (ids: number[]) => void;
  onHoverAnnotation?: (id: number | null) => void;
}) {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow min-h-px min-w-px pb-0 pt-0 px-0 relative shrink-0 w-full overflow-auto" data-name=".🛠️ Tags content">
      <div className="relative shrink-0 w-full">
        <div className="size-full">
          <div className="box-border content-stretch flex flex-col gap-[4px] items-stretch px-[8px] py-0 relative w-full">
            {annotations.map((annotation) => (
              <MappingRow
                key={annotation.id}
                label={annotation.label}
                color={annotation.color}
                status={annotation.color === 'orange' ? 'Suggested annotation' : 'Annotation'}
                isSelected={selectedAnnotation?.includes(annotation.id)}
                isHovered={hoveredAnnotation === annotation.id}
                onSelect={() => onSelectAnnotation?.([annotation.id])}
                onHover={() => onHoverAnnotation?.(annotation.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SidePanel4Tabs({ annotations, selectedAnnotation, hoveredAnnotation, onSelectAnnotation, onHoverAnnotation }: { 
  annotations: { id: number; label: string; color: 'orange' | 'blue' }[];
  selectedAnnotation?: number[]; 
  hoveredAnnotation?: number | null;
  onSelectAnnotation?: (ids: number[]) => void;
  onHoverAnnotation?: (id: number | null) => void;
}) {
  return (
    <div className="bg-white relative size-full" data-name="🩷 Side panel- 4 tabs">
      <div className="box-border content-stretch flex flex-col gap-[16px] items-start pb-[24px] pt-0 px-0 relative size-full">
        <ToolTab />
        <TagsContent 
          annotations={annotations}
          selectedAnnotation={selectedAnnotation} 
          hoveredAnnotation={hoveredAnnotation}
          onSelectAnnotation={onSelectAnnotation}
          onHoverAnnotation={onHoverAnnotation}
        />
      </div>
      <div aria-hidden="true" className="absolute border-[0px_1px_0px_0px] border-[rgba(83,88,127,0.16)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}