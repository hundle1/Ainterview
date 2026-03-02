'use client';

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Card } from '@/components/ui/card';

interface SkillRadarProps {
  candidateSkills: Array<{ name: string; level: number }>;
  jobRequirements: Array<{ name: string; level: number }>;
}

export function SkillRadar({ candidateSkills, jobRequirements }: SkillRadarProps) {
  if (candidateSkills.length === 0) {
    return (
      <Card className="p-6 flex items-center justify-center min-h-80 border-slate-200 dark:border-slate-700">
        <p className="text-slate-600 dark:text-slate-400">
          No skill data available
        </p>
      </Card>
    );
  }

  // Merge and compare skills
  const skillMap = new Map<string, { candidate: number; required: number }>();
  
  candidateSkills.slice(0, 8).forEach(skill => {
    skillMap.set(skill.name, { candidate: skill.level, required: 0 });
  });

  jobRequirements.forEach(req => {
    const existing = skillMap.get(req.name) || { candidate: 0, required: 0 };
    skillMap.set(req.name, { ...existing, required: req.level });
  });

  const data = Array.from(skillMap.entries()).map(([name, levels]) => ({
    name,
    candidate: levels.candidate,
    required: levels.required,
  }));

  return (
    <div className="space-y-6">
      <Card className="p-6 border-slate-200 dark:border-slate-700">
        <h3 className="text-xl font-semibold mb-4 text-slate-900 dark:text-slate-100">
          Skills Comparison: Candidate vs Job Requirements
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={data}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
            <Radar
              name="Candidate Level"
              dataKey="candidate"
              stroke="#6366f1"
              fill="#6366f1"
              fillOpacity={0.5}
            />
            <Radar
              name="Required Level"
              dataKey="required"
              stroke="#ec4899"
              fill="#ec4899"
              fillOpacity={0.3}
            />
          </RadarChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-indigo-500" />
            <span className="text-sm text-slate-600 dark:text-slate-400">Candidate Level</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-pink-500" />
            <span className="text-sm text-slate-600 dark:text-slate-400">Required Level</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
