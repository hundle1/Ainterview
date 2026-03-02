'use client';

import { useRecruitment } from '@/context/RecruitmentContext';
import { CVUpload } from '@/components/CVUpload';
import { CVAnalysis } from '@/components/CVAnalysis';
import { SkillRadar } from '@/components/SkillRadar';
import { CareerTimeline } from '@/components/CareerTimeline';
import { LiveInterview } from '@/components/LiveInterview';
import { VerdictReport } from '@/components/VerdictReport';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';

export default function Page() {
  const { currentPhase, setPhase, cvData } = useRecruitment();

  const phases = [
    { id: 'upload', label: 'Upload CV', icon: '📄' },
    { id: 'interview', label: 'Interview', icon: '🎤' },
    { id: 'verdict', label: 'Verdict', icon: '🏆' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-indigo-700 flex items-center justify-center text-white font-bold">
                AI
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  AI Recruit
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Intelligent Interview Platform
                </p>
              </div>
            </div>

            {currentPhase !== 'upload' && (
              <Button
                onClick={() => setPhase('upload')}
                variant="ghost"
                size="sm"
                className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              >
                <Home className="w-4 h-4 mr-2" />
                Start Over
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Progress Indicator */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            {phases.map((phase, idx) => {
              const isActive = currentPhase === phase.id;
              const isCompleted =
                (phase.id === 'upload') ||
                (phase.id === 'interview' && currentPhase !== 'upload') ||
                (phase.id === 'verdict' && currentPhase === 'verdict');

              return (
                <motion.div
                  key={phase.id}
                  className="flex items-center gap-3"
                  whileHover={{ scale: 1.05 }}
                >
                  <button
                    onClick={() => {
                      if (phase.id === 'upload' || (phase.id === 'interview' && cvData.skills.length > 0)) {
                        setPhase(phase.id as any);
                      }
                    }}
                    className={`relative w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-lg'
                        : isCompleted
                          ? 'bg-green-500 text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {isCompleted && phase.id !== currentPhase ? '✓' : phase.icon}
                  </button>

                  <div>
                    <p
                      className={`text-sm font-medium ${
                        isActive
                          ? 'text-indigo-600 dark:text-indigo-400'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {phase.label}
                    </p>
                  </div>

                  {idx < phases.length - 1 && (
                    <ChevronRight className="w-5 h-5 text-slate-300 dark:text-slate-700 mx-2" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          key={currentPhase}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {currentPhase === 'upload' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <CVUpload />
                </div>
                <div className="sticky top-32 h-fit">
                  <CVAnalysis />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                    Skills Comparison
                  </h2>
                  <SkillRadar 
                    candidateSkills={cvData.skills} 
                    jobRequirements={cvData.jobRequirements}
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                    Career Journey
                  </h2>
                  <CareerTimeline workHistory={cvData.workHistory} />
                </div>
              </div>

              {cvData.skills.length > 0 && (
                <div className="mt-8 flex justify-center">
                  <Button
                    onClick={() => setPhase('interview')}
                    size="lg"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white"
                  >
                    Start Interview <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}
            </div>
          )}

          {currentPhase === 'interview' && <LiveInterview />}

          {currentPhase === 'verdict' && <VerdictReport />}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-sm text-slate-600 dark:text-slate-400">
            AI Recruit Platform • Powered by Advanced AI Analysis
          </p>
        </div>
      </footer>
    </div>
  );
}
