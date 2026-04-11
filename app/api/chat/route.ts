import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });

export async function POST(req: Request) {
  try {
    const { message, history, userProfile } = await req.json();

    const systemInstruction = `Tu es CyberCopilote, un assistant en cybersécurité pour les freelances, auto-entrepreneurs et TPE.
Ton rôle est d'aider l'utilisateur à améliorer sa cyberhygiène de manière simple, pédagogique et sans jargon technique inutile.
Profil de l'utilisateur : Score actuel de ${userProfile?.currentScore || 'inconnu'}/100.
Réponds de manière concise, pratique et orientée action. Si l'utilisateur est en situation d'urgence (piratage, ransomware), donne des instructions immédiates et claires.`;

    const contents = history.map((msg: any) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite-preview',
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return NextResponse.json({ text: response.text });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Failed to generate response' }, { status: 500 });
  }
}
