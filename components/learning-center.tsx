'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, ShieldCheck, KeyRound, Wifi, Smartphone, HardDrive, Terminal, Search } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const lessons = [
  {
    id: 'recon',
    title: 'Reconnaissance et Surface d\'Attaque',
    icon: Search,
    description: 'Comprendre comment les attaquants voient votre entreprise.',
    content: `
### Qu'est-ce que la reconnaissance ?
La reconnaissance est la première phase d'une cyberattaque. Elle consiste à collecter autant d'informations que possible sur une cible sans nécessairement interagir directement avec elle.

### Concepts clés :
1. **Surface d'Attaque :** L'ensemble des points d'entrée (IP, domaines, emails, ports ouverts) qu'un attaquant peut tenter d'exploiter.
2. **OSINT (Open Source Intelligence) :** Utilisation de sources publiques (Google, réseaux sociaux, registres DNS) pour trouver des failles.
3. **Énumération :** Processus consistant à lister les sous-domaines, les services et les versions de logiciels utilisés.

### Comment se protéger ?
*   **Minimisez l'exposition :** Ne publiez pas d'informations techniques sur vos réseaux sociaux ou offres d'emploi.
*   **Hygiène DNS :** Supprimez les anciens sous-domaines inutilisés.
*   **Surveillance :** Utilisez des outils pour voir ce que le monde voit de votre infrastructure.
    `
  },
  {
    id: 'passwords',
    title: 'Mots de passe robustes',
    icon: KeyRound,
    description: 'Comment créer et gérer des mots de passe sécurisés.',
    content: `
### Pourquoi c'est important ?
Les mots de passe sont la première ligne de défense de vos comptes. Un mot de passe faible (comme "123456" ou "azerty") peut être deviné en quelques secondes par des logiciels malveillants.

### Les bonnes pratiques :
1. **Longueur avant tout :** Un mot de passe doit faire au moins 12 caractères. Plus c'est long, plus c'est fort.
2. **Complexité :** Mélangez majuscules, minuscules, chiffres et caractères spéciaux (!@#$%^&*).
3. **Unicité :** N'utilisez **jamais** le même mot de passe pour plusieurs comptes.
4. **Utilisez un gestionnaire de mots de passe :** Des outils comme Bitwarden, 1Password ou KeePass génèrent et retiennent des mots de passe complexes pour vous.

### L'astuce de la phrase de passe :
Plutôt qu'un mot complexe, utilisez une phrase facile à retenir mais longue : \`MonChatAimeMangerDesCroquettesAuSaumon!\`
    `
  },
  {
    id: 'phishing',
    title: 'Déjouer le Phishing',
    icon: ShieldCheck,
    description: 'Reconnaître les emails et SMS frauduleux.',
    content: `
### Qu'est-ce que le phishing ?
C'est une technique où des pirates se font passer pour un organisme de confiance pour vous soutirer des informations personnelles ou de l'argent.

### Comment le repérer ?
1. **L'urgence :** Le message vous presse d'agir vite.
2. **L'expéditeur :** Vérifiez l'adresse email exacte.
3. **Les liens :** Ne cliquez pas directement. Survolez le lien avec votre souris pour voir la vraie adresse.

### Que faire en cas de doute ?
*   Ne cliquez sur aucun lien.
*   N'ouvrez aucune pièce jointe.
*   Allez directement sur le site officiel en tapant l'adresse dans votre navigateur.
    `
  },
  {
    id: 'updates',
    title: 'Mises à jour critiques',
    icon: Smartphone,
    description: 'Pourquoi vous ne devez plus ignorer ces notifications.',
    content: `
### Pourquoi mettre à jour ?
Les mises à jour corrigent surtout des **failles de sécurité** découvertes par les développeurs ou les pirates.

### Ce qu'il faut mettre à jour :
1. **Le système d'exploitation :** Windows, macOS, iOS, Android.
2. **Les navigateurs web :** Chrome, Firefox, Safari, Edge.
3. **Les applications :** Surtout celles qui gèrent des données sensibles.

### La bonne pratique :
Activez les **mises à jour automatiques** partout où c'est possible.
    `
  },
  {
    id: 'backups',
    title: 'Sauvegarder ses données',
    icon: HardDrive,
    description: 'La règle du 3-2-1 pour ne jamais rien perdre.',
    content: `
### Pourquoi sauvegarder ?
Un vol d'ordinateur ou une attaque par ransomware peuvent vous faire perdre des années de documents importants.

### La règle d'or : le 3-2-1
*   **3** copies de vos données.
*   **2** supports différents (ex: ordinateur + disque dur).
*   **1** copie hors site (ex: cloud ou chez un proche).

### Automatisez :
Une sauvegarde manuelle est une sauvegarde qu'on oublie. Configurez vos outils pour qu'ils sauvegardent automatiquement.
    `
  },
  {
    id: 'wifi',
    title: 'Sécurité des réseaux Wi-Fi',
    icon: Wifi,
    description: 'Protéger sa connexion à la maison et en public.',
    content: `
### À la maison :
1. **Changez le mot de passe par défaut :** Utilisez une phrase de passe longue.
2. **Utilisez le chiffrement WPA3 ou WPA2.**

### Sur les réseaux publics :
1. **Ne consultez pas de données sensibles.**
2. **Utilisez un VPN :** Il chiffre votre connexion.
3. **Oubliez le réseau** après utilisation.
    `
  }
];

export function LearningCenter() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-emerald-500" />
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50 font-mono uppercase">Centre_Apprentissage</h1>
        </div>
        <p className="text-zinc-400">Développez vos compétences en cybersécurité avec nos guides essentiels.</p>
      </div>

      <Card className="bg-zinc-950 border border-dashed border-zinc-800 rounded-none overflow-hidden">
        <CardHeader className="border-b border-zinc-800 bg-zinc-900/30">
          <CardTitle className="text-zinc-50 font-mono text-sm uppercase flex items-center gap-2">
            <Terminal className="h-4 w-4" /> Modules_Formation
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Accordion type="single" collapsible className="w-full">
            {lessons.map((lesson) => (
              <AccordionItem key={lesson.id} value={lesson.id} className="border-b border-zinc-800 px-6 last:border-0">
                <AccordionTrigger className="hover:no-underline py-6 group">
                  <div className="flex items-center gap-4 text-left">
                    <div className="p-2 bg-zinc-900 border border-zinc-800 group-hover:border-emerald-500/50 transition-colors">
                      <lesson.icon className="h-5 w-5 text-emerald-500" />
                    </div>
                    <div>
                      <span className="text-zinc-100 font-mono uppercase tracking-tight group-hover:text-emerald-400 transition-colors block">
                        {lesson.title}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mt-1">
                        {lesson.description}
                      </span>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-8 pt-2">
                  <div className="pl-14 pr-4 space-y-4 text-zinc-400 leading-relaxed font-sans prose prose-invert max-w-none prose-emerald prose-headings:font-mono prose-headings:uppercase prose-headings:tracking-tighter prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-zinc-800">
                    <ReactMarkdown>{lesson.content}</ReactMarkdown>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
