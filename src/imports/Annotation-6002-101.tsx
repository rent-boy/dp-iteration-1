function TopLeft() {
  return (
    <div className="absolute bg-white left-[-2px] rounded-[100px] size-[4px] top-[-2px]" data-name="Top left">
      <div aria-hidden="true" className="absolute border-2 border-[#8351df] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
    </div>
  );
}

function TopRight() {
  return (
    <div className="absolute bg-white right-[-2px] rounded-[100px] size-[4px] top-[-2px]" data-name="Top right">
      <div aria-hidden="true" className="absolute border-2 border-[#8351df] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
    </div>
  );
}

function BottomLeft() {
  return (
    <div className="absolute bg-white bottom-[-2px] left-[-2px] rounded-[100px] size-[4px]" data-name="Bottom left">
      <div aria-hidden="true" className="absolute border-2 border-[#8351df] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
    </div>
  );
}

function BottomRight() {
  return (
    <div className="absolute bg-white bottom-[-2px] right-[-2px] rounded-[100px] size-[4px]" data-name="Bottom right">
      <div aria-hidden="true" className="absolute border-2 border-[#8351df] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
    </div>
  );
}

export default function Annotation() {
  return (
    <div className="relative size-full" data-name="Annotation">
      <div aria-hidden="true" className="absolute border-2 border-[#8351df] border-dashed inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex items-center justify-center p-[4px] relative size-full">
          <div className="absolute bg-[#8351df] inset-0 opacity-[0.16]" data-name="Background" />
          <TopLeft />
          <TopRight />
          <BottomLeft />
          <BottomRight />
        </div>
      </div>
    </div>
  );
}