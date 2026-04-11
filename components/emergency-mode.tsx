'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { AlertTriangle, ShieldAlert, Smartphone, MailWarning, CreditCard, Lock, FileWarning } from 'lucide-react';
import { Button } from '@/components/ui/button';

const emergencies = [
  {
    id: 'ransomware',
    title: 'Ransomware (Rançongiciel)',
    icon: Lock,
    description: 'Vos fichiers sont bloqués et une rançon est demandée.',
    steps: [
      'Déconnectez immédiatement l\'appareil d\'Internet (Wi-Fi et câble).',
      'Ne payez JAMAIS la rançon (rien ne garantit la récupération).',
      'Prenez une photo de l\'écran avec la demande de rançon.',
      'Éteignez l\'appareil.',
      'Contactez un professionnel ou déposez plainte sur cybermalveillance.gouv.fr.'
    ]
  },
  {
    id: 'hacked-email',
    title: 'Boîte mail piratée',
    icon: MailWarning,
    description: 'Vous n\'avez plus accès à votre email ou des messages sont envoyés en votre nom.',
    steps: [
      'Essayez de réinitialiser votre mot de passe via les options de récupération.',
      'Si vous récupérez l\'accès, changez immédiatement le mot de passe.',
      'Activez la double authentification (2FA).',
      'Vérifiez les règles de transfert (les pirates les utilisent pour espionner).',
      'Prévenez vos contacts de ne pas ouvrir vos emails récents.'
    ]
  },
  {
    id: 'stolen-device',
    title: 'Appareil volé ou perdu',
    icon: Smartphone,
    description: 'Vous avez perdu votre ordinateur, téléphone ou tablette.',
    steps: [
      'Utilisez la fonction "Localiser mon appareil" si elle est activée.',
      'Verrouillez l\'appareil à distance ou effacez les données.',
      'Changez immédiatement les mots de passe de vos comptes principaux (email, banque, réseaux sociaux).',
      'Signalez le vol à votre opérateur (pour bloquer la SIM) et à la police.'
    ]
  },
  {
    id: 'phishing',
    title: 'Victime de Phishing',
    icon: ShieldAlert,
    description: 'Vous avez cliqué sur un lien frauduleux et saisi des informations.',
    steps: [
      'Si vous avez donné un mot de passe : changez-le immédiatement sur le vrai site.',
      'Si vous avez donné des infos bancaires : faites opposition auprès de votre banque.',
      'Ne cliquez plus sur aucun lien de l\'email.',
      'Signalez l\'email comme "Tentative de hameçonnage" dans votre messagerie.'
    ]
  },
  {
    id: 'bank-fraud',
    title: 'Fraude bancaire',
    icon: CreditCard,
    description: 'Des opérations suspectes apparaissent sur votre compte.',
    steps: [
      'Faites immédiatement opposition sur votre carte bancaire.',
      'Contactez votre conseiller bancaire.',
      'Changez le mot de passe de votre espace bancaire en ligne.',
      'Déposez plainte (nécessaire pour le remboursement).'
    ]
  },
  {
    id: 'data-leak',
    title: 'Fuite de données',
    icon: FileWarning,
    description: 'Vos données personnelles ou celles de vos clients ont fuité.',
    steps: [
      'Identifiez quelles données ont fuité.',
      'Changez les mots de passe associés.',
      'Si des données clients sont concernées, vous avez 72h pour notifier la CNIL.',
      'Informez les personnes concernées par la fuite.'
    ]
  }
];

export function EmergencyMode() {
  const [activeEmergency, setActiveEmergency] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <AlertTriangle className="h-8 w-8 text-red-500" />
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Mode Urgence</h1>
        </div>
        <p className="text-zinc-400">Guides pas-à-pas pour réagir rapidement en cas d&apos;incident de sécurité.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {emergencies.map((emergency) => (
          <Card 
            key={emergency.id} 
            className={`border-zinc-800 transition-colors cursor-pointer ${
              activeEmergency === emergency.id 
                ? 'bg-red-500/10 border-red-500/50' 
                : 'bg-zinc-900 hover:bg-zinc-800/50 hover:border-zinc-700'
            }`}
            onClick={() => setActiveEmergency(activeEmergency === emergency.id ? null : emergency.id)}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${activeEmergency === emergency.id ? 'bg-red-500/20 text-red-500' : 'bg-zinc-800 text-zinc-400'}`}>
                  <emergency.icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg text-zinc-50">{emergency.title}</CardTitle>
              </div>
              <CardDescription className="text-zinc-400 mt-2">{emergency.description}</CardDescription>
            </CardHeader>
            {activeEmergency === emergency.id && (
              <CardContent className="pt-0">
                <div className="mt-4 space-y-3 border-t border-zinc-800 pt-4">
                  <h4 className="font-semibold text-red-400 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" /> Actions immédiates :
                  </h4>
                  <ul className="space-y-2">
                    {emergency.steps.map((step, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-zinc-300">
                        <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-zinc-800 text-xs font-medium text-zinc-400 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex gap-3">
                    <Button variant="outline" className="w-full border-zinc-700 text-zinc-300 hover:bg-zinc-800" onClick={(e) => { e.stopPropagation(); window.open('https://www.cybermalveillance.gouv.fr/', '_blank'); }}>
                      Signaler sur Cybermalveillance
                    </Button>
                  </div>
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
