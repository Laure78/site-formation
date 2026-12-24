/**
 * API Chat — assistant IA du site (faits officiels + RAG si disponible).
 * Le texte des questions n’est pas enregistré.
 */

import 'server-only';
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import OpenAI from 'openai';
import { embedText } from '@/lib/agent/embeddings';
import {
  assistantSystemPrompt,
  buildAssistantFallbackAnswer,
} from '@/lib/agent/assistant-facts';
import { checkRateLimit, clientIpFromRequest } from '@/lib/rate-limit';

const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY = 10;

function getOpenAI() {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  return new OpenAI({ apiKey: key });
}

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

function buildContext(chunks: { content: string; source_url: string; source_title: string }[]): string {
  return chunks
    .map((c) => `[Source: ${c.source_title} (${c.source_url})]\n${c.content}`)
    .join('\n\n---\n\n');
}

function sanitizeHistory(
  raw: unknown,
): { role: 'user' | 'assistant'; content: string }[] {
  if (!Array.isArray(raw)) return [];
  const out: { role: 'user' | 'assistant'; content: string }[] = [];
  for (const item of raw.slice(-MAX_HISTORY)) {
    if (!item || typeof item !== 'object') continue;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string') continue;
    const trimmed = content.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!trimmed) continue;
    out.push({ role, content: trimmed });
  }
  return out;
}

async function retrieveMatches(message: string) {
  const supabase = getSupabase();
  if (!supabase || !process.env.OPENAI_API_KEY) return [];
  try {
    const queryEmbedding = await embedText(message);
    const { data: matches, error: rpcError } = await supabase.rpc('match_knowledge', {
      query_embedding: queryEmbedding,
      match_count: 5,
    });
    if (rpcError) {
      console.error('RPC match_knowledge:', rpcError);
      return [];
    }
    return (matches || []) as { content: string; source_url: string; source_title: string }[];
  } catch (error) {
    console.error('RAG chat:', error);
    return [];
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = clientIpFromRequest(req);
    const rl = checkRateLimit(`chat:${ip}`, 20, 60_000);
    if (!rl.ok) {
      return NextResponse.json(
        { error: 'Trop de messages. Réessayez dans un instant.' },
        { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } },
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Corps invalide' }, { status: 400 });
    }

    const messageRaw = (body as { message?: unknown }).message;
    if (typeof messageRaw !== 'string') {
      return NextResponse.json({ error: 'Message requis' }, { status: 400 });
    }
    const message = messageRaw.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!message) {
      return NextResponse.json({ error: 'Message requis' }, { status: 400 });
    }

    const prevMessages = sanitizeHistory((body as { messages?: unknown }).messages);
    const openai = getOpenAI();

    if (!openai) {
      return NextResponse.json({
        message: buildAssistantFallbackAnswer(message),
      });
    }

    const matches = await retrieveMatches(message);
    const context = buildContext(matches);
    const contextBlock = context
      ? `\n\nCONTEXTE DU SITE (utilise-le pour répondre, sans contredire les faits officiels) :\n${context}`
      : '';

    const chatMessages: { role: 'user' | 'assistant' | 'system'; content: string }[] = [
      { role: 'system', content: assistantSystemPrompt() + contextBlock },
      ...prevMessages,
      { role: 'user', content: message },
    ];

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: chatMessages,
      temperature: 0.3,
      max_tokens: 700,
    });

    const assistantMessage =
      completion.choices[0]?.message?.content?.trim() || buildAssistantFallbackAnswer(message);

    const sources = matches.slice(0, 3).map((m) => ({ url: m.source_url, title: m.source_title }));

    return NextResponse.json({
      message: assistantMessage,
      sources: sources.length ? sources : undefined,
    });
  } catch (e) {
    console.error('Chat API:', e);
    return NextResponse.json({
      message: buildAssistantFallbackAnswer(''),
    });
  }
}
