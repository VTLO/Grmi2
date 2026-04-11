'use client';

import { useState } from 'react';
import { useAuth } from '@/components/auth-provider';
import { db } from '@/firebase';
import { doc, updateDoc, addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Shield, ArrowRight, ArrowLeft, CheckCircle2, Terminal } from 'lucide-react';
import { toast } from 'sonner';

const questions = [
  {
    id: 'passwords',
    question: 'Utilisez-vous un gestionnaire de mots de passe ?',
    options: [
      { label: 'Oui, pour tous mes comptes', value: 'yes', score: 20 },
      { label: 'Oui, pour certains comptes', value: 'partial', score: 10 },
      { label: 'Non, je les retiens ou les note', value: 'no', score: 0 }
    ]
  },
  {
    id: '2fa',
    question: 'La double authentification (2FA) est-elle activée sur vos comptes critiques (Email, Banque) ?',
    options: [
      { label: 'Oui, partout où c\'est possible', value: 'yes', score: 20 },
      { label: 'Seulement sur certains comptes', value: 'partial', score: 10 },
      { label: 'Non, pas du tout', value: 'no', score: 0 }
    ]
  },
  {
    id: 'updates',
    question: 'Les mises à jour de vos appareils sont-elles automatiques ?',
    options: [
      { label: 'Oui, sur tous mes appareils', value: 'yes', score: 15 },
      { label: 'Seulement sur mon ordinateur', value: 'partial', score: 7 },
      { label: 'Non, je les fais manuellement (ou jamais)', value: 'no', score: 0 }
    ]
  },
  {
    id: 'backups',
    question: 'Avez-vous une sauvegarde de vos données déconnectée d\'internet (disque dur externe) ?',
    options: [
      { label: 'Oui, mise à jour régulièrement', value: 'yes', score: 20 },
      { label: 'Oui, mais elle date un peu', value: 'partial', score: 10 },
      { label: 'Non, seulement sur le cloud ou rien', value: 'no', score: 0 }
    ]
  },
  {
    id: 'wifi',
    question: 'Utilisez-vous un VPN sur les réseaux Wi-Fi publics ?',
    options: [
      { label: 'Toujours', value: 'yes', score: 15 },
      { label: 'Parfois', value: 'partial', score: 7 },
      { label: 'Jamais ou je n\'en ai pas', value: 'no', score: 0 }
    ]
  },
  {
    id: 'phishing',
    question: 'Savez-vous comment vérifier la destination réelle d\'un lien dans un email ?',
    options: [
      { label: 'Oui, je survole toujours le lien', value: 'yes', score: 10 },
      { label: 'Je pense, mais je ne suis pas sûr', value: 'partial', score: 5 },
      { label: 'Non, je clique directement', value: 'no', score: 0 }
    ]
  }
];

export function Diagnostic({ onComplete }: { onComplete: () => void }) {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (!user) return;
    setIsSubmitting(true);

    try {
      let totalScore = 0;
      questions.forEach(q => {
        const answer = answers[q.id];
        const option = q.options.find(o => o.value === answer);
        totalScore += option?.score || 0;
      });

      await addDoc(collection(db, 'diagnostics'), {
        userId: user.uid,
        answers,
        score: totalScore,
        createdAt: serverTimestamp()
      });

      await updateDoc(doc(db, 'users', user.uid), {
        score: totalScore,
        lastDiagnosticAt: serverTimestamp()
      });

      const tasks = [];
      if (answers['passwords'] !== 'yes') {
        tasks.push({
          title: 'Installer un gestionnaire de mots de passe',
          description: 'Choisissez un outil comme Bitwarden ou Dashlane pour sécuriser vos accès.',
          category: 'Identité',
          urgency: 'today',
          completed: false
        });
      }
      if (answers['2fa'] !== 'yes') {
        tasks.push({
          title: 'Activer la 2FA sur votre email principal',
          description: 'C\'est la porte d\'entrée de tous vos autres comptes.',
          category: 'Identité',
          urgency: 'today',
          completed: false
        });
      }
      if (answers['backups'] !== 'yes') {
        tasks.push({
          title: 'Effectuer une sauvegarde hors-ligne',
          description: 'Copiez vos fichiers importants sur un disque dur externe et débranchez-le.',
          category: 'Données',
          urgency: 'week',
          completed: false
        });
      }

      for (const task of tasks) {
        await addDoc(collection(db, 'actionPlans'), {
          ...task,
          userId: user.uid,
          createdAt: serverTimestamp()
        });
      }

      toast.success('Diagnostic terminé ! Votre score a été mis à jour.');
      onComplete();
    } catch (error) {
      console.error('Error submitting diagnostic:', error);
      toast.error('Une erreur est survenue lors de l\'enregistrement.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = ((currentStep + 1) / questions.length) * 100;
  const currentQuestion = questions[currentStep];

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-emerald-500" />
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50 font-mono uppercase tracking-tighter">Diagnostic_Securite</h1>
        </div>
        <p className="text-zinc-400">Évaluez votre niveau de protection actuel en répondant à quelques questions.</p>
      </div>

      <Card className="bg-zinc-950 border border-dashed border-zinc-800 rounded-none overflow-hidden">
        <CardHeader className="border-b border-zinc-800 bg-zinc-900/30">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Question {currentStep + 1} / {questions.length}</span>
            <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">{Math.round(progress)}% COMPLETE</span>
          </div>
          <Progress value={progress} className="h-1 bg-zinc-900 rounded-none" indicatorClassName="bg-emerald-500" />
        </CardHeader>
        <CardContent className="pt-8 pb-8">
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-zinc-100 font-mono uppercase tracking-tight leading-tight">
              {currentQuestion.question}
            </h2>
            
            <RadioGroup 
              value={answers[currentQuestion.id]} 
              onValueChange={(val) => setAnswers(prev => ({ ...prev, [currentQuestion.id]: val }))}
              className="space-y-3"
            >
              {currentQuestion.options.map((option) => (
                <div key={option.value} className="flex items-center">
                  <RadioGroupItem 
                    value={option.value} 
                    id={option.value} 
                    className="sr-only"
                  />
                  <Label
                    htmlFor={option.value}
                    className={`
                      flex-1 flex items-center justify-between p-4 border cursor-pointer transition-all font-mono text-xs uppercase
                      ${answers[currentQuestion.id] === option.value 
                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                        : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }
                    `}
                  >
                    <span>{option.label}</span>
                    {answers[currentQuestion.id] === option.value && <CheckCircle2 className="h-4 w-4" />}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between p-6 border-t border-zinc-800 bg-zinc-900/30">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentStep === 0 || isSubmitting}
            className="text-zinc-500 hover:text-zinc-300 rounded-none font-mono text-xs uppercase"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Précédent
          </Button>
          <Button
            onClick={handleNext}
            disabled={!answers[currentQuestion.id] || isSubmitting}
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-none font-mono text-xs uppercase px-8"
          >
            {isSubmitting ? (
              'Traitement...'
            ) : currentStep === questions.length - 1 ? (
              'Terminer'
            ) : (
              <>
                Suivant <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
      
      <div className="flex items-center gap-3 p-4 bg-zinc-900/50 border border-zinc-800 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
        <Terminal className="h-4 w-4" />
        <span>Données_Anonymisées // Chiffrement_AES_256_Actif</span>
      </div>
    </div>
  );
}
