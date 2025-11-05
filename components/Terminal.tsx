import React, { useState, useRef, useEffect, useCallback } from 'react';

type GameState = 'AWAITING_NUM_READINGS' | 'AWAITING_READING_DATA' | 'PROCESSING' | 'DONE';

interface Reading {
  AirTemp: number;
  DewPoint: number;
  RelHumidity: number;
}

const useTypingEffect = (initialLines: string[]) => {
  const [lines, setLines] = useState<string[]>(initialLines);
  const queueRef = useRef<string[]>([]);
  const isProcessingRef = useRef(false);

  useEffect(() => {
    const processQueue = () => {
      if (queueRef.current.length > 0 && !isProcessingRef.current) {
        isProcessingRef.current = true;
        const line = queueRef.current.shift()!;
        
        // If it's a prompt, add it instantly
        if (line.endsWith(': ')) {
            setLines(prev => [...prev, line]);
            isProcessingRef.current = false;
            return;
        }

        // Otherwise, type it out
        const typingDelay = 20;
        setLines(prev => [...prev, '']); // Add an empty line to type into
        let charIndex = 0;
        const intervalId = setInterval(() => {
          setLines(prev => {
            const newLines = [...prev];
            newLines[newLines.length - 1] = line.substring(0, charIndex + 1);
            return newLines;
          });
          charIndex++;
          if (charIndex === line.length) {
            clearInterval(intervalId);
            isProcessingRef.current = false;
          }
        }, typingDelay);
      }
    };

    const queueInterval = setInterval(processQueue, 50);
    return () => clearInterval(queueInterval);
  }, []);

  const addLines = useCallback((newLines: string[]) => {
    queueRef.current.push(...newLines);
  }, []);

  const clearAndAdd = useCallback((newLines: string[]) => {
      setLines([]);
      queueRef.current = [];
      queueRef.current.push(...newLines);
  }, [])

  return { lines, addLines, clearAndAdd };
};


