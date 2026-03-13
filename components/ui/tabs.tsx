'use client';

import { cn } from '@/lib/utils';

interface TabsListProps {
  tabs: string[];
  value: string;
  onChange: (value: string) => void;
}

export function TabsList({ tabs, value, onChange }: TabsListProps) {
  return (
    <div className="grid grid-cols-5 gap-2 rounded-lg bg-muted p-1">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={cn(
            'rounded-md px-2 py-2 text-xs font-medium capitalize transition-colors',
            value === tab ? 'bg-background text-foreground shadow' : 'text-muted-foreground'
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
