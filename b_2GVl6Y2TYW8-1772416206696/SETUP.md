# AI Recruit Platform - Setup Guide

## Overview

The AI Recruit Platform is an intelligent recruitment solution that uses AI to analyze CVs and conduct live interviews with real-time behavior analysis.

## Features

- **Phase 1: CV Analysis** - Upload and analyze candidates' CVs with skill extraction and experience parsing
- **Phase 2: Live Interview** - Conduct real-time interviews with webcam access and real-time behavior metrics
- **Phase 3: Verdict Report** - Generate comprehensive assessment reports with hire/follow-up/reject recommendations

## Prerequisites

- Node.js 18+
- npm or pnpm
- A Google Gemini API key (for production AI interviews)

## Installation

1. **Clone and install dependencies:**
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file in the project root:
   ```env
   GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key_here
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

## Getting Your Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API key"
3. Copy your API key
4. Add it to your `.env.local` file

## Development

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Usage Flow

### Phase 1: CV Upload
- Drag and drop or click to upload a PDF or text CV
- The system automatically extracts:
  - Skills
  - Years of experience
  - Education information
- Real-time analysis sidebar shows detected information

### Phase 2: Live Interview
- Grant camera and microphone permissions
- Respond to AI-generated questions
- Real-time metrics track:
  - Confidence level
  - Speech clarity
  - Eye contact
- Interview transcript displayed in chat format
- Click "Finish Interview" to proceed to verdict

### Phase 3: Verdict Report
- AI generates comprehensive assessment including:
  - Overall score (0-100)
  - Recommendation: Hire / Follow-up / Reject
  - Performance breakdown by category
  - CV vs Interview analysis
  - Recommended next steps
- Download report as PDF

## Architecture

### Components

- **RecruitmentContext** - Global state management across phases
- **CVUpload/CVAnalysis** - Phase 1 components
- **LiveInterview/WebcamFeed** - Phase 2 components
- **VerdictReport/ScoreRadial** - Phase 3 components
- **BehaviorMetrics** - Real-time analysis display

### Services

- `interview-service.ts` - AI conversation management
- `recruitment-utils.ts` - Helper functions for analysis
- `/api/interview` - Backend API for Gemini integration

## Customization

### Design System

Color tokens can be modified in `app/globals.css`:
- Primary: Indigo (6366f1)
- Accent: Same as primary
- Neutrals: Slate with light/dark variants

### Interview Questions

Edit `STAR_QUESTIONS` array in `lib/recruitment-utils.ts` to customize questions.

### Behavior Metrics

Adjust weight of metrics in `generateReport()` in `components/VerdictReport.tsx`

## Production Deployment

1. **Prepare for deployment:**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel:**
   ```bash
   vercel deploy
   ```

3. **Add environment variables in Vercel:**
   - Go to Settings > Environment Variables
   - Add `GOOGLE_GENERATIVE_AI_API_KEY`

## Current Features vs. Roadmap

### Current
- Mock AI responses (works without API key)
- Full webcam integration with video feed
- Real-time behavior metric calculations
- Comprehensive verdict generation
- PDF report structure

### Roadmap
- Real Gemini API integration
- Advanced speech recognition for transcription
- Eye gaze tracking using face detection
- Multi-language support
- Interview video recording and playback
- Batch candidate processing
- Analytics dashboard for recruiters

## Troubleshooting

### Camera not working?
- Check browser permissions for camera access
- Try a different browser
- Ensure `https://` in production (camera requires secure context)

### API errors?
- Verify `GOOGLE_GENERATIVE_AI_API_KEY` is set correctly
- Check rate limits haven't been exceeded
- Review console logs for detailed error messages

### Build issues?
- Clear `.next` folder and reinstall dependencies
- Ensure Node.js version is 18+
- Check for any TypeScript errors with `npm run build`

## API Documentation

### POST /api/interview

**Request:**
```json
{
  "userMessage": "Your response here",
  "conversationHistory": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ],
  "cvData": "CV summary optional"
}
```

**Response:**
```json
{
  "message": "AI generated response",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## Contributing

To add new features:
1. Create a feature branch
2. Follow the existing component structure
3. Add TypeScript types for new features
4. Test before submitting

## License

MIT

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review component source code
3. Check console logs in browser DevTools
