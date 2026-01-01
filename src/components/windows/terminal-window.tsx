'use client';
import { useState, useRef, useEffect } from 'react';
import Draggable from 'react-draggable';
import {
  X,
  Maximize,
  Minimize,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { TerminalIcon } from '@/lib/icons';

interface TerminalWindowProps {
  onClose: () => void;
}

const RestoreIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
        <path d="M10.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.5 5.5H12.5C13.6046 5.5 14.5 6.39543 14.5 7.5V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

type Line = {
    type: 'input' | 'output';
    text: string;
};

export default function TerminalWindow({ onClose }: TerminalWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [lines, setLines] = useState<Line[]>([
    { type: 'output', text: 'AlfinoOS [Version 10.0.26100.560]' },
    { type: 'output', text: '(c) Alfino Hatta. All rights reserved.' },
    { type: 'output', text: '' },
  ]);
  const [input, setInput] = useState('');
  const nodeRef = useRef(null);
  const endOfTerminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endOfTerminalRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);
  
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleCommand = (command: string) => {
    const newLines: Line[] = [...lines, { type: 'input', text: command }];
    let output = '';

    const [cmd, ...args] = command.toLowerCase().split(' ');

    switch (cmd) {
      case 'help':
        output = 'Available commands: help, clear, date, echo, whoami, ls, cat';
        break;
      case 'clear':
        setLines([]);
        return;
      case 'date':
        output = new Date().toString();
        break;
      case 'echo':
        output = args.join(' ');
        break;
      case 'whoami':
        output = 'guest';
        break;
      case 'ls':
        output = 'README.md  documents/  pictures/  downloads/';
        break;
      case 'cat':
        if(args[0] === 'readme.md') {
            output = "Welcome to AlfinoOS! This is a simulated terminal environment.";
        } else {
            output = `cat: ${args[0] || ''}: No such file or directory`;
        }
        break;
      case '':
        break;
      default:
        output = `Command not found: ${command}. Type 'help' for a list of commands.`;
        break;
    }
    
    if (output) {
      newLines.push({ type: 'output', text: output });
    }
    newLines.push({ type: 'output', text: '' });

    setLines(newLines);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(input);
    setInput('');
  };

  return (
    <Draggable nodeRef={nodeRef} handle=".title-bar" disabled={isMaximized}>
      <div
        ref={nodeRef}
        className={cn(
          'absolute bg-black/80 backdrop-blur-md shadow-2xl rounded-lg flex flex-col font-mono text-white',
          isMaximized 
            ? 'w-full h-[calc(100vh-48px)] top-0 left-0 rounded-none' 
            : 'w-[90vw] md:w-[60vw] h-[60vh] max-w-4xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2',
          'transition-all duration-200 ease-in-out'
        )}
        onClick={() => inputRef.current?.focus()}
      >
        <div className="title-bar flex items-center h-10 bg-black/50 rounded-t-lg px-2 cursor-move flex-shrink-0">
          <div className="flex items-center gap-2 flex-grow">
            <TerminalIcon className="h-5 w-5" />
            <span className="text-sm">Command Prompt</span>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={onClose}
              className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-white/20">
              <Minimize className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsMaximized(!isMaximized)}
              className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-white/20"
            >
              {isMaximized ? <RestoreIcon /> : <Maximize className="h-4 w-4" />}
            </button>
            <button
              onClick={onClose}
              className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-red-500 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="flex-grow p-4 overflow-y-auto text-sm" >
            {lines.map((line, index) => (
                <div key={index} className="flex">
                    {line.type === 'input' && <span className="text-gray-400 mr-2">C:\Users\Guest&gt;</span>}
                    <p className="whitespace-pre-wrap break-words">{line.text}</p>
                </div>
            ))}
            <form onSubmit={handleFormSubmit} className="flex items-center">
                <span className="text-gray-400 mr-2">C:\Users\Guest&gt;</span>
                <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-grow bg-transparent border-none outline-none text-white font-mono"
                    autoFocus
                />
            </form>
            <div ref={endOfTerminalRef} />
        </div>
      </div>
    </Draggable>
  );
}
