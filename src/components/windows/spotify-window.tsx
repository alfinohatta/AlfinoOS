'use client';
import { useState, useRef } from 'react';
import Draggable from 'react-draggable';
import {
  X,
  Maximize,
  Minimize,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Music } from 'lucide-react';

interface SpotifyWindowProps {
  onClose: () => void;
}

const RestoreIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
        <path d="M10.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.5 5.5H12.5C13.6046 5.5 14.5 6.39543 14.5 7.5V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export default function SpotifyWindow({ onClose }: SpotifyWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const nodeRef = useRef(null);

  const spotifyEmbedUrl = "https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M";

  return (
    <Draggable nodeRef={nodeRef} handle=".title-bar" disabled={isMaximized}>
      <div
        ref={nodeRef}
        className={cn(
          'absolute bg-[#121212] text-white shadow-2xl rounded-lg flex flex-col',
          isMaximized 
            ? 'w-full h-[calc(100vh-48px)] top-0 left-0 rounded-none' 
            : 'w-[90vw] md:w-[80vw] lg:w-[70vw] h-[80vh] max-w-5xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2',
          'transition-all duration-200 ease-in-out overflow-hidden'
        )}
      >
        <div className="title-bar flex items-center h-10 bg-black/30 rounded-t-lg px-2 cursor-move flex-shrink-0">
          <div className="flex items-center gap-2 flex-grow">
            <Music className="h-5 w-5 text-green-500" />
            <span className="text-sm font-medium">Spotify</span>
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
        <div className="flex-grow bg-[#121212]">
          <iframe
            src={spotifyEmbedUrl}
            width="100%"
            height="100%"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className='border-none'
          ></iframe>
        </div>
      </div>
    </Draggable>
  );
}
