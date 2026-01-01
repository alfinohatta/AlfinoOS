'use client';
import { useState, useRef } from 'react';
import Draggable from 'react-draggable';
import Image from 'next/image';
import {
  X,
  Maximize,
  Minimize,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { TechStackIcon } from '@/lib/icons';

interface TechStackWindowProps {
  onClose: () => void;
}

const RestoreIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
        <path d="M10.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.5 5.5H12.5C13.6046 5.5 14.5 6.39543 14.5 7.5V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export default function TechStackWindow({ onClose }: TechStackWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const nodeRef = useRef(null);

  const Section = ({ title, icons }: { title: string, icons: string }) => (
    <div className="mb-4">
      <h4 className="text-md font-semibold mb-2">{title}</h4>
      <Image 
        src={`https://skillicons.dev/icons?i=${icons}`} 
        alt={title}
        width={500}
        height={40}
        unoptimized
      />
    </div>
  );

  return (
    <Draggable nodeRef={nodeRef} handle=".title-bar" disabled={isMaximized}>
      <div
        ref={nodeRef}
        className={cn(
          'absolute glass-card shadow-2xl rounded-lg flex flex-col',
          isMaximized 
            ? 'w-full h-[calc(100vh-48px)] top-0 left-0 rounded-none' 
            : 'w-[80vw] h-[70vh] max-w-4xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2',
          'transition-all duration-200 ease-in-out'
        )}
      >
        <div className="title-bar flex items-center h-10 bg-gray-100/80 dark:bg-gray-800/80 rounded-t-lg px-2 cursor-move">
          <div className="flex items-center gap-2 flex-grow">
            <TechStackIcon className="h-5 w-5" />
            <span className="text-sm font-medium">Tech Stack</span>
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
        <div className="flex-grow bg-white/60 dark:bg-gray-800/60 p-6 overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">🛠️ Tech Stack & Tools</h3>
            <p className="mb-6 text-muted-foreground">My development arsenal includes industry-standard languages, frameworks, cloud infrastructure, and 3D engines:</p>
            
            <Section title="Languages & Core" icons="js,ts,go,python,cs,cpp,rust,html,css" />
            <Section title="Frontend & UI/UX" icons="react,nextjs,vue,redux,tailwind,sass,materialui,vite,figma" />
            <Section title="Backend, Database & API" icons="nodejs,express,nestjs,graphql,postgres,mysql,mongodb,redis,firebase,prisma" />
            <Section title="DevOps, Cloud & Architecture" icons="aws,gcp,docker,kubernetes,nginx,linux,git,githubactions,jenkins,postman" />
            <Section title="3D Development & Game Engines" icons="unity,unreal,blender,threejs,webgl" />
        </div>
      </div>
    </Draggable>
  );
}
