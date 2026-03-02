import { NextRequest, NextResponse } from 'next/server';
import { generateText } from 'ai';
import { google } from '@ai-sdk/google';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const mockResponses = [
  "That's a solid approach. Can you walk me through how you'd handle edge cases?",
  'I like that you mentioned scalability. What metrics would you use to measure success?',
  "Interesting choice of technology. Why did you pick that over alternatives?",
  'That demonstrates good collaboration skills. How did you resolve the technical disagreement?',
  'Can you provide a specific example of when you had to debug a complex issue?',
  'How would you approach this problem with the constraints you had?',
  'What was the most challenging part of that project?',
  'How did you ensure code quality throughout that process?',
];

export async function POST(request: NextRequest) {
  try {
    const { userMessage, conversationHistory, cvData } = await request.json();

    // Build the system prompt
    const systemPrompt = `You are an expert AI recruiter conducting a technical interview. 
Your role is to:
1. Ask thoughtful, targeted questions based on the candidate's CV and responses
2. Evaluate their technical knowledge, problem-solving approach, and communication
3. Follow the STAR method (Situation, Task, Action, Result) to understand their experiences
4. Be conversational but professional
${cvData ? `\nCandidate CV Summary: ${cvData}` : ''}

Keep responses concise (2-3 sentences max) and ask follow-up questions when needed.`;

    // Format conversation history for the API
    const formattedHistory: Message[] = [
      ...conversationHistory,
      { role: 'user', content: userMessage },
    ];

    // Try to use Gemini API if key is available
    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    
    if (apiKey) {
      try {
        const response = await generateText({
          model: google('gemini-1.5-flash'),
          system: systemPrompt,
          messages: formattedHistory,
          temperature: 0.7,
          maxTokens: 200,
        });

        return NextResponse.json({
          message: response.text,
          timestamp: new Date().toISOString(),
        });
      } catch (aiError) {
        console.error('Gemini API error, falling back to mock:', aiError);
        // Fall back to mock if API fails
        const aiResponse =
          mockResponses[Math.floor(Math.random() * mockResponses.length)];
        return NextResponse.json({
          message: aiResponse,
          timestamp: new Date().toISOString(),
        });
      }
    } else {
      // No API key provided, use mock responses
      const aiResponse =
        mockResponses[Math.floor(Math.random() * mockResponses.length)];
      return NextResponse.json({
        message: aiResponse,
        timestamp: new Date().toISOString(),
      });
    }
  } catch (error) {
    console.error('Interview API error:', error);
    return NextResponse.json(
      { error: 'Failed to process interview response' },
      { status: 500 }
    );
  }
}
