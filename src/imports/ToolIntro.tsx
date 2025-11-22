import svgPaths from "./svg-kptaofwpx8";
import svgPathsNavrail from "./svg-f9s88y6l7o";
import SidePanel4Tabs from "./🩷SidePanel4Tabs";
import ContextTopbar from "./🩷ContextTopbar";
import { InfiniteCanvas } from "../components/InfiniteCanvas";
import { useState } from "react";
import RejectModal from "../components/RejectModal";
import RejectToast from "../components/RejectToast";
import ResourceSelectorModal from "../components/ResourceSelectorModal";
import AnnotationDetailPanel from "../components/AnnotationDetailPanel";
import { ProductTour } from "../components/ProductTour";

interface Annotation {
  id: number;
  left: number;
  top: number;
  width: number;
  height: number;
  color: 'orange' | 'blue';
  label: string;
}

export default function ToolIntro() {
  const [selectedAnnotation, setSelectedAnnotation] = useState<number[]>([]);
  const [hoveredAnnotation, setHoveredAnnotation] = useState<number | null>(null);
  
  // Product tour state
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [tourStep, setTourStep] = useState(0);

  // Rejection state
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [annotationsToReject, setAnnotationsToReject] = useState<number[]>([]);
  const [showRejectToast, setShowRejectToast] = useState(false);
  const [rejectedAnnotations, setRejectedAnnotations] = useState<Annotation[]>([]);
  
  // Create annotation state
  const [isCreatingAnnotation, setIsCreatingAnnotation] = useState(false);
  const [showResourceSelector, setShowResourceSelector] = useState(false);
  const [pendingAnnotation, setPendingAnnotation] = useState<{left: number; top: number; width: number; height: number} | null>(null);
  
  const [annotations, setAnnotations] = useState<Annotation[]>([
    { id: 1, left: 88, top: 45, width: 143, height: 29, color: 'blue', label: 'TI-15A' },
    { id: 2, left: 88, top: 180, width: 143, height: 29, color: 'orange', label: 'T-180A' },
    { id: 3, left: 481, top: 371, width: 27, height: 28, color: 'orange', label: 'FY-371' },
    { id: 4, left: 867, top: 371, width: 27, height: 28, color: 'blue', label: 'FC-371' },
    { id: 5, left: 485, top: 375, width: 27, height: 28, color: 'orange', label: 'FE-371' },
    { id: 6, left: 801, top: 371, width: 27, height: 28, color: 'blue', label: 'FT-371' },
    { id: 7, left: 490, top: 380, width: 27, height: 28, color: 'blue', label: 'PC-371' },
    { id: 8, left: 766, top: 371, width: 27, height: 28, color: 'orange', label: 'PY4871' },
    { id: 9, left: 481, top: 505, width: 27, height: 28, color: 'blue', label: 'FT-505' },
    { id: 10, left: 867, top: 505, width: 27, height: 28, color: 'orange', label: 'FO5867' },
    { id: 11, left: 429, top: 505, width: 27, height: 28, color: 'orange', label: 'FE5429' },
    { id: 12, left: 801, top: 505, width: 27, height: 28, color: 'blue', label: 'PI-501' },
    { id: 13, left: 88, top: 726, width: 143, height: 29, color: 'blue', label: 'PY-726' },
    { id: 14, left: 88, top: 820, width: 143, height: 29, color: 'orange', label: 'JA8220' },
  ]);

  const handleUpdateAnnotation = (id: number, updates: Partial<Annotation>) => {
    setAnnotations(prev => prev.map(ann => 
      ann.id === id ? { ...ann, ...updates } : ann
    ));
  };

  // Rejection handlers
  const handleInitiateReject = (ids: number[]) => {
    setAnnotationsToReject(ids);
    setShowRejectModal(true);
  };

  const handleConfirmReject = () => {
    // Store rejected annotations for undo
    const toReject = annotations.filter(ann => annotationsToReject.includes(ann.id));
    setRejectedAnnotations(toReject);
    
    // Remove annotations
    setAnnotations(prev => prev.filter(ann => !annotationsToReject.includes(ann.id)));
    
    // Clear selection
    setSelectedAnnotation([]);
    
    // Close modal and show toast
    setShowRejectModal(false);
    setShowRejectToast(true);
  };

  const handleCancelReject = () => {
    setShowRejectModal(false);
    setAnnotationsToReject([]);
  };

  const handleUndoReject = () => {
    // Restore rejected annotations
    setAnnotations(prev => [...prev, ...rejectedAnnotations]);
    setRejectedAnnotations([]);
    setShowRejectToast(false);
  };

  const handleDismissToast = () => {
    setShowRejectToast(false);
    setRejectedAnnotations([]);
  };

  // Create annotation handlers
  const handleStartCreatingAnnotation = (left: number, top: number, width: number, height: number) => {
    console.log('Starting to create annotation at:', left, top, width, height);
    setPendingAnnotation({left, top, width, height});
    setShowResourceSelector(true);
  };

  const handleSelectAsset = (asset: {id: string; name: string; title: string; description: string}) => {
    console.log('Asset selected:', asset);
    if (pendingAnnotation) {
      const newAnnotation: Annotation = {
        id: Math.max(0, ...annotations.map(a => a.id)) + 1,
        left: pendingAnnotation.left,
        top: pendingAnnotation.top,
        width: pendingAnnotation.width,
        height: pendingAnnotation.height,
        color: 'blue', // User-created annotations are always blue and verified
        label: asset.name
      };
      setAnnotations(prev => [...prev, newAnnotation]);
      setEditedAnnotations(prev => new Set([...prev, newAnnotation.id]));
      setSelectedAnnotation([newAnnotation.id]);
      setPendingAnnotation(null);
      setShowResourceSelector(false);
      setIsCreatingAnnotation(false);
    }
  };

  const handleCancelCreateAnnotation = () => {
    console.log('Cancelled creating annotation');
    setIsCreatingAnnotation(false);
    setPendingAnnotation(null);
    setShowResourceSelector(false);
  };

  const handleToggleCreateMode = () => {
    setIsCreatingAnnotation(!isCreatingAnnotation);
  };

  const handleStartTour = () => {
    setIsTourOpen(true);
    setTourStep(0);
  };

  const handleCloseTour = () => {
    setIsTourOpen(false);
    setTourStep(0);
  };

  const handleNextStep = () => {
    setTourStep(prev => prev + 1);
  };

  const handleBackStep = () => {
    setTourStep(prev => Math.max(0, prev - 1));
  };

  return (
    <div className="flex h-screen bg-[#1e1e1e]">
      {/* Navrail - Left Sidebar */}
      <div className="w-[56px] bg-[#18191f] flex flex-col items-center border-r border-[#3e3e3e] relative z-10 rounded-bl-[12px] pt-[6px]">
        {/* Collapse/Expand button */}
        <button className="w-full h-[28px] flex items-center justify-center text-white/82 hover:bg-white/5 transition-colors rounded-[6px]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path clipRule="evenodd" d={svgPathsNavrail.p1e12280} fill="currentColor" fillOpacity="0.82" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPathsNavrail.p16327400} fill="currentColor" fillOpacity="0.82" fillRule="evenodd" />
          </svg>
        </button>

        {/* Workspace Logo */}
        <div className="w-full flex items-center justify-center mt-[4px]">
          <div className="bg-[#39bbb8] overflow-clip relative rounded-[4px] size-[28px]">
            <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                <path clipRule="evenodd" d={svgPathsNavrail.p64a6400} fill="#14151B" fillRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Icon Separator */}
        <div className="w-full px-[14px] my-[24px]">
          {/* World/Globe Icon */}
          <button className="bg-[rgba(255,255,255,0.1)] relative rounded-[4px] w-full h-[36px] hover:bg-[rgba(255,255,255,0.15)] transition-colors">
            <div className="absolute border border-[rgba(255,255,255,0.08)] border-solid inset-0 pointer-events-none rounded-[4px]" />
            <div className="flex items-center justify-center size-full">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path clipRule="evenodd" d={svgPathsNavrail.p167e7600} fill="white" fillOpacity="0.82" fillRule="evenodd" />
              </svg>
            </div>
          </button>
        </div>

        {/* Top Navigation Icons */}
        <div className="w-full px-[12px] flex flex-col gap-[4px]">
          {/* Home Icon */}
          <button className="bg-transparent box-border h-[36px] flex items-center justify-center rounded-[4px] hover:bg-white/5 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d={svgPathsNavrail.p3e8df480} fill="#6F6F73" />
              <path d={svgPathsNavrail.p13c52c00} fill="#C6C6C6" opacity="0.8" />
              <path d={svgPathsNavrail.p11b58b00} fill="#C6C6C6" opacity="0.8" />
            </svg>
          </button>

          {/* Search/Data Explorer Icon */}
          <button className="bg-transparent h-[36px] flex items-center justify-center rounded-[4px] hover:bg-white/5 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d={svgPathsNavrail.p36d63800} fill="#6F6F73" />
              <path clipRule="evenodd" d={svgPathsNavrail.p32dc1f00} fill="#C6C6C6" fillRule="evenodd" opacity="0.8" />
            </svg>
          </button>

          {/* Data Catalog Icon */}
          <button className="bg-transparent h-[36px] flex items-center justify-center rounded-[4px] hover:bg-white/5 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path clipRule="evenodd" d={svgPathsNavrail.p1139d700} fill="#C6C6C6" fillRule="evenodd" opacity="0.8" />
              <path d={svgPathsNavrail.p7cfca70} fill="#C6C6C6" opacity="0.8" />
              <path clipRule="evenodd" d={svgPathsNavrail.p3740900} fill="#6F6F73" fillRule="evenodd" opacity="0.8" />
            </svg>
          </button>

          {/* Data Models Icon */}
          <button className="bg-transparent h-[36px] flex items-center justify-center rounded-[4px] hover:bg-white/5 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <ellipse cx="7.66667" cy="5" fill="#6F6F73" rx="4.33333" ry="4.33333" />
              <ellipse cx="11" cy="8.33333" fill="#C6C6C6" opacity="0.8" rx="4.33333" ry="4.33333" />
              <ellipse cx="7.66667" cy="11" fill="#6F6F73" rx="4.33333" ry="4.33333" />
              <ellipse cx="5" cy="8.33333" fill="#C6C6C6" opacity="0.8" rx="4.33333" ry="4.33333" />
            </svg>
          </button>
        </div>

        {/* Folder Section with Labels */}
        <div className="w-full flex flex-col gap-[8px] mt-[8px]">
          {/* Integrate */}
          <button className="bg-transparent content-stretch flex items-start relative rounded-[4px] hover:bg-white/5 transition-colors">
            <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-center justify-center w-[56px]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path clipRule="evenodd" d={svgPathsNavrail.p355e5980} fill="white" fillOpacity="0.95" fillRule="evenodd" />
              </svg>
              <div className="w-full px-[8px]">
                <p className="font-['Inter',sans-serif] font-medium text-[8px] text-[rgba(255,255,255,0.82)] text-center tracking-[0.08px] overflow-ellipsis overflow-hidden whitespace-nowrap">Integrate</p>
              </div>
            </div>
          </button>

          {/* Contextualize - Selected */}
          <button className="bg-[rgba(255,255,255,0.1)] content-stretch flex items-start relative rounded-[4px]">
            <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-center justify-center w-[56px]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path clipRule="evenodd" d={svgPathsNavrail.p355e5980} fill="#39BBB8" fillRule="evenodd" />
              </svg>
              <div className="w-full px-[8px]">
                <p className="font-['Inter',sans-serif] font-medium text-[8px] text-[#39bbb8] text-center tracking-[0.08px] overflow-ellipsis overflow-hidden whitespace-nowrap">Contextualize</p>
              </div>
              <div className="absolute bg-[#39bbb8] h-[36px] left-0 rounded-br-[2px] rounded-tr-[2px] top-0 w-[4px]" />
            </div>
          </button>

          {/* Build solutions */}
          <button className="bg-transparent content-stretch flex items-start relative rounded-[4px] hover:bg-white/5 transition-colors">
            <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-center justify-center w-[56px]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path clipRule="evenodd" d={svgPathsNavrail.p355e5980} fill="white" fillOpacity="0.95" fillRule="evenodd" />
              </svg>
              <div className="w-full px-[8px]">
                <p className="font-['Inter',sans-serif] font-medium text-[8px] text-[rgba(255,255,255,0.82)] text-center tracking-[0.08px] overflow-ellipsis overflow-hidden whitespace-nowrap">Build solutions</p>
              </div>
            </div>
          </button>

          {/* Configure */}
          <button className="bg-transparent content-stretch flex items-start relative rounded-[4px] hover:bg-white/5 transition-colors">
            <div className="content-stretch flex flex-col gap-[4px] h-[36px] items-center justify-center w-[56px]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path clipRule="evenodd" d={svgPathsNavrail.p355e5980} fill="white" fillOpacity="0.95" fillRule="evenodd" />
              </svg>
              <div className="w-full px-[8px]">
                <p className="font-['Inter',sans-serif] font-medium text-[8px] text-[rgba(255,255,255,0.82)] text-center tracking-[0.08px] overflow-ellipsis overflow-hidden whitespace-nowrap">Configure</p>
              </div>
            </div>
          </button>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Bottom Navigation Icons */}
        <div className="w-full px-[12px] flex flex-col gap-[4px] pb-[12px]">
          {/* Notifications with badge */}
          <button className="bg-transparent h-[36px] relative flex items-center justify-center rounded-[4px] hover:bg-white/5 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path clipRule="evenodd" d={svgPathsNavrail.p32ce7180} fill="white" fillOpacity="0.82" fillRule="evenodd" />
            </svg>
            <div className="absolute bg-[#fa4d56] left-[28px] rounded-[4px] size-[12px] top-[6px]">
              <div className="absolute border-2 border-[#18191f] border-solid inset-0 pointer-events-none rounded-[4px]" />
            </div>
          </button>

          {/* Help */}
          <button className="bg-transparent h-[36px] flex items-center justify-center rounded-[4px] hover:bg-white/5 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path clipRule="evenodd" d={svgPathsNavrail.p244a6c80} fill="white" fillOpacity="0.82" fillRule="evenodd" />
            </svg>
          </button>

          {/* Account */}
          <button className="bg-transparent h-[36px] flex items-center justify-center rounded-[4px] hover:bg-white/5 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path clipRule="evenodd" d={svgPathsNavrail.p22506700} fill="white" fillOpacity="0.82" fillRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col border-t-[10px] border-r-[10px] border-b-[10px] border-[#1e1e1e] rounded-tr-[12px] rounded-br-[12px]">
        {/* Top Header */}
        <div className="h-[48px] bg-[#1e1e1e] rounded-tr-[4px]">
          <ContextTopbar onTourClick={handleStartTour} />
        </div>

        {/* Content Area */}
        <div className="flex-1 flex rounded-br-[4px] overflow-hidden">
          {/* Left Panel */}
          <div className="w-[268px] bg-white border-r border-gray-300 rounded-bl-[4px]">
            {selectedAnnotation.length === 1 ? (
              <AnnotationDetailPanel
                annotation={{
                  id: selectedAnnotation[0],
                  label: annotations.find(a => a.id === selectedAnnotation[0])?.label || '',
                  color: annotations.find(a => a.id === selectedAnnotation[0])?.color || 'blue',
                }}
                onClose={() => setSelectedAnnotation([])}
                onPrevious={() => {
                  const currentIndex = annotations.findIndex(a => a.id === selectedAnnotation[0]);
                  if (currentIndex > 0) {
                    setSelectedAnnotation([annotations[currentIndex - 1].id]);
                  }
                }}
                onNext={() => {
                  const currentIndex = annotations.findIndex(a => a.id === selectedAnnotation[0]);
                  if (currentIndex < annotations.length - 1) {
                    setSelectedAnnotation([annotations[currentIndex + 1].id]);
                  }
                }}
                onVerify={() => {
                  // Convert orange annotation to blue when verified
                  const annotation = annotations.find(a => a.id === selectedAnnotation[0]);
                  if (annotation && annotation.color === 'orange') {
                    handleUpdateAnnotation(annotation.id, { color: 'blue' });
                  }
                }}
                onDelete={() => {
                  // Delete the annotation
                  const idToDelete = selectedAnnotation[0];
                  setAnnotations(prev => prev.filter(a => a.id !== idToDelete));
                  setSelectedAnnotation([]);
                }}
                hasPrevious={annotations.findIndex(a => a.id === selectedAnnotation[0]) > 0}
                hasNext={annotations.findIndex(a => a.id === selectedAnnotation[0]) < annotations.length - 1}
              />
            ) : (
              <SidePanel4Tabs 
                annotations={annotations}
                selectedAnnotation={selectedAnnotation} 
                onSelectAnnotation={setSelectedAnnotation}
                hoveredAnnotation={hoveredAnnotation}
                onHoverAnnotation={setHoveredAnnotation}
              />
            )}
          </div>

          {/* Main Canvas Area */}
          <div className="flex-1 bg-[#f5f5f5] relative flex flex-col">
            {/* Canvas */}
            <div className="flex-1">
              <InfiniteCanvas 
                annotations={annotations}
                selectedAnnotation={selectedAnnotation}
                onSelectAnnotation={setSelectedAnnotation}
                hoveredAnnotation={hoveredAnnotation}
                onHoverAnnotation={setHoveredAnnotation}
                onUpdateAnnotation={handleUpdateAnnotation}
                onReject={handleInitiateReject}
                onStartCreatingAnnotation={handleStartCreatingAnnotation}
                isCreatingAnnotation={isCreatingAnnotation}
              />
            </div>

            {/* Reject Toast - positioned within canvas area */}
            {showRejectToast && (
              <RejectToast
                count={rejectedAnnotations.length}
                onUndo={handleUndoReject}
                onDismiss={handleDismissToast}
              />
            )}
          </div>
        </div>
      </div>



      {/* Reject Modal */}
      {showRejectModal && (
        <RejectModal
          count={annotationsToReject.length}
          onCancel={handleCancelReject}
          onConfirm={handleConfirmReject}
        />
      )}

      {/* Resource Selector Modal */}
      {showResourceSelector && (
        <ResourceSelectorModal
          onSelect={handleSelectAsset}
          onClose={handleCancelCreateAnnotation}
        />
      )}

      {/* Product Tour */}
      <ProductTour
        isOpen={isTourOpen}
        onClose={handleCloseTour}
        currentStep={tourStep}
        onNext={handleNextStep}
        onBack={handleBackStep}
      />
    </div>
  );
}