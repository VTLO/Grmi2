'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/components/auth-provider';
import { db } from '@/firebase';
import { doc, getDoc, collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ShieldAlert, ShieldCheck, Shield, Activity, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function Dashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        const userRef = doc(db, 'users', user.uid);
        const userSnap = await getDoc(userRef);
        
        if (userSnap.exists()) {
          setProfile(userSnap.data());
        }

        const diagRef = collection(db, 'diagnostics');
        const q = query(diagRef, where('uid', '==', user.uid), orderBy('createdAt', 'desc'), limit(6));
        const diagSnap = await getDocs(q);
        
        const historyData = diagSnap.docs.map(doc => {
          const data = doc.data();
          return {
            name: data.createdAt?.toDate ? format(data.createdAt.toDate(), 'MMM', { locale: fr }) : 'N/A',
            score: data.score
          };
        }).reverse();
        
        setHistory(historyData);
      } catch (error) {
        console.error("Error fetching dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) return <div className="text-zinc-400">Chargement du tableau de bord...</div>;

  const score = profile?.currentScore || 0;
  
  const getScoreColor = (s: number) => {
    if (s >= 80) return 'text-emerald-500';
    if (s >= 50) return 'text-amber-500';
    return 'text-red-500';
  };

  const getScoreIcon = (s: number) => {
    if (s >= 80) return <ShieldCheck className="h-12 w-12 text-emerald-500" />;
    if (s >= 50) return <Shield className="h-12 w-12 text-amber-500" />;
    return <ShieldAlert className="h-12 w-12 text-red-500" />;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Tableau de bord</h1>
        <p className="text-zinc-400">Aperçu de votre posture de cybersécurité.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Score Global</CardTitle>
            <Activity className="h-4 w-4 text-zinc-400" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              {getScoreIcon(score)}
              <div>
                <div className={`text-4xl font-bold ${getScoreColor(score)}`}>{score}/100</div>
                <p className="text-xs text-zinc-500 mt-1">
                  {score >= 80 ? 'Excellent' : score >= 50 ? 'Moyen' : 'Critique'}
                </p>
              </div>
            </div>
            <Progress value={score} className="mt-4 h-2 bg-zinc-800" indicatorClassName={score >= 80 ? 'bg-emerald-500' : score >= 50 ? 'bg-amber-500' : 'bg-red-500'} />
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Dernier Diagnostic</CardTitle>
            <Calendar className="h-4 w-4 text-zinc-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-zinc-50">
              {profile?.lastDiagnosticDate 
                ? format(new Date(profile.lastDiagnosticDate), 'dd MMMM yyyy', { locale: fr })
                : 'Aucun diagnostic'}
            </div>
            <p className="text-xs text-zinc-500 mt-1">
              Il est recommandé de faire un diagnostic tous les mois.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-zinc-50">Évolution du Score</CardTitle>
          <CardDescription className="text-zinc-400">Historique de vos 6 derniers diagnostics</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px]">
          {history.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={history}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="name" stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', color: '#f4f4f5' }}
                  itemStyle={{ color: '#10b981' }}
                  cursor={{ fill: '#27272a' }}
                />
                <Bar dataKey="score" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-zinc-500">
              Pas assez de données pour afficher l&apos;historique.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
