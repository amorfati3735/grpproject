import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    hljs: any;
  }
}

interface CodeBlockProps {
  code: string;
  language?: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code, language = 'python' }) => {
  const codeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (codeRef.current && window.hljs) {
      window.hljs.highlightElement(codeRef.current);
    }
  }, [code, language]);

  return (
    <div className="bg-[#0d1117]/80 backdrop-blur-sm rounded-lg border border-white/10 shadow-inner w-full h-full">
      <div className="bg-black/30 px-4 py-2 flex items-center border-b border-white/10">
          <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-auto text-xs text-gray-400 font-mono uppercase">{language}</span>
      </div>
      <pre className="p-4 text-sm md:text-base text-gray-300 overflow-x-auto overflow-y-auto font-mono h-[calc(100%-38px)]">
        <code ref={codeRef} className={`language-${language}`}>
          {code.trim()}
        </code>
      </pre>
    </div>
  );
};

export default CodeBlock;