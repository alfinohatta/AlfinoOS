'use client';

import { cn } from '@/lib/utils';
import {
  WindowsIcon,
  SearchIcon,
  FileExplorerIcon,
  EdgeIcon,
  TimesioIcon,
  NewslettersIcon,
  TechStackIcon,
  CalendarIcon,
  SettingsIcon,
  PhotosIcon,
  TerminalIcon,
  NotionIcon,
  TradingViewIcon,
  NotepadIcon,
  CalculatorIcon,
  GitHubIcon,
  FigmaIcon,
} from '@/lib/icons';
import Clock from '@/components/ui/clock';
import { Bell, Wifi, Music, Map } from 'lucide-react';
import { useTheme } from '@/contexts/theme-provider';

interface TaskbarProps {
  onStartClick: () => void;
  isStartMenuOpen: boolean;
  onFileExplorerClick: () => void;
  isFileExplorerOpen: boolean;
  onTimesioClick: () => void;
  isTimesioOpen: boolean;
  onNewslettersClick: () => void;
  isNewslettersOpen: boolean;
  onTechStackClick: () => void;
  isTechStackOpen: boolean;
  onCalendarClick: () => void;
  isCalendarOpen: boolean;
  onSettingsClick: () => void;
  isSettingsOpen: boolean;
  onPhotosClick: () => void;
  isPhotosOpen: boolean;
  onSpotifyClick: () => void;
  isSpotifyOpen: boolean;
  onTerminalClick: () => void;
  isTerminalOpen: boolean;
  onBrowserClick: () => void;
  isBrowserOpen: boolean;
  onNotionClick: () => void;
  isNotionOpen: boolean;
  onTradingViewClick: () => void;
  isTradingViewOpen: boolean;
  onMapsClick: () => void;
  isMapsOpen: boolean;
  onNotepadClick: () => void;
  isNotepadOpen: boolean;
  onCalculatorClick: () => void;
  isCalculatorOpen: boolean;
  onGitHubClick: () => void;
  isGitHubOpen: boolean;
  onFigmaClick: () => void;
  isFigmaOpen: boolean;
}

const TaskbarIcon = ({
  children,
  isActive = false,
  onClick,
  title,
}: {
  children: React.ReactNode;
  isActive?: boolean;
  onClick?: () => void;
  title: string;
}) => (
  <button
    onClick={onClick}
    title={title}
    className={cn(
      'relative flex h-10 w-10 items-center justify-center rounded-md transition-all duration-200 hover:bg-white/50 active:scale-90',
      { 'bg-white/50': isActive }
    )}
  >
    {children}
    {isActive && (
      <span className="absolute bottom-1 h-1 w-4 rounded-full bg-primary" />
    )}
  </button>
);

