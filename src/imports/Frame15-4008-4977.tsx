import svgPaths from "./svg-46m4501vhu";

function Annotation() {
  return (
    <div className="h-[38px] relative shrink-0 w-[80px]" data-name="Annotation">
      <div className="absolute bg-[#6daaff] inset-0 opacity-50" data-name="Background" />
    </div>
  );
}

function Box() {
  return (
    <div className="bg-[#f6f7fb] h-[64px] relative rounded-[4px] shrink-0 w-full" data-name="Box">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex h-[64px] items-center justify-center px-[24px] py-[4px] relative w-full">
          <Annotation />
        </div>
      </div>
    </div>
  );
}

function Padding() {
  return (
    <div className="relative shrink-0 w-full" data-name="Padding">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start pb-0 pt-[16px] px-[16px] relative w-full">
          <Box />
        </div>
      </div>
    </div>
  );
}

function Delete() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Delete">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Delete">
          <path clipRule="evenodd" d={svgPaths.p3d5b1f00} fill="var(--fill-0, black)" fillOpacity="0.7" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconOnly() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Icon Only">
      <Delete />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[6px] py-[4px] relative rounded-[4px] shrink-0" data-name="💠 Button">
      <IconOnly />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Frame">
      <p className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[18px] min-h-px min-w-px not-italic relative shrink-0 text-[13px] text-[rgba(0,0,0,0.9)] tracking-[-0.039px]">Annotation</p>
      <Button />
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-start px-[4px] py-px relative rounded-[4px] shrink-0" data-name="Frame">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.9)] text-nowrap whitespace-pre">FT</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-white box-border content-stretch flex gap-[8px] items-start px-[4px] py-px relative rounded-[4px] shrink-0" data-name="Frame">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.9)] text-nowrap whitespace-pre">089</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Frame">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.9)] text-nowrap whitespace-pre">FZZ-</p>
      <Frame1 />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.9)] text-nowrap whitespace-pre">-</p>
      <Frame2 />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.9)] text-nowrap whitespace-pre">-10191</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Frame">
      <Frame3 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Frame">
      <Frame />
      <Frame4 />
    </div>
  );
}

function AddMapping() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="./Add mapping">
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start justify-center p-[16px] relative w-full">
          <Frame5 />
        </div>
      </div>
    </div>
  );
}

export default function Frame6() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full">
      <Padding />
      <AddMapping />
    </div>
  );
}