import { Moon, Sun, Laptop } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex bg-[#e2e8f0] dark:bg-zinc-800 p-1 rounded-xl border-2 border-black border-doodle shadow-[2px_2px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_rgba(255,255,255,1)] w-full w-max mx-auto md:w-full max-w-[200px]">
      <button
        onClick={() => setTheme('light')}
        className={`flex-1 flex justify-center items-center py-2 transition-all rounded-lg ${
          theme === 'light' ? 'bg-white dark:bg-zinc-600 shadow-sm border-black border border-doodle' : 'text-gray-500 hover:text-black dark:hover:text-white'
        }`}
        title="Light Mode"
      >
        <Sun size={18} className={theme === 'light' ? 'text-yellow-500' : 'text-zinc-500'} />
      </button>
      <button
        onClick={() => setTheme('system')}
        className={`flex-1 flex justify-center items-center py-2 transition-all rounded-lg ${
          theme === 'system' ? 'bg-white dark:bg-zinc-600 shadow-sm border-black border border-doodle' : 'text-gray-500 hover:text-black dark:hover:text-white'
        }`}
        title="System Theme"
      >
        <Laptop size={18} className={theme === 'system' ? 'text-black dark:text-white' : 'text-zinc-500'} />
      </button>
      <button
        onClick={() => setTheme('dark')}
        className={`flex-1 flex justify-center items-center py-2 transition-all rounded-lg ${
          theme === 'dark' ? 'bg-white dark:bg-zinc-600 shadow-sm border-black border border-doodle' : 'text-gray-500 hover:text-black dark:hover:text-white'
        }`}
        title="Dark Mode"
      >
        <Moon size={18} className={theme === 'dark' ? 'text-indigo-400' : 'text-zinc-500'} />
      </button>
    </div>
  );
}
