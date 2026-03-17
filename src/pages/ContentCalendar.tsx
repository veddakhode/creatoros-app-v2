
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function ContentCalendar() {
  const dates = Array.from({ length: 35 }, (_, i) => i - 2);

  return (
    <div className="pb-20 md:pb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-black mb-1">Calendar 📅</h1>
          <p className="text-gray-600 dark:text-gray-400">Schedule your posts and stay consistent.</p>
        </div>
        <Button className="bg-[#FFDAB9] hover:bg-[#ffcd9a] gap-2">Month</Button>
      </div>

      <Card className="p-0 overflow-x-auto bg-white border-2 border-black border-doodle">
        <div className="min-w-[600px]">
          <div className="grid grid-cols-7 border-b-2 border-dashed border-black dark:border-white text-center font-bold bg-[#f9fafb] dark:bg-zinc-800">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
               <div key={day} className="py-3 border-r-2 border-dashed border-gray-300 dark:border-gray-600 last:border-r-0 text-sm md:text-base">
                 {day}
               </div>
            ))}
          </div>
          <div className="grid grid-cols-7 auto-rows-[100px] md:auto-rows-[120px]">
          {dates.map((date, i) => {
            const isToday = date === 16;
            const hasPost = date === 16 || date === 18;
            return (
              <div 
                key={i} 
                className={`p-2 border-r-2 border-b-2 border-gray-200 dark:border-gray-700 last:border-r-0 hover:bg-black/5 dark:hover:bg-white/5 transition-colors relative
                  ${isToday ? 'bg-yellow-50 dark:bg-yellow-900/20' : ''}
                `}
              >
                <div className={`font-bold text-sm w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-gray-500'}`}>
                  {date > 0 && date <= 31 ? date : ''}
                </div>
                {hasPost && (
                  <div className="mt-2 text-xs font-bold bg-[#8FBC8F] text-black border-2 border-black rounded-md px-1 py-0.5 truncate">
                    TikTok: Routine
                  </div>
                )}
              </div>
            );
          })}
        </div>
        </div>
      </Card>
    </div>
  );
}
