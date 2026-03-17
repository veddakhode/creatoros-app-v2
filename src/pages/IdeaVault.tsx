import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Search, Filter, Plus, FileText, Trash2, Tag } from 'lucide-react';
import { useToast } from '../components/ui/Toast';

const mockIdeas = [
  { id: 1, title: 'Why I left my job to be a creator', type: 'Video', status: 'Drafting', date: '2 days ago', color: 'bg-[#FFDAB9]' },
  { id: 2, title: 'Top 5 Productivity Apps for 2024', type: 'Shorts', status: 'Research', date: 'a week ago', color: 'bg-[#FFFACD]' },
  { id: 3, title: 'My Desk Setup Tour (Minimalist)', type: 'Reel', status: 'New', date: 'yesterday', color: 'bg-[#ADD8E6]' },
  { id: 4, title: 'How to build a SaaS in a weekend', type: 'Video', status: 'Filming', date: 'last month', color: 'bg-[#8FBC8F]' },
];

export function IdeaVault() {
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const filteredIdeas = mockIdeas.filter(idea => 
    idea.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    idea.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pb-20 md:pb-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black mb-1">Idea Vault 💡</h1>
          <p className="text-gray-600 dark:text-gray-400">Your second brain for content.</p>
        </div>
        <Button className="bg-[#ADD8E6] hover:bg-[#9ccadd] gap-2" onClick={() => toast('Add idea modal opened', 'success')}>
          <Plus size={18} /> Add Idea
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          <input 
            type="text" 
            placeholder="Search ideas..." 
            className="w-full h-12 pl-12 pr-4 bg-white dark:bg-zinc-800 border-2 border-black border-doodle dark:border-white rounded-xl outline-none focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900 transition-all font-medium text-lg shadow-[2px_2px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_rgba(255,255,255,1)]"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="gap-2 h-12 px-6">
          <Filter size={18} /> Filter
        </Button>
      </div>

      {filteredIdeas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIdeas.map((idea) => (
          <Card key={idea.id} className="group relative flex flex-col justify-between p-6 hover:-translate-y-1 transition-transform cursor-pointer">
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
              <button className="text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white bg-white/50 backdrop-blur-md p-1.5 rounded border-2 border-black">
                <Trash2 size={16} />
              </button>
            </div>
            
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-3">
                <span className={`px-2 py-0.5 border-2 border-black text-xs font-bold uppercase rounded-md ${idea.color} text-black`}>{idea.type}</span>
                <span className="flex items-center gap-1 text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md border-2 border-dashed border-gray-400">
                  <Tag size={12} /> {idea.status}
                </span>
              </div>
              <h3 className="font-black text-xl leading-tight mb-2 group-hover:underline underline-offset-4 decoration-4">
                {idea.title}
              </h3>
            </div>
            
            <div className="flex items-center justify-between text-sm text-gray-500 font-medium pt-4 border-t-2 border-dashed border-gray-200 dark:border-zinc-700">
              <span className="flex items-center gap-1">
                <FileText size={16} /> Open Script
              </span>
              <span>{idea.date}</span>
            </div>
          </Card>
        ))}
      </div>
      ) : (
        <Card className="min-h-[300px] flex flex-col items-center justify-center border-dashed">
          <div className="text-4xl mb-4">🕵️‍♂️</div>
          <h3 className="font-bold text-xl mb-2">No ideas found.</h3>
          <p className="text-gray-500">Try a different search term.</p>
        </Card>
      )}
    </div>
  );
}
