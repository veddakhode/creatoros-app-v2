
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';

export function Analytics() {
  const { toast } = useToast();
  
  return (
    <div className="pb-20 md:pb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-black mb-1">Analytics 📈</h1>
          <p className="text-gray-600 dark:text-gray-400">Track what's working.</p>
        </div>
        <Button className="bg-[#ADD8E6] hover:bg-[#9ccadd] gap-2">Export CSV</Button>
      </div>
      <Card className="min-h-[400px] flex items-center justify-center flex-col bg-zinc-50 border-dashed">
        <div className="text-4xl mb-4">📊</div>
        <h3 className="font-bold text-xl mb-2">Connect your accounts</h3>
        <p className="text-gray-500 text-center max-w-md">
          Link your Instagram, YouTube, and TikTok to see all your performance metrics in one place.
        </p>
        <div className="flex gap-4 mt-6">
          <Button variant="outline" className="border-black font-bold" onClick={() => toast('Connecting to Instagram API...', 'info')}>Connect Instagram</Button>
          <Button variant="outline" className="border-black font-bold text-red-500" onClick={() => toast('Connecting to YouTube API...', 'info')}>Connect YouTube</Button>
        </div>
      </Card>
    </div>
  );
}
