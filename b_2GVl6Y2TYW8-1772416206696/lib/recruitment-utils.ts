export function calculateSkillMatch(cvSkills: string[], interviewSkills: string[]): number {
  if (cvSkills.length === 0) return 0;
  const matches = cvSkills.filter(skill =>
    interviewSkills.some(int => int.toLowerCase().includes(skill.toLowerCase()))
  ).length;
  return Math.round((matches / cvSkills.length) * 100);
}

export function generateMockGitHubStats() {
  return {
    contributions: Math.floor(Math.random() * 1000) + 100,
    languages: ['JavaScript', 'TypeScript', 'Python', 'React', 'Node.js'],
    topRepos: [
      { name: 'ai-project', stars: Math.floor(Math.random() * 500) + 50 },
      { name: 'web-app', stars: Math.floor(Math.random() * 500) + 50 },
      { name: 'utils-lib', stars: Math.floor(Math.random() * 500) + 50 },
    ],
  };
}

export function extractSkillsFromCV(content: string): string[] {
  const skillKeywords = [
    'javascript', 'typescript', 'python', 'java', 'c++', 'react', 'vue', 'angular',
    'node', 'django', 'flask', 'sql', 'mongodb', 'postgresql', 'aws', 'gcp',
    'docker', 'kubernetes', 'git', 'agile', 'scrum', 'leadership', 'communication',
    'problem-solving', 'critical-thinking', 'project-management', 'ux', 'ui',
    'machine-learning', 'ai', 'data-science', 'analytics', 'devops'
  ];

  const lowerContent = content.toLowerCase();
  const foundSkills = new Set<string>();

  skillKeywords.forEach(skill => {
    if (lowerContent.includes(skill)) {
      foundSkills.add(skill);
    }
  });

  return Array.from(foundSkills);
}

export function parseYearsOfExperience(content: string): number {
  const yearsMatch = content.match(/(\d+)\+?\s*years?/i);
  return yearsMatch ? parseInt(yearsMatch[1], 10) : 0;
}

export function generateVerdictSummary(score: number): {
  recommendation: 'hire' | 'follow-up' | 'reject';
  reasoning: string;
} {
  if (score >= 75) {
    return {
      recommendation: 'hire',
      reasoning: 'Exceptional candidate with strong technical skills, clear communication, and excellent cultural fit.',
    };
  } else if (score >= 60) {
    return {
      recommendation: 'follow-up',
      reasoning: 'Promising candidate with good fundamentals. Recommend a second round or practical assessment.',
    };
  } else {
    return {
      recommendation: 'reject',
      reasoning: 'Notable gaps between CV claims and interview performance. Consider for future opportunities.',
    };
  }
}

export const STAR_QUESTIONS = [
  "Tell me about a time when you had to overcome a significant technical challenge. What was the situation, and how did you approach it?",
  "Describe a project where you led a team. What was the task, and what actions did you take to achieve success?",
  "Can you share an example of when you had to work with a difficult team member? How did you handle it?",
  "Tell me about a time when you failed. What was the result, and what did you learn from it?",
  "Describe a situation where you had to learn a new technology quickly. What steps did you take?",
];

export function getBehaviorColor(value: number): string {
  if (value >= 80) return 'text-green-500';
  if (value >= 60) return 'text-yellow-500';
  return 'text-red-500';
}

export function formatTimestamp(): string {
  return new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}
