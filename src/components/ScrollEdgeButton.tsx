import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react';

export function ScrollEdgeButton() {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const dragOffsetRef = useRef(0);

  const [canScroll, setCanScroll] = useState(false);
  const [progress, setProgress] = useState(0); // 0..1
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);

  const getMaxScroll = () =>
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  const updateScrollState = useCallback(() => {
    const maxScroll = getMaxScroll();
    setCanScroll(maxScroll > 200);
    if (maxScroll > 0) {
      setProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    } else {
      setProgress(0);
    }
  }, []);

  useEffect(() => {
    updateScrollState();
    const onScroll = () => {
      if (!draggingRef.current) updateScrollState();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateScrollState);

    const observer = new ResizeObserver(() => {
      updateScrollState();
    });
    observer.observe(document.body);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateScrollState);
      observer.disconnect();
    };
  }, [updateScrollState]);

  const scrollToRatio = useCallback((ratio: number, smooth = false) => {
    const clamped = Math.min(1, Math.max(0, ratio));
    const maxScroll = getMaxScroll();
    setProgress(clamped);
    window.scrollTo({
      top: clamped * maxScroll,
      behavior: smooth ? 'smooth' : 'auto',
    });
  }, []);

  const getRatioFromClientY = useCallback((clientY: number, offsetFromThumbCenter = 0) => {
    const track = trackRef.current;
    if (!track) return 0;
    const rect = track.getBoundingClientRect();
    const thumbHeight = 52;
    const usable = Math.max(1, rect.height - thumbHeight);
    const y = clientY - rect.top - thumbHeight / 2 - offsetFromThumbCenter;
    return Math.min(1, Math.max(0, y / usable));
  }, []);

  const handleThumbPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const thumbRect = e.currentTarget.getBoundingClientRect();
    const thumbCenterY = thumbRect.top + thumbRect.height / 2;
    dragOffsetRef.current = e.clientY - thumbCenterY;
    draggingRef.current = true;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleThumbPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current) return;
    e.preventDefault();
    const ratio = getRatioFromClientY(e.clientY, dragOffsetRef.current);
    scrollToRatio(ratio, false);
  };

  const handleThumbPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // pointer capture may already be released
    }
    updateScrollState();
  };

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current) return;
    const ratio = getRatioFromClientY(e.clientY, 0);
    scrollToRatio(ratio, true);
  };

  if (!canScroll) return null;

  const percent = Math.round(progress * 100);
  const thumbTopExpr = `calc(${progress} * (100% - 52px))`;

  return (
    <div
      className="no-print fixed right-1.5 sm:right-2.5 top-[5.25rem] bottom-4 z-40 flex flex-col items-center gap-1.5 select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Quick jump to top */}
      <button
        type="button"
        onClick={() => scrollToRatio(0, true)}
        title="একদম উপরে যান"
        aria-label="একদম উপরে যান"
        className={`w-7 h-7 rounded-full border bg-white/90 border-[#CBD5E1] text-[#334155] shadow-sm flex items-center justify-center hover:bg-[#0F172A] hover:text-white hover:border-[#0F172A] transition-colors cursor-pointer ${
          progress < 0.02 ? 'opacity-45' : 'opacity-90'
        }`}
      >
        <ChevronUp className="w-3.5 h-3.5" />
      </button>

      {/* Dynamic draggable track & moving thumb button */}
      <div
        ref={trackRef}
        onClick={handleTrackClick}
        role="slider"
        aria-label="পেজ স্ক্রল স্লাইডার"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-orientation="vertical"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'PageDown') {
            e.preventDefault();
            scrollToRatio(progress + (e.key === 'PageDown' ? 0.12 : 0.04), true);
          } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            e.preventDefault();
            scrollToRatio(progress - (e.key === 'PageUp' ? 0.12 : 0.04), true);
          } else if (e.key === 'Home') {
            e.preventDefault();
            scrollToRatio(0, true);
          } else if (e.key === 'End') {
            e.preventDefault();
            scrollToRatio(1, true);
          }
        }}
        className={`relative flex-1 w-7 rounded-full cursor-pointer transition-colors ${
          dragging || hovered ? 'bg-[#0F172A]/8' : 'bg-[#0F172A]/[0.035]'
        }`}
      >
        {/* Center guide line */}
        <div
          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-[2px] rounded-full transition-colors ${
            dragging || hovered ? 'bg-[#94A3B8]/80' : 'bg-[#CBD5E1]/65'
          }`}
        />

        {/* Floating percentage bubble when dragging/hovering */}
        {(dragging || hovered) && (
          <div
            style={{ top: thumbTopExpr }}
            className="pointer-events-none absolute right-9 mt-[14px] px-2 py-0.5 rounded bg-[#0F172A] text-white text-[11.5px] font-semibold leading-tight shadow-md whitespace-nowrap font-en"
          >
            {percent}%
          </div>
        )}

        {/* Moving draggable pill button */}
        <button
          type="button"
          onPointerDown={handleThumbPointerDown}
          onPointerMove={handleThumbPointerMove}
          onPointerUp={handleThumbPointerUp}
          onPointerCancel={handleThumbPointerUp}
          style={{ top: thumbTopExpr }}
          title="ধরে উপরে-নিচে টেনে স্ক্রল করুন"
          aria-label={`স্ক্রল হ্যান্ডেল (${percent}%) — ধরে উপরে-নিচে টানুন`}
          className={`absolute left-0 w-7 h-[52px] rounded-full border flex flex-col items-center justify-center touch-none shadow-md transition-colors ${
            dragging
              ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white cursor-grabbing scale-105'
              : 'bg-[#0F172A]/92 border-[#0F172A] text-white hover:bg-[#1E293B] cursor-grab'
          }`}
        >
          <ChevronsUpDown className="w-4 h-4" />
        </button>
      </div>

      {/* Quick jump to bottom */}
      <button
        type="button"
        onClick={() => scrollToRatio(1, true)}
        title="একদম নিচে যান"
        aria-label="একদম নিচে যান"
        className={`w-7 h-7 rounded-full border bg-white/90 border-[#CBD5E1] text-[#334155] shadow-sm flex items-center justify-center hover:bg-[#0F172A] hover:text-white hover:border-[#0F172A] transition-colors cursor-pointer ${
          progress > 0.98 ? 'opacity-45' : 'opacity-90'
        }`}
      >
        <ChevronDown className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
