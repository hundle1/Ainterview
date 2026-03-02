'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

interface ScoreRadialProps {
  score: number;
}

export function ScoreRadial({ score }: ScoreRadialProps) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getScoreColor = (s: number) => {
    if (s >= 80) return '#22c55e'; // green
    if (s >= 60) return '#eab308'; // yellow
    return '#ef4444'; // red
  };

  return (
    <Card className="p-6 flex flex-col items-center justify-center border-slate-200 dark:border-slate-700">
      <div className="relative w-full aspect-square flex items-center justify-center">
        <svg
          width="200"
          height="200"
          viewBox="0 0 200 200"
          className="transform -rotate-90"
        >
          {/* Background circle */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-slate-200 dark:text-slate-700"
          />

          {/* Score circle */}
          <motion.circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={getScoreColor(score)}
            strokeWidth="8"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            strokeLinecap="round"
          />
        </svg>

        {/* Center text */}
        <div className="absolute flex flex-col items-center">
          <motion.span
            className="text-5xl font-bold text-indigo-600 dark:text-indigo-400"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            {score}
          </motion.span>
          <span className="text-sm text-slate-600 dark:text-slate-400">Overall Score</span>
        </div>
      </div>
    </Card>
  );
}
