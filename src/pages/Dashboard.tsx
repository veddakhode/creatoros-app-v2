
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Flame, CheckCircle, TrendingUp, Plus, Edit3 } from 'lucide-react';
import { Link } from 'react-router-dom';


export function Dashboard() {
  return (
    <div className="space-y-6 pb-20 md:pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black mb-1">Welcome back, Creator! 🎨</h1>
          <p className="text-gray-600 dark:text-gray-400">Let's build something amazing today.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/scripts">
            <Button variant="outline" className="gap-2">
              <Edit3 size={18} />
              Quick Draft
            </Button>
          </Link>
          <Link to="/vault">
            <Button className="bg-[#8FBC8F] hover:bg-[#7aa67a] gap-2">
              <Plus size={18} />
              New Idea
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Streak Tracker */}
        <Card className="flex flex-col items-center justify-center p-8 text-center bg-[#FFDAB9] dark:bg-orange-950">
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full border-4 border-black dark:border-white border-dashed flex items-center justify-center bg-white dark:bg-zinc-800 animate-[spin_10s_linear_infinite]">
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Flame size={40} className="text-orange-500 fill-orange-500" />
            </div>
          </div>
          <h2 className="text-4xl font-black mb-1">12 Days</h2>
          <p className="font-medium text-black/70 dark:text-white/70">Posting Streak</p>
        </Card>

        {/* Analytics Summary */}
        <Card className="md:col-span-2 bg-[#ADD8E6] dark:bg-blue-950 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-lg">Growth Overview</h3>
              <p className="text-sm opacity-80">+1.8k this week</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white dark:bg-zinc-800 border-2 border-black dark:border-white flex items-center justify-center">
              <TrendingUp size={20} />
            </div>
          </div>
          <div className="flex-1 min-h-[120px] -mx-2 flex justify-center items-end">
            <svg viewBox="0 0 400 100" className="w-full h-full text-[#ffffff]" preserveAspectRatio="none">
              <path d="M0 100 L0 50 L50 40 L100 60 L150 30 L200 40 L250 20 L300 30 L350 10 L400 0 L400 100 Z" fill="currentColor" opacity="0.5"/>
              <path d="M0 50 L50 40 L100 60 L150 30 L200 40 L250 20 L300 30 L350 10 L400 0" fill="none" stroke="black" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
            </svg>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Today's Tasks */}
        <Card className="bg-[#FFFACD] dark:bg-yellow-950">
          <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
            <CheckCircle className="text-green-600" />
            Today's Tasks
          </h3>
          <div className="space-y-3">
            {[
              "Film B-roll for 'Day in Life' vlog",
              "Script the new hook for TikTok hook library",
              "Reply to top 5 comments from yesterday"
            ].map((task, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-white border-2 border-black dark:border-white rounded-xl dark:bg-zinc-800 shadow-[2px_2px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_rgba(255,255,255,1)]">
                <input type="checkbox" className="mt-1 w-5 h-5 rounded-md border-2 border-black accent-yellow-400" />
                <span className="font-medium">{task}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Pipeline Status */}
        <Card>
          <h3 className="font-bold text-xl mb-4">Pipeline Status</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm font-bold">
              <span>Ideas (12)</span>
              <div className="w-2/3 h-4 bg-gray-100 rounded-full border-2 border-black shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] overflow-hidden">
                <div className="h-full bg-blue-300 border-r-2 border-black w-[40%]"></div>
              </div>
            </div>
            <div className="flex justify-between items-center text-sm font-bold">
              <span>Scripting (4)</span>
              <div className="w-2/3 h-4 bg-gray-100 rounded-full border-2 border-black shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] overflow-hidden">
                <div className="h-full bg-yellow-300 border-r-2 border-black w-[20%]"></div>
              </div>
            </div>
            <div className="flex justify-between items-center text-sm font-bold">
              <span>Ready (2)</span>
              <div className="w-2/3 h-4 bg-gray-100 rounded-full border-2 border-black shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] overflow-hidden">
                <div className="h-full bg-green-300 border-r-2 border-black w-[80%]"></div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
