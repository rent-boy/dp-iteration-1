function BoundingBox() {
  return (
    <div className="absolute bg-[rgba(52,128,247,0.16)] inset-[-2px]" data-name="🩷 Bounding box">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-[-0.5px] pointer-events-none" />
    </div>
  );
}

export default function NewAnnotation() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative size-full" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#e76522] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#e76522] border-solid inset-0 pointer-events-none" />
      </div>
      <BoundingBox />
    </div>
  );
}