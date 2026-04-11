'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, ShieldAlert, Phone, ExternalLink, ArrowRight, Lock, Mail, Smartphone, Globe, Terminal } from 'lucide-react';

const emergencyScenarios = [
  {
    id: 'ransomware',
    title: 'Ransomware / Fichiers Chiffrés',
    icon: Lock,
    steps: [
      'Déconnectez immédiatement l\'appareil du réseau (Wi-Fi et câble Ethernet).',
      'N\'éteignez pas l\'ordinateur, mais mettez-le en veille si possible.',
      'Ne payez JAMAIS la rançon (cela finance le crime et ne garantit pas le retour des données).',
      'Identifiez le type de ransomware via des outils comme "No More Ransom".',
      'Déposez plainte sur la plateforme THESEE ou en gendarmerie.'
    ]
  },
  {
    id: 'hacked-email',
    title: 'Compte Email Piraté',
    icon: Mail,
    steps: [
      'Tentez de réinitialiser votre mot de passe immédiatement.',
      'Déconnectez toutes les sessions actives dans les paramètres de sécurité.',
      'Vérifiez les règles de transfert d\'emails (les pirates les utilisent pour intercepter vos codes).',
      'Activez la double authentification (2FA) dès que possible.',
      'Prévenez vos contacts qu\'ils pourraient recevoir des messages frauduleux de votre part.'
    ]
  },
  {
    id: 'stolen-device',
    title: 'Appareil Volé ou Perdu',
    icon: Smartphone,
    steps: [
      'Utilisez les outils de localisation à distance (Find My iPhone / Find My Device).',
      'Verrouillez ou effacez les données à distance si possible.',
      'Changez immédiatement tous les mots de passe enregistrés sur l\'appareil.',
      'Contactez votre opérateur pour bloquer la carte SIM.',
      'Déposez plainte avec le numéro IMEI de l\'appareil.'
    ]
  },
  {
    id: 'fraudulent-site',
    title: 'Arnaque au Faux Support / Site',
    icon: Globe,
    steps: [
      'Fermez immédiatement l\'onglet ou le navigateur.',
      'Si vous avez donné vos coordonnées bancaires, faites opposition tout de suite.',
      'Si vous avez autorisé un accès à distance, déconnectez internet et désinstallez le logiciel.',
      'Effectuez une analyse complète avec un antivirus à jour.',
      'Signalez le site sur PHAROS (internet-signalement.gouv.fr).'
    ]
  }
];

export function EmergencyMode() {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);

  const scenario = emergencyScenarios.find(s => s.id === selectedScenario);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-6 w-6 text-red-500" />
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50 font-mono uppercase tracking-tighter">Mode_Urgence</h1>
        </div>
        <p className="text-zinc-400">Actions immédiates à entreprendre en cas d&apos;incident de cybersécurité.</p>
      </div>

      {!selectedScenario ? (
        <div className="grid gap-4 md:grid-cols-2">
          {emergencyScenarios.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedScenario(s.id)}
              className="group flex flex-col items-start p-6 bg-zinc-950 border border-zinc-800 hover:border-red-500/50 transition-all text-left rounded-none"
            >
              <div className="p-3 bg-red-500/5 border border-red-500/20 text-red-500 mb-4 group-hover:bg-red-500/10 transition-colors">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-zinc-100 font-mono uppercase tracking-tight mb-2">{s.title}</h3>
              <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest flex items-center gap-2">
                Voir_Protocole <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
              </p>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <Button 
            variant="ghost" 
            onClick={() => setSelectedScenario(null)}
            className="text-zinc-500 hover:text-zinc-300 font-mono text-[10px] uppercase tracking-widest p-0"
          >
            <Terminal className="h-3 w-3 mr-2" /> Retour_Selection
          </Button>

          <Card className="bg-zinc-950 border-2 border-red-500/50 rounded-none overflow-hidden shadow-[0_0_30px_rgba(239,68,68,0.1)]">
            <CardHeader className="bg-red-500/10 border-b border-red-500/20">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-500 text-white">
                  <ShieldAlert className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-zinc-50 font-mono uppercase tracking-tighter">{scenario?.title}</CardTitle>
                  <CardDescription className="text-red-400 font-mono text-[10px] uppercase tracking-widest animate-pulse">PROTOCOLE_CRITIQUE_ACTIF</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6">
                {scenario?.steps.map((step, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-zinc-900 border border-zinc-800 flex items-center justify-center text-red-500 font-mono font-bold text-sm">
                      {index + 1}
                    </div>
                    <p className="text-zinc-300 leading-relaxed pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="bg-zinc-950 border border-zinc-800 rounded-none">
              <CardHeader className="pb-2">
                <CardTitle className="text-zinc-50 font-mono text-xs uppercase flex items-center gap-2">
                  <Phone className="h-4 w-4 text-emerald-500" /> Assistance_Officielle
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-mono text-zinc-500 uppercase">Cybermalveillance.gouv.fr</p>
                    <a 
                      href="https://www.cybermalveillance.gouv.fr" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-emerald-500 hover:underline flex items-center gap-2 mt-1 font-mono text-sm"
                    >
                      Diagnostiquer l&apos;incident <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-zinc-500 uppercase">Signalement PHAROS</p>
                    <a 
                      href="https://www.internet-signalement.gouv.fr" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-emerald-500 hover:underline flex items-center gap-2 mt-1 font-mono text-sm"
                    >
                      Signaler un contenu illicite <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-zinc-950 border border-zinc-800 rounded-none">
              <CardHeader className="pb-2">
                <CardTitle className="text-zinc-50 font-mono text-xs uppercase flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-zinc-500" /> Logs_Incident
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[10px] font-mono text-zinc-600 uppercase leading-relaxed">
                  TIMESTAMP: {new Date().toISOString()}<br />
                  SCENARIO_ID: {scenario?.id}<br />
                  STATUS: ACTIONS_PENDING<br />
                  LOCATION: CLIENT_SIDE_BROWSER
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
