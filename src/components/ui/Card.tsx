import React from 'react';
import { cn } from '../../lib/utils';

export function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("bg-white border-2 border-black rounded-[255px_15px_225px_15px/15px_225px_15px_255px] shadow-[4px_4px_0px_rgba(0,0,0,1)] p-4 dark:bg-zinc-800 dark:border-white dark:shadow-[4px_4px_0px_rgba(255,255,255,1)]", className)} {...props}>
      {children}
    </div>
  );
}
