'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { CheckCircle2, BarChart3, FileText, Zap } from 'lucide-react';

interface Stage {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ANALYSIS_STAGES: Stage[] = [
  {
    id: 'cv',
    title: 'Analyzing CV',
    description: 'Extracting skills, experience, and qualifications...',
    icon: <FileText className="w-6 h-6" />,
  },
  {
    id: 'interview',
    title: 'Evaluating Interview',
    description: 'Assessing responses, communication, and technical knowledge...',
    icon: <Zap className="w-6 h-6" />,
  },
  {
    id: 'comparison',
    title: 'Comparing Skills',
    description: 'Matching candidate abilities with job requirements...',
    icon: <BarChart3 className="w-6 h-6" />,
  },
  {
    id: 'report',
    title: 'Generating Report',
    description: 'Creating comprehensive hiring recommendation...',
    icon: <CheckCircle2 className="w-6 h-6" />,
  },
];

interface VerdictLoadingAnimationProps {
  currentStage: number;
}

export function VerdictLoadingAnimation({
  currentStage,
}: VerdictLoadingAnimationProps) {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
          Analyzing Candidate
        </h2>
        <p className="text-slate-600 dark:text-slate-400">
          Our AI is processing the interview and generating insights...
        </p>
      </div>

      <div className="space-y-4">
        {ANALYSIS_STAGES.map((stage, index) => {
          const isActive = index === currentStage;
          const isCompleted = index < currentStage;

          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className={`p-4 transition-all ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950'
                    : isCompleted
                      ? 'border-green-500 bg-green-50 dark:bg-green-950'
                      : 'border-slate-200 dark:border-slate-700 opacity-50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : isCompleted
                          ? 'bg-green-600 text-white'
                          : 'bg-slate-300 dark:bg-slate-600 text-slate-600 dark:text-slate-300'
                    }`}
                    animate={
                      isActive
                        ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }
                        : {}
                    }
                    transition={{
                      duration: 2,
                      repeat: isActive ? Infinity : 0,
                    }}
                  >
                    {stage.icon}
                  </motion.div>

                  <div className="flex-1 pt-1">
                    <h3
                      className={`font-semibold ${
                        isActive || isCompleted
                          ? 'text-slate-900 dark:text-slate-100'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {stage.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {stage.description}
                    </p>
                  </div>

                  {isCompleted && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="flex-shrink-0 text-green-600 dark:text-green-400"
                    >
                      <CheckCircle2 className="w-6 h-6" />
                    </motion.div>
                  )}

                  {isActive && (
                    <motion.div
                      className="flex-shrink-0 w-6 h-6"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    >
                      <div className="w-full h-full border-2 border-indigo-600 dark:border-indigo-400 border-t-transparent rounded-full" />
                    </motion.div>
                  )}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-center justify-center gap-2 pt-4"
      >
        <motion.div
          className="flex gap-1"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-indigo-600 dark:bg-indigo-400 rounded-full"
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 1.5,
                delay: i * 0.2,
                repeat: Infinity,
              }}
            />
          ))}
        </motion.div>
        <span className="text-sm text-slate-600 dark:text-slate-400">
          Processing {Math.round((currentStage / ANALYSIS_STAGES.length) * 100)}%
        </span>
      </motion.div>
    </div>
  );
}
