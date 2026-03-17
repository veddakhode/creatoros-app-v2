import React from 'react';
import { cn } from '../../lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ className, variant = 'primary', size = 'md', ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-bold tracking-tight transition-all active:translate-y-1 active:shadow-none focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";
  
  const borders = {
    doodle: "border-2 border-black rounded-[255px_15px_225px_15px/15px_225px_15px_255px] dark:border-white"
  };

  const variants = {
    primary: `${borders.doodle} bg-yellow-200 text-black shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:bg-yellow-300 dark:bg-yellow-400 dark:shadow-[4px_4px_0px_rgba(255,255,255,1)]`,
    secondary: `${borders.doodle} bg-blue-200 text-black shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:bg-blue-300 dark:bg-blue-400 dark:shadow-[4px_4px_0px_rgba(255,255,255,1)]`,
    outline: `${borders.doodle} bg-transparent text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10`,
    ghost: "bg-transparent text-black hover:bg-black/10 dark:text-white dark:hover:bg-white/10 rounded-xl",
    danger: `${borders.doodle} bg-red-200 text-black shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:bg-red-300 dark:bg-red-400 dark:shadow-[4px_4px_0px_rgba(255,255,255,1)]`,
  };

  const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-11 px-5 text-base",
    lg: "h-14 px-8 text-lg",
  };

  return (
    <button className={cn(baseStyles, variants[variant], sizes[size], className)} {...props} />
  );
}
