import svgPaths from "./svg-kxil24g0ml";
import imgImage52 from "figma:asset/a1d57424456e55cc17af34e5fe2495e93302c013.png";
import imgImage53 from "figma:asset/e356b51e41105c2791db375dcce61c8bffc326d8.png";

export default function ToolIntro() {
  return (
    <div className="content-stretch flex isolate items-center relative size-full" data-name="Tool intro">
      <div className="absolute h-[390.5px] left-[56px] top-[117px] w-[300px] z-[3]" data-name="image 52">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage52} />
      </div>
      <div className="absolute h-[1024px] left-0 top-0 w-[1440px] z-[2]" data-name="Subtract">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(0, 0, 0, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1440 1024">
            <path d={svgPaths.p6b5e900} fill="var(--fill-0, black)" fillOpacity="0.7" id="Subtract" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[1024px] left-0 top-0 w-[1440px] z-[1]" data-name="image 53">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage53} />
      </div>
    </div>
  );
}