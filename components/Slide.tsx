
import React from 'react';
import { SlideContent, FlowchartStep } from '../types';
import CodeBlock from './CodeBlock';
import { 
    ChevronRightIcon, LogInIcon, CogIcon, LogOutIcon, AlertTriangleIcon, 
    LightbulbIcon, FunctionSquareIcon, TargetIcon, BookMarkedIcon, WorkflowIcon,
    CheckCircleIcon, AwardIcon
} from './LucideIcons';

interface SlideProps {
  slide: SlideContent;
}

const getIconForHeading = (heading: string) => {
    const lowerHeading = heading.toLowerCase();
    const iconProps = { className: "inline-block w-6 h-6 mr-3 align-middle" };
    if (lowerHeading.includes('input')) return <LogInIcon {...iconProps} />;
    if (lowerHeading.includes('processing')) return <CogIcon {...iconProps} />;
    if (lowerHeading.includes('output')) return <LogOutIcon {...iconProps} />;
    if (lowerHeading.includes('challenge')) return <AlertTriangleIcon {...iconProps} />;
    if (lowerHeading.includes('solution')) return <LightbulbIcon {...iconProps} />;
    if (lowerHeading.includes('formula')) return <FunctionSquareIcon {...iconProps} />;
    if (lowerHeading.includes('objective')) return <TargetIcon {...iconProps} />;
    if (lowerHeading.includes('pandas')) return <BookMarkedIcon {...iconProps} />;
    if (lowerHeading.includes('gui') || lowerHeading.includes('api') || lowerHeading.includes('machine learning') || lowerHeading.includes('data points')) return <ChevronRightIcon {...iconProps} />;
    return null;
};


const renderBulletPoint = (item: string | { heading: string; points: string[] }, index: number) => {
    if (typeof item === 'string') {
      return (
        <li key={index} className="text-base md:text-lg text-off-white/90 relative pl-8 flex items-start animate-fadeIn" style={{ animationDelay: `${index * 100}ms` }}>
          <ChevronRightIcon className="absolute left-0 top-1 w-6 h-6 text-primary-lime" />
          <span>{item}</span>
        </li>
      );
    }
    return (
      <li key={index} className="mt-4 animate-fadeIn" style={{ animationDelay: `${index * 100}ms` }}>
        <h4 className="font-semibold text-lg md:text-xl text-primary-lime flex items-center">
            {getIconForHeading(item.heading)}
            <span>{item.heading}</span>
        </h4>
        <ul className="list-none mt-2 space-y-2">
          {item.points.map((point, pIndex) => {
            const isFormula = point.startsWith('Formula:');
            return (
               <li key={pIndex} className="text-base md:text-lg text-off-white/80 relative pl-8 flex items-start">
                <span className="absolute left-1 top-2 w-4 h-4 text-primary-lime/70">-</span>
                {isFormula ? (
                  <div className='flex flex-wrap items-center gap-2'>
                    <span className="font-semibold text-primary-lime">Formula:</span>
                    <code className="bg-black/40 text-primary-lime p-2 rounded-md text-sm md:text-base inline-block">
                      {point.substring(8).trim()}
                    </code>
                  </div>
                ) : (
                  <span>{point}</span>
                )}
              </li>
            );
          })}
        </ul>
      </li>
    );
  };

const FlowchartNode: React.FC<{ step: FlowchartStep, index: number, isLast: boolean }> = ({ step, index, isLast }) => (
  <div className="flex items-center w-full animate-fadeIn" style={{ animationDelay: `${index * 150}ms`}}>
    <div className="flex flex-col items-center mr-4">
      <div className="z-10 bg-primary-lime text-black rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl">
        {index + 1}
      </div>
      {!isLast && <div className="w-1 h-24 bg-primary-lime/50"></div>}
    </div>
    <div className="bg-white/5 border border-white/10 rounded-lg p-4 w-full">
      <h4 className="font-bold text-primary-lime text-lg">{step.label}</h4>
      <p className="text-off-white/80">{step.description}</p>
    </div>
  </div>
);

