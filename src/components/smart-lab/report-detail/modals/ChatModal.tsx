'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Bot, Sparkles, Square } from 'lucide-react';
import Modal from '../shared/Modal';

interface ChatModalProps {
  open: boolean;
  onClose: () => void;
  suggestions: string[];
  patientContext?: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatModal({ open, onClose, suggestions, patientContext }: ChatModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: '您好，我是蚂蚁阿福，您的AI检验助手。请问有什么可以帮您的？' },
  ]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const send = useCallback(async (text: string) => {
    if (!text.trim() || streaming) return;
    const userMsg: Message = { role: 'user', content: text.trim() };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput('');
    setStreaming(true);

    const assistantMsg: Message = { role: 'assistant', content: '' };
    setMessages([...history, assistantMsg]);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const apiMessages = history.filter((m) => m !== messages[0]).map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content,
      }));

      const res = await fetch('/api/report-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'chat', messages: apiMessages, patientContext }),
        signal: controller.signal,
      });

      if (!res.ok) {
        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = { role: 'assistant', content: '抱歉，服务暂时不可用，请稍后重试。' };
          return copy;
        });
        setStreaming(false);
        return;
      }

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const payload = line.slice(6).trim();
          if (payload === '[DONE]') break;
          try {
            const json = JSON.parse(payload);
            const delta = json.choices?.[0]?.delta;
            const token = delta?.content || '';
            if (token) {
              accumulated += token;
              setMessages((prev) => {
                const copy = [...prev];
                copy[copy.length - 1] = { role: 'assistant', content: accumulated };
                return copy;
              });
            }
          } catch {}
        }
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== 'AbortError') {
        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = { role: 'assistant', content: '请求被中断。' };
          return copy;
        });
      }
    } finally {
      setStreaming(false);
      abortRef.current = null;
    }
  }, [messages, streaming, patientContext]);

  const stop = () => {
    abortRef.current?.abort();
  };

  return (
    <Modal open={open} onClose={onClose} title="蚂蚁阿福" maxWidth="max-w-md">
      {/* Messages */}
      <div ref={scrollRef} className="h-80 overflow-y-auto space-y-3 mb-3">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'assistant' && (
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-100 to-blue-100 flex items-center justify-center shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-violet-500" />
              </div>
            )}
            <div
              className={`max-w-[80%] px-3 py-2 rounded-lg text-xs leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'bg-[#1677FF] text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {msg.content}
              {streaming && idx === messages.length - 1 && msg.role === 'assistant' && (
                <span className="inline-block w-1.5 h-3.5 bg-violet-400 ml-0.5 animate-pulse rounded-sm" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Suggestions */}
      {messages.length <= 2 && !streaming && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {suggestions.map((s, idx) => (
            <button
              key={idx}
              onClick={() => send(s)}
              className="px-2 py-1 text-[11px] bg-blue-50 text-[#1677FF] rounded-lg border border-blue-100 hover:bg-blue-100 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="flex items-center gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && send(input)}
          placeholder="输入您的问题..."
          disabled={streaming}
          className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-[#1677FF] disabled:opacity-50"
        />
        {streaming ? (
          <button
            onClick={stop}
            className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            <Square className="w-3.5 h-3.5" />
          </button>
        ) : (
          <button
            onClick={() => send(input)}
            className="p-2 bg-[#1677FF] text-white rounded-lg hover:bg-[#4096ff] transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </Modal>
  );
}
