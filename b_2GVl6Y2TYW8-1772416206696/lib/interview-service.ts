import { STAR_QUESTIONS } from '@/lib/recruitment-utils';

export async function getInterviewResponse(
  userMessage: string,
  conversationHistory: Array<{ role: string; content: string }>,
  cvData: string | undefined
): Promise<string> {
  try {
    const response = await fetch('/api/interview', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userMessage,
        conversationHistory,
        cvData,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to get AI response');
    }

    const data = await response.json();
    return data.message;
  } catch (error) {
    console.error('Interview service error:', error);
    return generateMockResponse(userMessage, conversationHistory);
  }
}

export async function generateInitialQuestion(cvSummary?: string, candidateName?: string, topSkills?: Array<{ name: string; level: number }>): Promise<string> {
  const skillName = topSkills?.[0]?.name || 'technologies';
  
  const questions = [
    `Welcome! I'm excited to learn more about your experience. Starting with your recent role at your current company, can you tell me about a challenging project where you applied your ${skillName} expertise? Please use the STAR method - Situation, Task, Action, and Result.`,
    `${candidateName || 'Thank you for being here'}. I see you have strong experience with ${skillName}. Can you walk me through a time when you had to solve a complex problem using this technology? What was the situation, what did you do, and what was the outcome?`,
    `Looking at your background with ${skillName}, describe a time when you had to learn something new or unfamiliar quickly. How did you approach it, and what was the result?`,
    `Can you tell me about your most impactful contribution at your current role? What was the challenge, what actions did you take, and how did it benefit the team?`,
    `I'm curious about your problem-solving approach. Can you describe a situation where your initial approach didn't work, and how you adapted?`,
  ];

  return questions[Math.floor(Math.random() * questions.length)];
}

function generateMockResponse(
  userMessage: string,
  _conversationHistory: Array<{ role: string; content: string }>
): string {
  const responses = [
    "That's a great example. Can you elaborate on the technical challenges you faced?",
    'Interesting approach. How would you handle that situation differently today?',
    "I appreciate the detail. What did you learn from that experience?",
    'That demonstrates good problem-solving skills. Tell me more about your implementation.',
    "Excellent communication. How did your team respond to your approach?",
    'That shows strong initiative. What was the outcome of your efforts?',
    "I see. How did you measure the success of that project?",
    'That aligns well with your CV. Can you share metrics or specific results?',
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}

export interface BehaviorAnalysis {
  confidence: number;
  clarity: number;
  eyeContact: number;
}

export function analyzeBehavior(transcript: string): BehaviorAnalysis {
  // Simulate behavior analysis based on response length and content
  const wordCount = transcript.split(' ').length;
  const confidence = Math.min(100, 50 + Math.floor((wordCount / 30) * 20));
  const clarity = Math.min(100, 60 + Math.random() * 30);
  const eyeContact = Math.min(100, 50 + Math.random() * 40);

  return {
    confidence: Math.round(confidence),
    clarity: Math.round(clarity),
    eyeContact: Math.round(eyeContact),
  };
}

export function assessSTARAnswer(question: string, answer: string): { score: number; feedback: string } {
  const situation = answer.toLowerCase().includes('situation') || answer.toLowerCase().includes('context');
  const task = answer.toLowerCase().includes('task') || answer.toLowerCase().includes('responsibility');
  const action = answer.toLowerCase().includes('action') || answer.toLowerCase().includes('did');
  const result = answer.toLowerCase().includes('result') || answer.toLowerCase().includes('outcome');

  let score = 0;
  const feedback = [];

  if (situation) {
    score += 25;
  } else {
    feedback.push('Consider setting the context better');
  }

  if (task) {
    score += 25;
  } else {
    feedback.push('Clarify your specific responsibilities');
  }

  if (action) {
    score += 25;
  } else {
    feedback.push('Describe your specific actions');
  }

  if (result) {
    score += 25;
  } else {
    feedback.push('Include the outcome or result');
  }

  return {
    score,
    feedback: feedback.length > 0 ? feedback.join('. ') : 'Good STAR response structure',
  };
}
