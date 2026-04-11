'use client';

import { useState } from 'react';
import { useAuth } from '@/components/auth-provider';
import { db } from '@/firebase';
import { doc, setDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const questions = [
  { id: 'q1', category: 'Mots de passe', text: 'Utilisez-vous un gestionnaire de mots de passe ?', options: [{ value: 'yes', label: 'Oui, toujours', score: 10 }, { value: 'sometimes', label: 'Parfois', score: 5 }, { value: 'no', label: 'Non', score: 0 }] },
  { id: 'q2', category: 'Mots de passe', text: 'Vos mots de passe font-ils plus de 12 caractères ?', options: [{ value: 'yes', label: 'Oui, tous', score: 10 }, { value: 'some', label: 'Certains', score: 5 }, { value: 'no', label: 'Non', score: 0 }] },
  { id: 'q3', category: 'Authentification', text: 'Avez-vous activé la double authentification (2FA) sur vos comptes critiques (email, banque) ?', options: [{ value: 'yes', label: 'Oui, partout', score: 15 }, { value: 'some', label: 'Sur quelques comptes', score: 7 }, { value: 'no', label: 'Non', score: 0 }] },
  { id: 'q4', category: 'Mises à jour', text: 'Comment gérez-vous les mises à jour de vos appareils et logiciels ?', options: [{ value: 'auto', label: 'Automatiques', score: 10 }, { value: 'manual', label: 'Manuelles (régulières)', score: 6 }, { value: 'rarely', label: 'Rarement', score: 0 }] },
  { id: 'q5', category: 'Sauvegardes', text: 'Faites-vous des sauvegardes régulières de vos données importantes ?', options: [{ value: 'cloud_local', label: 'Oui (Cloud + Local)', score: 15 }, { value: 'cloud', label: 'Oui (Cloud uniquement)', score: 10 }, { value: 'no', label: 'Non', score: 0 }] },
  { id: 'q6', category: 'Phishing', text: 'Savez-vous identifier un email de phishing (hameçonnage) ?', options: [{ value: 'yes', label: 'Oui, je vérifie toujours l\'expéditeur et les liens', score: 10 }, { value: 'maybe', label: 'Je pense, mais je ne suis pas sûr', score: 5 }, { value: 'no', label: 'Non', score: 0 }] },
  { id: 'q7', category: 'Réseau', text: 'Utilisez-vous un VPN sur les réseaux Wi-Fi publics ?', options: [{ value: 'yes', label: 'Oui, toujours', score: 10 }, { value: 'sometimes', label: 'Parfois', score: 5 }, { value: 'no', label: 'Non / Je n\'utilise pas de Wi-Fi public', score: 0 }] },
  { id: 'q8', category: 'Antivirus', text: 'Avez-vous un antivirus/antimalware actif et à jour ?', options: [{ value: 'yes', label: 'Oui', score: 10 }, { value: 'no', label: 'Non', score: 0 }] },
  { id: 'q9', category: 'Séparation pro/perso', text: 'Séparez-vous vos usages professionnels et personnels (appareils ou sessions) ?', options: [{ value: 'yes', label: 'Oui, strictement', score: 10 }, { value: 'somewhat', label: 'Un peu (sessions différentes)', score: 5 }, { value: 'no', label: 'Non, tout est mélangé', score: 0 }] },
];

export function Diagnostic({ onComplete }: { onComplete: () => void }) {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSelect = (value: string) => {
    setAnswers(prev => ({ ...prev, [questions[currentStep].id]: value }));
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      submitDiagnostic();
    }
  };

  const submitDiagnostic = async () => {
    if (!user) return;
    setIsSubmitting(true);

    try {
      let totalScore = 0;
      let maxScore = 0;
      const categories: Record<string, number> = {};

      questions.forEach(q => {
        const answerVal = answers[q.id];
        const selectedOption = q.options.find(o => o.value === answerVal);
        const maxOption = Math.max(...q.options.map(o => o.score));
        
        maxScore += maxOption;
        if (selectedOption) {
          totalScore += selectedOption.score;
          categories[q.category] = (categories[q.category] || 0) + selectedOption.score;
        }
      });

      const finalScore = Math.round((totalScore / maxScore) * 100);

      await addDoc(collection(db, 'diagnostics'), {
        uid: user.uid,
        score: finalScore,
        categories,
        answers,
        createdAt: serverTimestamp()
      });

      await setDoc(doc(db, 'users', user.uid), {
        currentScore: finalScore,
        lastDiagnosticDate: new Date().toISOString(),
        updatedAt: serverTimestamp()
      }, { merge: true });

      const tasks = [];
      if (answers['q1'] !== 'yes') {
        tasks.push({ id: 't1', title: 'Installer un gestionnaire de mots de passe', description: 'Utilisez Bitwarden ou 1Password pour sécuriser vos accès.', period: 'today', completed: false, category: 'Mots de passe' });
      }
      if (answers['q3'] !== 'yes') {
        tasks.push({ id: 't2', title: 'Activer la 2FA', description: 'Activez la double authentification sur votre email principal et vos comptes bancaires.', period: 'today', completed: false, category: 'Authentification' });
      }
      if (answers['q5'] === 'no') {
        tasks.push({ id: 't3', title: 'Configurer une sauvegarde', description: 'Mettez en place une sauvegarde automatique sur le cloud ou un disque dur externe.', period: 'week', completed: false, category: 'Sauvegardes' });
      }
      if (answers['q4'] !== 'auto') {
        tasks.push({ id: 't4', title: 'Activer les mises à jour automatiques', description: 'Configurez votre OS et vos navigateurs pour se mettre à jour automatiquement.', period: 'week', completed: false, category: 'Mises à jour' });
      }

      if (tasks.length > 0) {
        await addDoc(collection(db, 'action_plans'), {
          uid: user.uid,
          tasks,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }

      toast.success('Diagnostic terminé !', { description: `Votre score est de ${finalScore}/100.` });
      onComplete();
    } catch (error) {
      console.error('Error submitting diagnostic', error);
      toast.error('Erreur', { description: 'Impossible d\'enregistrer le diagnostic.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = ((currentStep + 1) / questions.length) * 100;
  const currentQuestion = questions[currentStep];
  const hasAnsweredCurrent = !!answers[currentQuestion.id];

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-zinc-50 mb-2">Diagnostic Cyberhygiène</h2>
        <Progress value={progress} className="h-2 bg-zinc-800" indicatorClassName="bg-emerald-500" />
        <p className="text-sm text-zinc-400 mt-2 text-right">Question {currentStep + 1} sur {questions.length}</p>
      </div>

      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardDescription className="text-emerald-500 font-medium">{currentQuestion.category}</CardDescription>
          <CardTitle className="text-xl text-zinc-50 leading-relaxed">{currentQuestion.text}</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={answers[currentQuestion.id]} onValueChange={handleSelect} className="space-y-3">
            {currentQuestion.options.map((option) => (
              <div key={option.value} className="flex items-center space-x-3 border border-zinc-800 p-4 rounded-lg hover:bg-zinc-800/50 transition-colors">
                <RadioGroupItem value={option.value} id={`${currentQuestion.id}-${option.value}`} className="border-zinc-500 text-emerald-500" />
                <Label htmlFor={`${currentQuestion.id}-${option.value}`} className="flex-1 cursor-pointer text-zinc-300 font-normal text-base">
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
            disabled={currentStep === 0 || isSubmitting}
            className="border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-50"
          >
            Précédent
          </Button>
          <Button 
            onClick={handleNext} 
            disabled={!hasAnsweredCurrent || isSubmitting}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            {isSubmitting ? 'Enregistrement...' : currentStep === questions.length - 1 ? 'Terminer' : 'Suivant'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
