'use client';
import { useState, useRef } from 'react';
import Draggable from 'react-draggable';
import {
  X,
  Maximize,
  Minimize,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { TimesioIcon } from '@/lib/icons';

interface TimesioWindowProps {
  onClose: () => void;
}

const RestoreIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
        <path d="M10.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.5 5.5H12.5C13.6046 5.5 14.5 6.39543 14.5 7.5V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export default function TimesioWindow({ onClose }: TimesioWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const nodeRef = useRef(null);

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
            <TimesioIcon className="h-5 w-5" />
            <span className="text-sm font-medium">Timesio</span>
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
            <h1 className="text-2xl font-bold mb-2">TIMESIO</h1>
            <p className="text-muted-foreground mb-6">Next-Generation Digital Solutions</p>
            
            <p className="mb-6 text-sm leading-relaxed">
                Timesio is a digital solutions provider dedicated to empowering brands through the strategic blend of creativity, and technology. We address the common market gap where digital tools function but often fail to create meaningful engagement.
            </p>
            
            <div className="space-y-6">
                <div>
                    <h2 className="text-lg font-semibold mb-2 border-b pb-2">Primary Mission</h2>
                    <p className="text-sm text-muted-foreground">
                        Our mission is to design and deliver solutions that genuinely connect brands with their audiences, combining technical excellence with strategic insight. Our vision is to influence the digital landscape by establishing frameworks that anticipate the future needs of users and businesses, with every element considered through the lens of sustainability and long-term growth.
                    </p>
                </div>
                <div>
                    <h2 className="text-lg font-semibold mb-2 border-b pb-2">Core Values</h2>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                        <li><span className="font-semibold text-foreground">Strategic Impact:</span> We prioritize measurable outcomes and data-driven results.</li>
                        <li><span className="font-semibold text-foreground">Innovation:</span> We constantly explore emerging technologies to deliver cutting-edge solutions.</li>
                        <li><span className="font-semibold text-foreground">Distinctive Design:</span> We ensure your solutions stand out through unique design and user experience.</li>
                        <li><span className="font-semibold text-foreground">Sustainability:</span> We integrate sustainable and scalable practices into every project.</li>
                    </ul>
                </div>

                <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold">Founder & Chief Strategy Officer</h3>
                    <p className="text-sm text-muted-foreground mb-3">January 2019 - Present</p>
                    <ul className="list-disc pl-5 space-y-2 text-sm">
                        <li><span className="font-semibold">Mission:</span> To accelerate the foundation of every transformative digital enterprise worldwide.</li>
                        <li><span className="font-semibold">Strategy:</span> Providing founders with strong digital assets, including websites, seamless apps, and intelligent system architecture.</li>
                        <li><span className="font-semibold">Impact:</span> Building solutions that drive measurable success, user engagement, and long-term business growth.</li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </Draggable>
  );
}
