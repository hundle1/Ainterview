'use client';

import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { getBehaviorColor } from '@/lib/recruitment-utils';

interface BehaviorMetricsProps {
  behaviors: {
    confidence: number;
    clarity: number;
    eyeContact: number;
  };
}

export function BehaviorMetrics({ behaviors }: BehaviorMetricsProps) {
  const metrics = [
    {
      label: 'Confidence',
      value: behaviors.confidence,
      icon: '💪',
    },
    {
      label: 'Clarity',
      value: behaviors.clarity,
      icon: '🎯',
    },
    {
      label: 'Eye Contact',
      value: behaviors.eyeContact,
      icon: '👁️',
    },
  ];

  return (
    <Card className="p-6 sticky top-6 border-slate-200 dark:border-slate-700">
      <h3 className="text-xl font-semibold mb-6 text-slate-900 dark:text-slate-100">
        Real-time Analysis
      </h3>

      <div className="space-y-6">
        {metrics.map((metric, idx) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{metric.icon}</span>
                  <label className="font-medium text-slate-700 dark:text-slate-300">
                    {metric.label}
                  </label>
                </div>
                <span className={`text-2xl font-bold ${getBehaviorColor(metric.value)}`}>
                  {metric.value}%
                </span>
              </div>

              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.value}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
        <div className="text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
            Overall Performance
          </p>
          <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
            {Math.round(
              (behaviors.confidence + behaviors.clarity + behaviors.eyeContact) / 3
            )}%
          </p>
        </div>
      </div>
    </Card>
  );
}