const Terminal: React.FC = () => {
  const { lines, addLines, clearAndAdd } = useTypingEffect(['Welcome to the Rainfall Predictor Terminal.', 'Enter "run" to start the program.']);
  const [input, setInput] = useState('');
  const [gameState, setGameState] = useState<GameState>('DONE');
  const [isInputDisabled, setIsInputDisabled] = useState(false);
  const [readingsToCollect, setReadingsToCollect] = useState(0);
  const [collectedReadings, setCollectedReadings] = useState<Reading[]>([]);
  const endOfTerminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endOfTerminalRef.current?.scrollIntoView({ behavior: 'smooth' });
    if (!isInputDisabled) {
        inputRef.current?.focus();
    }
  }, [lines, isInputDisabled]);

  const calculateRelativeHumidity = (airTemp: number, dewPoint: number): number => {
    const specificHumidity = 6.11 * (10 ** ((7.5 * dewPoint) / (237.3 + dewPoint)));
    const saturationPoint = 6.11 * (10 ** ((7.5 * airTemp) / (237.3 + airTemp)));
    if (saturationPoint === 0) return 0.0;
    return (specificHumidity / saturationPoint) * 100;
  };

  const processAndPredict = (data: Reading[]) => {
    setIsInputDisabled(true);
    let outputLines: string[] = [];
    if (!data || data.length === 0) {
      outputLines.push("No valid data was entered to process.");
    } else {
        const dfSorted = [...data].sort((a, b) => a.RelHumidity - b.RelHumidity);

        outputLines.push("\nSorted list of relative humidity:");
        outputLines.push("  AirTemp  DewPoint  RelHumidity");
        outputLines.push("  -------  --------  -----------");
        dfSorted.forEach(r => {
            outputLines.push(`    ${r.AirTemp.toString().padEnd(7)}  ${r.DewPoint.toString().padEnd(8)}  ${r.RelHumidity.toFixed(2)}`);
        });

        const highest = dfSorted[dfSorted.length - 1];
        outputLines.push("\nHighest relative humidity:");
        outputLines.push(`Value: ${highest.RelHumidity.toFixed(2)}%`);
        outputLines.push(`Air Temperature: ${highest.AirTemp}°C`);
        outputLines.push(`Dew Point Temperature: ${highest.DewPoint}°C`);

        const isHumidityHigh = highest.RelHumidity > 60.0;
        let isTempDropping = false;
        if (dfSorted.length > 1) {
        isTempDropping = dfSorted[dfSorted.length - 1].AirTemp < dfSorted[dfSorted.length - 2].AirTemp;
        }

        outputLines.push("\nPrediction:");
        if (isHumidityHigh && isTempDropping) {
        outputLines.push("Chance of rainfall is High");
        } else {
        outputLines.push("Chance of rainfall is Low");
        }
    }
    
    outputLines.push('\nProgram finished. Enter "run" to start again.');
    addLines(outputLines);
    setGameState('DONE');
    setIsInputDisabled(false);
  };

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isInputDisabled) return;

    addLines([`> ${input}`]);
    const currentInput = input;
    setInput('');

    if (currentInput.toLowerCase() === 'run' && gameState === 'DONE') {
      setGameState('AWAITING_NUM_READINGS');
      setCollectedReadings([]);
      setReadingsToCollect(0);
      addLines(['Enter number of readings: ']);
    } else if (gameState === 'AWAITING_NUM_READINGS') {
      const n = parseInt(currentInput, 10);
      if (!isNaN(n) && n > 0) {
        setReadingsToCollect(n);
        setGameState('AWAITING_READING_DATA');
        addLines([`Enter AirTemp DewPoint for reading 1: `]);
      } else {
        addLines(['Invalid input. Please enter a positive integer.', 'Enter "run" to start again.']);
        setGameState('DONE');
      }
    } else if (gameState === 'AWAITING_READING_DATA') {
      const parts = currentInput.split(' ').map(p => parseInt(p, 10));
      if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
        const [airTemp, dewPoint] = parts;
        let readingIsValid = true;
        let errorMessages = [];
        if (!(23 <= airTemp && airTemp <= 28)) {
            errorMessages.push(`Air temperature ${airTemp}°C is out of range (23–28°C). Skipping entry.`);
            readingIsValid = false;
        }
        if (!(7 <= dewPoint && dewPoint <= 16)) {
            errorMessages.push(`Dew point ${dewPoint}°C is out of range (7–16°C). Skipping entry.`);
            readingIsValid = false;
        }
        if(errorMessages.length > 0) addLines(errorMessages);

        const newCollectedReadings = [...collectedReadings];
        if (readingIsValid) {
            const rh = calculateRelativeHumidity(airTemp, dewPoint);
            newCollectedReadings.push({ AirTemp: airTemp, DewPoint: dewPoint, RelHumidity: rh });
        }
        
        setCollectedReadings(newCollectedReadings);
        
        if (newCollectedReadings.length < readingsToCollect) {
          addLines([`Enter AirTemp DewPoint for reading ${newCollectedReadings.length + 1}: `]);
        } else {
          processAndPredict(newCollectedReadings);
        }
      } else {
        addLines([`Invalid input. Please enter two integers separated by a space.`]);
        const currentReadingNum = collectedReadings.length + 1;
        if (currentReadingNum <= readingsToCollect) {
            addLines([`Enter AirTemp DewPoint for reading ${currentReadingNum}: `]);
        } else {
            processAndPredict(collectedReadings);
        }
      }
    } else {
        addLines(['Unknown command. Type "run" to start.'])
    }
  };

  return (
    <div className="bg-[#0d1117]/80 backdrop-blur-sm rounded-lg border border-white/10 shadow-inner w-full h-full flex flex-col">
      <div className="bg-black/30 px-4 py-2 flex items-center border-b border-white/10">
        <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
        <span className="ml-auto text-xs text-gray-400 font-mono uppercase">Bash</span>
      </div>
      <div className="p-4 text-sm md:text-base text-gray-300 font-mono overflow-y-auto flex-grow" onClick={() => inputRef.current?.focus()}>
        {lines.map((line, index) => (
          <p key={index} className="whitespace-pre-wrap leading-relaxed">
            {line}
          </p>
        ))}
        <div ref={endOfTerminalRef} />
      </div>
      <form onSubmit={handleInputSubmit} className="p-2 border-t border-white/10">
        <div className="flex items-center">
          <span className="text-primary-lime mr-2">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="bg-transparent border-none text-gray-300 w-full focus:outline-none font-mono"
            autoFocus
            disabled={isInputDisabled}
          />
        </div>
      </form>
    </div>
  );
};

export default Terminal;