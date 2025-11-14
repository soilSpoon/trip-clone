"use client";

import { useRef, useEffect, ReactNode } from "react";

interface DraggableScrollContainerProps {
  children: ReactNode;
  className?: string;
  direction?: "horizontal" | "vertical";
  dragSpeed?: number;
}

export default function DraggableScrollContainer({
  children,
  className = "",
  direction = "horizontal",
  dragSpeed = 2,
}: DraggableScrollContainerProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startPosRef = useRef(0);
  const scrollPosRef = useRef(0);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    isDraggingRef.current = true;
    
    if (direction === "horizontal") {
      startPosRef.current = e.pageX - container.offsetLeft;
      scrollPosRef.current = container.scrollLeft;
    } else {
      startPosRef.current = e.pageY - container.offsetTop;
      scrollPosRef.current = container.scrollTop;
    }
    
    container.style.cursor = "grabbing";
    container.style.userSelect = "none";
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDraggingRef.current || !scrollContainerRef.current) return;
    e.preventDefault();
    
    const container = scrollContainerRef.current;
    
    if (direction === "horizontal") {
      const x = e.pageX - container.offsetLeft;
      const walk = (x - startPosRef.current) * dragSpeed;
      container.scrollLeft = scrollPosRef.current - walk;
    } else {
      const y = e.pageY - container.offsetTop;
      const walk = (y - startPosRef.current) * dragSpeed;
      container.scrollTop = scrollPosRef.current - walk;
    }
  };

  const handleMouseUp = () => {
    if (!scrollContainerRef.current) return;
    isDraggingRef.current = false;
    scrollContainerRef.current.style.cursor = "grab";
    scrollContainerRef.current.style.userSelect = "";
  };

  const handleMouseLeave = () => {
    if (!scrollContainerRef.current) return;
    isDraggingRef.current = false;
    scrollContainerRef.current.style.cursor = "grab";
    scrollContainerRef.current.style.userSelect = "";
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    isDraggingRef.current = true;
    
    if (direction === "horizontal") {
      startPosRef.current = e.touches[0].pageX - container.offsetLeft;
      scrollPosRef.current = container.scrollLeft;
    } else {
      startPosRef.current = e.touches[0].pageY - container.offsetTop;
      scrollPosRef.current = container.scrollTop;
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDraggingRef.current || !scrollContainerRef.current) return;
    e.preventDefault();
    
    const container = scrollContainerRef.current;
    
    if (direction === "horizontal") {
      const x = e.touches[0].pageX - container.offsetLeft;
      const walk = (x - startPosRef.current) * dragSpeed;
      container.scrollLeft = scrollPosRef.current - walk;
    } else {
      const y = e.touches[0].pageY - container.offsetTop;
      const walk = (y - startPosRef.current) * dragSpeed;
      container.scrollTop = scrollPosRef.current - walk;
    }
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
  };

  // 전역 이벤트 리스너 등록
  useEffect(() => {
    const handleMouseMoveGlobal = (e: MouseEvent) => {
      if (isDraggingRef.current) {
        handleMouseMove(e);
      }
    };

    const handleMouseUpGlobal = () => {
      if (isDraggingRef.current) {
        handleMouseUp();
      }
    };

    const handleTouchMoveGlobal = (e: TouchEvent) => {
      if (isDraggingRef.current) {
        handleTouchMove(e);
      }
    };

    const handleTouchEndGlobal = () => {
      if (isDraggingRef.current) {
        handleTouchEnd();
      }
    };

    document.addEventListener("mousemove", handleMouseMoveGlobal);
    document.addEventListener("mouseup", handleMouseUpGlobal);
    document.addEventListener("touchmove", handleTouchMoveGlobal, {
      passive: false,
    });
    document.addEventListener("touchend", handleTouchEndGlobal);

    return () => {
      document.removeEventListener("mousemove", handleMouseMoveGlobal);
      document.removeEventListener("mouseup", handleMouseUpGlobal);
      document.removeEventListener("touchmove", handleTouchMoveGlobal);
      document.removeEventListener("touchend", handleTouchEndGlobal);
    };
  }, [direction, dragSpeed]);

  const baseClasses = direction === "horizontal" 
    ? "overflow-x-auto overflow-y-hidden" 
    : "overflow-y-auto overflow-x-hidden";

  return (
    <div
      ref={scrollContainerRef}
      className={`${baseClasses} scrollbar-hide cursor-grab select-none ${className}`}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
    >
      {children}
    </div>
  );
}

