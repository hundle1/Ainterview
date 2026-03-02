export interface CandidateData {
  name: string;
  email: string;
  phone: string;
  position: string;
  totalExperience: number;
  skills: {
    name: string;
    level: number; // 0-100
  }[];
  jobRequirements: {
    name: string;
    level: number; // 0-100
  }[];
  workHistory: {
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
    tags: string[];
  }[];
  githubUrl?: string;
  topLanguages?: {
    name: string;
    percentage: number;
  }[];
}

export const realCandidateData: CandidateData = {
  name: "Alex Johnson",
  email: "alex.johnson@email.com",
  phone: "+1 (555) 123-4567",
  position: "Full Stack Developer",
  totalExperience: 6,
  skills: [
    { name: "React", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "TypeScript", level: 88 },
    { name: "Node.js", level: 82 },
    { name: "TailwindCSS", level: 92 },
    { name: "PostgreSQL", level: 78 },
    { name: "Docker", level: 75 },
    { name: "AWS", level: 70 },
  ],
  jobRequirements: [
    { name: "React", level: 85 },
    { name: "Next.js", level: 80 },
    { name: "TypeScript", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "TailwindCSS", level: 75 },
    { name: "PostgreSQL", level: 85 },
    { name: "Docker", level: 80 },
    { name: "AWS", level: 75 },
  ],
  workHistory: [
    {
      company: "Tech Innovations Inc",
      position: "Senior Frontend Developer",
      startDate: "Jan 2022",
      endDate: "Present",
      description:
        "Led frontend architecture and mentored junior developers on React best practices",
      tags: ["Leadership", "High Impact"],
    },
    {
      company: "Digital Solutions Ltd",
      position: "Full Stack Developer",
      startDate: "Jun 2019",
      endDate: "Dec 2021",
      description:
        "Developed and maintained full-stack applications using Next.js and Node.js",
      tags: ["Fast-track", "Stable"],
    },
    {
      company: "WebDev Startup",
      position: "Junior Frontend Developer",
      startDate: "Mar 2018",
      endDate: "May 2019",
      description: "Built responsive web applications with React and Redux",
      tags: ["Learning", "Growth"],
    },
  ],
  githubUrl: "https://github.com/alexjohnson",
  topLanguages: [
    { name: "TypeScript", percentage: 45 },
    { name: "JavaScript", percentage: 35 },
    { name: "CSS", percentage: 15 },
    { name: "SQL", percentage: 5 },
  ],
};
