'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/components/auth-provider';
import { db } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Bot, User as UserIcon, Loader2, Terminal } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { GoogleGenAI } from "@google/genai";

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

export function AiAssistant() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    { id: 'welcome', role: 'assistant', content: 'Bonjour ! Je suis CyberCopilote, votre assistant en cybersécurité. Comment puis-je vous aider aujourd\'hui ?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) return;
    const fetchProfile = async () => {
      const snap = await getDoc(doc(db, 'users', user.uid));
      if (snap.exists()) setProfile(snap.data());
    };
    fetchProfile();
  }, [user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    
    const newMessages: Message[] = [
      ...messages,
      { id: Date.now().toString(), role: 'user', content: userMessage }
    ];
    
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY! });
      
      const systemInstruction = `Vous êtes CyberCopilote, un expert en cybersécurité pour les TPE et indépendants.
Votre mission est d'aider l'utilisateur à améliorer sa sécurité numérique de manière pédagogique et concrète.
Utilisez un ton professionnel, rassurant et technique mais accessible.
Profil de l'utilisateur : ${JSON.stringify(profile || {})}
Répondez en Markdown. Si vous suggérez des commandes, utilisez des blocs de code.`;

      const history = messages.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...history, { role: 'user', parts: [{ text: userMessage }] }],
        config: {
          systemInstruction,
        }
      });

      const text = response.text;
      
      setMessages(prev => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'assistant', content: text || 'Désolé, je n\'ai pas pu générer de réponse.' }
      ]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'assistant', content: 'Désolé, une erreur est survenue lors de la communication avec l\'IA. Veuillez vérifier votre connexion.' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex flex-col gap-2 mb-6">
        <div className="flex items-center gap-2">
          <Terminal className="h-5 w-5 text-emerald-500" />
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50 font-mono uppercase tracking-tighter">Assistant_IA</h1>
        </div>
        <p className="text-zinc-400 text-sm font-mono opacity-70">SYSTEM_READY // ENCRYPTED_CHANNEL_ACTIVE</p>
      </div>

      <Card className="flex-1 flex flex-col bg-zinc-950 border border-dashed border-zinc-800 overflow-hidden rounded-none">
        <CardContent className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-zinc-800">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex gap-4 max-w-[90%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div className={`flex-shrink-0 h-10 w-10 rounded-none flex items-center justify-center border ${
                msg.role === 'user' ? 'bg-zinc-900 border-zinc-700 text-zinc-400' : 'bg-emerald-950 border-emerald-500/50 text-emerald-500'
              }`}>
                {msg.role === 'user' ? <UserIcon className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
              </div>
              <div className={`px-5 py-4 text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-zinc-900 text-zinc-100 border border-zinc-800' 
                  : 'bg-zinc-900/30 border border-zinc-800/50 text-zinc-300 prose prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-zinc-950 prose-pre:border prose-pre:border-zinc-800 prose-code:text-emerald-400'
              }`}>
                {msg.role === 'user' ? (
                  msg.content
                ) : (
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4 max-w-[90%]">
              <div className="flex-shrink-0 h-10 w-10 rounded-none bg-emerald-950 border border-emerald-500/50 text-emerald-500 flex items-center justify-center">
                <Bot className="h-5 w-5" />
              </div>
              <div className="px-5 py-4 bg-zinc-900/30 border border-zinc-800/50 flex items-center">
                <Loader2 className="h-5 w-5 animate-spin text-emerald-500" />
                <span className="ml-3 text-xs font-mono text-zinc-500 animate-pulse">THINKING...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </CardContent>
        <CardFooter className="p-4 border-t border-zinc-800 bg-zinc-950">
          <form onSubmit={handleSend} className="flex w-full gap-3">
            <Input 
              placeholder="Tapez votre commande ou question..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              className="flex-1 bg-zinc-900 border-zinc-800 text-zinc-50 focus-visible:ring-emerald-500 rounded-none font-mono text-sm"
            />
            <Button 
              type="submit" 
              disabled={!input.trim() || isLoading}
              className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-none px-6"
            >
              <Send className="h-4 w-4" />
              <span className="sr-only">Envoyer</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
