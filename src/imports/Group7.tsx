function BoundingBox() {
  return (
    <div className="absolute bg-[rgba(52,128,247,0.16)] inset-[-2px]" data-name="🩷 Bounding box">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-[-0.5px] pointer-events-none" />
    </div>
  );
}

function NewAnnotation() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[2px] top-[2px] w-[34px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#6daaff] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#6daaff] border-solid inset-0 pointer-events-none" />
      </div>
      <BoundingBox />
    </div>
  );
}

function BoundingBox1() {
  return (
    <div className="absolute bg-[rgba(52,128,247,0.16)] inset-[-2px]" data-name="🩷 Bounding box">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-[-0.5px] pointer-events-none" />
    </div>
  );
}

function NewAnnotation1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[88px] top-[251px] w-[34px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#6daaff] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#6daaff] border-solid inset-0 pointer-events-none" />
      </div>
      <BoundingBox1 />
    </div>
  );
}

function BoundingBox2() {
  return (
    <div className="absolute bg-[rgba(52,128,247,0.16)] inset-[-2px]" data-name="🩷 Bounding box">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-[-0.5px] pointer-events-none" />
    </div>
  );
}

function NewAnnotation2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[28px] items-start left-[2px] top-[419px] w-[34px]" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#6daaff] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#6daaff] border-solid inset-0 pointer-events-none" />
      </div>
      <BoundingBox2 />
    </div>
  );
}

function BoundingBox3() {
  return (
    <div className="absolute bg-[rgba(52,128,247,0.16)] h-[449px] left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] w-[124px]" data-name="🩷 Bounding box">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-[-0.5px] pointer-events-none" />
    </div>
  );
}

export default function Group() {
  return (
    <div className="relative size-full">
      <NewAnnotation />
      <NewAnnotation1 />
      <NewAnnotation2 />
      <BoundingBox3 />
    </div>
  );
}