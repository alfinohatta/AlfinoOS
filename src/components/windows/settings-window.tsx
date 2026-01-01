'use client';
import { useState, useRef, useEffect } from 'react';
import Draggable from 'react-draggable';
import Image from 'next/image';
import {
  X,
  Maximize,
  Minimize,
  Settings,
  Palette,
  Info,
  ChevronRight,
  Copy
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { SettingsIcon } from '@/lib/icons';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useTheme, type AccentTheme } from '@/contexts/theme-provider';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

interface SettingsWindowProps {
  onClose: () => void;
}

const RestoreIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
        <path d="M10.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.5 5.5H12.5C13.6046 5.5 14.5 6.39543 14.5 7.5V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

type TView = 'system' | 'personalization' | 'about';

const accentColors: { name: AccentTheme, bg: string, border?: string }[] = [
    { name: 'default', bg: 'bg-blue-500' },
    { name: 'rose', bg: 'bg-rose-500' },
    { name: 'green', bg: 'bg-green-500' },
    { name: 'orange', bg: 'bg-orange-500' },
    { name: 'yellow', bg: 'bg-yellow-500' },
    { name: 'violet', bg: 'bg-violet-500' },
    { name: 'black', bg: 'bg-black' },
    { name: 'white', bg: 'bg-white', border: 'border' },
]

