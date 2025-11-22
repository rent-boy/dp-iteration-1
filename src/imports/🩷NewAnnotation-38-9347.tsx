function SmallCircle() {
  return (
    <div className="absolute bg-white bottom-[-2px] left-[-2px] rounded-[100px] size-[4px]" data-name="Small circle">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function SmallCircle1() {
  return (
    <div className="absolute bg-white bottom-[-2px] right-[-2px] rounded-[100px] size-[4px]" data-name="Small circle">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function SmallCircle2() {
  return (
    <div className="absolute bg-white bottom-[-2px] left-1/2 rounded-[100px] size-[4px] translate-x-[-50%]" data-name="Small circle">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function SmallCircle3() {
  return (
    <div className="absolute bg-white right-[-2px] rounded-[100px] size-[4px] top-[-2px]" data-name="Small circle">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function SmallCircle4() {
  return (
    <div className="absolute bg-white right-[-2px] rounded-[100px] size-[4px] top-[calc(50%+0.5px)] translate-y-[-50%]" data-name="Small circle">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function SmallCircle5() {
  return (
    <div className="absolute bg-white left-[-2px] rounded-[100px] size-[4px] top-[-2px]" data-name="Small circle">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function SmallCircle6() {
  return (
    <div className="absolute bg-white left-[-2px] rounded-[100px] size-[4px] top-[calc(50%+0.5px)] translate-y-[-50%]" data-name="Small circle">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function SmallCircle7() {
  return (
    <div className="absolute bg-white left-1/2 rounded-[100px] size-[4px] top-[-2px] translate-x-[-50%]" data-name="Small circle">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function BoundingBox() {
  return (
    <div className="absolute bg-[rgba(52,128,247,0.16)] inset-[-2px]" data-name="🩷 Bounding box">
      <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-[-0.5px] pointer-events-none" />
      <SmallCircle />
      <SmallCircle1 />
      <SmallCircle2 />
      <SmallCircle3 />
      <SmallCircle4 />
      <SmallCircle5 />
      <SmallCircle6 />
      <SmallCircle7 />
    </div>
  );
}

export default function NewAnnotation() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative size-full" data-name="🩷 New Annotation">
      <div className="basis-0 bg-[#6daaff] grow min-h-px min-w-px opacity-50 relative shrink-0 w-full" data-name="Background">
        <div aria-hidden="true" className="absolute border-0 border-[#6daaff] border-solid inset-0 pointer-events-none" />
      </div>
      <BoundingBox />
    </div>
  );
}