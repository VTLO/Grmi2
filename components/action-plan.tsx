'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth-provider';
import { db } from '@/firebase';
import { collection, query, where, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { ListTodo, Calendar, Clock, AlertCircle, CheckCircle2, Trash2, Terminal, List } from 'lucide-react';
import { toast } from 'sonner';

type Task = {
  id: string;
  title: string;
  description: string;
  category: string;
  urgency: 'today' | 'week' | 'month';
  completed: boolean;
  createdAt: any;
};

export function ActionPlan() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'actionPlans'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Task[];
      setTasks(tasksData);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching tasks:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const toggleTask = async (taskId: string, completed: boolean) => {
    try {
      await updateDoc(doc(db, 'actionPlans', taskId), {
        completed: !completed
      });
    } catch (error) {
      console.error('Error updating task:', error);
      toast.error('Erreur lors de la mise à jour de la tâche.');
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      await deleteDoc(doc(db, 'actionPlans', taskId));
      toast.success('Tâche supprimée.');
    } catch (error) {
      console.error('Error deleting task:', error);
      toast.error('Erreur lors de la suppression.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse flex flex-col items-center gap-2">
          <Terminal className="h-6 w-6 text-emerald-500" />
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Loading_Tasks...</span>
        </div>
      </div>
    );
  }

  const completedCount = tasks.filter(t => t.completed).length;
  const progress = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

  const groupedTasks = {
    today: tasks.filter(t => t.urgency === 'today'),
    week: tasks.filter(t => t.urgency === 'week'),
    month: tasks.filter(t => t.urgency === 'month'),
  };

  const TaskSection = ({ title, icon: Icon, tasksList, colorClass }: { title: string, icon: any, tasksList: Task[], colorClass: string }) => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 px-2">
        <Icon className={`h-4 w-4 ${colorClass}`} />
        <h3 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">{title}</h3>
        <div className="h-px flex-1 bg-zinc-800/50 ml-2" />
        <span className="text-[10px] font-mono text-zinc-600">{tasksList.length}</span>
      </div>
      
      {tasksList.length === 0 ? (
        <p className="text-[10px] font-mono text-zinc-700 italic px-4">Aucune tâche planifiée.</p>
      ) : (
        <div className="space-y-3">
          {tasksList.map((task) => (
            <div 
              key={task.id} 
              className={`
                group flex items-start gap-4 p-4 border transition-all rounded-none
                ${task.completed 
                  ? 'bg-zinc-900/20 border-zinc-800/50 opacity-60' 
                  : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
                }
              `}
            >
              <Checkbox 
                id={task.id} 
                checked={task.completed} 
                onCheckedChange={() => toggleTask(task.id, task.completed)}
                className="mt-1 border-zinc-700 data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600 rounded-none"
              />
              <div className="flex-1 min-w-0">
                <label 
                  htmlFor={task.id}
                  className={`text-sm font-mono uppercase tracking-tight cursor-pointer ${task.completed ? 'line-through text-zinc-600' : 'text-zinc-200'}`}
                >
                  {task.title}
                </label>
                <p className={`text-xs mt-1 font-sans ${task.completed ? 'text-zinc-700' : 'text-zinc-500'}`}>
                  {task.description}
                </p>
                <div className="flex items-center gap-3 mt-3">
                  <span className="text-[9px] font-mono px-2 py-0.5 bg-zinc-800 text-zinc-500 uppercase tracking-tighter">
                    {task.category}
                  </span>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-red-500 transition-opacity"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <ListTodo className="h-6 w-6 text-emerald-500" />
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50 font-mono uppercase tracking-tighter">Plan_Action_Tactique</h1>
        </div>
        <p className="text-zinc-400">Suivez vos objectifs de sécurité et améliorez votre posture étape par étape.</p>
      </div>

      <Card className="bg-zinc-950 border border-dashed border-zinc-800 rounded-none overflow-hidden">
        <CardHeader className="border-b border-zinc-800 bg-zinc-900/30">
          <div className="flex justify-between items-center mb-2">
            <CardTitle className="text-zinc-50 font-mono text-sm uppercase flex items-center gap-2">
              <Activity className="h-4 w-4" /> Progression_Globale
            </CardTitle>
            <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">{Math.round(progress)}% COMPLETE</span>
          </div>
          <Progress value={progress} className="h-1 bg-zinc-900 rounded-none" indicatorClassName="bg-emerald-500" />
        </CardHeader>
        <CardContent className="p-6">
          {tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
              <div className="p-4 bg-zinc-900 border border-dashed border-zinc-800">
                <AlertCircle className="h-8 w-8 text-zinc-700" />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-mono text-zinc-500 uppercase">Aucune_Tâche_Détectée</p>
                <p className="text-xs text-zinc-600 max-w-xs">Lancez un diagnostic pour générer votre plan d&apos;action personnalisé.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-10">
              <TaskSection 
                title="Priorité_Haute (Aujourd'hui)" 
                icon={Clock} 
                tasksList={groupedTasks.today} 
                colorClass="text-red-500" 
              />
              <TaskSection 
                title="Priorité_Moyenne (Cette semaine)" 
                icon={Calendar} 
                tasksList={groupedTasks.week} 
                colorClass="text-amber-500" 
              />
              <TaskSection 
                title="Priorité_Basse (Ce mois)" 
                icon={List} 
                tasksList={groupedTasks.month} 
                colorClass="text-emerald-500" 
              />
            </div>
          )}
        </CardContent>
      </Card>
      
      <div className="flex items-center gap-3 p-4 bg-zinc-900/50 border border-zinc-800 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
        <span>Objectif : Atteindre un score de 100% pour une protection optimale.</span>
      </div>
    </div>
  );
}
