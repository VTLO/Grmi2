'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/components/auth-provider';
import { db } from '@/firebase';
import { collection, query, where, getDocs, doc, updateDoc, orderBy, limit } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Calendar, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export function ActionPlan() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<any[]>([]);
  const [planId, setPlanId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchPlan = async () => {
      try {
        const plansRef = collection(db, 'action_plans');
        const q = query(plansRef, where('uid', '==', user.uid), orderBy('createdAt', 'desc'), limit(1));
        const snap = await getDocs(q);
        
        if (!snap.empty) {
          const doc = snap.docs[0];
          setPlanId(doc.id);
          setTasks(doc.data().tasks || []);
        }
      } catch (error) {
        console.error("Error fetching action plan", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, [user]);

  const toggleTask = async (taskId: string) => {
    if (!planId) return;

    const updatedTasks = tasks.map(t => 
      t.id === taskId ? { ...t, completed: !t.completed } : t
    );
    setTasks(updatedTasks);

    try {
      const planRef = doc(db, 'action_plans', planId);
      await updateDoc(planRef, { tasks: updatedTasks });
      
      const task = updatedTasks.find(t => t.id === taskId);
      if (task?.completed) {
        toast.success('Tâche terminée !', { description: task.title });
      }
    } catch (error) {
      console.error("Error updating task", error);
      toast.error('Erreur', { description: 'Impossible de mettre à jour la tâche.' });
      setTasks(tasks);
    }
  };

  if (loading) return <div className="text-zinc-400">Chargement du plan d&apos;action...</div>;

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <CheckCircle2 className="h-16 w-16 text-emerald-500 mb-4 opacity-50" />
        <h2 className="text-xl font-bold text-zinc-50 mb-2">Aucun plan d&apos;action actif</h2>
        <p className="text-zinc-400 max-w-md">
          Passez le diagnostic pour générer un plan d&apos;action personnalisé adapté à votre profil.
        </p>
      </div>
    );
  }

  const todayTasks = tasks.filter(t => t.period === 'today');
  const weekTasks = tasks.filter(t => t.period === 'week');
  const monthTasks = tasks.filter(t => t.period === 'month');

  const renderTaskList = (list: any[], emptyMessage: string) => {
    if (list.length === 0) {
      return (
        <div className="text-center py-8 text-zinc-500 border border-dashed border-zinc-800 rounded-lg">
          {emptyMessage}
        </div>
      );
    }

    return (
      <div className="space-y-3">
        {list.map((task) => (
          <div 
            key={task.id} 
            className={`flex items-start gap-4 p-4 rounded-lg border transition-colors ${
              task.completed 
                ? 'bg-zinc-900/50 border-zinc-800/50 opacity-60' 
                : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'
            }`}
          >
            <Checkbox 
              id={task.id} 
              checked={task.completed} 
              onCheckedChange={() => toggleTask(task.id)}
              className="mt-1 border-zinc-500 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
            />
            <div className="flex-1">
              <label 
                htmlFor={task.id} 
                className={`text-base font-medium cursor-pointer ${task.completed ? 'line-through text-zinc-500' : 'text-zinc-50'}`}
              >
                {task.title}
              </label>
              <p className={`text-sm mt-1 ${task.completed ? 'text-zinc-600' : 'text-zinc-400'}`}>
                {task.description}
              </p>
              <div className="flex items-center gap-2 mt-3">
                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-zinc-800 text-zinc-300">
                  {task.category}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const progress = Math.round((completedCount / totalCount) * 100) || 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Plan d&apos;action</h1>
        <p className="text-zinc-400">Vos tâches de sécurité prioritaires.</p>
      </div>

      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader className="pb-4">
          <div className="flex justify-between items-center mb-2">
            <CardTitle className="text-zinc-50">Progression globale</CardTitle>
            <span className="text-sm font-medium text-emerald-500">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-zinc-800" indicatorClassName="bg-emerald-500" />
          <CardDescription className="text-zinc-400 mt-2">
            {completedCount} tâche(s) terminée(s) sur {totalCount}
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="today" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-zinc-900 border border-zinc-800 p-1">
          <TabsTrigger value="today" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-zinc-50 text-zinc-400">
            <AlertCircle className="w-4 h-4 mr-2" />
            Aujourd'hui
          </TabsTrigger>
          <TabsTrigger value="week" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-zinc-50 text-zinc-400">
            <Clock className="w-4 h-4 mr-2" />
            Cette semaine
          </TabsTrigger>
          <TabsTrigger value="month" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-zinc-50 text-zinc-400">
            <Calendar className="w-4 h-4 mr-2" />
            Ce mois
          </TabsTrigger>
        </TabsList>
        
        <div className="mt-6">
          <TabsContent value="today" className="m-0">
            {renderTaskList(todayTasks, "Aucune tâche urgente pour aujourd'hui. Bien joué !")}
          </TabsContent>
          <TabsContent value="week" className="m-0">
            {renderTaskList(weekTasks, "Aucune tâche prévue pour cette semaine.")}
          </TabsContent>
          <TabsContent value="month" className="m-0">
            {renderTaskList(monthTasks, "Aucune tâche prévue pour ce mois.")}
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