export default function SettingsWindow({ onClose }: SettingsWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [view, setView] = useState<TView>('system');
  const nodeRef = useRef(null);
  const avatarImage = PlaceHolderImages.find((img) => img.id === 'avatar');
  const { theme, setTheme, accent, setAccent, background, setBackground, applyTaskbarAccent, setApplyTaskbarAccent } = useTheme();
  const [isMounted, setIsMounted] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
  }, []);


  const SidebarItem = ({ icon: Icon, name, active, onClick }: { icon: React.ElementType, name: string, active: boolean, onClick: () => void }) => (
    <button onClick={onClick} className={cn(
        "flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-md text-sm transition-colors",
        active ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-gray-500/10'
    )}>
        <Icon className="h-5 w-5" />
        <span>{name}</span>
    </button>
  );

  const SpecItem = ({ label, value }: {label: string, value: string}) => {
    const handleCopy = () => {
        navigator.clipboard.writeText(value);
        toast({ title: "Copied!", description: `${label} has been copied to the clipboard.` });
    }

    return (
        <div className="flex justify-between items-center py-3">
            <div>
                <p className="font-medium text-foreground">{label}</p>
                <p className="text-muted-foreground">{value}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={handleCopy} className='text-muted-foreground hover:bg-muted'>
                <Copy className="h-4 w-4" />
            </Button>
        </div>
    )
  }

  const renderContent = () => {
    if (!isMounted) {
      return null;
    }
    const installedDate = format(new Date(), 'M/d/yyyy');
    switch (view) {
        case 'system':
            return (
                <div className='p-4 md:p-8 text-sm'>
                    <div className='flex items-center gap-4 mb-8'>
                        <SettingsIcon className='w-16 h-16 text-primary' />
                        <h2 className="text-3xl font-bold">AlfinoOS</h2>
                    </div>

                    <div className='space-y-6'>
                        <div>
                            <h3 className='text-xl font-semibold mb-2'>Device specifications</h3>
                            <div className='divide-y divide-gray-500/10'>
                                <SpecItem label="Device name" value="Alfino-PC" />
                                <SpecItem label="Processor" value="Simulated Intel(R) Core(TM) i9-14900K 3.20 GHz" />
                                <SpecItem label="Installed RAM" value="32.0 GB (31.7 GB usable)" />
                                <SpecItem label="Device ID" value="A1F1N0-H477A-2024-OS" />
                                <SpecItem label="Product ID" value="00000-00001-00002-AAOEM" />
                                <SpecItem label="System type" value="64-bit operating system, x64-based processor" />
                            </div>
                        </div>
                        
                        <Separator />

                        <div>
                            <h3 className='text-xl font-semibold mb-2'>OS specifications</h3>
                             <div className='divide-y divide-gray-500/10'>
                                <SpecItem label="Edition" value="AlfinoOS Pro" />
                                <SpecItem label="Version" value="24H2" />
                                <SpecItem label="Installed on" value={installedDate} />
                                <SpecItem label="OS build" value="26100.560" />
                                <SpecItem label="Experience" value="AlfinoOS Feature Experience Pack 1.0" />
                            </div>
                        </div>
                    </div>
                </div>
            );
        case 'personalization':
             return (
                <div className='p-4 md:p-8 space-y-8'>
                    <div>
                        <h3 className='font-semibold mb-2'>Theme</h3>
                        <p className='text-sm text-muted-foreground mb-4'>Toggle between light and dark mode.</p>
                         <div className='flex items-center justify-between p-4 rounded-lg bg-gray-500/5 dark:bg-black/20'>
                            <Label htmlFor="dark-mode" className='font-medium'>Dark Mode</Label>
                            <Switch 
                                id="dark-mode" 
                                checked={theme === 'dark'}
                                onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                            />
                        </div>
                    </div>
                    <div>
                        <h3 className='font-semibold mb-2'>Background</h3>
                        <p className='text-sm text-muted-foreground mb-4'>Select a background for your desktop.</p>
                        <div className='grid grid-cols-2 sm:grid-cols-3 gap-4'>
                          {PlaceHolderImages.filter(img => img.id.startsWith('bg-')).map(bg => (
                            <button key={bg.id} onClick={() => setBackground(bg.id)} className='relative aspect-video w-full rounded-md overflow-hidden border-2 border-transparent hover:border-primary focus:outline-none focus:border-primary'>
                              <Image 
                                src={bg.imageUrl} 
                                alt={bg.description} 
                                fill
                                className='object-cover' 
                              />
                               {background === bg.id && (
                                <div className='absolute inset-0 bg-primary/50 flex items-center justify-center'>
                                  <div className='w-6 h-6 rounded-full bg-white flex items-center justify-center'>
                                    <svg className='w-4 h-4 text-primary' fill='currentColor' viewBox='0 0 20 20'><path d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z'></path></svg>
                                  </div>
                                </div>
                              )}
                            </button>
                          ))}
                        </div>
                    </div>
                </div>
            );
        case 'about':
            return (
                <div className='p-4 md:p-8 text-sm'>
                    <div className='space-y-4 text-muted-foreground'>
                        <h2 className="text-3xl font-bold text-foreground">About this Project</h2>
                        <p>&copy; {new Date().getFullYear()} Alfino Hatta. All rights reserved.</p>
                        <p>This is a personal portfolio project simulating a Windows 11-like desktop experience. It's built with <span className='font-semibold text-foreground'>Next.js</span>, <span className='font-semibold text-foreground'>Tailwind CSS</span>, and <span className='font-semibold text-foreground'>TypeScript</span>.</p>
                        <p>This project is not affiliated with Microsoft in any way. It is a creative endeavor to showcase my skills in web development and UI/UX design.</p>
                    </div>

                    <Separator className="my-8" />
                    
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-foreground">Related links</h3>
                        <a href="#" className="flex items-center justify-between text-primary hover:underline">
                            <span>Learn more about AlfinoOS</span>
                            <ChevronRight className="h-4 w-4" />
                        </a>
                        <a href="#" className="flex items-center justify-between text-primary hover:underline">
                            <span>Get help</span>
                            <ChevronRight className="h-4 w-4" />
                        </a>
                         <a href="#" className="flex items-center justify-between text-primary hover:underline">
                            <span>Give feedback</span>
                            <ChevronRight className="h-4 w-4" />
                        </a>
                    </div>

                    <Separator className="my-8" />

                    <div className="space-y-4 text-xs text-muted-foreground">
                        <p className='font-semibold text-foreground'>Third-party notices</p>
                        <p>This project may contain software licensed under the MIT License, Apache License 2.0, and other open source licenses. All trademarks are the property of their respective owners.</p>
                         <a href="#" className="block text-primary hover:underline">AlfinoOS Terms of Use</a>
                        <a href="#" className="block text-primary hover:underline">AlfinoOS Privacy Statement</a>
                    </div>
                </div>
            );
        default:
            return null;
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
            : 'w-[90vw] md:w-[80vw] lg:w-[70vw] h-[80vh] max-w-5xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2',
          'transition-all duration-200 ease-in-out'
        )}
      >
        <div className="title-bar flex items-center h-10 bg-gray-100/80 dark:bg-gray-800/80 rounded-t-lg px-2 cursor-move flex-shrink-0">
          <div className="flex items-center gap-2 flex-grow">
            <SettingsIcon className="h-5 w-5" />
            <span className="text-sm font-medium">Settings</span>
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

        <div className="flex flex-grow min-h-0 bg-white/60 dark:bg-gray-800/60 rounded-b-lg overflow-hidden">
            <div className='w-full max-w-xs border-r border-gray-500/10 p-4 space-y-2 bg-gray-500/5 dark:bg-black/10'>
                 <div className="group flex cursor-pointer items-center gap-3 rounded-md p-3 mb-4 -mx-1 transition-colors hover:bg-gray-500/10 dark:hover:bg-white/5">
                    <div className="relative h-12 w-12">
                      {avatarImage ? (
                        <Image
                          src={avatarImage.imageUrl}
                          alt={avatarImage.description}
                          width={48}
                          height={48}
                          data-ai-hint={avatarImage.imageHint}
                          className="rounded-full"
                        />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 text-lg font-bold text-white">
                          AH
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">Alfino Hatta</h3>
                      <p className="text-xs text-muted-foreground">timescreative@protonmail.com</p>
                    </div>
                 </div>

                <SidebarItem icon={Settings} name="System" active={view === 'system'} onClick={() => setView('system')} />
                <SidebarItem icon={Palette} name="Personalization" active={view === 'personalization'} onClick={() => setView('personalization')} />
                <SidebarItem icon={Info} name="About" active={view === 'about'} onClick={() => setView('about')} />
            </div>
            <div className="flex-grow overflow-y-auto">
                {renderContent()}
            </div>
        </div>
      </div>
    </Draggable>
  );
}
