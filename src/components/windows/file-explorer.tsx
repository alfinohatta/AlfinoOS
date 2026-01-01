'use client';
import { useState, useRef } from 'react';
import Draggable from 'react-draggable';
import Image from 'next/image';
import {
  Folder,
  FileText,
  Clock,
  Home,
  HardDrive,
  Download,
  Music,
  Video,
  Image as ImageIcon,
  ChevronDown,
  X,
  Maximize,
  Minimize,
  File,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { recommendedItems } from '@/lib/data.tsx';
import { FileExplorerIcon } from '@/lib/icons';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface FileExplorerProps {
  onClose: () => void;
}

const RestoreIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
        <path d="M10.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.5 5.5H12.5C13.6046 5.5 14.5 6.39543 14.5 7.5V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


const SidebarItem = ({ icon: Icon, name, active = false, onClick }: { icon: React.ElementType, name: string, active?: boolean, onClick?: () => void }) => (
  <div onClick={onClick} className={cn(
    "flex items-center gap-2 px-2 py-1.5 rounded-md text-sm cursor-pointer",
    active ? "bg-blue-100 dark:bg-blue-900/50" : "hover:bg-gray-100 dark:hover:bg-gray-700/50"
  )}>
    <Icon className="h-4 w-4 text-gray-600 dark:text-gray-300" />
    <span>{name}</span>
  </div>
);

const FileItem = ({ item }: { item: typeof recommendedItems[0] }) => {
    let icon;
    const fileExtension = item.title.split('.').pop()?.toLowerCase();
    
    switch (fileExtension) {
        case 'pdf':
            icon = <FileText className="text-red-500" />;
            break;
        case 'apk':
            icon = <File className="text-green-500" />;
            break;
        case 'png':
        case 'jpg':
            icon = <ImageIcon className="text-blue-500" />;
            break;
        default:
            if (item.title.includes('Git')) {
                icon = <Folder className="text-yellow-500" />;
            } else {
                 icon = <File className="text-gray-500" />;
            }
            break;
    }

    return (
        <div className="flex flex-col items-center justify-center text-center p-2 rounded-md hover:bg-blue-100 dark:hover:bg-blue-900/50 cursor-pointer">
            <div className="text-4xl mb-2">{icon}</div>
            <span className="text-xs break-words w-full">{item.title}</span>
        </div>
    );
};

export default function FileExplorer({ onClose }: FileExplorerProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [activeView, setActiveView] = useState('Home');
  const nodeRef = useRef(null);

  const pictureItems = PlaceHolderImages.filter(img => img.id.startsWith('gallery-'));

  const renderContent = () => {
    switch(activeView) {
      case 'Home':
        return (
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick access</h3>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))] gap-4">
              {recommendedItems.map((item, index) => (
                <FileItem key={index} item={item} />
              ))}
            </div>
          </div>
        );
      case 'Recent':
        return <div><h3 className="text-lg font-semibold mb-4">Recent Files</h3><p>No recent files.</p></div>;
      case 'This PC':
        return <div><h3 className="text-lg font-semibold mb-4">This PC</h3><p>Devices and drives will be shown here.</p></div>;
      case 'Network':
        return <div><h3 className="text-lg font-semibold mb-4">Network</h3><p>Network devices will be shown here.</p></div>;
      case 'Downloads':
        return <div><h3 className="text-lg font-semibold mb-4">Downloads</h3><p>Your downloaded files will appear here.</p></div>;
      case 'Pictures':
        return (
          <div>
            <h3 className="text-lg font-semibold mb-4">Pictures ({pictureItems.length} items)</h3>
            {pictureItems.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {pictureItems.map((item) => (
                   <div key={item.id} className="flex flex-col items-center text-center p-2 rounded-md hover:bg-blue-100 dark:hover:bg-blue-900/50 cursor-pointer">
                      <div className="relative w-full aspect-square mb-2 rounded-md overflow-hidden">
                         <Image 
                           src={item.imageUrl}
                           alt={item.description}
                           fill
                           data-ai-hint={item.imageHint}
                           className="object-cover"
                         />
                      </div>
                      <span className="text-xs break-words w-full">{item.description}</span>
                   </div>
                ))}
              </div>
            ) : (
              <p>Your pictures will appear here.</p>
            )}
          </div>
        );
      case 'Music':
          return <div><h3 className="text-lg font-semibold mb-4">Music</h3><p>Your music will appear here.</p></div>;
      case 'Videos':
          return <div><h3 className="text-lg font-semibold mb-4">Videos</h3><p>Your videos will appear here.</p></div>;
      default:
        return <div>Select a folder</div>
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
            : 'w-[80vw] h-[70vh] max-w-4xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2',
          'transition-all duration-200 ease-in-out'
        )}
      >
        <div className="title-bar flex items-center h-10 bg-gray-100/80 dark:bg-gray-800/80 rounded-t-lg px-2 cursor-move">
          <div className="flex items-center gap-2 flex-grow">
            <FileExplorerIcon className="h-5 w-5" />
            <span className="text-sm font-medium">File Explorer</span>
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
        <div className="flex flex-grow min-h-0">
          <div className="w-60 bg-gray-50/80 dark:bg-gray-900/50 p-2 border-r border-gray-200 dark:border-gray-700/50 flex flex-col gap-1">
            <SidebarItem icon={Home} name="Home" active={activeView === 'Home'} onClick={() => setActiveView('Home')} />
            <SidebarItem icon={Clock} name="Recent" active={activeView === 'Recent'} onClick={() => setActiveView('Recent')} />
            <SidebarItem icon={HardDrive} name="This PC" active={activeView === 'This PC'} onClick={() => setActiveView('This PC')} />
            <SidebarItem icon={Users} name="Network" active={activeView === 'Network'} onClick={() => setActiveView('Network')} />
            
            <div className="mt-2">
                <div className="flex items-center gap-1 px-2 py-1 cursor-pointer">
                    <ChevronDown className="h-4 w-4" />
                    <span className="text-sm font-semibold">Favorites</span>
                </div>
                <div className="pl-5 flex flex-col gap-1 mt-1">
                    <SidebarItem icon={Download} name="Downloads" active={activeView === 'Downloads'} onClick={() => setActiveView('Downloads')} />
                    <SidebarItem icon={ImageIcon} name="Pictures" active={activeView === 'Pictures'} onClick={() => setActiveView('Pictures')} />
                    <SidebarItem icon={Music} name="Music" active={activeView === 'Music'} onClick={() => setActiveView('Music')} />
                    <SidebarItem icon={Video} name="Videos" active={activeView === 'Videos'} onClick={() => setActiveView('Videos')} />
                </div>
            </div>
          </div>
          <div className="flex-grow bg-white/60 dark:bg-gray-800/60 p-4 overflow-y-auto">
            {renderContent()}
          </div>
        </div>
        <div className="h-8 border-t border-gray-200 dark:border-gray-700/50 px-4 flex items-center text-xs text-gray-500 dark:text-gray-400">
            {recommendedItems.length} items
        </div>
      </div>
    </Draggable>
  );
}
