'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

interface TimelineEvent {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  tags: string[];
}

interface CareerTimelineProps {
  workHistory: TimelineEvent[];
}

export function CareerTimeline({ workHistory }: CareerTimelineProps) {
  if (!workHistory || workHistory.length === 0) {
    return (
      <Card className="p-6 border-slate-200 dark:border-slate-700">
        <p className="text-slate-600 dark:text-slate-400">
          No work history available
        </p>
      </Card>
    );
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <Card className="p-6 border-slate-200 dark:border-slate-700">
      <h3 className="text-xl font-semibold mb-6 text-slate-900 dark:text-slate-100">
        Career Timeline
      </h3>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-8"
      >
        {workHistory.map((job, idx) => (
          <motion.div key={idx} variants={item} className="relative pl-8">
            {/* Timeline dot */}
            <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-indigo-600 dark:bg-indigo-400 border-4 border-white dark:border-slate-900" />

            {/* Timeline line */}
            {idx !== workHistory.length - 1 && (
              <div className="absolute left-[7px] top-6 w-0.5 h-32 bg-slate-300 dark:bg-slate-700" />
            )}

            {/* Content */}
            <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-lg">
                    {job.position}
                  </h4>
                  <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                    {job.company}
                  </p>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  {job.startDate} - {job.endDate}
                </span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                {job.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {job.tags.map(tag => (
                  <Badge
                    key={tag}
                    className="bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Card>
  );
}
