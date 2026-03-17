import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../components/ui/Toast';

export function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate('/');
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        toast('Check your email for the login link!', 'success');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)] p-4">
      <Card className="w-full max-w-md p-8 bg-[#FFFACD] dark:bg-yellow-950">
        <div className="flex items-center gap-2 mb-8 justify-center">
          <div className="w-10 h-10 rounded-full bg-yellow-200 border-2 border-black flex items-center justify-center font-bold text-black border-doodle text-xl">C</div>
          <h1 className="text-2xl font-black tracking-tight">CreatorOS</h1>
        </div>
        
        <h2 className="text-xl font-bold mb-6 text-center">
          {isLogin ? 'Welcome back! 👋' : 'Join the CreatorOS ✨'}
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border-2 border-red-400 text-red-700 font-bold border-doodle text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block font-bold mb-1 text-sm">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 px-4 bg-white dark:bg-zinc-800 border-2 border-black border-doodle dark:border-white outline-none focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900 transition-all font-medium text-lg shadow-[2px_2px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_rgba(255,255,255,1)]"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block font-bold mb-1 text-sm">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 px-4 bg-white dark:bg-zinc-800 border-2 border-black border-doodle dark:border-white outline-none focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900 transition-all font-medium text-lg shadow-[2px_2px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_rgba(255,255,255,1)]"
              placeholder="••••••••"
            />
          </div>

          <Button 
            type="submit" 
            className="w-full bg-[#8FBC8F] hover:bg-[#7aa67a] mt-6"
            disabled={loading}
          >
            {loading ? 'Processing...' : (isLogin ? 'Log In' : 'Sign Up')}
          </Button>
        </form>

        <div className="mt-6 text-center font-medium">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              type="button" 
              onClick={() => setIsLogin(!isLogin)} 
              className="font-bold underline decoration-2 underline-offset-4 hover:text-blue-600"
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
}
