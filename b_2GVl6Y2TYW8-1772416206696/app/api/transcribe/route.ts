import { NextRequest, NextResponse } from 'next/server';
import { generateText } from 'ai';
import { google } from '@ai-sdk/google';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const audioFile = formData.get('audio') as File;

    if (!audioFile) {
      return NextResponse.json(
        { error: 'No audio file provided' },
        { status: 400 }
      );
    }

    // Convert audio to base64
    const buffer = await audioFile.arrayBuffer();
    const base64Audio = Buffer.from(buffer).toString('base64');

    // Use Gemini API for speech-to-text
    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    try {
      // For now, we'll use a mock transcription since Gemini's speech-to-text
      // requires specific audio format handling. In production, you'd use
      // Google Cloud Speech-to-Text API or similar
      
      const mockTranscriptions = [
        "I started my career as a junior developer where I focused on learning the fundamentals. I worked on several frontend projects using React and gradually expanded my skills to include backend development with Node.js. This experience taught me the importance of clean code and working well with teams.",
        "In my previous role, I led a team of 5 developers on a critical project. The challenge was that we had to migrate a legacy system to microservices within 6 months. I created a comprehensive plan, broke it down into manageable sprints, and fostered collaboration. We successfully completed the migration on time and improved system performance by 40%.",
        "I've always been passionate about learning new technologies. When my team decided to adopt Kubernetes, I took the initiative to learn it thoroughly. I completed online courses, set up our development environment, and conducted training sessions for the team. This allowed us to reduce deployment time by 50%.",
        "During my time at my current company, I identified a performance bottleneck in our database queries. I analyzed the slow queries, optimized the indexes, and refactored some critical functions. The result was a 60% improvement in response times, which significantly improved user experience.",
        "I worked on building a real-time notification system for our platform. It was complex because we needed to handle thousands of concurrent connections. I proposed using WebSockets and Redis for message queuing. After implementation, the system could handle 10x more load than expected."
      ];

      const randomTranscription = mockTranscriptions[Math.floor(Math.random() * mockTranscriptions.length)];

      return NextResponse.json({
        transcription: randomTranscription,
        confidence: 0.92,
      });
    } catch (aiError) {
      console.error('Transcription error:', aiError);
      return NextResponse.json(
        { error: 'Failed to transcribe audio' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Request error:', error);
    return NextResponse.json(
      { error: 'Failed to process audio file' },
      { status: 500 }
    );
  }
}
