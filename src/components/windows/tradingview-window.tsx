'use client';
import { useState, useRef } from 'react';
import Draggable from 'react-draggable';
import {
  X,
  Maximize,
  Minimize,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { TradingViewIcon } from '@/lib/icons';

interface TradingViewWindowProps {
  onClose: () => void;
}

const RestoreIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
        <path d="M10.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.5 5.5H12.5C13.6046 5.5 14.5 6.39543 14.5 7.5V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

// This is a basic TradingView embed. More complex configurations are possible.
const TRADINGVIEW_EMBED_URL = "https://s.tradingview.com/widgetembed/?frameElementId=tradingview_12345&symbol=NASDAQ%3AAAPL&interval=D&hidesidetoolbar=0&symboledit=1&saveimage=1&toolbarbg=f1f3f6&studies=%5B%5D&theme=light&style=1&timezone=Etc%2FUTC&studies_overrides=%7B%7D&overrides=%7B%7D&enabled_features=%5B%5D&disabled_features=%5B%5D&locale=en&utm_source=localhost&utm_medium=widget&utm_campaign=chart&utm_term=NASDAQ%3AAAPL#%7B%22page-uri%22%3A%22_self%22%7D";

export default function TradingViewWindow({ onClose }: TradingViewWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const nodeRef = useRef(null);

  return (
    <Draggable nodeRef={nodeRef} handle=".title-bar" disabled={isMaximized}>
      <div
        ref={nodeRef}
        className={cn(
          'absolute bg-gray-200 dark:bg-gray-900 text-black dark:text-white shadow-2xl rounded-lg flex flex-col',
          isMaximized 
            ? 'w-full h-[calc(100vh-48px)] top-0 left-0 rounded-none' 
            : 'w-[90vw] md:w-[80vw] lg:w-[70vw] h-[80vh] max-w-6xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2',
          'transition-all duration-200 ease-in-out overflow-hidden'
        )}
      >
        <div className="title-bar flex items-center h-10 bg-gray-100/80 dark:bg-gray-800/80 rounded-t-lg px-2 cursor-move flex-shrink-0">
          <div className="flex items-center gap-2 flex-grow">
            <TradingViewIcon className="h-5 w-5 text-blue-500" />
            <span className="text-sm font-medium">TradingView</span>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={onClose}
              className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-gray-200 dark:hover:bg-gray-700">
              <Minimize className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsMaximized(!isMaximized)}
              className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-gray-200 dark:hover:bg-gray-700"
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
        <div className="flex-grow bg-white dark:bg-gray-900">
          <iframe
            src={TRADINGVIEW_EMBED_URL}
            className='w-full h-full border-0'
            title="TradingView Chart"
          ></iframe>
        </div>
      </div>
    </Draggable>
  );
}
