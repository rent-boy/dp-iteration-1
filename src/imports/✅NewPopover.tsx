import svgPaths from "./svg-zhjif21562";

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

function TopCenterBeak() {
  return (
    <div className="h-0 relative w-full" data-name="Top center beak">
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col h-0 items-center px-[6px] py-0 relative w-full">
          <Beak />
        </div>
      </div>
    </div>
  );
}

function Subheader({ type }: { type: 'verified' | 'suggested' }) {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Subheader">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] text-[rgba(255,255,255,0.72)] text-nowrap whitespace-pre">
        {type === 'verified' ? 'Verified annotation' : 'Suggested annotation'}
      </p>
    </div>
  );
}

function TitleInfo({ label, type }: { label: string; type: 'verified' | 'suggested' }) {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px relative shrink-0" data-name="Title info">
      <p className="[white-space-collapse:collapse] font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-[rgba(255,255,255,0.95)] text-nowrap tracking-[-0.084px] w-full">{label}</p>
      <Subheader type={type} />
    </div>
  );
}

function Edit() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Edit">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Edit">
          <path clipRule="evenodd" d={svgPaths.p1cdfb500} fill="var(--fill-0, white)" fillOpacity="0.82" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TechnicalIconButtonStandard({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="bg-[rgba(0,0,0,0)] box-border content-stretch flex h-[28px] items-center justify-center px-[6px] py-0 relative rounded-[4px] shrink-0 cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors" 
      data-name="🛠️ Technical icon button (standard)"
      onClick={onClick}
    >
      <Edit />
    </div>
  );
}

function SubAction({ onEdit }: { onEdit?: () => void }) {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Sub Action 1">
      <TechnicalIconButtonStandard onClick={onEdit} />
    </div>
  );
}

function Header({ label, type, onEdit }: { label: string; type: 'verified' | 'suggested'; onEdit?: () => void }) {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Header">
      <TitleInfo label={label} type={type} />
      <SubAction onEdit={onEdit} />
    </div>
  );
}

function Description({ text }: { text: string }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Description">
      <p className="-webkit-box font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] text-[rgba(255,255,255,0.95)] w-full">{text}</p>
    </div>
  );
}

function Content({ label, type, description, onEdit }: { label: string; type: 'verified' | 'suggested'; description: string; onEdit?: () => void }) {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Content">
      <Header label={label} type={type} onEdit={onEdit} />
      <Description text={description} />
    </div>
  );
}

function Content1({ label, type, description, onEdit }: { label: string; type: 'verified' | 'suggested'; description: string; onEdit?: () => void }) {
  return (
    <div className="basis-0 content-stretch flex gap-[6px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Content">
      <Content label={label} type={type} description={description} onEdit={onEdit} />
    </div>
  );
}

function Top({ label, type, description, onEdit }: { label: string; type: 'verified' | 'suggested'; description: string; onEdit?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Top">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start px-[10px] py-0 relative w-full">
          <Content1 label={label} type={type} description={description} onEdit={onEdit} />
        </div>
      </div>
    </div>
  );
}

function Content2({ label, type, description, onEdit }: { label: string; type: 'verified' | 'suggested'; description: string; onEdit?: () => void }) {
  return (
    <div className="box-border content-stretch flex flex-col gap-[4px] items-start px-0 py-[4px] relative shrink-0 w-full" data-name="Content">
      <Top label={label} type={type} description={description} onEdit={onEdit} />
    </div>
  );
}

function Item({ label, type, description, onEdit }: { label: string; type: 'verified' | 'suggested'; description: string; onEdit?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-full" data-name=".🛠️ item">
      <Content2 label={label} type={type} description={description} onEdit={onEdit} />
    </div>
  );
}

function Items({ label, type, description, onEdit }: { label: string; type: 'verified' | 'suggested'; description: string; onEdit?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Items">
      <Item label={label} type={type} description={description} onEdit={onEdit} />
    </div>
  );
}

function List({ label, type, description, onEdit }: { label: string; type: 'verified' | 'suggested'; description: string; onEdit?: () => void }) {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px overflow-clip relative shrink-0" data-name="List">
      <Items label={label} type={type} description={description} onEdit={onEdit} />
    </div>
  );
}

function PopoverPlaceholder({ label, type, description, onEdit }: { label: string; type: 'verified' | 'suggested'; description: string; onEdit?: () => void }) {
  return (
    <div className="basis-0 content-stretch flex grow items-start max-h-[300px] min-h-px min-w-px overflow-clip relative shrink-0" data-name="🛠️ Popover placeholder">
      <List label={label} type={type} description={description} onEdit={onEdit} />
    </div>
  );
}

