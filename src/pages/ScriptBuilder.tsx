
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';

export function ScriptBuilder() {
  const { toast } = useToast();
  
  return (
    <div className="pb-20 md:pb-8 flex flex-col md:flex-row gap-6">
      <div className="w-full md:w-2/3 space-y-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-black mb-1">Script: 5 Productivity Apps ✍️</h1>
          <Button className="bg-[#8FBC8F] hover:bg-[#7aa67a]" onClick={() => toast('Draft saved successfully!', 'success')}>Save Draft</Button>
        </div>
        
        <Card className="p-6">
          <h2 className="font-bold text-lg border-b-2 border-black pb-2 mb-4 w-fit">1. The Hook (0-3s)</h2>
          <textarea 
            className="w-full h-24 p-4 rounded-xl border-2 border-dashed border-gray-400 focus:border-black outline-none resize-none font-medium text-lg leading-relaxed dark:bg-zinc-900" 
            placeholder="Type your compelling hook here..."
            defaultValue="Stop using Notion like a glorified notepad. Here are 5 apps that actually save you time."
          />
        </Card>
        
        <Card className="p-6 bg-[#f9fafb] dark:bg-zinc-900 border-dashed">
          <h2 className="font-bold text-lg border-b-2 border-black pb-2 mb-4 w-fit">2. The Core Value (3-45s)</h2>
          <textarea 
            className="w-full h-48 p-4 rounded-xl border-2 border-dashed border-gray-400 focus:border-black outline-none resize-none font-medium leading-relaxed dark:bg-zinc-800" 
            placeholder="Deliver on the promise..."
            defaultValue="- App 1: Cron (calendar on steroids)\n- App 2: Arc Browser (tabs that don't stress you out)\n- App 3: Raycast (spotlight replacement)\n- App 4: Superhuman (speed reading email)\n- App 5: Obsidian (second brain)"
          />
        </Card>
        
        <Card className="p-6">
          <h2 className="font-bold text-lg border-b-2 border-black pb-2 mb-4 w-fit">3. The CTA (45-60s)</h2>
          <textarea 
            className="w-full h-20 p-4 rounded-xl border-2 border-dashed border-gray-400 focus:border-black outline-none resize-none font-medium text-lg leading-relaxed dark:bg-zinc-900" 
            placeholder="Call to Action (e.g. Subscribe for more)"
            defaultValue="I put the links to all 5 in my bio. Drop a 🚀 in the comments if you want part 2!"
          />
        </Card>
      </div>
      
      <div className="w-full md:w-1/3">
        <Card className="sticky top-24 bg-[#FFFACD] dark:bg-yellow-950">
          <h3 className="font-bold text-xl mb-4">Script Optimizer</h3>
          <ul className="space-y-3">
            <li className="flex gap-2 items-center font-bold text-green-700 dark:text-green-500">
              <span className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center">✓</span> Hook is punchy
            </li>
            <li className="flex gap-2 items-baseline font-bold text-orange-600 dark:text-orange-400">
              <span className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center self-start flex-shrink-0">!</span> Pacing might be too fast
            </li>
            <li className="flex gap-2 items-center font-bold text-gray-500">
              <span className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center">?</span> Add b-roll cues
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
