'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BookOpen, ShieldCheck, KeyRound, Wifi, Smartphone, HardDrive } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const lessons = [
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
3. **Unicité :** N'utilisez **jamais** le même mot de passe pour plusieurs comptes. Si un site est piraté, tous vos autres comptes sont en danger.
4. **Utilisez un gestionnaire de mots de passe :** Des outils comme Bitwarden, 1Password ou KeePass génèrent et retiennent des mots de passe complexes pour vous. Vous n'avez plus qu'à retenir un seul "mot de passe maître".
5. **Évitez les informations personnelles :** Pas de dates de naissance, noms d'animaux ou prénoms d'enfants.

### L'astuce de la phrase de passe :
Plutôt qu'un mot complexe, utilisez une phrase facile à retenir mais longue : \`MonChatAimeMangerDesCroquettesAuSaumon!\`
    `
  },
  {
    id: 'phishing',
    title: 'Déjouer le Phishing (Hameçonnage)',
    icon: ShieldCheck,
    description: 'Reconnaître les emails et SMS frauduleux.',
    content: `
### Qu'est-ce que le phishing ?
C'est une technique où des pirates se font passer pour un organisme de confiance (banque, impôts, Netflix, La Poste) pour vous soutirer des informations personnelles ou de l'argent.

### Comment le repérer ?
1. **L'urgence :** Le message vous presse d'agir vite ("Votre compte va être bloqué", "Colis en attente de paiement").
2. **L'expéditeur :** Vérifiez l'adresse email exacte. \`service@paypal-securite.com\` n'est pas \`service@paypal.com\`.
3. **Les fautes :** Bien que de plus en plus rares, les fautes d'orthographe ou de syntaxe sont un indice.
4. **Les liens :** Ne cliquez pas directement. Survolez le lien avec votre souris pour voir la vraie adresse de destination en bas de votre écran.

### Que faire en cas de doute ?
*   Ne cliquez sur aucun lien.
*   N'ouvrez aucune pièce jointe.
*   Allez directement sur le site officiel en tapant l'adresse dans votre navigateur.
*   Signalez le message comme spam/tentative de hameçonnage.
    `
  },
  {
    id: 'updates',
    title: 'L\'importance des mises à jour',
    icon: Smartphone,
    description: 'Pourquoi vous ne devez plus ignorer ces notifications.',
    content: `
### Pourquoi mettre à jour ?
Les mises à jour n'apportent pas seulement de nouvelles fonctionnalités. Elles corrigent surtout des **failles de sécurité** découvertes par les développeurs ou les pirates.

### Ce qu'il faut mettre à jour :
1. **Le système d'exploitation :** Windows, macOS, iOS, Android. C'est le plus critique.
2. **Les navigateurs web :** Chrome, Firefox, Safari, Edge. Ils sont votre porte d'entrée sur internet.
3. **Les applications :** Surtout celles qui gèrent des données sensibles (banque, communication).
4. **Les objets connectés :** Box internet, caméras de sécurité, montres connectées.

### La bonne pratique :
Activez les **mises à jour automatiques** partout où c'est possible. N'attendez pas "plus tard" quand une notification apparaît.
    `
  },
  {
    id: 'backups',
    title: 'Sauvegarder ses données',
    icon: HardDrive,
    description: 'La règle du 3-2-1 pour ne jamais rien perdre.',
    content: `
### Pourquoi sauvegarder ?
Un disque dur qui lâche, un vol d'ordinateur, ou une attaque par ransomware (qui chiffre vos fichiers) peuvent vous faire perdre des années de photos ou de documents importants.

### La règle d'or : le 3-2-1
Pour une sécurité optimale, appliquez cette règle :
*   **3** copies de vos données (l'originale + 2 sauvegardes).
*   **2** supports différents (ex: votre ordinateur + un disque dur externe).
*   **1** copie hors site (ex: dans le cloud ou chez un proche).

### Comment faire ?
1. **Sauvegarde locale :** Achetez un disque dur externe et utilisez les outils intégrés (Time Machine sur Mac, Historique des fichiers sur Windows).
2. **Sauvegarde Cloud :** Utilisez des services comme Google Drive, iCloud, OneDrive ou Dropbox pour vos fichiers les plus importants.
3. **Automatisez :** Une sauvegarde manuelle est une sauvegarde qu'on oublie. Configurez vos outils pour qu'ils sauvegardent automatiquement (tous les jours ou toutes les semaines).
    `
  },
  {
    id: 'wifi',
    title: 'Sécurité des réseaux Wi-Fi',
    icon: Wifi,
    description: 'Protéger sa connexion à la maison et en public.',
    content: `
### À la maison :
1. **Changez le mot de passe par défaut :** Le mot de passe fourni avec votre box est souvent facile à trouver pour un pirate. Changez-le pour une phrase de passe longue.
2. **Changez le nom du réseau (SSID) :** Ne laissez pas le nom par défaut (ex: "Livebox-1234") qui donne des indications sur votre matériel.
3. **Utilisez le chiffrement WPA3 ou WPA2 :** Vérifiez dans les paramètres de votre box que vous utilisez le standard de sécurité le plus récent.

### Sur les réseaux publics (cafés, gares, aéroports) :
Les réseaux Wi-Fi publics sont souvent **ouverts** (sans mot de passe) ou partagés par de nombreux inconnus.
1. **Ne consultez pas de données sensibles :** Évitez de vous connecter à votre banque ou de faire des achats en ligne sur un Wi-Fi public.
2. **Utilisez un VPN :** Un Réseau Privé Virtuel (VPN) chiffre votre connexion, rendant vos données illisibles pour les autres personnes sur le même réseau.
3. **Oubliez le réseau :** Une fois déconnecté, demandez à votre appareil d'"oublier" ce réseau pour qu'il ne s'y reconnecte pas automatiquement plus tard.
    `
  }
];

export function LearningCenter() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <BookOpen className="h-8 w-8 text-emerald-500" />
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Centre d&apos;Apprentissage</h1>
        </div>
        <p className="text-zinc-400">Découvrez les concepts clés de la cybersécurité pour mieux vous protéger au quotidien.</p>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-4">
        {lessons.map((lesson) => (
          <AccordionItem key={lesson.id} value={lesson.id} className="border-zinc-800 bg-zinc-900 rounded-lg px-2">
            <AccordionTrigger className="hover:no-underline py-4">
              <div className="flex items-center gap-4 text-left">
                <div className="p-2 rounded-lg bg-zinc-800 text-emerald-500">
                  <lesson.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-50">{lesson.title}</h3>
                  <p className="text-sm text-zinc-400 font-normal mt-1">{lesson.description}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-6 px-4 border-t border-zinc-800">
              <div className="prose prose-invert max-w-none prose-emerald prose-headings:text-zinc-50 prose-p:text-zinc-300 prose-li:text-zinc-300">
                <ReactMarkdown>{lesson.content}</ReactMarkdown>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
