'use client';
import { useState, useRef } from 'react';
import Draggable from 'react-draggable';
import {
  X,
  Maximize,
  Minimize,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Home,
  Lock,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { EdgeIcon } from '@/lib/icons';

interface BrowserWindowProps {
  onClose: () => void;
}

const RestoreIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
        <path d="M10.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.5 5.5H12.5C13.6046 5.5 14.5 6.39543 14.5 7.5V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export default function BrowserWindow({ onClose }: BrowserWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [url, setUrl] = useState('https://www.bing.com/search?q=Alfino+Hatta');
  const [displayUrl, setDisplayUrl] = useState('Alfino Hatta');
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const nodeRef = useRef(null);
  
  const handleUrlSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let finalUrl = displayUrl;
    // Basic check if it's a URL or a search query
    if (!/^(https?:\/\/)/.test(finalUrl) && !finalUrl.includes('.')) {
      finalUrl = `https://www.bing.com/search?q=${encodeURIComponent(finalUrl)}`;
    } else if (!/^(https?:\/\/)/.test(finalUrl)) {
      finalUrl = `https://${finalUrl}`;
    }
    setUrl(finalUrl);
  };

  const handleNav = (action: 'back' | 'forward' | 'reload' | 'home') => {
    if (iframeRef.current) {
        try {
            switch (action) {
                case 'back':
                    iframeRef.current.contentWindow?.history.back();
                    break;
                case 'forward':
                    iframeRef.current.contentWindow?.history.forward();
                    break;

                case 'reload':
                    iframeRef.current.contentWindow?.location.reload();
                    break;
                case 'home':
                    setUrl('https://www.bing.com/search?q=Alfino+Hatta');
                    setDisplayUrl('Alfino Hatta');
                    break;
            }
        } catch(e) {
            console.error("Error navigating iframe:", e)
        }
    }
  }

  return (
    <Draggable nodeRef={nodeRef} handle=".title-bar" disabled={isMaximized}>
      <div
        ref={nodeRef}
        className={cn(
          'absolute glass-card shadow-2xl rounded-lg flex flex-col',
          isMaximized 
            ? 'w-full h-[calc(100vh-48px)] top-0 left-0 rounded-none' 
            : 'w-[80vw] h-[70vh] max-w-5xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2',
          'transition-all duration-200 ease-in-out'
        )}
      >
        <div className="title-bar flex items-center h-10 bg-gray-100/80 dark:bg-gray-800/80 rounded-t-lg px-2 cursor-move flex-shrink-0">
          <div className="flex items-center gap-2 flex-grow">
            <EdgeIcon className="h-5 w-5" />
            <span className="text-sm font-medium">Alfino Edge</span>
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
        <div className='flex items-center p-2 bg-gray-100/90 dark:bg-gray-800/90 border-b border-gray-200 dark:border-gray-700'>
            <button onClick={() => handleNav('back')} className='p-1.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10'><ArrowLeft className='h-5 w-5 text-gray-600 dark:text-gray-300' /></button>
            <button onClick={() => handleNav('forward')} className='p-1.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10'><ArrowRight className='h-5 w-5 text-gray-600 dark:text-gray-300' /></button>
            <button onClick={() => handleNav('reload')} className='p-1.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10'><RotateCw className='h-5 w-5 text-gray-600 dark:text-gray-300' /></button>
            <button onClick={() => handleNav('home')} className='p-1.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10'><Home className='h-5 w-5 text-gray-600 dark:text-gray-300' /></button>
            <form onSubmit={handleUrlSubmit} className='flex-grow mx-2 relative'>
                <Lock className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400' />
                <input 
                    type="text"
                    value={displayUrl}
                    onChange={(e) => setDisplayUrl(e.target.value)}
                    className="w-full h-9 bg-white/80 dark:bg-black/20 rounded-full pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Search or enter web address"
                />
            </form>
        </div>
        <div className="flex-grow bg-white dark:bg-gray-900 rounded-b-lg overflow-hidden">
          <iframe
            ref={iframeRef}
            src={url}
            className="w-full h-full border-none"
            title="Alfino Edge Browser"
            sandbox="allow-forms allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation"
            onLoad={() => {
                try {
                    const iframeUrl = iframeRef.current?.contentWindow?.location.href;
                    if (iframeUrl && iframeUrl !== 'about:blank') {
                        setDisplayUrl(iframeUrl);
                    }
                } catch(e) {
                    // This will throw a cross-origin error for external sites.
                    // We can't access the location, so we just keep the user-entered URL.
                }
            }}
          />
        </div>
      </div>
    </Draggable>
  );
}
