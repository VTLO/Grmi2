'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth-provider';
import { db } from '@/firebase';
import { doc, getDoc, collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Shield, AlertCircle, CheckCircle2, Clock, BarChart3, Terminal, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export function Dashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        const profileSnap = await getDoc(doc(db, 'users', user.uid));
        if (profileSnap.exists()) {
          setProfile(profileSnap.data());
        }

        const q = query(
          collection(db, 'diagnostics'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc'),
          limit(6)
        );
        const historySnap = await getDocs(q);
        const historyData = historySnap.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          date: new Date(doc.data().createdAt?.seconds * 1000).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })
        })).reverse();
        setHistory(historyData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse flex flex-col items-center gap-2">
          <Terminal className="h-6 w-6 text-emerald-500" />
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Loading_Data...</span>
        </div>
      </div>
    );
  }

  const score = profile?.score || 0;
  const lastDiagnostic = profile?.lastDiagnosticAt 
    ? new Date(profile.lastDiagnosticAt.seconds * 1000).toLocaleDateString('fr-FR')
    : 'Jamais';

  const getScoreColor = (s: number) => {
    if (s < 40) return 'text-red-500';
    if (s < 70) return 'text-amber-500';
    return 'text-emerald-500';
  };

  const getScoreBg = (s: number) => {
    if (s < 40) return 'bg-red-500';
    if (s < 70) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Activity className="h-6 w-6 text-emerald-500" />
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50 font-mono uppercase tracking-tighter">Dashboard_Status</h1>
        </div>
        <p className="text-zinc-400">Vue d&apos;ensemble de votre posture de sécurité actuelle.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-zinc-950 border border-dashed border-zinc-800 rounded-none md:col-span-2 lg:col-span-1">
          <CardHeader className="border-b border-zinc-800 bg-zinc-900/30">
            <CardTitle className="text-zinc-50 font-mono text-sm uppercase flex items-center gap-2">
              <Shield className="h-4 w-4" /> Score_Securite
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-8 pb-8 flex flex-col items-center justify-center">
            <div className="relative h-40 w-40 flex items-center justify-center">
              <svg className="h-full w-full -rotate-90 transform">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-zinc-900"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray={440}
                  strokeDashoffset={440 - (440 * score) / 100}
                  strokeLinecap="square"
                  className={`${getScoreColor(score)} transition-all duration-1000`}
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className={`text-5xl font-bold font-mono ${getScoreColor(score)}`}>{score}</span>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Points</span>
              </div>
            </div>
            <div className="mt-6 w-full space-y-2">
              <div className="flex justify-between text-[10px] font-mono uppercase text-zinc-500">
                <span>Niveau de protection</span>
                <span className={getScoreColor(score)}>{score < 40 ? 'CRITIQUE' : score < 70 ? 'MODÉRÉ' : 'OPTIMAL'}</span>
              </div>
              <Progress value={score} className="h-1 bg-zinc-900 rounded-none" indicatorClassName={getScoreBg(score)} />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 lg:col-span-2">
          <Card className="bg-zinc-950 border border-dashed border-zinc-800 rounded-none">
            <CardHeader className="border-b border-zinc-800 bg-zinc-900/30">
              <CardTitle className="text-zinc-50 font-mono text-sm uppercase flex items-center gap-2">
                <Clock className="h-4 w-4" /> Dernier_Diagnostic
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-3xl font-bold font-mono text-zinc-100">{lastDiagnostic}</p>
              <p className="text-xs text-zinc-500 font-mono mt-2 uppercase tracking-tight">Prochaine analyse recommandée : Dans 30 jours</p>
            </CardContent>
          </Card>

          <Card className="bg-zinc-950 border border-dashed border-zinc-800 rounded-none">
            <CardHeader className="border-b border-zinc-800 bg-zinc-900/30">
              <CardTitle className="text-zinc-50 font-mono text-sm uppercase flex items-center gap-2">
                <BarChart3 className="h-4 w-4" /> Evolution_Posturale
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 h-[180px]">
              {history.length > 1 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={history}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#18181b" vertical={false} />
                    <XAxis 
                      dataKey="date" 
                      stroke="#52525b" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                      fontFamily="monospace"
                    />
                    <YAxis 
                      stroke="#52525b" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false} 
                      domain={[0, 100]}
                      fontFamily="monospace"
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '0px', fontFamily: 'monospace', fontSize: '10px' }}
                      itemStyle={{ color: '#10b981' }}
                    />
                    <Bar dataKey="score" radius={[0, 0, 0, 0]}>
                      {history.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.score < 40 ? '#ef4444' : entry.score < 70 ? '#f59e0b' : '#10b981'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-zinc-600 space-y-2">
                  <BarChart3 className="h-8 w-8 opacity-20" />
                  <p className="text-[10px] font-mono uppercase tracking-widest">Données_Insuffisantes</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-zinc-950 border border-zinc-800 rounded-none">
          <CardHeader className="border-b border-zinc-800 bg-zinc-900/30">
            <CardTitle className="text-zinc-50 font-mono text-sm uppercase flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-amber-500" /> Alertes_Systeme
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-zinc-800">
              <div className="p-4 flex items-start gap-3 hover:bg-zinc-900/50 transition-colors">
                <div className="mt-1 h-2 w-2 rounded-none bg-amber-500" />
                <div>
                  <p className="text-xs font-mono text-zinc-300 uppercase">2FA_NON_ACTIVE_PARTOUT</p>
                  <p className="text-[10px] text-zinc-500 mt-1">Vérifiez vos comptes critiques (Email, Banque).</p>
                </div>
              </div>
              <div className="p-4 flex items-start gap-3 hover:bg-zinc-900/50 transition-colors">
                <div className="mt-1 h-2 w-2 rounded-none bg-red-500" />
                <div>
                  <p className="text-xs font-mono text-zinc-300 uppercase">SAUVEGARDE_HORS_LIGNE_MANQUANTE</p>
                  <p className="text-[10px] text-zinc-500 mt-1">Risque élevé en cas de ransomware.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-950 border border-zinc-800 rounded-none">
          <CardHeader className="border-b border-zinc-800 bg-zinc-900/30">
            <CardTitle className="text-zinc-50 font-mono text-sm uppercase flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Points_Forts
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-zinc-800">
              <div className="p-4 flex items-start gap-3 hover:bg-zinc-900/50 transition-colors">
                <div className="mt-1 h-2 w-2 rounded-none bg-emerald-500" />
                <div>
                  <p className="text-xs font-mono text-zinc-300 uppercase">GESTIONNAIRE_DE_MOTS_DE_PASSE</p>
                  <p className="text-[10px] text-zinc-500 mt-1">Utilisation confirmée. Excellente pratique.</p>
                </div>
              </div>
              <div className="p-4 flex items-start gap-3 hover:bg-zinc-900/50 transition-colors">
                <div className="mt-1 h-2 w-2 rounded-none bg-emerald-500" />
                <div>
                  <p className="text-xs font-mono text-zinc-300 uppercase">MISES_A_JOUR_AUTO</p>
                  <p className="text-[10px] text-zinc-500 mt-1">Activées sur les postes de travail.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
