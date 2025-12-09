import React from 'react';
import { CodeIcon, PresentationIcon, FileTextIcon } from './LucideIcons';

type View = 'presentation' | 'code';

interface HeaderProps {
    currentView: View;
    setView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
    const baseClasses = "p-2 rounded-lg transition-all duration-300";
    const activeClasses = "bg-primary-lime/20 text-primary-lime shadow-[0_0_15px_2px_#a3e63544]";
    const inactiveClasses = "text-off-white/70 hover:bg-primary-lime/20 hover:text-white";

    return (
        <header className="w-full flex justify-start items-center p-2 mb-4">
            <div className="flex items-center gap-2 p-1 bg-black/30 backdrop-blur-md rounded-xl border border-white/10 shadow-lg">
                <button
                    onClick={() => setView('presentation')}
                    className={`${baseClasses} ${currentView === 'presentation' ? activeClasses : inactiveClasses}`}
                    aria-label="Switch to Presentation View"
                >
                    <PresentationIcon />
                </button>
                <button
                    onClick={() => setView('code')}
                    className={`${baseClasses} ${currentView === 'code' ? activeClasses : inactiveClasses}`}
                    aria-label="Switch to Code and Terminal View"
                >
                    <CodeIcon />
                </button>
                <a
                    href="https://drive.google.com/file/d/12DCAfOp2OJ2Me3rjbI3Sgq0l_93cVJqS/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${baseClasses} ${inactiveClasses}`}
                    aria-label="View Group Report"
                >
                    <FileTextIcon />
                </a>
            </div>
        </header>
    );
};

export default Header;