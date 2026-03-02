'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Phase = 'upload' | 'interview' | 'verdict';

export interface CVData {
  fileName?: string;
  fileContent?: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  totalExperience: number;
  skills: Array<{ name: string; level: number }>;
  jobRequirements: Array<{ name: string; level: number }>;
  workHistory: Array<{
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
    tags: string[];
  }>;
  githubUrl?: string;
  topLanguages?: Array<{ name: string; percentage: number }>;
  summary?: string;
}

export interface InterviewData {
  transcript: Array<{ role: 'user' | 'assistant'; content: string }>;
  behaviors: {
    confidence: number;
    clarity: number;
    eyeContact: number;
  };
  starAnswers: Array<{
    question: string;
    answer: string;
    score: number;
  }>;
  videoStream?: MediaStream;
}

export interface VerdictData {
  overallScore: number;
  recommendation: 'hire' | 'follow-up' | 'reject';
  summary: string;
  nextSteps: string[];
  cvVsInterviewAnalysis: {
    claimsVerified: string[];
    discrepancies: string[];
    strengths: string[];
    concerns: string[];
  };
}

interface RecruitmentContextType {
  currentPhase: Phase;
  setPhase: (phase: Phase) => void;
  cvData: CVData;
  setCVData: (data: Partial<CVData>) => void;
  interviewData: InterviewData;
  setInterviewData: (data: Partial<InterviewData>) => void;
  verdictData: VerdictData;
  setVerdictData: (data: Partial<VerdictData>) => void;
  resetAll: () => void;
}

const RecruitmentContext = createContext<RecruitmentContextType | undefined>(undefined);

export function RecruitmentProvider({ children }: { children: ReactNode }) {
  const [currentPhase, setPhase] = useState<Phase>('upload');
  const [cvData, setCVDataState] = useState<CVData>({
    name: '',
    email: '',
    phone: '',
    position: '',
    totalExperience: 0,
    skills: [],
    jobRequirements: [],
    workHistory: [],
  });
  const [interviewData, setInterviewDataState] = useState<InterviewData>({
    transcript: [],
    behaviors: {
      confidence: 0,
      clarity: 0,
      eyeContact: 0,
    },
    starAnswers: [],
  });
  const [verdictData, setVerdictDataState] = useState<VerdictData>({
    overallScore: 0,
    recommendation: 'follow-up',
    summary: '',
    nextSteps: [],
    cvVsInterviewAnalysis: {
      claimsVerified: [],
      discrepancies: [],
      strengths: [],
      concerns: [],
    },
  });

  const setCVData = (data: Partial<CVData>) => {
    setCVDataState(prev => ({ ...prev, ...data }));
  };

  const setInterviewData = (data: Partial<InterviewData>) => {
    setInterviewDataState(prev => ({ ...prev, ...data }));
  };

  const setVerdictData = (data: Partial<VerdictData>) => {
    setVerdictDataState(prev => ({ ...prev, ...data }));
  };

  const resetAll = () => {
    setPhase('upload');
    setCVDataState({
      name: '',
      email: '',
      phone: '',
      position: '',
      totalExperience: 0,
      skills: [],
      jobRequirements: [],
      workHistory: [],
    });
    setInterviewDataState({
      transcript: [],
      behaviors: { confidence: 0, clarity: 0, eyeContact: 0 },
      starAnswers: [],
    });
    setVerdictDataState({
      overallScore: 0,
      recommendation: 'follow-up',
      summary: '',
      nextSteps: [],
      cvVsInterviewAnalysis: {
        claimsVerified: [],
        discrepancies: [],
        strengths: [],
        concerns: [],
      },
    });
  };

  return (
    <RecruitmentContext.Provider
      value={{
        currentPhase,
        setPhase,
        cvData,
        setCVData,
        interviewData,
        setInterviewData,
        verdictData,
        setVerdictData,
        resetAll,
      }}
    >
      {children}
    </RecruitmentContext.Provider>
  );
}

export function useRecruitment() {
  const context = useContext(RecruitmentContext);
  if (!context) {
    throw new Error('useRecruitment must be used within RecruitmentProvider');
  }
  return context;
}
