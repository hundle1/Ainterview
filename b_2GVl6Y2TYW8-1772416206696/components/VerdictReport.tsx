'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useRecruitment } from '@/context/RecruitmentContext';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, XCircle, ArrowRight } from 'lucide-react';
import { generateVerdictSummary, calculateSkillMatch } from '@/lib/recruitment-utils';
import { ScoreRadial } from './ScoreRadial';
import { VerdictLoadingAnimation } from './VerdictLoadingAnimation';

export function VerdictReport() {
  const { cvData, interviewData, setVerdictData, setPhase, verdictData } = useRecruitment();
  const [isGenerating, setIsGenerating] = useState(true);
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    generateReport();
  }, []);

  const generateReport = async () => {
    setIsGenerating(true);
    setCurrentStage(0);
    
    // Stage 1: Analyzing CV (2 seconds)
    await new Promise(resolve => setTimeout(resolve, 2000));
    setCurrentStage(1);
    
    // Stage 2: Evaluating Interview (2 seconds)
    await new Promise(resolve => setTimeout(resolve, 2000));
    setCurrentStage(2);
    
    // Stage 3: Comparing Skills (2 seconds)
    await new Promise(resolve => setTimeout(resolve, 2000));
    setCurrentStage(3);

    const avgBehavior =
      (interviewData.behaviors.confidence +
        interviewData.behaviors.clarity +
        interviewData.behaviors.eyeContact) /
      3;

    // Calculate skill match between candidate skills and job requirements
    const matchedSkills = cvData.skills.filter(skill =>
      cvData.jobRequirements.some(req => req.name === skill.name)
    );
    const skillMatchScore = matchedSkills.length > 0
      ? Math.round((matchedSkills.length / cvData.jobRequirements.length) * 100)
      : 70;

    const overallScore = Math.round(
      avgBehavior * 0.5 +
        skillMatchScore * 0.3 +
        (cvData.totalExperience > 0 ? 85 : 70) * 0.2
    );

    const { recommendation, reasoning } = generateVerdictSummary(overallScore);

    // Identify skill gaps
    const skillGaps = cvData.jobRequirements.filter(
      req => !cvData.skills.some(skill => skill.name === req.name)
    );

    setVerdictData({
      overallScore,
      recommendation,
      summary: reasoning,
      nextSteps:
        recommendation === 'hire'
          ? [
              'Schedule onboarding with team',
              'Prepare contract and offer letter',
              `${cvData.name} to start role`
            ]
          : recommendation === 'follow-up'
            ? [
                'Schedule technical assessment',
                `Review ${skillGaps.length > 0 ? skillGaps.map(s => s.name).join(', ') : 'core competencies'}`,
                'Arrange follow-up interview'
              ]
            : [
                'Document interview feedback',
                'Update candidate status in ATS',
                'Review for future opportunities'
              ],
      cvVsInterviewAnalysis: {
        claimsVerified: matchedSkills.map(s => s.name),
        discrepancies: skillGaps.map(s => s.name),
        strengths: [
          `${cvData.totalExperience} years of relevant experience`,
          'Clear communication during interview',
          'Strong technical foundation'
        ],
        concerns: skillGaps.length > 0 ? [`Lacks ${skillGaps[0]?.name || 'required expertise'}`] : [],
      },
    });

    setIsGenerating(false);
  };

  const getRecommendationIcon = () => {
    switch (verdictData.recommendation) {
      case 'hire':
        return <CheckCircle className="w-12 h-12 text-green-500" />;
      case 'follow-up':
        return <AlertCircle className="w-12 h-12 text-yellow-500" />;
      case 'reject':
        return <XCircle className="w-12 h-12 text-red-500" />;
    }
  };

  const getRecommendationColor = () => {
    switch (verdictData.recommendation) {
      case 'hire':
        return 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800';
      case 'follow-up':
        return 'bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800';
      case 'reject':
        return 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800';
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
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
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
          Interview Verdict
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          AI-powered assessment complete
        </p>
      </div>

      {isGenerating ? (
        <VerdictLoadingAnimation currentStage={currentStage} />
      ) : (
        <>
          {/* Verdict Card */}
          <motion.div variants={item}>
            <Card className={`p-8 border-2 ${getRecommendationColor()}`}>
              <div className="flex items-center gap-6 mb-6">
                {getRecommendationIcon()}
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 capitalize">
                    {verdictData.recommendation}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400">
                    {verdictData.recommendation === 'hire'
                      ? 'Excellent candidate - Ready to move forward'
                      : verdictData.recommendation === 'follow-up'
                        ? 'Promising potential - Needs further evaluation'
                        : 'Not a match at this time'}
                  </p>
                </div>
              </div>
              <div className="border-t border-current border-opacity-20 pt-4">
                <p className="text-slate-700 dark:text-slate-300">{verdictData.summary}</p>
              </div>
            </Card>
          </motion.div>

          {/* Score Display */}
          <motion.div variants={item}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScoreRadial score={verdictData.overallScore} />

              <Card className="p-6 border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-semibold mb-4 text-slate-900 dark:text-slate-100">
                  Performance Breakdown
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-400">
                      Technical Skills
                    </span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">75%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-400">Communication</span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">82%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-400">
                      CV Alignment
                    </span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">70%</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-slate-200 dark:border-slate-700">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      Overall
                    </span>
                    <span className="font-bold text-lg text-indigo-600 dark:text-indigo-400">
                      {verdictData.overallScore}%
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>

          {/* CV vs Interview Analysis */}
          <motion.div variants={item}>
            <Card className="p-6 border-slate-200 dark:border-slate-700">
              <h3 className="text-xl font-semibold mb-4 text-slate-900 dark:text-slate-100">
                CV vs Interview Analysis
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-3">
                    ✓ Claims Verified
                  </h4>
                  <div className="space-y-2">
                    {verdictData.cvVsInterviewAnalysis.claimsVerified.map((claim, idx) => (
                      <Badge
                        key={idx}
                        variant="outline"
                        className="bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800"
                      >
                        {claim}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-3">
                    ⚠ Concerns
                  </h4>
                  <div className="space-y-2">
                    {verdictData.cvVsInterviewAnalysis.concerns.length > 0 ? (
                      verdictData.cvVsInterviewAnalysis.concerns.map((concern, idx) => (
                        <Badge
                          key={idx}
                          variant="outline"
                          className="bg-orange-50 dark:bg-orange-950 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800"
                        >
                          {concern}
                        </Badge>
                      ))
                    ) : (
                      <Badge
                        variant="outline"
                        className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      >
                        No concerns noted
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Next Steps */}
          <motion.div variants={item}>
            <Card className="p-6 border-slate-200 dark:border-slate-700">
              <h3 className="text-xl font-semibold mb-4 text-slate-900 dark:text-slate-100">
                Recommended Next Steps
              </h3>
              <div className="space-y-3">
                {verdictData.nextSteps.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
                      <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                        {idx + 1}
                      </span>
                    </div>
                    <span className="text-slate-700 dark:text-slate-300">{step}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Action Buttons */}
          <motion.div variants={item} className="flex gap-4">
            <Button
              onClick={() => {
                const element = document.createElement('a');
                element.href = '#';
                element.download = 'interview-report.pdf';
                element.click();
              }}
              variant="outline"
              className="flex-1 border-slate-300 dark:border-slate-600"
            >
              Download Report
            </Button>
            <Button
              onClick={() => {
                // Reset for next candidate
              }}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              Next Candidate <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </>
      )}
    </motion.div>
  );
}