const Slide: React.FC<SlideProps> = ({ slide }) => {
  const baseClasses = "w-full h-full bg-black/30 backdrop-blur-md rounded-xl border border-white/10 shadow-lg shadow-black/30 flex flex-col transition-all duration-300 overflow-y-auto relative p-8 md:p-12 lg:p-16";

  const renderContent = () => {
    switch (slide.type) {
      case 'title':
        return (
          <div className="w-full h-full flex flex-col items-center justify-center text-center">
            {slide.imageUrl && <img src={slide.imageUrl} alt="Presentation Logo" className="w-24 h-24 mb-6 animate-fadeIn" />}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-lime animate-fadeIn" style={{ animationDelay: '100ms' }}>{slide.title}</h1>
            {slide.subtitle && <h2 className="mt-4 text-xl md:text-2xl text-off-white/80 animate-fadeIn" style={{ animationDelay: '200ms' }}>{slide.subtitle}</h2>}
            <div className="mt-12 w-full max-w-3xl text-left grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 animate-fadeIn" style={{ animationDelay: '300ms' }}>
              <div>
                <p className="font-semibold text-lg text-primary-lime">Presented By:</p>
                <ul className="mt-2 space-y-1 text-off-white text-sm">
                  {slide.presenters?.map((name, i) => <li key={i}>{name}</li>)}
                </ul>
              </div>
              <div className="md:self-end">
                {slide.supervisor && <p className="font-semibold text-lg text-primary-lime">Under the supervision of: <br/><span className="font-normal text-off-white text-sm">{slide.supervisor}</span></p>}
              </div>
            </div>
          </div>
        );
      case 'code':
        return (
          <div className="w-full h-full flex flex-col">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-lime">{slide.title}</h1>
            {slide.subtitle && <h2 className="text-lg md:text-xl text-off-white/80 mt-2 mb-6">{slide.subtitle}</h2>}
            <div className="flex-grow my-4 min-h-[200px]">
              {slide.code && <CodeBlock code={slide.code} />}
            </div>
            {slide.codeDescription && <p className="text-base md:text-lg mt-4 text-off-white">{slide.codeDescription}</p>}
          </div>
        );
      case 'demo':
        const maxHumidity = Math.max(...(slide.demo?.readings.map(r => r.humidity) ?? [100]));
        return (
          <div className="w-full h-full flex flex-col justify-center">
             <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-lime">{slide.title}</h1>
             {slide.subtitle && <h2 className="text-lg md:text-xl text-off-white/80 mt-2 mb-6">{slide.subtitle}</h2>}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4 items-center">
                <div>
                    <h3 className="text-xl font-semibold mb-4 text-primary-lime">Humidity Readings:</h3>
                    <div className="space-y-4">
                        {slide.demo?.readings.map((r, i) => (
                           <div key={i} className="flex items-center animate-fadeIn" style={{ animationDelay: `${i * 150}ms`}}>
                               <div className="w-28 text-sm text-off-white/80">{r.label}</div>
                               <div className="flex-grow bg-white/5 rounded-full h-6 overflow-hidden">
                                 <div className="bg-gradient-to-r from-primary-lime to-secondary-green h-full rounded-full animate-barGrow" style={{ '--bar-width': `${(r.humidity / maxHumidity) * 100}%` } as React.CSSProperties}></div>
                               </div>
                               <div className="w-20 text-right font-bold text-lg ml-4">{r.humidity.toFixed(2)}%</div>
                           </div>
                        ))}
                    </div>
                </div>
                 <div className="animate-fadeIn" style={{ animationDelay: '500ms'}}>
                   <h3 className="text-xl font-semibold mb-2 text-primary-lime">Output Analysis:</h3>
                   <ul className="space-y-3 mt-4">
                     {slide.demo?.outputAnalysis.map((item, i) => (
                       <li key={i} className="text-sm lg:text-base text-off-white/90 relative pl-7 flex items-start">
                         <CheckCircleIcon className="w-5 h-5 absolute left-0 top-0.5 text-secondary-green"/>
                         <span>{item}</span>
                       </li>
                     ))}
                   </ul>
                   <p className="mt-6 text-base lg:text-lg font-semibold text-off-white bg-white/5 p-3 rounded-md border border-white/10 flex items-center gap-3">
                     <AwardIcon className='w-6 h-6 text-primary-lime flex-shrink-0'/> 
                     <span><span className='font-bold'>Result:</span> {slide.demo?.result}</span>
                   </p>
                 </div>
               </div>
          </div>
        )
      case 'flowchart':
        return (
            <div className="w-full h-full flex flex-col items-center">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-lime text-center flex items-center gap-3">
                    <WorkflowIcon className="w-10 h-10" />
                    <span>{slide.title}</span>
                </h1>
                {slide.subtitle && <h2 className="text-lg md:text-xl text-off-white/80 mt-2 mb-8 text-center">{slide.subtitle}</h2>}
                <div className="w-full max-w-lg">
                    {slide.flowchart?.map((step, index) => (
                        <FlowchartNode key={index} step={step} index={index} isLast={index === (slide.flowchart?.length ?? 0) -1} />
                    ))}
                </div>
            </div>
        )
      case 'conclusion':
        return (
            <div className="w-full h-full flex flex-col justify-center">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-lime animate-fadeIn">{slide.title}</h1>
              {slide.subtitle && <h2 className="text-lg md:text-xl text-off-white/80 mt-2 mb-8 animate-fadeIn" style={{ animationDelay: '100ms' }}>{slide.subtitle}</h2>}
              <ul className="space-y-4 list-none max-w-4xl w-full">
                {slide.bulletPoints?.map(renderBulletPoint)}
              </ul>
            </div>
        )
      default:
        return (
          <div className="w-full h-full flex flex-col justify-center">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-lime animate-fadeIn">{slide.title}</h1>
            {slide.subtitle && <h2 className="text-lg md:text-xl text-off-white/80 mt-2 mb-8 animate-fadeIn" style={{ animationDelay: '100ms' }}>{slide.subtitle}</h2>}
            {slide.intro && <p className="text-off-white/90 text-lg mb-6 max-w-4xl opacity-80 animate-fadeIn" style={{ animationDelay: '200ms' }}>{slide.intro}</p>}
            <ul className="space-y-4 list-none max-w-4xl w-full">
              {slide.bulletPoints?.map(renderBulletPoint)}
            </ul>
          </div>
        );
    }
  };

  return <div className={baseClasses}>{renderContent()}</div>;
};

export default Slide;
