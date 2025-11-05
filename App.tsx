import React, { useState, useCallback, useEffect } from 'react';
import { presentationData } from './constants';
import Slide from './components/Slide';
import PresentationControls from './components/PresentationControls';
import Header from './components/Header';
import CodeAndTerminalView from './components/CodeAndTerminalView';
import ParticleBackground from './components/ParticleBackground';

type View = 'presentation' | 'code';
type AnimationDirection = 'left' | 'right' | 'none';

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [view, setView] = useState<View>('presentation');
  const [animationDirection, setAnimationDirection] = useState<AnimationDirection>('none');
  const [slideKey, setSlideKey] = useState(Date.now());

  const handleSlideChange = useCallback((newIndex: number, direction: AnimationDirection) => {
    if (newIndex === currentSlideIndex) return;
    setAnimationDirection(direction);
    setTimeout(() => {
      setCurrentSlideIndex(newIndex);
      setSlideKey(Date.now()); // Force re-mount of Slide component to reset animation state
      setAnimationDirection('none');
    }, 400); // Half of the animation duration
  }, [currentSlideIndex]);

  const goToNextSlide = useCallback(() => {
    const newIndex = Math.min(currentSlideIndex + 1, presentationData.length - 1);
    handleSlideChange(newIndex, 'right');
  }, [currentSlideIndex, handleSlideChange]);

  const goToPrevSlide = useCallback(() => {
    const newIndex = Math.max(currentSlideIndex - 1, 0);
    handleSlideChange(newIndex, 'left');
  }, [currentSlideIndex, handleSlideChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (view !== 'presentation') return;
      if (e.key === 'ArrowRight') {
        goToNextSlide();
      } else if (e.key === 'ArrowLeft') {
        goToPrevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNextSlide, goToPrevSlide, view]);

  const getFlipperClasses = () => {
    if (animationDirection === 'right') return 'flip-right';
    if (animationDirection === 'left') return 'flip-left';
    return '';
  };

  return (
    <div className="min-h-screen w-full flex flex-col p-4 sm:p-6 md:p-8 relative overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 flex flex-col h-full min-h-screen">
        <Header currentView={view} setView={setView} />
        <main className={`flex-grow flex flex-col items-center ${view === 'presentation' ? 'justify-center' : ''}`}>
          {view === 'presentation' ? (
             <div className="w-full max-w-5xl flex flex-col items-center gap-4">
               <div className="slide-container w-full">
                <div className="slide-wrapper">
                  <div className={`slide-flipper ${getFlipperClasses()}`}>
                    <div className="slide-card-front">
                      <Slide key={slideKey} slide={presentationData[currentSlideIndex]} />
                    </div>
                    <div className="slide-card-back">
                       <Slide key={slideKey + 1} slide={presentationData[currentSlideIndex]} />
                    </div>
                  </div>
                </div>
               </div>
              <PresentationControls
                current={currentSlideIndex + 1}
                total={presentationData.length}
                onPrev={goToPrevSlide}
                onNext={goToNextSlide}
                isFirst={currentSlideIndex === 0}
                isLast={currentSlideIndex === presentationData.length - 1}
              />
            </div>
          ) : (
            <CodeAndTerminalView />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;