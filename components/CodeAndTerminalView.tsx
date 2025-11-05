import React from 'react';
import CodeBlock from './CodeBlock';
import Terminal from './Terminal';
import { fullPythonCode } from '../constants';
import { FileCodeIcon, TerminalSquareIcon } from './LucideIcons';

const CodeAndTerminalView: React.FC = () => {
  return (
    <div className="w-full max-w-5xl flex-grow flex flex-col gap-8 p-4">
      {/* Code Block Section */}
      <div className="flex flex-col gap-4 bg-black/20 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-lg flex-1 min-h-0">
        <h2 className="text-2xl lg:text-3xl text-primary-lime px-2 flex items-center gap-3">
          <FileCodeIcon className="w-8 h-8" />
          <span>Source Code</span>
        </h2>
        <div className="flex-grow min-h-0">
          <CodeBlock code={fullPythonCode} />
        </div>
      </div>
      {/* Terminal Section */}
      <div className="flex flex-col gap-4 bg-black/20 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-lg flex-1 min-h-0">
        <h2 className="text-2xl lg:text-3xl text-primary-lime px-2 flex items-center gap-3">
          <TerminalSquareIcon className="w-8 h-8" />
          <span>Interactive Terminal</span>
        </h2>
        <div className="flex-grow min-h-0">
          <Terminal />
        </div>
      </div>
    </div>
  );
};

export default CodeAndTerminalView;
