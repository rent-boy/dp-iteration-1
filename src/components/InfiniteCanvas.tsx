import { useRef, useState, useEffect, useCallback } from 'react';
import NewAnnotation from '../imports/🩷NewAnnotation';
import Toolbar from '../imports/🔹Toolbar';
import ZoomToolbar from '../imports/🔹Toolbar-12-11755';
import NewPopover from '../imports/✅NewPopover';
import MultiSelectPopover from './MultiSelectPopover';
import diagramImage from 'figma:asset/e94a9663aa0c14e4081cd9005e44b97628d5b47f.png';

interface Annotation {
  id: number;
  left: number;
  top: number;
  width: number;
  height: number;
  color: 'orange' | 'blue';
  label: string;
}

// Removed hardcoded annotations - will receive from props

export function InfiniteCanvas({ 
  annotations: propAnnotations,
  selectedAnnotation, 
  onSelectAnnotation, 
  hoveredAnnotation,
  onHoverAnnotation,
  onUpdateAnnotation,
  onReject,
  onStartCreatingAnnotation,
  isCreatingAnnotation
}: { 
  annotations: Annotation[];
  selectedAnnotation: number[];
  onSelectAnnotation: (ids: number[]) => void;
  hoveredAnnotation: number | null;
  onHoverAnnotation: (id: number | null) => void;
  onUpdateAnnotation?: (id: number, updates: Partial<Annotation>) => void;
  onReject?: (ids: number[]) => void;
  onStartCreatingAnnotation?: (left: number, top: number, width: number, height: number) => void;
  isCreatingAnnotation?: boolean;
}) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(0.75);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isDraggingAnnotation, setIsDraggingAnnotation] = useState(false);
  const [draggedAnnotationId, setDraggedAnnotationId] = useState<number | null>(null);
  const [isResizing, setIsResizing] = useState(false);
  const [resizingAnnotation, setResizingAnnotation] = useState<Annotation | null>(null);
  const [resizeHandle, setResizeHandle] = useState<string | null>(null);
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0, left: 0, top: 0 });
  
  // Multi-selection state
  const [isDraggingMultiSelect, setIsDraggingMultiSelect] = useState(false);
  const [multiSelectDragStart, setMultiSelectDragStart] = useState({ x: 0, y: 0 });
  const [isResizingMultiSelect, setIsResizingMultiSelect] = useState(false);
  const [multiSelectResizeStart, setMultiSelectResizeStart] = useState<{
    x: number;
    y: number;
    minLeft: number;
    minTop: number;
    maxRight: number;
    maxBottom: number;
    annotations: Array<{ id: number; left: number; top: number; width: number; height: number }>;
  } | null>(null);
  
  // Touch state for pinch-to-zoom and two-finger pan
  const [initialTouchDistance, setInitialTouchDistance] = useState<number | null>(null);
  const [initialZoom, setInitialZoom] = useState<number>(0.75);
  const [lastTouchCenter, setLastTouchCenter] = useState<{ x: number; y: number } | null>(null);

  // Drag-to-select state
  const [isAreaSelecting, setIsAreaSelecting] = useState(false);
  const [selectionRect, setSelectionRect] = useState<{ startX: number; startY: number; endX: number; endY: number } | null>(null);

  // Create annotation state
  const [isDrawingNewAnnotation, setIsDrawingNewAnnotation] = useState(false);
  const [newAnnotationRect, setNewAnnotationRect] = useState<{ startX: number; startY: number; endX: number; endY: number } | null>(null);

  // Use annotations from props directly
  const annotations = propAnnotations;

  // Zoom into selected annotation - only on initial selection
  useEffect(() => {
    if (selectedAnnotation.length > 0 && canvasRef.current && !isDraggingAnnotation) {
      const annotation = annotations.find(a => a.id === selectedAnnotation[0]);
      if (annotation) {
        const canvasRect = canvasRef.current.getBoundingClientRect();
        const targetZoom = 2.0;
        
        // Diagram dimensions
        const diagramWidth = 1016;
        const diagramHeight = 905;
        const diagramCenterX = diagramWidth / 2;
        const diagramCenterY = diagramHeight / 2;
        
        // Calculate the center of the annotation in the diagram
        const annotationCenterX = annotation.left + annotation.width / 2;
        const annotationCenterY = annotation.top + annotation.height / 2;
        
        // Calculate offset from diagram center to annotation center
        const offsetX = annotationCenterX - diagramCenterX;
        const offsetY = annotationCenterY - diagramCenterY;
        
        // Calculate pan needed to center the annotation
        // When scaled, the offset grows by the zoom factor, so we need to counteract it
        const newPanX = -offsetX * targetZoom;
        const newPanY = -offsetY * targetZoom;
        
        setZoom(targetZoom);
        setPan({ x: newPanX, y: newPanY });
      }
    }
  }, [selectedAnnotation, annotations, isDraggingAnnotation]);

  // Document-level mouse event handlers for drag and resize
  useEffect(() => {
    let animationFrameId: number;
    
    const handleDocumentMouseMove = (e: MouseEvent) => {
      if (isDraggingAnnotation && draggedAnnotationId !== null && canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        
        // Convert screen coordinates to diagram coordinates
        const mouseX = (e.clientX - rect.left - pan.x - (rect.width / 2)) / zoom + (1016 / 2);
        const mouseY = (e.clientY - rect.top - pan.y - (rect.height / 2)) / zoom + (905 / 2);
        
        const newLeft = mouseX - dragStart.x;
        const newTop = mouseY - dragStart.y;
        
        setWorkingAnnotations(prevAnnotations => 
          prevAnnotations.map(a => 
            a.id === draggedAnnotationId 
              ? { ...a, left: newLeft, top: newTop } 
              : a
          )
        );
        setEditedInSession(prev => new Set([...prev, draggedAnnotationId]));
        
        // Edge detection for auto-scroll
        const edgeThreshold = 50; // pixels from edge to start scrolling
        const scrollSpeed = 5; // pixels per frame
        
        let scrollX = 0;
        let scrollY = 0;
        
        if (e.clientX - rect.left < edgeThreshold) {
          scrollX = scrollSpeed;
        } else if (rect.right - e.clientX < edgeThreshold) {
          scrollX = -scrollSpeed;
        }
        
        if (e.clientY - rect.top < edgeThreshold) {
          scrollY = scrollSpeed;
        } else if (rect.bottom - e.clientY < edgeThreshold) {
          scrollY = -scrollSpeed;
        }
        
        if (scrollX !== 0 || scrollY !== 0) {
          setPan(prevPan => ({
            x: prevPan.x + scrollX,
            y: prevPan.y + scrollY,
          }));
        }
      }
      
      if (isResizing && resizeHandle && resizingAnnotation !== null) {
        const dx = (e.clientX - resizeStart.x) / zoom;
        const dy = (e.clientY - resizeStart.y) / zoom;
        let newWidth = resizeStart.width;
        let newHeight = resizeStart.height;
        let newLeft = resizeStart.left;
        let newTop = resizeStart.top;

        switch (resizeHandle) {
          case 'nw':
            newWidth = Math.max(10, resizeStart.width - dx);
            newHeight = Math.max(10, resizeStart.height - dy);
            newLeft = resizeStart.left + (resizeStart.width - newWidth);
            newTop = resizeStart.top + (resizeStart.height - newHeight);
            break;
          case 'ne':
            newWidth = Math.max(10, resizeStart.width + dx);
            newHeight = Math.max(10, resizeStart.height - dy);
            newTop = resizeStart.top + (resizeStart.height - newHeight);
            break;
          case 'sw':
            newWidth = Math.max(10, resizeStart.width - dx);
            newHeight = Math.max(10, resizeStart.height + dy);
            newLeft = resizeStart.left + (resizeStart.width - newWidth);
            break;
          case 'se':
            newWidth = Math.max(10, resizeStart.width + dx);
            newHeight = Math.max(10, resizeStart.height + dy);
            break;
          case 'n':
            newHeight = Math.max(10, resizeStart.height - dy);
            newTop = resizeStart.top + (resizeStart.height - newHeight);
            break;
          case 's':
            newHeight = Math.max(10, resizeStart.height + dy);
            break;
          case 'w':
            newWidth = Math.max(10, resizeStart.width - dx);
            newLeft = resizeStart.left + (resizeStart.width - newWidth);
            break;
          case 'e':
            newWidth = Math.max(10, resizeStart.width + dx);
            break;
        }

        setWorkingAnnotations(prevAnnotations => 
          prevAnnotations.map(a => 
            a.id === resizingAnnotation.id 
              ? { ...a, left: newLeft, top: newTop, width: newWidth, height: newHeight } 
              : a
          )
        );
        setEditedInSession(prev => new Set([...prev, resizingAnnotation.id]));
      }
      
      if (isDraggingMultiSelect && multiSelectDragStart !== null && canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        
        // Convert screen coordinates to diagram coordinates
        const mouseX = (e.clientX - rect.left - pan.x - (rect.width / 2)) / zoom + (1016 / 2);
        const mouseY = (e.clientY - rect.top - pan.y - (rect.height / 2)) / zoom + (905 / 2);
        
        const dx = mouseX - multiSelectDragStart.x;
        const dy = mouseY - multiSelectDragStart.y;
        
        // Update drag start position for continuous movement
        setMultiSelectDragStart({ x: mouseX, y: mouseY });
        
        setWorkingAnnotations(prevAnnotations => 
          prevAnnotations.map(a => 
            selectedAnnotation.includes(a.id) 
              ? { ...a, left: a.left + dx, top: a.top + dy } 
              : a
          )
        );
        setEditedInSession(prev => new Set([...prev, ...selectedAnnotation]));
        
        // Edge detection for auto-scroll
        const edgeThreshold = 50; // pixels from edge to start scrolling
        const scrollSpeed = 5; // pixels per frame
        
        let scrollX = 0;
        let scrollY = 0;
        
        if (e.clientX - rect.left < edgeThreshold) {
          scrollX = scrollSpeed;
        } else if (rect.right - e.clientX < edgeThreshold) {
          scrollX = -scrollSpeed;
        }
        
        if (e.clientY - rect.top < edgeThreshold) {
          scrollY = scrollSpeed;
        } else if (rect.bottom - e.clientY < edgeThreshold) {
          scrollY = -scrollSpeed;
        }
        
        if (scrollX !== 0 || scrollY !== 0) {
          setPan(prevPan => ({
            x: prevPan.x + scrollX,
            y: prevPan.y + scrollY,
          }));
        }
      }
      
      if (isResizingMultiSelect && multiSelectResizeStart !== null && canvasRef.current && resizeHandle) {
        const rect = canvasRef.current.getBoundingClientRect();
        
        // Convert screen coordinates to diagram coordinates
        const mouseX = (e.clientX - rect.left - pan.x - (rect.width / 2)) / zoom + (1016 / 2);
        const mouseY = (e.clientY - rect.top - pan.y - (rect.height / 2)) / zoom + (905 / 2);
        
        const dx = mouseX - multiSelectResizeStart.x;
        const dy = mouseY - multiSelectResizeStart.y;
        
        // Calculate the original bounding box dimensions
        const originalWidth = multiSelectResizeStart.maxRight - multiSelectResizeStart.minLeft;
        const originalHeight = multiSelectResizeStart.maxBottom - multiSelectResizeStart.minTop;
        
        let newWidth = originalWidth;
        let newHeight = originalHeight;
        let newLeft = multiSelectResizeStart.minLeft;
        let newTop = multiSelectResizeStart.minTop;
        
        // Calculate new bounding box dimensions based on resize handle
        switch (resizeHandle) {
          case 'nw':
            newWidth = Math.max(50, originalWidth - dx);
            newHeight = Math.max(50, originalHeight - dy);
            newLeft = multiSelectResizeStart.minLeft + (originalWidth - newWidth);
            newTop = multiSelectResizeStart.minTop + (originalHeight - newHeight);
            break;
          case 'ne':
            newWidth = Math.max(50, originalWidth + dx);
            newHeight = Math.max(50, originalHeight - dy);
            newTop = multiSelectResizeStart.minTop + (originalHeight - newHeight);
            break;
          case 'sw':
            newWidth = Math.max(50, originalWidth - dx);
            newHeight = Math.max(50, originalHeight + dy);
            newLeft = multiSelectResizeStart.minLeft + (originalWidth - newWidth);
            break;
          case 'se':
            newWidth = Math.max(50, originalWidth + dx);
            newHeight = Math.max(50, originalHeight + dy);
            break;
          case 'n':
            newHeight = Math.max(50, originalHeight - dy);
            newTop = multiSelectResizeStart.minTop + (originalHeight - newHeight);
            break;
          case 's':
            newHeight = Math.max(50, originalHeight + dy);
            break;
          case 'w':
            newWidth = Math.max(50, originalWidth - dx);
            newLeft = multiSelectResizeStart.minLeft + (originalWidth - newWidth);
            break;
          case 'e':
            newWidth = Math.max(50, originalWidth + dx);
            break;
        }
        
        // Calculate scale factors
        const scaleX = newWidth / originalWidth;
        const scaleY = newHeight / originalHeight;
        
        // Apply proportional scaling to all selected annotations
        setWorkingAnnotations(prevAnnotations => 
          prevAnnotations.map(a => {
            if (!selectedAnnotation.includes(a.id)) return a;
            
            const originalAnn = multiSelectResizeStart.annotations.find(ann => ann.id === a.id);
            if (!originalAnn) return a;
            
            // Calculate annotation's relative position and size within the original bounding box
            const relativeLeft = originalAnn.left - multiSelectResizeStart.minLeft;
            const relativeTop = originalAnn.top - multiSelectResizeStart.minTop;
            
            // Apply scaling
            const scaledLeft = newLeft + (relativeLeft * scaleX);
            const scaledTop = newTop + (relativeTop * scaleY);
            const scaledWidth = originalAnn.width * scaleX;
            const scaledHeight = originalAnn.height * scaleY;
            
            return {
              ...a,
              left: scaledLeft,
              top: scaledTop,
              width: Math.max(10, scaledWidth),
              height: Math.max(10, scaledHeight),
            };
          })
        );
        setEditedInSession(prev => new Set([...prev, ...selectedAnnotation]));
      }
      
      // Handle area selection dragging
      if (isAreaSelecting && selectionRect && canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        const endX = e.clientX - rect.left;
        const endY = e.clientY - rect.top;
        setSelectionRect({ ...selectionRect, endX, endY });
        console.log('Document: Dragging selection to:', endX, endY);
      }
    };

    const handleDocumentMouseUp = () => {
      if (isDraggingAnnotation) {
        setIsDraggingAnnotation(false);
        setDraggedAnnotationId(null);
      }
      if (isResizing) {
        setIsResizing(false);
        setResizeHandle(null);
        setResizingAnnotation(null);
      }
      if (isDraggingMultiSelect) {
        setIsDraggingMultiSelect(false);
        setMultiSelectDragStart(null);
      }
      if (isResizingMultiSelect) {
        setIsResizingMultiSelect(false);
        setMultiSelectResizeStart(null);
      }
      if (isAreaSelecting) {
        // Finish area selection - select intersecting annotations
        if (selectionRect && canvasRef.current) {
          console.log('Document Mouse up - finishing selection');
          
          const rect = canvasRef.current.getBoundingClientRect();
          
          // Normalize screen-space selection rectangle
          const screenMinX = Math.min(selectionRect.startX, selectionRect.endX);
          const screenMaxX = Math.max(selectionRect.startX, selectionRect.endX);
          const screenMinY = Math.min(selectionRect.startY, selectionRect.endY);
          const screenMaxY = Math.max(selectionRect.startY, selectionRect.endY);
          
          // Find annotations that intersect with the selection rectangle
          const selectedIds = annotations
            .filter(ann => {
              // Convert annotation bounds to screen coordinates
              const annScreenLeft = rect.width / 2 + pan.x + (ann.left - 1016 / 2) * zoom;
              const annScreenTop = rect.height / 2 + pan.y + (ann.top - 905 / 2) * zoom;
              const annScreenRight = annScreenLeft + ann.width * zoom;
              const annScreenBottom = annScreenTop + ann.height * zoom;
              
              // Check if annotation intersects with selection rectangle
              const intersects = !(annScreenRight < screenMinX || annScreenLeft > screenMaxX || 
                                  annScreenBottom < screenMinY || annScreenTop > screenMaxY);
              
              console.log('Annotation', ann.id, 'screen bounds:', { 
                left: annScreenLeft, top: annScreenTop, right: annScreenRight, bottom: annScreenBottom 
              }, 'intersects:', intersects);
              
              return intersects;
            })
            .map(ann => ann.id);
          
          console.log('Selected annotation IDs:', selectedIds);
          
          // Update selection
          if (onSelectAnnotation && selectedIds.length > 0) {
            onSelectAnnotation(selectedIds);
          }
        }
        
        // Clear selection rect
        setIsAreaSelecting(false);
        setSelectionRect(null);
      }
    };

    if (isDraggingAnnotation || isResizing || isDraggingMultiSelect || isResizingMultiSelect || isAreaSelecting) {
      document.addEventListener('mousemove', handleDocumentMouseMove);
      document.addEventListener('mouseup', handleDocumentMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleDocumentMouseMove);
        document.removeEventListener('mouseup', handleDocumentMouseUp);
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
        }
      };
    }
  }, [isDraggingAnnotation, isResizing, draggedAnnotationId, resizingAnnotation, resizeHandle, dragStart, resizeStart, pan, zoom, isDraggingMultiSelect, multiSelectDragStart, isResizingMultiSelect, multiSelectResizeStart, selectedAnnotation, isAreaSelecting]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    // Only allow interactions when creating annotations
    if (e.button === 0) {
      // Check if NOT clicking on an annotation (allow clicking anywhere else)
      const target = e.target as HTMLElement;
      const isAnnotation = target.closest('[data-annotation-box]') !== null;
      
      console.log('MouseDown - isAnnotation:', isAnnotation, 'target:', target.tagName, 'isCreatingAnnotation:', isCreatingAnnotation);
      
      if (!isAnnotation) {
        const rect = canvasRef.current?.getBoundingClientRect();
        if (rect) {
          const startX = e.clientX - rect.left;
          const startY = e.clientY - rect.top;
          
          // If in create annotation mode, draw a new annotation
          if (isCreatingAnnotation) {
            console.log('Starting to draw new annotation at screen coords:', startX, startY);
            setIsDrawingNewAnnotation(true);
            setNewAnnotationRect({ startX, startY, endX: startX, endY: startY });
            e.preventDefault();
            e.stopPropagation();
            
            // Attach document-level listeners for drawing
            const handleDocMove = (moveEvent: MouseEvent) => {
              if (!canvasRef.current) return;
              const canvasRect = canvasRef.current.getBoundingClientRect();
              const endX = moveEvent.clientX - canvasRect.left;
              const endY = moveEvent.clientY - canvasRect.top;
              setNewAnnotationRect({ startX, startY, endX, endY });
              moveEvent.preventDefault();
            };
            
            const handleDocUp = (upEvent: MouseEvent) => {
              console.log('Finished drawing new annotation');
              document.removeEventListener('mousemove', handleDocMove);
              document.removeEventListener('mouseup', handleDocUp);
              
              // Finish drawing and create annotation
              if (canvasRef.current && onStartCreatingAnnotation) {
                const canvasRect = canvasRef.current.getBoundingClientRect();
                const endX = upEvent.clientX - canvasRect.left;
                const endY = upEvent.clientY - canvasRect.top;
                
                // Get dimensions in screen space
                const screenLeft = Math.min(startX, endX);
                const screenTop = Math.min(startY, endY);
                const screenWidth = Math.abs(endX - startX);
                const screenHeight = Math.abs(endY - startY);
                
                // Only create if it's a meaningful size (at least 10x10 pixels)
                if (screenWidth > 10 && screenHeight > 10) {
                  // Convert screen coordinates to canvas coordinates
                  const canvasCenterX = canvasRect.width / 2;
                  const canvasCenterY = canvasRect.height / 2;
                  const diagramCenterX = 1016 / 2;
                  const diagramCenterY = 905 / 2;
                  
                  // Convert from screen to diagram coordinates
                  const left = ((screenLeft - canvasCenterX - pan.x) / zoom) + diagramCenterX;
                  const top = ((screenTop - canvasCenterY - pan.y) / zoom) + diagramCenterY;
                  const width = screenWidth / zoom;
                  const height = screenHeight / zoom;
                  
                  console.log('Creating annotation with dimensions:', { left, top, width, height });
                  onStartCreatingAnnotation(left, top, width, height);
                }
              }
              
              // Clear drawing state
              setIsDrawingNewAnnotation(false);
              setNewAnnotationRect(null);
            };
            
            document.addEventListener('mousemove', handleDocMove);
            document.addEventListener('mouseup', handleDocUp);
            
            return;
          }
          
          // Otherwise, start area selection
          console.log('Starting area selection at screen coords:', startX, startY);
          setIsAreaSelecting(true);
          setSelectionRect({ startX, startY, endX: startX, endY: startY });
          e.preventDefault();
          e.stopPropagation();
          
          // Attach document-level listeners immediately
          const handleDocMove = (moveEvent: MouseEvent) => {
            console.log('handleDocMove FIRED!', moveEvent.clientX, moveEvent.clientY);
            if (!canvasRef.current) return;
            const canvasRect = canvasRef.current.getBoundingClientRect();
            const endX = moveEvent.clientX - canvasRect.left;
            const endY = moveEvent.clientY - canvasRect.top;
            setSelectionRect({ startX, startY, endX, endY });
            console.log('Dragging area selection:', endX, endY);
            moveEvent.preventDefault();
          };
          
          const handleDocUp = (upEvent: MouseEvent) => {
            console.log('Area selection mouse up');
            document.removeEventListener('mousemove', handleDocMove);
            document.removeEventListener('mouseup', handleDocUp);
            
            // Finish area selection
            if (canvasRef.current) {
              const canvasRect = canvasRef.current.getBoundingClientRect();
              const endX = upEvent.clientX - canvasRect.left;
              const endY = upEvent.clientY - canvasRect.top;
              
              // Normalize screen-space selection rectangle
              const screenMinX = Math.min(startX, endX);
              const screenMaxX = Math.max(startX, endX);
              const screenMinY = Math.min(startY, endY);
              const screenMaxY = Math.max(startY, endY);
              
              console.log('Selection rect:', { screenMinX, screenMaxX, screenMinY, screenMaxY });
              
              // Find annotations that intersect with the selection rectangle
              const selectedIds = annotations
                .filter(ann => {
                  // Convert annotation bounds to screen coordinates
                  const annScreenLeft = canvasRect.width / 2 + pan.x + (ann.left - 1016 / 2) * zoom;
                  const annScreenTop = canvasRect.height / 2 + pan.y + (ann.top - 905 / 2) * zoom;
                  const annScreenRight = annScreenLeft + ann.width * zoom;
                  const annScreenBottom = annScreenTop + ann.height * zoom;
                  
                  // Check if annotation intersects with selection rectangle
                  const intersects = !(annScreenRight < screenMinX || annScreenLeft > screenMaxX || 
                                      annScreenBottom < screenMinY || annScreenTop > screenMaxY);
                  
                  console.log('Annotation', ann.id, 'screen bounds:', { 
                    left: annScreenLeft, top: annScreenTop, right: annScreenRight, bottom: annScreenBottom 
                  }, 'intersects:', intersects);
                  
                  return intersects;
                })
                .map(ann => ann.id);
              
              console.log('Selected annotation IDs:', selectedIds);
              
              // Update selection
              if (onSelectAnnotation && selectedIds.length > 0) {
                onSelectAnnotation(selectedIds);
              }
            }
            
            // Clear selection
            setIsAreaSelecting(false);
            setSelectionRect(null);
          };
          
          console.log('✅ Attaching document event listeners NOW');
          document.addEventListener('mousemove', handleDocMove);
          document.addEventListener('mouseup', handleDocUp);
          console.log('✅ Document listeners attached successfully');
          
          return;
        }
      }
    }
  }, [pan, zoom, annotations, onSelectAnnotation, isCreatingAnnotation, onStartCreatingAnnotation]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isAreaSelecting && selectionRect && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const endX = e.clientX - rect.left;
      const endY = e.clientY - rect.top;
      setSelectionRect({ ...selectionRect, endX, endY });
      console.log('Dragging selection to:', endX, endY);
    }
  }, [isAreaSelecting, selectionRect, pan, zoom]);

  const handleMouseUp = useCallback(() => {
    if (isAreaSelecting && selectionRect && canvasRef.current) {
      console.log('Mouse up - finishing selection');
      
      // Calculate which annotations are within the selection rectangle
      const rect = canvasRef.current.getBoundingClientRect();
      
      // Normalize screen-space selection rectangle
      const screenMinX = Math.min(selectionRect.startX, selectionRect.endX);
      const screenMaxX = Math.max(selectionRect.startX, selectionRect.endX);
      const screenMinY = Math.min(selectionRect.startY, selectionRect.endY);
      const screenMaxY = Math.max(selectionRect.startY, selectionRect.endY);
      
      // Find annotations that intersect with the selection rectangle
      const selectedIds = annotations
        .filter(ann => {
          // Convert annotation bounds to screen coordinates
          const annScreenLeft = rect.width / 2 + pan.x + (ann.left - 1016 / 2) * zoom;
          const annScreenTop = rect.height / 2 + pan.y + (ann.top - 905 / 2) * zoom;
          const annScreenRight = annScreenLeft + ann.width * zoom;
          const annScreenBottom = annScreenTop + ann.height * zoom;
          
          // Check if annotation intersects with selection rectangle
          const intersects = !(annScreenRight < screenMinX || annScreenLeft > screenMaxX || 
                              annScreenBottom < screenMinY || annScreenTop > screenMaxY);
          
          console.log('Annotation', ann.id, 'screen bounds:', { 
            left: annScreenLeft, top: annScreenTop, right: annScreenRight, bottom: annScreenBottom 
          }, 'intersects:', intersects);
          
          return intersects;
        })
        .map(ann => ann.id);
      
      console.log('Selected annotation IDs:', selectedIds);
      
      // Update selection
      if (onSelectAnnotation && selectedIds.length > 0) {
        onSelectAnnotation(selectedIds);
      }
      
      // Clear selection rect
      setIsAreaSelecting(false);
      setSelectionRect(null);
    }
  }, [isAreaSelecting, selectionRect, annotations, onSelectAnnotation, pan, zoom]);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    
    // Check if this is a pinch-to-zoom gesture (trackpad)
    if (e.ctrlKey) {
      // Pinch-to-zoom on trackpad
      const delta = e.deltaY * -0.01;
      const newZoom = Math.min(Math.max(0.1, zoom + delta), 3);
      setZoom(newZoom);
    } else {
      // Two-finger pan on trackpad or regular scroll
      setPan((prevPan) => ({
        x: prevPan.x - e.deltaX,
        y: prevPan.y - e.deltaY,
      }));
    }
  }, [zoom]);

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 0.1, 3));
  };

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 0.1, 0.1));
  };

  const handleAnnotationMouseDown = useCallback((e: React.MouseEvent, annotation: Annotation) => {
    e.stopPropagation();
    e.preventDefault();
    // Dragging annotations is disabled now that annotation mode is removed
  }, []);

  const handleAnnotationMouseMove = useCallback((e: React.MouseEvent, annotation: Annotation) => {
    // Mouse move handling disabled now that annotation mode is removed
  }, []);

  const handleAnnotationMouseUp = useCallback(() => {
    setIsDraggingAnnotation(false);
    setDraggedAnnotationId(null);
  }, []);

  const handleResizeMouseDown = useCallback((e: React.MouseEvent, annotation: Annotation, handle: string) => {
    e.stopPropagation();
    e.preventDefault();
    // Resizing disabled now that annotation mode is removed
  }, []);

  const handleResizeMouseMove = useCallback((e: React.MouseEvent, annotation: Annotation) => {
    if (isResizing && resizeHandle && resizingAnnotation !== null) {
      const dx = (e.clientX - resizeStart.x) / zoom;
      const dy = (e.clientY - resizeStart.y) / zoom;
      let newWidth = resizeStart.width;
      let newHeight = resizeStart.height;
      let newLeft = resizeStart.left;
      let newTop = resizeStart.top;

      switch (resizeHandle) {
        case 'nw':
          newWidth = Math.max(10, resizeStart.width - dx);
          newHeight = Math.max(10, resizeStart.height - dy);
          newLeft = resizeStart.left + (resizeStart.width - newWidth);
          newTop = resizeStart.top + (resizeStart.height - newHeight);
          break;
        case 'ne':
          newWidth = Math.max(10, resizeStart.width + dx);
          newHeight = Math.max(10, resizeStart.height - dy);
          newTop = resizeStart.top + (resizeStart.height - newHeight);
          break;
        case 'sw':
          newWidth = Math.max(10, resizeStart.width - dx);
          newHeight = Math.max(10, resizeStart.height + dy);
          newLeft = resizeStart.left + (resizeStart.width - newWidth);
          break;
        case 'se':
          newWidth = Math.max(10, resizeStart.width + dx);
          newHeight = Math.max(10, resizeStart.height + dy);
          break;
        case 'n':
          newHeight = Math.max(10, resizeStart.height - dy);
          newTop = resizeStart.top + (resizeStart.height - newHeight);
          break;
        case 's':
          newHeight = Math.max(10, resizeStart.height + dy);
          break;
        case 'w':
          newWidth = Math.max(10, resizeStart.width - dx);
          newLeft = resizeStart.left + (resizeStart.width - newWidth);
          break;
        case 'e':
          newWidth = Math.max(10, resizeStart.width + dx);
          break;
        default:
          break;
      }

    }
  }, [isResizing, resizeHandle, resizeStart, zoom, resizingAnnotation]);

  const handleResizeMouseUp = useCallback(() => {
    setIsResizing(false);
    setResizeHandle(null);
    setResizingAnnotation(null);
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touches = e.touches;
    if (touches.length === 2) {
      const touch1 = touches[0];
      const touch2 = touches[1];
      const distance = Math.sqrt(
        Math.pow(touch2.clientX - touch1.clientX, 2) + Math.pow(touch2.clientY - touch1.clientY, 2)
      );
      setInitialTouchDistance(distance);
      setInitialZoom(zoom);
      setLastTouchCenter({
        x: (touch1.clientX + touch2.clientX) / 2,
        y: (touch1.clientY + touch2.clientY) / 2,
      });
    }
  }, [zoom]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    const touches = e.touches;
    if (touches.length === 2) {
      e.preventDefault(); // Prevent default touch behavior
      const touch1 = touches[0];
      const touch2 = touches[1];
      const currentDistance = Math.sqrt(
        Math.pow(touch2.clientX - touch1.clientX, 2) + Math.pow(touch2.clientY - touch1.clientY, 2)
      );
      if (initialTouchDistance !== null) {
        const newZoom = initialZoom * (currentDistance / initialTouchDistance);
        setZoom(Math.min(Math.max(0.1, newZoom), 3));
      }

      const currentCenter = {
        x: (touch1.clientX + touch2.clientX) / 2,
        y: (touch1.clientY + touch2.clientY) / 2,
      };
      if (lastTouchCenter !== null) {
        const dx = currentCenter.x - lastTouchCenter.x;
        const dy = currentCenter.y - lastTouchCenter.y;
        setPan((prevPan) => ({
          x: prevPan.x + dx,
          y: prevPan.y + dy,
        }));
      }
      setLastTouchCenter(currentCenter);
    }
  }, [initialTouchDistance, initialZoom, lastTouchCenter]);

  const handleTouchEnd = useCallback(() => {
    setInitialTouchDistance(null);
    setLastTouchCenter(null);
  }, []);

  return (
    <div
      ref={canvasRef}
      className="relative w-full h-full overflow-hidden"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onClick={(e) => {
        // Click on empty space deselects all annotations
        if (e.target === e.currentTarget && onSelectAnnotation) {
          onSelectAnnotation([]);
        }
      }}
      style={{
        background: '#f5f5f5',
        backgroundImage: 'radial-gradient(circle, #d5d5d5 0.8px, transparent 0.8px)',
        backgroundSize: `${16 * zoom}px ${16 * zoom}px`,
        backgroundPosition: `${pan.x}px ${pan.y}px`,
        cursor: isCreatingAnnotation ? 'crosshair' : 'default',
      }}
    >
      {/* Static Diagram Image */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `translate(-50%, -50%) translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: 'center center',
          pointerEvents: 'none',
        }}
        onClick={(e) => {
          // Also deselect when clicking on diagram background (not on annotations)
          if (e.target === e.currentTarget && onSelectAnnotation) {
            onSelectAnnotation([]);
          }
        }}
      >
        <div style={{ position: 'relative', width: '1016px', height: '905px' }}>
          <img
            src={diagramImage}
            alt="Process diagram"
            style={{
              display: 'block',
              userSelect: 'none',
              pointerEvents: 'none',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          
          {/* Annotation Boxes */}
          {annotations.map((annotation) => (
            <div
              key={annotation.id}
              className="absolute"
              data-annotation-box="true"
              style={{
                left: `${annotation.left}px`,
                top: `${annotation.top}px`,
                width: `${annotation.width}px`,
                height: `${annotation.height}px`,
                pointerEvents: 'auto',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  cursor: 'pointer',
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onSelectAnnotation) {
                    // Check for cmd/ctrl key for multi-select
                    if (e.metaKey || e.ctrlKey) {
                      // Multi-select: toggle this annotation in the selection
                      if (selectedAnnotation.includes(annotation.id)) {
                        onSelectAnnotation(selectedAnnotation.filter(id => id !== annotation.id));
                      } else {
                        onSelectAnnotation([...selectedAnnotation, annotation.id]);
                      }
                    } else {
                      // Single select: select only this annotation
                      if (selectedAnnotation.length === 1 && selectedAnnotation[0] === annotation.id) {
                        // Deselect if clicking the only selected annotation
                        onSelectAnnotation([]);
                      } else {
                        onSelectAnnotation([annotation.id]);
                      }
                    }
                  }
                }}
                onMouseDown={(e) => {
                  // Dragging is disabled now that annotation mode is removed
                }}
                onMouseEnter={() => {
                  if (onHoverAnnotation) {
                    onHoverAnnotation(annotation.id);
                  }
                }}
                onMouseLeave={() => {
                  if (onHoverAnnotation) {
                    onHoverAnnotation(null);
                  }
                }}
              >
                <NewAnnotation 
                  selected={selectedAnnotation.includes(annotation.id)}
                  onClick={() => {}}
                  color={annotation.color}
                  label={annotation.label}
                  hovered={hoveredAnnotation === annotation.id}
                />
              </div>
              {/* Removed resize handles since annotation mode is disabled */}
            </div>
          ))}

          {/* Multi-selection bounding box - overlays all selected annotations when more than 1 is selected */}
          {selectedAnnotation.length > 1 && (() => {
            const selectedAnnotations = annotations.filter(a => selectedAnnotation.includes(a.id));
            if (selectedAnnotations.length === 0) return null;

            // Calculate bounding box that encompasses all selected annotations
            const minLeft = Math.min(...selectedAnnotations.map(a => a.left));
            const minTop = Math.min(...selectedAnnotations.map(a => a.top));
            const maxRight = Math.max(...selectedAnnotations.map(a => a.left + a.width));
            const maxBottom = Math.max(...selectedAnnotations.map(a => a.top + a.height));

            const boundingWidth = maxRight - minLeft;
            const boundingHeight = maxBottom - minTop;
            
            const handleMultiSelectMouseDown = (e: React.MouseEvent) => {
              if (annotationMode) {
                e.stopPropagation();
                e.preventDefault();
                setIsDraggingMultiSelect(true);
                const rect = canvasRef.current?.getBoundingClientRect();
                if (rect) {
                  const clickX = (e.clientX - rect.left - pan.x - (rect.width / 2)) / zoom + (1016 / 2);
                  const clickY = (e.clientY - rect.top - pan.y - (rect.height / 2)) / zoom + (905 / 2);
                  setMultiSelectDragStart({ x: clickX, y: clickY });
                }
              }
            };
            
            const handleMultiSelectResizeMouseDown = (e: React.MouseEvent, handle: string) => {
              if (annotationMode) {
                e.stopPropagation();
                e.preventDefault();
                setIsResizingMultiSelect(true);
                setResizeHandle(handle);
                const rect = canvasRef.current?.getBoundingClientRect();
                if (rect) {
                  const clickX = (e.clientX - rect.left - pan.x - (rect.width / 2)) / zoom + (1016 / 2);
                  const clickY = (e.clientY - rect.top - pan.y - (rect.height / 2)) / zoom + (905 / 2);
                  setMultiSelectResizeStart({
                    x: clickX,
                    y: clickY,
                    minLeft,
                    minTop,
                    maxRight,
                    maxBottom,
                    annotations: selectedAnnotations.map(a => ({
                      id: a.id,
                      left: a.left,
                      top: a.top,
                      width: a.width,
                      height: a.height,
                    })),
                  });
                }
              }
            };

            return (
              <div
                className="absolute bg-[rgba(52,128,247,0.16)] pointer-events-none"
                style={{
                  left: `${minLeft - 2}px`,
                  top: `${minTop - 2}px`,
                  width: `${boundingWidth + 4}px`,
                  height: `${boundingHeight + 4}px`,
                  zIndex: 5,
                }}
                onMouseDown={handleMultiSelectMouseDown}
                onClick={(e) => {
                  e.stopPropagation(); // Prevent deselection when clicking on the bounding box
                }}
              >
                <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-[-0.5px] pointer-events-none" />
                {/* Multi-select resize handles removed since annotation mode is disabled */}
              </div>
            );
          })()}
        </div>
      </div>

      {/* Left Toolbar - positioned from bottom */}
      <div className="absolute left-4 bottom-4 w-[36px] h-fit">
        <Toolbar />
      </div>

      {/* Bottom Right Zoom Controls */}
      {(
        <div className="absolute right-4 bottom-4 w-fit h-[36px]">
          <ZoomToolbar zoom={zoom} onZoomIn={handleZoomIn} onZoomOut={handleZoomOut} />
        </div>
      )}

      {/* Popover for selected annotation(s) - only when NOT in annotation mode */}
      {/* Single selection popover - REMOVED - using detail panel in sidebar instead */}

      {/* Multi-select popover - only when more than 1 annotation is selected */}
      {selectedAnnotation.length > 1 && (() => {
        const selectedAnnotations = annotations.filter(a => selectedAnnotation.includes(a.id));
        if (selectedAnnotations.length === 0 || !canvasRef.current) return null;
        
        // Calculate bounding box center for popover placement
        const minLeft = Math.min(...selectedAnnotations.map(a => a.left));
        const minTop = Math.min(...selectedAnnotations.map(a => a.top));
        const maxRight = Math.max(...selectedAnnotations.map(a => a.left + a.width));
        const maxBottom = Math.max(...selectedAnnotations.map(a => a.top + a.height));
        
        const boundingCenterX = (minLeft + maxRight) / 2;
        const boundingTop = minTop;
        
        const canvasRect = canvasRef.current.getBoundingClientRect();
        
        // Convert diagram coordinates to screen coordinates
        const screenX = canvasRect.width / 2 + pan.x + (boundingCenterX - 1016 / 2) * zoom;
        const screenY = canvasRect.height / 2 + pan.y + (boundingTop - 905 / 2) * zoom;
        
        // Position popover above the selection with some spacing (like single-select)
        const popoverOffset = 16; // pixels above the selection
        
        return (
          <div
            style={{
              position: 'absolute',
              left: `${screenX}px`,
              top: `${screenY - popoverOffset}px`,
              transform: 'translate(-50%, -100%)',
              pointerEvents: 'auto',
              zIndex: 1000,
            }}
          >
            <MultiSelectPopover
              annotations={selectedAnnotations}
              onRemoveAnnotation={(id) => {
                if (onSelectAnnotation) {
                  onSelectAnnotation(selectedAnnotation.filter(annId => annId !== id));
                }
              }}
              onVerify={() => {
                if (onUpdateAnnotation) {
                  selectedAnnotations.forEach(ann => {
                    if (ann.color === 'orange') {
                      onUpdateAnnotation(ann.id, { color: 'blue' });
                    }
                  });
                }
              }}
              onReject={() => {
                if (onReject) {
                  onReject(selectedAnnotation);
                }
                // Clear selection
                if (onSelectAnnotation) {
                  onSelectAnnotation([]);
                }
              }}
            />
          </div>
        );
      })()}

      {/* Area selection rectangle */}
      {isAreaSelecting && selectionRect && (() => {
        console.log('Rendering selection rect:', selectionRect);
        
        // Use screen coordinates directly (already in screen space)
        const left = Math.min(selectionRect.startX, selectionRect.endX);
        const top = Math.min(selectionRect.startY, selectionRect.endY);
        const width = Math.abs(selectionRect.endX - selectionRect.startX);
        const height = Math.abs(selectionRect.endY - selectionRect.startY);
        
        console.log('Selection box dimensions:', { left, top, width, height });
        
        return (
          <div
            className="bg-[rgba(52,128,247,0.16)] absolute"
            style={{
              left: `${left}px`,
              top: `${top}px`,
              width: `${width}px`,
              height: `${height}px`,
              pointerEvents: 'none',
              zIndex: 1000,
            }}
          >
            <div aria-hidden="true" className="absolute border border-[#3c5ffb] border-solid inset-[-0.5px] pointer-events-none" />
          </div>
        );
      })()}

      {/* New annotation drawing rectangle */}
      {isDrawingNewAnnotation && newAnnotationRect && (() => {
        console.log('Rendering new annotation rect:', newAnnotationRect);
        
        // Use screen coordinates directly (already in screen space)
        const left = Math.min(newAnnotationRect.startX, newAnnotationRect.endX);
        const top = Math.min(newAnnotationRect.startY, newAnnotationRect.endY);
        const width = Math.abs(newAnnotationRect.endX - newAnnotationRect.startX);
        const height = Math.abs(newAnnotationRect.endY - newAnnotationRect.startY);
        
        console.log('New annotation box dimensions:', { left, top, width, height });
        
        return (
          <div
            className="bg-[rgba(60,95,251,0.12)] absolute"
            style={{
              left: `${left}px`,
              top: `${top}px`,
              width: `${width}px`,
              height: `${height}px`,
              pointerEvents: 'none',
              zIndex: 1000,
            }}
          >
            <div aria-hidden="true" className="absolute border-2 border-[#3c5ffb] border-solid inset-0 pointer-events-none" />
          </div>
        );
      })()}
    </div>
  );
}