export default function Taskbar({ 
  onStartClick, 
  isStartMenuOpen,
  onFileExplorerClick,
  isFileExplorerOpen,
  onTimesioClick,
  isTimesioOpen,
  onNewslettersClick,
  isNewslettersOpen,
  onTechStackClick,
  isTechStackOpen,
  onCalendarClick,
  isCalendarOpen,
  onSettingsClick,
  isSettingsOpen,
  onPhotosClick,
  isPhotosOpen,
  onSpotifyClick,
  isSpotifyOpen,
  onTerminalClick,
  isTerminalOpen,
  onBrowserClick,
  isBrowserOpen,
  onNotionClick,
  isNotionOpen,
  onTradingViewClick,
  isTradingViewOpen,
  onMapsClick,
  isMapsOpen,
  onNotepadClick,
  isNotepadOpen,
  onCalculatorClick,
  isCalculatorOpen,
  onGitHubClick,
  isGitHubOpen,
  onFigmaClick,
  isFigmaOpen,
}: TaskbarProps) {
  const { applyTaskbarAccent } = useTheme();
  return (
    <footer className={cn(
        "fixed bottom-0 left-0 right-0 h-12 bg-gray-200/80 dark:bg-gray-900/80 backdrop-blur-xl border-t border-white/30 flex justify-center",
        applyTaskbarAccent && 'bg-taskbar-accent-bg/80'
        )}
      >
        <div className="flex items-center gap-2">
          <TaskbarIcon
            onClick={onStartClick}
            isActive={isStartMenuOpen}
            title="Start"
          >
            <WindowsIcon className="h-6 w-6 text-primary" />
          </TaskbarIcon>
          <TaskbarIcon title="Search" onClick={onStartClick}>
            <SearchIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
          </TaskbarIcon>
          <TaskbarIcon 
            title="File Explorer"
            onClick={onFileExplorerClick}
            isActive={isFileExplorerOpen}
          >
            <FileExplorerIcon className="h-6 w-6" />
          </TaskbarIcon>
          <TaskbarIcon 
            title="Alfino Edge"
            onClick={onBrowserClick}
            isActive={isBrowserOpen}
          >
            <EdgeIcon className="h-6 w-6" />
          </TaskbarIcon>
          {isTimesioOpen && (
            <TaskbarIcon
              title="Timesio"
              onClick={onTimesioClick}
              isActive={isTimesioOpen}
            >
              <TimesioIcon className="h-6 w-6" />
            </TaskbarIcon>
          )}
          {isNewslettersOpen && (
            <TaskbarIcon
              title="Newsletters"
              onClick={onNewslettersClick}
              isActive={isNewslettersOpen}
            >
              <NewslettersIcon className="h-6 w-6" />
            </TaskbarIcon>
          )}
          {isTechStackOpen && (
            <TaskbarIcon
              title="Tech Stack"
              onClick={onTechStackClick}
              isActive={isTechStackOpen}
            >
              <TechStackIcon className="h-6 w-6" />
            </TaskbarIcon>
          )}
          {isCalendarOpen && (
            <TaskbarIcon
              title="Calendar"
              onClick={onCalendarClick}
              isActive={isCalendarOpen}
            >
              <CalendarIcon className="h-6 w-6" />
            </TaskbarIcon>
          )}
           {isPhotosOpen && (
            <TaskbarIcon
              title="Photos"
              onClick={onPhotosClick}
              isActive={isPhotosOpen}
            >
              <PhotosIcon className="h-6 w-6" />
            </TaskbarIcon>
          )}
           {isSpotifyOpen && (
            <TaskbarIcon
              title="Spotify"
              onClick={onSpotifyClick}
              isActive={isSpotifyOpen}
            >
              <Music className="h-6 w-6" />
            </TaskbarIcon>
          )}
          {isTerminalOpen && (
            <TaskbarIcon
              title="Terminal"
              onClick={onTerminalClick}
              isActive={isTerminalOpen}
            >
              <TerminalIcon className="h-6 w-6" />
            </TaskbarIcon>
          )}
           {isNotionOpen && (
            <TaskbarIcon
              title="Notion"
              onClick={onNotionClick}
              isActive={isNotionOpen}
            >
              <NotionIcon className="h-6 w-6" />
            </TaskbarIcon>
          )}
           {isTradingViewOpen && (
            <TaskbarIcon
              title="TradingView"
              onClick={onTradingViewClick}
              isActive={isTradingViewOpen}
            >
              <TradingViewIcon className="h-6 w-6" />
            </TaskbarIcon>
          )}
           {isMapsOpen && (
            <TaskbarIcon
              title="Maps"
              onClick={onMapsClick}
              isActive={isMapsOpen}
            >
              <Map className="h-6 w-6" />
            </TaskbarIcon>
          )}
           {isNotepadOpen && (
            <TaskbarIcon
              title="Notepad"
              onClick={onNotepadClick}
              isActive={isNotepadOpen}
            >
              <NotepadIcon className="h-6 w-6" />
            </TaskbarIcon>
          )}
          {isCalculatorOpen && (
            <TaskbarIcon
              title="Calculator"
              onClick={onCalculatorClick}
              isActive={isCalculatorOpen}
            >
              <CalculatorIcon className="h-6 w-6" />
            </TaskbarIcon>
          )}
          {isGitHubOpen && (
            <TaskbarIcon
              title="GitHub"
              onClick={onGitHubClick}
              isActive={isGitHubOpen}
            >
              <GitHubIcon className="h-6 w-6" />
            </TaskbarIcon>
          )}
          {isFigmaOpen && (
            <TaskbarIcon
              title="Figma"
              onClick={onFigmaClick}
              isActive={isFigmaOpen}
            >
              <FigmaIcon className="h-5 w-5" />
            </TaskbarIcon>
          )}
          {isSettingsOpen && (
            <TaskbarIcon
              title="Settings"
              onClick={onSettingsClick}
              isActive={isSettingsOpen}
            >
              <SettingsIcon className="h-6 w-6" />
            </TaskbarIcon>
          )}
        </div>
        <button 
            onClick={onCalendarClick}
            className="absolute right-0 top-0 h-full flex items-center px-4 gap-4 text-sm hover:bg-white/20 rounded-md"
            title="Notifications & Calendar"
        >
          <Bell className="h-5 w-5 text-gray-700 dark:text-gray-300" />
          <Wifi className="h-5 w-5 text-gray-700 dark:text-gray-300" />
          <Clock />
        </button>
    </footer>
  );
}
