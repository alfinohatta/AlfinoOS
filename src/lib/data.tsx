import {
  TimesioIcon,
  NewslettersIcon,
  LinkedInIcon,
  TechStackIcon,
  CalendarIcon,
  SettingsIcon,
  PhotosIcon,
  TerminalIcon,
  EdgeIcon,
  NotionIcon,
  TradingViewIcon,
  NotepadIcon,
  CalculatorIcon,
  GitHubIcon,
  FigmaIcon,
} from './icons';
import { Music, Map, FileText, Code, BarChart, Package, Award, FolderGit2 } from 'lucide-react';
import React from 'react';

export const pinnedApps = [
  { id: 'timesio', name: 'Timesio', icon: <TimesioIcon /> },
  { id: 'newsletters', name: 'Newsletters', icon: <NewslettersIcon /> },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: <LinkedInIcon />,
    url: 'https://www.linkedin.com/in/alfino-hatta/',
  },
  { id: 'techstack', name: 'Tech Stack', icon: <TechStackIcon /> },
];

export const otherApps = [
  { id: 'mail', name: 'Mail', icon: '📧', url: 'mailto:timescreative@protonmail.com' },
  { id: 'github', name: 'GitHub', icon: <GitHubIcon />, url: 'https://github.com/alfinohatta' },
  { id: 'browser', name: 'Browser', icon: <EdgeIcon /> },
  { id: 'calendar', name: 'Calendar', icon: <CalendarIcon /> },
  { id: 'maps', name: 'Maps', icon: <Map /> },
  { id: 'settings', name: 'Settings', icon: <SettingsIcon /> },
  { id: 'photos', name: 'Photos', icon: <PhotosIcon /> },
  { id: 'spotify', name: 'Spotify', icon: <Music /> },
  { id: 'terminal', name: 'Terminal', icon: <TerminalIcon /> },
  { id: 'notion', name: 'Notion', icon: <NotionIcon />, url: "https://alfino.notion.site/System-Architecture-af26f843516149179574044573176161" },
  { id: 'tradingview', name: 'TradingView', icon: <TradingViewIcon /> },
  { id: 'notepad', name: 'Notepad', icon: <NotepadIcon /> },
  { id: 'calculator', name: 'Calculator', icon: <CalculatorIcon /> },
  { id: 'figma', name: 'Figma', icon: <FigmaIcon /> },
];

export const recommendedItems = [
  {
    icon: <FileText className="text-red-500" />,
    title: 'TIMESIO - Strategy Plan.pdf',
    description: 'Founder & Chief Strategy Officer',
  },
  {
    icon: <Code className="text-blue-500" />,
    title: 'Web Agenda System (UPN)',
    description: 'Node.js, Express, MySQL, EJS',
  },
  {
    icon: <BarChart className="text-green-500" />,
    title: 'Marketing Analytics Report',
    description: '35% Sales Growth Driven',
  },
  {
    icon: <Package className="text-green-600" />,
    title: 'Android App (Kotlin).apk',
    description: 'Data-driven application',
  },
  {
    icon: <Award className="text-yellow-500" />,
    title: 'Blockchain Basics Cert.png',
    description: 'Certificate of Achievement',
  },
  {
    icon: <FolderGit2 className="text-orange-500" />,
    title: 'Git & Linux Workflow',
    description: 'Debian Environment • Zabbix',
  },
];