function Body({ label, type, description, onEdit }: { label: string; type: 'verified' | 'suggested'; description: string; onEdit?: () => void }) {
  return (
    <div className="box-border content-stretch flex items-start pb-[4px] pt-0 px-0 relative shrink-0 w-full" data-name="Body">
      <PopoverPlaceholder label={label} type={type} description={description} onEdit={onEdit} />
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

function ButtonLabel() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Button label">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-center text-neutral-800 text-nowrap tracking-[-0.084px]">
        <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Verify</p>
      </div>
    </div>
  );
}

function CtaButton({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="basis-0 bg-white grow h-[28px] min-h-px min-w-px relative rounded-[4px] shrink-0 cursor-pointer hover:bg-gray-100 active:bg-gray-200 transition-colors" 
      data-name="CTA button"
      onClick={onClick}
    >
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[6px] h-[28px] items-center justify-center px-[8px] py-0 relative w-full">
          <CheckmarkAlternative />
          <ButtonLabel />
        </div>
      </div>
    </div>
  );
}

function Close() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Close">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Close">
          <path clipRule="evenodd" d={svgPaths.p22fef2f0} fill="var(--fill-0, #FB868A)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ButtonLabel1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Button label">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#fb868a] text-[14px] text-center text-nowrap tracking-[-0.084px]">
        <p className="leading-[20px] overflow-ellipsis overflow-hidden whitespace-pre">Reject</p>
      </div>
    </div>
  );
}

function TechnicalLabelButtonStandard({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="basis-0 bg-[rgba(0,0,0,0)] grow h-[28px] min-h-px min-w-px relative rounded-[4px] shrink-0 cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors" 
      data-name="🛠️ Technical label button (standard)"
      onClick={onClick}
    >
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[6px] h-[28px] items-center justify-center px-[8px] py-0 relative w-full">
          <Close />
          <ButtonLabel1 />
        </div>
      </div>
    </div>
  );
}

function Buttons({ type, onVerify, onReject }: { type: 'verified' | 'suggested'; onVerify?: () => void; onReject?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Buttons">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[4px] items-center pb-[10px] pt-0 px-[10px] relative w-full">
          {type === 'suggested' && <CtaButton onClick={onVerify} />}
          <TechnicalLabelButtonStandard onClick={onReject} />
        </div>
      </div>
    </div>
  );
}

function Content3({ label, type, description, onEdit, onVerify, onReject }: { 
  label: string; 
  type: 'verified' | 'suggested'; 
  description: string;
  onEdit?: () => void;
  onVerify?: () => void;
  onReject?: () => void;
}) {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-center pb-0 pt-[4px] px-0 relative shrink-0 w-full" data-name="Content">
      <Body label={label} type={type} description={description} onEdit={onEdit} />
      <Buttons type={type} onVerify={onVerify} onReject={onReject} />
    </div>
  );
}

function TopBottomBeaksContent({ label, type, description, onEdit, onVerify, onReject }: { 
  label: string; 
  type: 'verified' | 'suggested'; 
  description: string;
  onEdit?: () => void;
  onVerify?: () => void;
  onReject?: () => void;
}) {
  return (
    <div className="basis-0 bg-[#18191f] content-stretch flex flex-col grow items-start min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Top & bottom beaks + content">
      <Content3 label={label} type={type} description={description} onEdit={onEdit} onVerify={onVerify} onReject={onReject} />
      <div className="flex items-center justify-center relative shrink-0 w-full">
        <div className="flex-none w-full">
          <TopCenterBeak />
        </div>
      </div>
    </div>
  );
}

function Popover({ label, type, description, onEdit, onVerify, onReject }: { 
  label: string; 
  type: 'verified' | 'suggested'; 
  description: string;
  onEdit?: () => void;
  onVerify?: () => void;
  onReject?: () => void;
}) {
  return (
    <div className="basis-0 box-border content-stretch flex grow items-start max-w-[600px] min-h-px min-w-[256px] relative shadow-[0px_1px_16px_4px_rgba(79,82,104,0.1),0px_1px_8px_0px_rgba(79,82,104,0.08),0px_1px_2px_0px_rgba(79,82,104,0.24)] shrink-0" data-name="🔸 Popover">
      <TopBottomBeaksContent label={label} type={type} description={description} onEdit={onEdit} onVerify={onVerify} onReject={onReject} />
    </div>
  );
}

interface NewPopoverProps {
  label: string;
  type: 'verified' | 'suggested';
  description?: string;
  onEdit?: () => void;
  onVerify?: () => void;
  onReject?: () => void;
}

export default function NewPopover({ 
  label, 
  type, 
  description = "E99205 Temperature Indicator on M421 in some random oil plant outside Oslo",
  onEdit,
  onVerify,
  onReject
}: NewPopoverProps) {
  return (
    <div className="content-stretch flex items-start relative size-full" data-name="✅New Popover">
      <Popover label={label} type={type} description={description} onEdit={onEdit} onVerify={onVerify} onReject={onReject} />
    </div>
  );
}