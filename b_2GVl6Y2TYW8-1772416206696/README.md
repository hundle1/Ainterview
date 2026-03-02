# AI Recruit Platform

An intelligent recruitment platform powered by AI for CV analysis and live technical interviews.

## Features

- **Phase 1: CV Analysis** - Upload and analyze candidate CVs with skill extraction, experience quantification, and career timeline visualization
- **Phase 2: Live Interview** - Real-time video interview with AI-powered conversational agent, behavioral analysis (confidence/clarity/eye contact), and STAR method evaluation
- **Phase 3: Verdict Report** - Comprehensive analysis comparing CV claims vs interview performance, STAR assessment, and hiring recommendations

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Components**: Shadcn/ui with Tailwind CSS
- **Animations**: Framer Motion
- **Charts**: Recharts
- **AI**: Google Gemini API (via AI SDK)
- **Webcam**: HTML5 getUserMedia API
- **State**: React Context API

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- Google Generative AI API Key (for AI-powered interviews)

### Installation

1. Clone the repository and install dependencies:
```bash
pnpm install
```

2. Set up environment variables in the Vercel project dashboard:
   - Go to **Settings > Environment Variables**
   - Add `GOOGLE_GENERATIVE_AI_API_KEY` with your API key

3. Run the development server:
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Configuration

### Getting a Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Get API Key" and create a new API key
3. Copy the key and add it to your environment variables as `GOOGLE_GENERATIVE_AI_API_KEY`

The platform will automatically use the Gemini 1.5 Flash model for fast, intelligent interview responses. If no API key is provided, the app will use mock responses for demonstration purposes.

## Architecture

### Component Structure

```
app/
├── page.tsx              # Main entry point with phase management
├── api/
│   └── interview/        # AI interview endpoint
└── layout.tsx            # Root layout with RecruitmentProvider

components/
├── CVUpload.tsx          # File upload with drag-drop
├── CVAnalysis.tsx        # CV analysis results display
├── LiveInterview.tsx     # Interview interface
├── VerdictReport.tsx     # Final assessment report
├── WebcamFeed.tsx        # Webcam video component
├── BehaviorMetrics.tsx   # Real-time metrics display
├── InterviewTranscript.tsx # Chat transcript
├── SkillRadar.tsx        # Skill visualization chart
├── CareerTimeline.tsx    # Experience timeline
├── ScoreRadial.tsx       # Score radial chart
└── GlassCard.tsx         # Glassmorphism wrapper

context/
└── RecruitmentContext.tsx # Global state management

lib/
├── recruitment-utils.ts   # Helper functions & STAR questions
├── interview-service.ts   # Interview logic & behavior analysis
└── utils.ts              # Tailwind utilities
```

### State Management

The `RecruitmentContext` manages three main data objects:
- **CVData**: File content, extracted skills, experience, education
- **InterviewData**: Transcript, behavioral scores, STAR answers
- **VerdictData**: Overall score, recommendation, analysis

## Usage

### Phase 1: CV Analysis
- Upload a CV file (text format)
- System extracts skills, experience, and education
- View skill radar chart and career timeline
- Proceed to interview when ready

### Phase 2: Live Interview
- Grant webcam permission
- Interview agent asks contextual questions
- Answer questions naturally (system evaluates STAR method)
- Monitor real-time behavioral metrics
- Complete interview when done

### Phase 3: Verdict Report
- Review comparison of CV claims vs interview answers
- See STAR methodology scores
- Read AI-generated hiring recommendation
- Get actionable next steps for recruiter

## Customization

### Adding More STAR Questions
Edit `lib/recruitment-utils.ts` to add more interview questions in the `STAR_QUESTIONS` array.

### Adjusting Behavior Analysis
Modify behavior scoring logic in `lib/interview-service.ts` `analyzeBehavior()` function.

### Styling
The app uses a slate + indigo color scheme defined in `app/globals.css`. Colors are customizable via CSS design tokens (oklch color space).

## Webcam Permissions

The app requires microphone and webcam permissions to conduct interviews. These are requested when entering Phase 2. Grant permissions to proceed.

## Browser Support

- Chrome/Edge 90+
- Firefox 89+
- Safari 15+
- Mobile browsers with WebRTC support

## Performance

- Uses ShadcnUI for optimized components
- Framer Motion for smooth animations
- Recharts for performant visualizations
- Next.js automatic code splitting

## Troubleshooting

### Webcam Not Working
- Check browser permissions for camera/microphone
- Ensure HTTPS is enabled (or localhost)
- Try a different browser

### API Rate Limits
- Gemini API has usage limits. See [pricing](https://ai.google.dev/pricing)
- Add delays between requests if hitting limits

### Mock Responses
- If no API key is set, mock responses are used
- This allows testing without API costs

## License

MIT

## Support

For issues or feature requests, refer to the SETUP.md file for detailed configuration instructions.
