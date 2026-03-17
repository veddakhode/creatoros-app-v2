import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Auth } from './pages/Auth';
import { useToast } from './components/ui/Toast';
import { Home, Lightbulb, PenTool, LayoutDashboard, Calendar, BarChart3, Menu, X, Mic, Briefcase, BookOpen } from 'lucide-react';
import { Dashboard } from './pages/Dashboard';
import { Pipeline } from './pages/Pipeline';
import { IdeaVault } from './pages/IdeaVault';
import { ScriptBuilder } from './pages/ScriptBuilder';
import { ContentCalendar } from './pages/ContentCalendar';
import { Analytics } from './pages/Analytics';
import { BrandCollabTracker } from './pages/BrandCollabTracker';
import { HookLibrary } from './pages/HookLibrary';
import { ThemeToggle } from './components/ui/ThemeToggle';

function AppLayout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();
  const { toast } = useToast();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: Home },
    { name: 'Pipeline', path: '/pipeline', icon: LayoutDashboard },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Idea Vault', path: '/vault', icon: Lightbulb },
    { name: 'Scripts', path: '/scripts', icon: PenTool },
    { name: 'Calendar', path: '/calendar', icon: Calendar },
    { name: 'Sponsorships', path: '/collabs', icon: Briefcase },
    { name: 'Hooks', path: '/hooks', icon: BookOpen },
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="flex bg-[var(--background)] min-h-screen text-[var(--foreground)] font-sans">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 border-r-2 border-dashed border-[var(--border)] p-4 h-screen sticky top-0 bg-[#f9fafb] dark:bg-[#1f1f1f]">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-full bg-yellow-200 border-2 border-black flex items-center justify-center font-bold text-black border-doodle">C</div>
          <h1 className="text-xl font-bold tracking-tight">CreatorOS</h1>
        </div>
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={`flex flex-row items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all ${isActive ? 'bg-amber-100 border-black dark:text-black font-semibold border-doodle shadow-[2px_2px_0px_rgba(0,0,0,1)]' : 'border-transparent hover:border-black/20 hover:bg-black/5 dark:hover:bg-white/10'}`}
              >
                <Icon size={20} className={isActive ? 'text-black' : ''} />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-4">
          <ThemeToggle />
          <button 
            onClick={() => toast('Microphone access requested... (Voice Idea capture coming soon!)', 'info')}
            className="flex items-center gap-2 w-full justify-center px-4 py-3 bg-[#e2e8f0] border-2 border-black border-doodle hover:bg-[#cbd5e1] text-black transition-all">
            <Mic size={18} />
            <span className="font-semibold text-sm">Voice Idea</span>
          </button>
        </div>
      </aside>

      {/* Mobile Navbar */}
      <div className="md:hidden flex items-center justify-between p-4 border-b-2 border-dashed border-black bg-[#f9fafb] text-black w-full fixed top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-yellow-200 border-2 border-black border-doodle flex items-center justify-center font-bold">C</div>
          <h1 className="text-xl font-bold tracking-tight">CreatorOS</h1>
        </div>
        <button onClick={() => setIsMobileMenuOpen(true)}>
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white/90 backdrop-blur-sm flex flex-col p-4 dark:bg-black/90">
          <div className="flex justify-end p-2 mb-4">
            <button onClick={closeMenu}>
              <X size={32} />
            </button>
          </div>
          <nav className="flex flex-col gap-4 items-center">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className={`flex items-center gap-3 px-6 py-4 w-full justify-center text-lg rounded-xl border-2 transition-all ${isActive ? 'bg-amber-100 border-black text-black font-semibold border-doodle shadow-[4px_4px_0px_rgba(0,0,0,1)]' : 'border-transparent hover:border-black/20'}`}
                >
                  <Icon size={24} />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>
          <div className="mt-auto flex justify-center w-full pb-8">
            <ThemeToggle />
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 pt-20 md:pt-8 w-full overflow-x-hidden bg-white dark:bg-zinc-900">
        <div className="max-w-6xl mx-auto w-full h-full">
          {children}
        </div>
      </main>
    </div>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-[var(--background)] font-bold text-xl">Loading...</div>;
  }
  
  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  
  return <>{children}</>;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/*" element={
            <ProtectedRoute>
              <AppLayout>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/pipeline" element={<Pipeline />} />
                  <Route path="/vault" element={<IdeaVault />} />
                  <Route path="/scripts" element={<ScriptBuilder />} />
                  <Route path="/calendar" element={<ContentCalendar />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/collabs" element={<BrandCollabTracker />} />
                  <Route path="/hooks" element={<HookLibrary />} />
                </Routes>
              </AppLayout>
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
