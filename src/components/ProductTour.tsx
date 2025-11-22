import { useState, useEffect } from 'react';
import ProductTourContainer from './ProductTourContainer';

interface ProductTourProps {
  isOpen: boolean;
  onClose: () => void;
  currentStep: number;
  onNext: () => void;
  onBack: () => void;
}

const tabNames = ['Symbol', 'Mapping', 'Connection'];

export function ProductTour({ isOpen, onClose, currentStep, onNext, onBack }: ProductTourProps) {
  const [tabPosition, setTabPosition] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  const [modalPosition, setModalPosition] = useState<{ top: number; left: number } | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    // Find the active tab element based on current step
    const findActiveTab = () => {
      const targetTabName = tabNames[currentStep];
      const allElements = document.querySelectorAll('p');
      
      for (const el of allElements) {
        if (el.textContent?.trim() === targetTabName) {
          const rect = el.getBoundingClientRect();
          
          // Add some padding around the individual tab text
          const padding = 8;
          
          setTabPosition({
            top: rect.top - padding,
            left: rect.left - padding,
            width: rect.width + padding * 2,
            height: rect.height + padding * 2,
          });
          
          // Position modal below the individual tab
          const modalWidth = 300;
          const centerPosition = rect.left + rect.width / 2 - modalWidth / 2;
          const minLeftPosition = 16; // Minimum distance from left edge
          const maxLeftPosition = window.innerWidth - modalWidth - 16; // Maximum distance from right edge
          
          setModalPosition({
            top: rect.bottom + 16,
            left: Math.max(minLeftPosition, Math.min(centerPosition, maxLeftPosition)),
          });
          break;
        }
      }
    };

    findActiveTab();

    const handleResize = () => findActiveTab();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen, currentStep]);

  if (!isOpen) return null;

  const handleNext = () => {
    if (currentStep < 2) {
      onNext();
    } else {
      onClose();
    }
  };

  return (
    <>
      {/* SVG Overlay with cutout for the active tab */}
      {tabPosition && (
        <svg
          className="fixed inset-0 z-[100] pointer-events-none"
          style={{ width: '100vw', height: '100vh' }}
        >
          <defs>
            <mask id="tab-spotlight-mask">
              {/* White rectangle covers everything */}
              <rect x="0" y="0" width="100%" height="100%" fill="white" />
              {/* Black rectangle creates the cutout (spotlight area) */}
              <rect
                x={tabPosition.left}
                y={tabPosition.top}
                width={tabPosition.width}
                height={tabPosition.height}
                fill="black"
                rx="8"
              />
            </mask>
          </defs>
          {/* Dark overlay with mask applied */}
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="rgba(0, 0, 0, 0.7)"
            mask="url(#tab-spotlight-mask)"
            onClick={onClose}
            className="pointer-events-auto cursor-pointer"
          />
        </svg>
      )}

      {/* Tour modal positioned below active tab */}
      {modalPosition && (
        <div
          className="fixed z-[101] w-[300px]"
          style={{
            top: `${modalPosition.top}px`,
            left: `${modalPosition.left}px`,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <ProductTourContainer
            step={currentStep}
            onClose={onClose}
            onNext={handleNext}
            onBack={onBack}
          />
        </div>
      )}
    </>
  );
}