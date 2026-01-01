'use client';
import { useState, useRef } from 'react';
import Draggable from 'react-draggable';
import {
  X,
  Maximize,
  Minimize,
  ExternalLink,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { NotionIcon } from '@/lib/icons';
import { Button } from '@/components/ui/button';
import { otherApps } from '@/lib/data';

interface NotionWindowProps {
  onClose: () => void;
}

const RestoreIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
        <path d="M10.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.5 5.5H12.5C13.6046 5.5 14.5 6.39543 14.5 7.5V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export default function NotionWindow({ onClose }: NotionWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const nodeRef = useRef(null);
  
  const notionApp = otherApps.find(app => app.id === 'notion');
  const notionUrl = notionApp?.url || '#';

  const openNotion = () => {
    window.open(notionUrl, '_blank');
  };

  return (
    <Draggable nodeRef={nodeRef} handle=".title-bar" disabled={isMaximized}>
      <div
        ref={nodeRef}
        className={cn(
          'absolute glass-card shadow-2xl rounded-lg flex flex-col',
          isMaximized 
            ? 'w-full h-[calc(100vh-48px)] top-0 left-0 rounded-none' 
            : 'w-[90vw] md:w-[50vw] h-auto max-w-2xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2',
          'transition-all duration-200 ease-in-out'
        )}
      >
        <div className="title-bar flex items-center h-10 bg-gray-100/80 dark:bg-gray-800/80 rounded-t-lg px-2 cursor-move flex-shrink-0">
          <div className="flex items-center gap-2 flex-grow">
            <NotionIcon className="h-5 w-5" />
            <span className="text-sm font-medium">Notion</span>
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
        <div className="flex-grow bg-white/80 dark:bg-gray-900/80 p-8 rounded-b-lg overflow-hidden flex flex-col items-center justify-center text-center">
            <NotionIcon className="h-20 w-20 mb-6" />
            <h2 className="text-xl font-semibold text-foreground mb-2">View in Notion</h2>
            <p className="text-muted-foreground mb-6 max-w-sm">
                Due to security policies, Notion pages are best viewed in their own environment. Click the button below to open this page in a new tab.
            </p>
            <Button onClick={openNotion}>
                <ExternalLink className="mr-2 h-4 w-4" />
                Open in Notion
            </Button>
        </div>
      </div>
    </Draggable>
  );
}
