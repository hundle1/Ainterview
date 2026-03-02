# AI Recruit Platform - Implementation Guide

## Project Overview
This is a complete AI-powered recruitment platform with three main phases:

### Phase 1: CV Upload & Analysis
- Users upload PDF resumes
- System parses CV automatically using pdf-parse library
- Extracts: name, email, phone, position, experience, skills, work history
- Displays comprehensive CV analysis with skill radar chart and career timeline

### Phase 2: Live Interview
- Real-time interview with AI-powered questions
- Two input methods:
  - Voice Recording: Microphone access with auto-transcription
  - Text Input: Manual answer typing
- Real-time behavior analysis (confidence, clarity, eye contact)
- Interview transcript displayed live

### Phase 3: Verdict Report
- Animated loading animation showing analysis stages
- 4 analysis stages: CV Analysis → Interview Evaluation → Skill Comparison → Report Generation
- Final hiring recommendation (Hire/Follow-up/Reject)
- Detailed skill comparison and next steps

## Technology Stack

### Frontend
- Next.js 16 (React 19.2)
- TypeScript
- Tailwind CSS v4
- Framer Motion (animations)
- ShadcnUI (components)
- Recharts (skill visualization)

### Backend
- Next.js API Routes
- Node.js
- pdf-parse (PDF extraction)
- Gemini 1.5 Flash API (AI interviewer)

### Libraries
- `pdfjs-dist`: ^4.0.0
- `pdf-parse`: ^1.1.1
- `framer-motion`: ^11.0.0
- `ai`: ^6.0.0
- `@ai-sdk/google`: ^1.0.0

## API Routes

### POST /api/parse-cv
Parses uploaded PDF files and extracts candidate information.

**Request:**
```
FormData with 'file' field containing PDF
```

**Response:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1 (555) 123-4567",
  "position": "Senior Developer",
  "totalExperience": 6,
  "skills": [
    { "name": "JavaScript", "level": 90 },
    { "name": "React", "level": 85 }
  ],
  "jobRequirements": [...],
  "workHistory": [
    {
      "company": "Tech Corp",
      "position": "Full Stack Engineer",
      "startDate": "2022",
      "endDate": "Present",
      "description": "...",
      "tags": ["React", "Node.js"]
    }
  ],
  "topLanguages": [...]
}
```

### POST /api/transcribe
Transcribes audio files to text.

**Request:**
```
FormData with 'audio' field containing audio file
```

**Response:**
```json
{
  "transcription": "Candidate's spoken answer",
  "confidence": 0.92
}
```

### POST /api/interview
Generates AI responses for interview questions.

**Request:**
```json
{
  "userMessage": "Candidate's answer",
  "conversationHistory": [...],
  "cvData": "CV summary"
}
```

**Response:**
```json
{
  "message": "AI's follow-up question",
  "timestamp": "2024-03-01T..."
}
```

## Component Architecture

### Page Components
- `CVUpload.tsx` - PDF upload with drag-drop
- `LiveInterview.tsx` - Interview interface with webcam + voice/text input
- `VerdictReport.tsx` - Results with animated loading

### Supporting Components
- `VoiceRecorder.tsx` - Voice recording and transcription UI
- `VerdictLoadingAnimation.tsx` - 4-stage analysis animation
- `WebcamFeed.tsx` - Webcam display
- `InterviewTranscript.tsx` - Chat-style transcript
- `BehaviorMetrics.tsx` - Real-time metrics display
- `CVAnalysis.tsx` - CV details and summary
- `SkillRadar.tsx` - Skill comparison radar chart
- `CareerTimeline.tsx` - Work history timeline
- `GlassCard.tsx` - Glassmorphism styled card
- `ScoreRadial.tsx` - Circular score visualization

### Utilities
- `voice-recorder.ts` - VoiceRecorder class + transcribeAudio function
- `interview-service.ts` - AI interview question generation
- `recruitment-utils.ts` - Parsing and scoring utilities

### Context
- `RecruitmentContext.tsx` - Global state management for all phases

## Data Flow

```
PDF Upload 
  ↓
/api/parse-cv (extracts candidate info)
  ↓
Phase 1: Display CV Analysis (skills, experience, timeline)
  ↓
Start Interview Button
  ↓
Phase 2: Live Interview
  - AI generates question based on CV
  - User records voice OR types answer
  - Voice recorder → /api/transcribe (if voice)
  - Answer sent to /api/interview for AI response
  - Behavior metrics updated
  ↓
Finish Interview Button
  ↓
Phase 3: Verdict with Loading Animation
  - 4 stages progress (CV Analysis → Interview → Skills → Report)
  - Calculates: overall score, recommendation, skill gaps
  - Shows hire/follow-up/reject decision
  - Lists next steps for recruiter
```

## Environment Variables

```
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key
```

## Features Implemented

### CV Upload & Parsing
- Drag-drop and click-to-browse PDF upload
- Smart CV parsing extracting:
  - Personal info (name, email, phone)
  - Professional position
  - Years of experience
  - Technical skills with proficiency levels
  - Work history with descriptions
  - Programming languages

### Voice Recording
- Microphone access with getUserMedia API
- Real-time recording indicator
- Audio blob processing
- Auto-transcription via Gemini API
- Fallback transcriptions for demo

### AI Interview
- Context-aware questions based on CV
- Gemini 1.5 Flash for intelligent responses
- Falls back to mock responses if API unavailable
- Maintains conversation history

### Verdict Report
- Multi-stage loading animation
- Skill matching analysis (CV vs job requirements)
- Behavior scoring from interview
- Experience-weighted final score
- Smart recommendation logic
- Actionable next steps for recruiters

### UI/UX
- Glassmorphism design (Indigo + Slate colors)
- Smooth animations (Framer Motion)
- Progress indicators
- Error handling and user feedback
- Dark mode support
- Mobile responsive

## How to Use

1. **Start**: User arrives at upload page
2. **Upload**: Drag-drop or click to upload PDF resume
3. **Review**: System shows parsed CV data with visualizations
4. **Interview**: AI asks personalized questions
   - Click "Record" to use microphone
   - Or type answer manually
5. **Submit**: Click "Stop & Transcribe" or "Send"
6. **Results**: View animated verdict report with hiring recommendation

## Customization Points

### Skills Detection
Edit `COMMON_SKILLS` array in `/api/parse-cv/route.ts`

### Interview Questions
Modify `generateInitialQuestion()` in `lib/interview-service.ts`

### Scoring Algorithm
Update calculation in `VerdictReport.tsx` generateReport()

### Behavior Metrics
Adjust behavior analysis ranges in `LiveInterview.tsx`

### Loading Stages
Edit `ANALYSIS_STAGES` in `VerdictLoadingAnimation.tsx`

## Known Limitations

1. Voice transcription uses mock data (comment indicates real Google Cloud Speech-to-Text needed)
2. Behavior metrics (eye contact) are simulated
3. PDF parsing is pattern-based (works best with standard formats)
4. Video stream is displayed but not analyzed in real-time

## Future Enhancements

1. Real speech-to-text with Google Cloud Speech API
2. Real facial recognition for behavior analysis
3. Background screening integration
4. Candidate database storage
5. Interview recording and playback
6. Reference checking automation
7. Email notification system
8. Multi-language support
9. Skill assessment tests
10. Salary analysis and recommendations
