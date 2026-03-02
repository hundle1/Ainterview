'use client';

import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface InterviewTranscriptProps {
  transcript: Message[];
}

export function InterviewTranscript({ transcript }: InterviewTranscriptProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcript]);

  return (
    <Card className="border-slate-200 dark:border-slate-700 p-4 h-80 overflow-y-auto bg-slate-50 dark:bg-slate-900">
      <div className="space-y-4">
        {transcript.length === 0 ? (
          <div className="h-full flex items-center justify-center text-center">
            <p className="text-slate-500 dark:text-slate-400">
              Waiting for interview to begin...
            </p>
          </div>
        ) : (
          <>
            {transcript.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.role === 'user'
                      ? 'bg-indigo-600 text-white rounded-br-none'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-100 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                </div>
              </motion.div>
            ))}
            <div ref={endRef} />
          </>
        )}
      </div>
    </Card>
  );
}
