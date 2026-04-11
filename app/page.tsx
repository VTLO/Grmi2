'use client';

import { useState } from 'react';
import { useAuth } from '@/components/auth-provider';
import { Button } from '@/components/ui/button';
import { Shield, Activity, ListTodo, MessageSquare, AlertTriangle, BookOpen, LogOut, Menu, X, Search, Terminal } from 'lucide-react';
import { Dashboard } from '@/components/dashboard';
import { Diagnostic } from '@/components/diagnostic';
import { ActionPlan } from '@/components/action-plan';
import { AiAssistant } from '@/components/ai-assistant';
import { EmergencyMode } from '@/components/emergency-mode';
import { LearningCenter } from '@/components/learning-center';
import { ReconTool } from '@/components/recon-tool';

type Tab = 'dashboard' | 'diagnostic' | 'action-plan' | 'assistant' | 'recon' | 'emergency' | 'learning';

export default function Home() {
  const { user, signIn, logOut, loading } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <Shield className="w-12 h-12 text-emerald-500" />
          <p className="text-zinc-400 font-mono text-xs tracking-widest uppercase">Initializing_System...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full space-y-8 text-center">
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="p-4 bg-emerald-500/10 border border-dashed border-emerald-500/30 rounded-none">
              <Shield className="w-16 h-16 text-emerald-500" />
            </div>
            <h1 className="text-4xl font-bold tracking-tighter text-zinc-50 font-mono uppercase">CyberCopilote</h1>
            <p className="text-sm text-zinc-400 font-mono opacity-70">
              SECURE_ACCESS_REQUIRED // AUTHENTICATION_PENDING
            </p>
          </div>
          
          <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-none shadow-2xl backdrop-blur-sm">
            <h2 className="text-xl font-bold text-zinc-50 mb-6 font-mono uppercase tracking-tight">Connexion_Système</h2>
            <Button 
              onClick={signIn} 
              className="w-full h-12 text-base bg-emerald-600 text-white hover:bg-emerald-700 rounded-none font-mono uppercase tracking-tighter"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="currentColor" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="currentColor" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="currentColor" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="currentColor" />
              </svg>
              Continuer avec Google
            </Button>
            <p className="mt-6 text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
              En vous connectant, vous acceptez de sécuriser votre vie numérique.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'diagnostic', label: 'Diagnostic', icon: Shield },
    { id: 'action-plan', label: 'Plan d\'action', icon: ListTodo },
    { id: 'assistant', label: 'Assistant IA', icon: MessageSquare },
    { id: 'recon', label: 'Reconnaissance', icon: Search },
    { id: 'learning', label: 'Apprentissage', icon: BookOpen },
    { id: 'emergency', label: 'Urgence', icon: AlertTriangle, className: 'text-red-500 hover:text-red-400 hover:bg-red-500/10' },
  ] as const;

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'diagnostic': return <Diagnostic onComplete={() => setActiveTab('action-plan')} />;
      case 'action-plan': return <ActionPlan />;
      case 'assistant': return <AiAssistant />;
      case 'recon': return <ReconTool />;
      case 'emergency': return <EmergencyMode />;
      case 'learning': return <LearningCenter />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-zinc-900 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-emerald-500" />
          <span className="font-bold text-zinc-50 font-mono uppercase tracking-tighter">CyberCopilote</span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-zinc-400">
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside className={`
        ${mobileMenuOpen ? 'flex' : 'hidden'} 
        md:flex flex-col w-full md:w-64 bg-zinc-950 border-r border-dashed border-zinc-800 
        fixed md:sticky top-[73px] md:top-0 h-[calc(100vh-73px)] md:h-screen z-40
      `}>
        <div className="hidden md:flex items-center gap-3 p-6 border-b border-dashed border-zinc-800">
          <Shield className="w-8 h-8 text-emerald-500" />
          <span className="text-xl font-bold text-zinc-50 font-mono uppercase tracking-tighter">CyberCopilote</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-none">
          <p className="px-4 py-2 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Main_Navigation</p>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id as Tab);
                setMobileMenuOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-none transition-all text-xs font-mono uppercase tracking-tight
                ${activeTab === item.id 
                  ? item.id === 'emergency' 
                    ? 'bg-red-500/10 text-red-500 border-l-2 border-red-500' 
                    : 'bg-emerald-500/5 text-emerald-500 border-l-2 border-emerald-500' 
                  : `text-zinc-500 hover:bg-zinc-900 hover:text-zinc-300 ${item.className || ''}`
                }
              `}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-dashed border-zinc-800 bg-zinc-900/20">
          <div className="flex items-center gap-3 px-4 py-3 mb-4 border border-zinc-800 bg-zinc-900/50">
            {user.photoURL ? (
              <img src={user.photoURL} alt="Profile" className="w-8 h-8 rounded-none border border-zinc-700" />
            ) : (
              <div className="w-8 h-8 rounded-none bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400 font-mono text-xs">
                {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-mono font-bold text-zinc-300 truncate uppercase">{user.displayName || 'Utilisateur'}</p>
              <p className="text-[9px] font-mono text-zinc-600 truncate">{user.email}</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-zinc-500 hover:text-red-400 hover:bg-red-500/5 rounded-none font-mono text-[10px] uppercase tracking-widest" 
            onClick={logOut}
          >
            <LogOut className="w-3 h-3 mr-2" />
            Terminer_Session
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-[calc(100vh-73px)] md:h-screen scrollbar-thin scrollbar-thumb-zinc-800">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 flex justify-between items-center">
            <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
              <Terminal className="h-3 w-3" />
              <span>Session_Active // {new Date().toLocaleTimeString()}</span>
            </div>
            <div className="h-px flex-1 mx-4 bg-zinc-800/50 hidden md:block" />
            <div className="text-[10px] font-mono text-emerald-500/50 uppercase tracking-widest">
              Status: Secure
            </div>
          </div>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
