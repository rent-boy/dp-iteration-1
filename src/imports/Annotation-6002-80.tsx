export default function Annotation() {
  return (
    <div className="relative size-full" data-name="Annotation">
      <div aria-hidden="true" className="absolute border-2 border-[#be95ff] border-dashed inset-0 pointer-events-none" />
      <div className="absolute bg-[#be95ff] inset-0 opacity-[0.16]" data-name="Background" />
    </div>
  );
}