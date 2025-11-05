import React from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from './LucideIcons';

interface PresentationControlsProps {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  isFirst: boolean;
  isLast: boolean;
}

const PresentationControls: React.FC<PresentationControlsProps> = ({
  current,
  total,
  onPrev,
  onNext,
  isFirst,
  isLast
}) => {
  const buttonClasses = "p-2 bg-black/20 rounded-full text-off-white/70 transition-all duration-300 hover:text-primary-lime hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:text-off-white/70 disabled:hover:bg-black/20";
  
  return (
    <div className="w-full flex items-center justify-center gap-6 mt-6">
      <button
        onClick={onPrev}
        disabled={isFirst}
        className={buttonClasses}
        aria-label="Previous Slide"
      >
        <ArrowLeftIcon />
      </button>
      <div className="text-lg font-semibold text-primary-lime">
        {current} / {total}
      </div>
      <button
        onClick={onNext}
        disabled={isLast}
        className={buttonClasses}
        aria-label="Next Slide"
      >
        <ArrowRightIcon />
      </button>
    </div>
  );
};

export default PresentationControls;
