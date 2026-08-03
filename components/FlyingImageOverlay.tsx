'use client';

import React, { useEffect, useState } from 'react';

export interface FlyingItem {
  id: string;
  productId: string;
  thumbnail: string;
  startRect: { left: number; top: number; width: number; height: number };
  endRect: { left: number; top: number; width: number; height: number };
  type: 'add' | 'remove';
  onComplete?: () => void;
}

interface FlyingImageOverlayProps {
  flyingItem: FlyingItem | null;
  onAnimationEnd: () => void;
}

export const FlyingImageOverlay: React.FC<FlyingImageOverlayProps> = ({
  flyingItem,
  onAnimationEnd
}) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (flyingItem) {
      // Trigger transition after render
      const frame1 = requestAnimationFrame(() => {
        setIsAnimating(false);
        const frame2 = requestAnimationFrame(() => {
          setIsAnimating(true);
        });
        return () => cancelAnimationFrame(frame2);
      });

      const timer = setTimeout(() => {
        if (flyingItem.onComplete) {
          flyingItem.onComplete();
        }
        onAnimationEnd();
      }, 750);

      return () => {
        cancelAnimationFrame(frame1);
        clearTimeout(timer);
      };
    }
  }, [flyingItem, onAnimationEnd]);

  if (!flyingItem) return null;

  const { startRect, endRect, thumbnail, type } = flyingItem;

  const currentRect = isAnimating ? endRect : startRect;

  const style: React.CSSProperties = {
    position: 'fixed',
    left: `${currentRect.left}px`,
    top: `${currentRect.top}px`,
    width: `${currentRect.width}px`,
    height: `${currentRect.height}px`,
    opacity: isAnimating ? (type === 'add' ? 0.2 : 1) : (type === 'add' ? 1 : 0.3),
    transform: isAnimating && type === 'add' ? 'scale(0.4) rotate(10deg)' : isAnimating && type === 'remove' ? 'scale(1) rotate(0deg)' : 'scale(1)',
    borderRadius: isAnimating ? '24px' : '16px',
    pointerEvents: 'none',
    zIndex: 9999,
    transition: 'all 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
    boxShadow: isAnimating
      ? '0 10px 25px -5px rgba(0, 0, 0, 0.3)'
      : '0 20px 25px -5px rgba(59, 130, 246, 0.4)',
  };

  return (
    <div style={style} className="overflow-hidden border-2 border-blue-500 bg-slate-900 shadow-2xl">
      <img 
        src={thumbnail} 
        alt="flying-product" 
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover" 
      />
    </div>
  );
};
