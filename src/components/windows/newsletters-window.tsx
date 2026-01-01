'use client';
import { useState, useRef } from 'react';
import Draggable from 'react-draggable';
import {
  X,
  Maximize,
  Minimize,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { NewslettersIcon } from '@/lib/icons';

interface NewslettersWindowProps {
  onClose: () => void;
}

const RestoreIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
        <path d="M10.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.5 5.5H12.5C13.6046 5.5 14.5 6.39543 14.5 7.5V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const NewsletterLink = ({ name, url }: { name: string, url: string }) => (
    <li>
        <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            {name}
        </a>
    </li>
);

export default function NewslettersWindow({ onClose }: NewslettersWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const nodeRef = useRef(null);

  const substackLinks = [
    { name: 'World Economic Trends Report', url: 'https://worldeconomictrendsreport.substack.com/' },
    { name: 'Global Corruption Watch', url: 'https://globalcorruptionwatch.substack.com/' },
    { name: 'Cosmoterra', url: 'https://cosmoterra.substack.com/' },
    { name: 'Indonesia Economy Watch', url: 'https://indonesiaeconomywatch.substack.com/' },
    { name: 'Crypto Circuit', url: 'https://cryptocircuit.substack.com/' },
    { name: 'The Minds', url: 'https://alfinohatta.substack.com/' },
  ];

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
            <NewslettersIcon className="h-5 w-5" />
            <span className="text-sm font-medium">Newsletters</span>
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
            <h1 className="text-2xl font-bold mb-2">Substack</h1>
            <h2 className="text-lg text-muted-foreground mb-4">Newsletter and Community Engagement</h2>
            <p className="text-sm text-muted-foreground mb-4">August 2024 - Present</p>
            
            <ul className="list-disc pl-5 space-y-2 text-sm">
                <li>Analyzed campaign results in detail by developing spreadsheets to optimize data organization, generating actionable insights.</li>
                <li>Led a redevelopment project for a local community, introducing a new platform that enhanced user experience by reducing page load times.</li>
                <li>Focused on improving conversion rates by implementing a post-click marketing platform to enhance campaign page effectiveness.</li>
                <li>Identified the latest marketing trends, provided targeted strategy consultations, and collected campaign metrics for search optimization.</li>
                <li>Maintained, organized, and secured digital multimedia assets using Dropbox and Google Drive for efficient collaboration.</li>
                <li>Drove company growth through quarterly performance assessments and data-driven marketing strategies.</li>
                <li>Managed Community Engagement for Crypto Circuit, The Minds, Global Corruption Watch, Indonesia Economy Watch, Cosmoterra, and World Economic Trends Report, creating meaningful interactions and building strong audience relationships.</li>
                <li>Developed Relevant and Impactful Newsletter Strategies tailored to each community, including Crypto Circuit, with engaging content that encouraged active reader participation.</li>
                <li>Conducted Data Analysis & Performance Optimization with continuous monitoring and improvement to ensure maximum campaign results.</li>
                <li>Built a strong community through meaningful engagement, continuously innovating marketing strategies to achieve the best outcomes for Crypto Circuit, The Minds, Global Corruption Watch, Indonesia Economy Watch, Cosmoterra, and World Economic Trends Report.</li>
            </ul>

            <div className="mt-6 border-t pt-4">
                <h3 className="text-lg font-semibold mb-2">Newsletter Links</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                    {substackLinks.map(link => <NewsletterLink key={link.name} {...link} />)}
                </ul>
            </div>
        </div>
      </div>
    </Draggable>
  );
}
