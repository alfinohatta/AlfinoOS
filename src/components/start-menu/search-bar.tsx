import { Search } from 'lucide-react';
import React from 'react';

interface SearchBarProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="group relative mb-5">
      <input
        type="text"
        placeholder="Type here to search Alfino's projects, skills, or history..."
        className="w-full h-10 pl-10 pr-4 rounded-md bg-white/60 border-b-2 border-transparent text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:bg-white/80 focus:border-primary transition-all"
        value={value}
        onChange={onChange}
      />
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
    </div>
  );
}
