import { useState } from "react";

interface Asset {
  id: string;
  name: string;
  title: string;
  description: string;
}

const mockAssets: Asset[] = [
  { id: "1", name: "22PT1019-MF_22_0132_P007", title: "Pressure Transmitter", description: "High-pressure sensor for monitoring process conditions in the main reactor vessel" },
  { id: "2", name: "22PT1020-MF_22_0132_P008", title: "Pressure Indicator", description: "Digital pressure reading device for secondary cooling loop monitoring" },
  { id: "3", name: "22PT1021-MF_22_0132_P009", title: "Temperature Sensor", description: "Thermal monitoring equipment for heat exchanger inlet temperature tracking" },
  { id: "4", name: "22FT1019-MF_22_0132_F001", title: "Flow Transmitter", description: "Ultrasonic flow measurement device for liquid transfer line monitoring" },
  { id: "5", name: "22FT1020-MF_22_0132_F002", title: "Flow Controller", description: "Automated flow regulation system for process stream management" },
  { id: "6", name: "22LT1019-MF_22_0132_L001", title: "Level Transmitter", description: "Radar-based level sensor for storage tank volume measurement" },
  { id: "7", name: "22LT1020-MF_22_0132_L002", title: "Level Switch", description: "High-level alarm switch for overflow protection in buffer vessels" },
  { id: "8", name: "22TT1019-MF_22_0132_T001", title: "Temperature Transmitter", description: "RTD temperature sensor for reactor temperature monitoring and control" },
];

interface ResourceSelectorModalProps {
  onSelect: (asset: Asset) => void;
  onClose: () => void;
}

export default function ResourceSelectorModal({ onSelect, onClose }: ResourceSelectorModalProps) {
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);

  const handleAssetClick = (asset: Asset) => {
    setSelectedAssetId(asset.id);
    // Immediately select and close
    onSelect(asset);
  };

  return (
    <div className="fixed right-0 top-0 bottom-0 w-[680px] bg-white shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="border-b border-[rgba(83,88,127,0.16)] px-4 py-3 flex items-center justify-between">
        <h2 className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[16px] text-[rgba(0,0,0,0.9)] tracking-[-0.176px]">
          Explore and select your data
        </h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M3.47 3.47a.75.75 0 011.06 0L8 6.94l3.47-3.47a.75.75 0 111.06 1.06L9.06 8l3.47 3.47a.75.75 0 11-1.06 1.06L8 9.06l-3.47 3.47a.75.75 0 01-1.06-1.06L6.94 8 3.47 4.53a.75.75 0 010-1.06z"
              fill="black"
              fillOpacity="0.7"
            />
          </svg>
        </button>
      </div>

      {/* Search Bar */}
      <div className="border-b border-[rgba(83,88,127,0.16)] px-8 py-6">
        <div className="bg-[rgba(235,238,247,0.32)] border border-[rgba(83,88,127,0.16)] rounded-lg px-4 py-3 flex items-center gap-4">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 16 16">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.5 7a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm-.82 4.74a6 6 0 111.06-1.06l2.79 2.79a.75.75 0 11-1.06 1.06l-2.79-2.79z"
              fill="black"
              fillOpacity="0.9"
            />
          </svg>
          <p className="font-['Inter:Medium',sans-serif] font-medium text-[14px] text-[rgba(0,0,0,0.9)] tracking-[-0.084px]">
            20PT
          </p>
        </div>
      </div>

      {/* Category Header */}
      <div className="px-8 py-6 border-b border-[rgba(83,88,127,0.16)]">
        <div className="flex items-start gap-3">
          <div className="bg-[rgba(57,162,99,0.1)] rounded-md p-2.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M2 3.25A1.25 1.25 0 013.25 2h9.5A1.25 1.25 0 0114 3.25v.5a1.25 1.25 0 01-1.25 1.25h-9.5A1.25 1.25 0 012 3.75v-.5zm0 5A1.25 1.25 0 013.25 7h9.5A1.25 1.25 0 0114 8.25v.5a1.25 1.25 0 01-1.25 1.25h-9.5A1.25 1.25 0 012 8.75v-.5zm1.25 3.75A1.25 1.25 0 002 13.25v-.5A1.25 1.25 0 013.25 11.5h9.5a1.25 1.25 0 011.25 1.25v.5a1.25 1.25 0 01-1.25 1.25h-9.5z"
                fill="#2C6935"
              />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-['Inter:Semi-bold',sans-serif] text-[14px] text-[rgba(0,0,0,0.9)] tracking-[-0.084px] mb-1">
              Equipment
            </h3>
            <p className="font-['Inter:Regular',sans-serif] font-normal text-[12px] text-[#8c8c8c] leading-[16px]">
              Cognite and Celanese are teaming up to streamline your data, including equipment details, sensor data, files, P&IDs, and more.
            </p>
          </div>
        </div>
      </div>

      {/* Asset List */}
      <div className="flex-1 overflow-y-auto bg-[rgba(235,238,247,0.32)]">
        <div className="border border-[rgba(83,88,127,0.16)] rounded-lg mx-8 my-5 overflow-hidden">
          {mockAssets.map((asset, index) => (
            <div
              key={asset.id}
              onClick={() => handleAssetClick(asset)}
              className={`bg-white px-4 py-4 flex items-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors ${
                index !== mockAssets.length - 1 ? 'border-b border-[rgba(83,88,127,0.16)]' : ''
              }`}
            >
              {/* Radio Button */}
              <div className="flex-shrink-0 w-9">
                <div className="w-4 h-4 rounded-full border-2 border-[rgba(83,88,127,0.24)] bg-white flex items-center justify-center">
                  {selectedAssetId === asset.id && (
                    <div className="w-2 h-2 rounded-full bg-blue-600" />
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-['Inter:Semi-bold',sans-serif] text-[14px] text-[rgba(0,0,0,0.9)] tracking-[-0.084px]">
                    {asset.name}
                  </p>
                  <div className="bg-[#f3f3f3] border border-[#c6c6c6] rounded-full px-1.5 py-0.5">
                    <span className="font-['Inter:Medium',sans-serif] font-medium text-[12px] text-[#25252a]">
                      SAP
                    </span>
                  </div>
                </div>
                <p className="font-['Inter:Regular',sans-serif] font-normal text-[13px] text-[#8c8c8c] leading-[18px] line-clamp-2">
                  {asset.description}
                </p>
              </div>

              {/* Metadata columns */}
              <div className="flex gap-8 flex-shrink-0">
                <div className="w-32">
                  <p className="font-['Inter:Regular',sans-serif] font-normal text-[12px] text-[#8c8c8c] leading-[16px]">
                    Title
                  </p>
                  <p className="font-['Inter:Medium',sans-serif] font-medium text-[14px] text-[rgba(0,0,0,0.9)] tracking-[-0.084px] leading-[20px]">
                    {asset.title}
                  </p>
                </div>
                <div className="w-32">
                  <p className="font-['Inter:Regular',sans-serif] font-normal text-[12px] text-[#8c8c8c] leading-[16px]">
                    Title
                  </p>
                  <p className="font-['Inter:Medium',sans-serif] font-medium text-[14px] text-[rgba(0,0,0,0.9)] tracking-[-0.084px] leading-[20px]">
                    Name
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}