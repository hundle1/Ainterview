'use client';

import { useRecruitment } from '@/context/RecruitmentContext';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Code2 } from 'lucide-react';

export function CVAnalysis() {
  const { cvData } = useRecruitment();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <motion.div variants={item}>
        <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border-slate-200 dark:border-slate-700 p-6">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            {cvData.name}
          </h2>
          <p className="text-lg text-indigo-600 dark:text-indigo-400 font-semibold mb-4">
            {cvData.position}
          </p>
          <div className="flex flex-col gap-2">
            <p className="text-slate-600 dark:text-slate-400">{cvData.email}</p>
            <p className="text-slate-600 dark:text-slate-400">{cvData.phone}</p>
          </div>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Total Experience
            </h3>
            <Briefcase className="w-6 h-6 text-indigo-500" />
          </div>
          <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">
            {cvData.totalExperience}
            <span className="text-2xl ml-2 text-slate-600 dark:text-slate-400">
              {cvData.totalExperience === 1 ? 'year' : 'years'}
            </span>
          </div>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <Card className="p-6 border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <Code2 className="w-6 h-6 text-indigo-500" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Technical Skills
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {cvData.skills.length > 0 ? (
              cvData.skills.map(skill => (
                <div key={skill.name} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                  <span className="text-slate-700 dark:text-slate-300 font-medium">
                    {skill.name}
                  </span>
                  <div className="w-24 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div
                      className="bg-indigo-500 h-2 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-slate-500 dark:text-slate-400">
                No skills found
              </p>
            )}
          </div>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <Card className="p-6 border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="w-6 h-6 text-indigo-500" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Work History
            </h3>
          </div>
          <div className="space-y-4">
            {cvData.workHistory.length > 0 ? (
              cvData.workHistory.map((job, idx) => (
                <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border-l-4 border-indigo-500">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                        {job.position}
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">
                        {job.company}
                      </p>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap ml-2">
                      {job.startDate} - {job.endDate}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 text-sm mb-2">
                    {job.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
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
              ))
            ) : (
              <p className="text-slate-500 dark:text-slate-400">
                No work history found
              </p>
            )}
          </div>
        </Card>
      </motion.div>

      {cvData.topLanguages && cvData.topLanguages.length > 0 && (
        <motion.div variants={item}>
          <Card className="p-6 border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Top Programming Languages
            </h3>
            <div className="space-y-3">
              {cvData.topLanguages.map(lang => (
                <div key={lang.name} className="flex items-center justify-between">
                  <span className="text-slate-700 dark:text-slate-300 font-medium">
                    {lang.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-indigo-500 h-2 rounded-full"
                        style={{ width: `${lang.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-slate-600 dark:text-slate-400 w-10 text-right">
                      {lang.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
}
