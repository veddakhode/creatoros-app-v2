import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Plus, Copy, Star, CheckCircle } from 'lucide-react';

const HINTS = [
  "Start with a controversial statement.",
  "Ask a question your audience is desperate to answer.",
  "Show the end result before explaining the process.",
  "Use 'Stop doing X, do Y instead'."
];

const initialHooks = [
  { id: 1, text: "Stop using Notion like a glorified notepad.", rating: 5, category: "Productivity", copied: false },
  { id: 2, text: "99% of creators fail because of this ONE mistake.", rating: 4, category: "Growth", copied: false },
  { id: 3, text: "This secret tool replaced my entire marketing team.", rating: 5, category: "Tech", copied: false },
  { id: 4, text: "I tried the 5 AM morning routine so you don't have to.", rating: 3, category: "Lifestyle", copied: false },
];

export function HookLibrary() {
  const [hooks, setHooks] = useState(initialHooks);

  const handleCopy = (id: number, text: string) => {
    navigator.clipboard.writeText(text);
    setHooks(hooks.map(h => h.id === id ? { ...h, copied: true } : h));
    setTimeout(() => {
      setHooks(hooks.map(h => h.id === id ? { ...h, copied: false } : h));
    }, 2000);
  };

  return (
    <div className="pb-20 md:pb-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black mb-1">Hook Library 🎣</h1>
          <p className="text-gray-600 dark:text-gray-400">Never stare at a blank page again.</p>
        </div>
        <Button className="bg-[#FFDAB9] hover:bg-[#ffcba0] gap-2">
          <Plus size={18} /> Add Hook
        </Button>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <span className="font-bold border-2 border-black bg-black text-white px-4 py-2 rounded-full cursor-pointer dark:bg-white dark:text-black">All Hooks</span>
        {['Productivity', 'Growth', 'Tech', 'Lifestyle'].map(cat => (
          <span key={cat} className="font-bold border-2 border-black bg-white text-black px-4 py-2 rounded-full hover:bg-black/5 cursor-pointer dark:bg-zinc-800 dark:text-white dark:border-white">
            {cat}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hooks.map((hook) => (
          <Card key={hook.id} className="flex flex-col justify-between p-6 hover:-translate-y-1 transition-transform group">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold uppercase tracking-wider bg-[#FFFACD] text-yellow-800 px-2 py-1 border-2 border-black border-doodle">
                  {hook.category}
                </span>
                <div className="flex gap-1 text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className={i < hook.rating ? 'fill-current' : 'text-gray-300 dark:text-gray-600'} />
                  ))}
                </div>
              </div>
              <h3 className="font-black text-xl leading-tight mb-4 group-hover:underline underline-offset-4 decoration-4">
                "{hook.text}"
              </h3>
            </div>
            
            <div className="flex justify-end pt-4 border-t-2 border-dashed border-gray-200 dark:border-zinc-700">
              <Button 
                variant="ghost" 
                className={`gap-2 h-9 px-3 text-sm font-bold border-2 border-black border-doodle transition-colors ${hook.copied ? 'bg-green-100 text-green-700' : 'bg-white hover:bg-gray-100 text-black'}`}
                onClick={() => handleCopy(hook.id, hook.text)}
              >
                {hook.copied ? <CheckCircle size={16} /> : <Copy size={16} />}
                {hook.copied ? 'Copied!' : 'Copy'}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="bg-[#ADD8E6] dark:bg-sky-900 border-dashed mt-8 p-6">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <span className="bg-white text-black w-8 h-8 rounded-full border-2 border-black flex items-center justify-center font-black">?</span>
          Hook Writing Tips
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HINTS.map((hint, i) => (
            <li key={i} className="flex items-start gap-2 bg-white/50 dark:bg-black/20 p-3 rounded-lg border-2 border-black border-doodle font-medium text-sm">
              <span className="font-black pt-0.5">•</span> {hint}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
