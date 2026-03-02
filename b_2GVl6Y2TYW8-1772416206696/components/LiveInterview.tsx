'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useRecruitment } from '@/context/RecruitmentContext';
import { motion } from 'framer-motion';
import { Mic, MicOff, Video, VideoOff, Send, AlertCircle } from 'lucide-react';
import { WebcamFeed } from './WebcamFeed';
import { InterviewTranscript } from './InterviewTranscript';
import { BehaviorMetrics } from './BehaviorMetrics';
import { VoiceRecorderComponent } from './VoiceRecorder';
import { generateInitialQuestion } from '@/lib/interview-service';
import { getInterviewResponse } from '@/lib/interview-service';

export function LiveInterview() {
  const { setInterviewData, setPhase, interviewData, cvData } = useRecruitment();
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [cameraError, setCameraError] = useState('');
  const [currentMessage, setCurrentMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [initialQuestionLoaded, setInitialQuestionLoaded] = useState(false);

  useEffect(() => {
    if (isVideoOn) {
      initializeCamera();
    }
  }, [isVideoOn]);

  // Load initial question based on candidate data
  useEffect(() => {
    if (!initialQuestionLoaded && interviewData.transcript.length === 0) {
      const loadInitialQuestion = async () => {
        const question = await generateInitialQuestion(
          cvData.name,
          cvData.name,
          cvData.skills
        );
        setInterviewData({
          transcript: [{ role: 'assistant', content: question }],
        });
        setInitialQuestionLoaded(true);
      };
      loadInitialQuestion();
    }
  }, []);

  const initializeCamera = async () => {
    try {
      setCameraError('');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: isAudioOn,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setInterviewData({ videoStream: stream });
    } catch (err) {
      setCameraError('Unable to access camera. Please check permissions.');
      console.error(err);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  const handleSendMessage = async () => {
    if (!currentMessage.trim()) return;
    await processAnswer(currentMessage);
  };

  const processAnswer = async (answer: string) => {
    const newTranscript = [
      ...interviewData.transcript,
      { role: 'user' as const, content: answer },
    ];

    setInterviewData({ transcript: newTranscript });
    setCurrentMessage('');
    setIsLoading(true);

    try {
      // Get real AI response using Gemini API
      const aiResponse = await getInterviewResponse(
        answer,
        newTranscript,
        `Candidate: ${cvData.name}, Position: ${cvData.position}, Experience: ${cvData.totalExperience} years`
      );

      // Simulate behavior analysis
      const mockBehaviors = {
        confidence: Math.floor(Math.random() * 40) + 60,
        clarity: Math.floor(Math.random() * 40) + 65,
        eyeContact: Math.floor(Math.random() * 40) + 50,
      };

      setInterviewData({
        transcript: [
          ...newTranscript,
          { role: 'assistant', content: aiResponse },
        ],
        behaviors: mockBehaviors,
      });
    } catch (error) {
      console.error('Error getting AI response:', error);
    }

    setIsLoading(false);
  };

  const handleFinishInterview = () => {
    stopCamera();
    setPhase('verdict');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
          Live Interview
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Answer the AI interviewer's questions while we analyze your responses
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Webcam Feed */}
          <Card className="relative overflow-hidden border-slate-200 dark:border-slate-700">
            <div className="relative aspect-video bg-slate-900 rounded-lg">
              <WebcamFeed videoRef={videoRef} />

              {cameraError && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm">
                  <div className="text-center">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-2" />
                    <p className="text-white">{cameraError}</p>
                  </div>
                </div>
              )}

              {/* Overlay Controls */}
              <div className="absolute bottom-4 left-4 right-4 flex gap-2 justify-center">
                <Button
                  size="sm"
                  variant={isVideoOn ? 'default' : 'secondary'}
                  onClick={() => setIsVideoOn(!isVideoOn)}
                  className="bg-indigo-600 hover:bg-indigo-700"
                >
                  {isVideoOn ? (
                    <Video className="w-4 h-4 mr-2" />
                  ) : (
                    <VideoOff className="w-4 h-4 mr-2" />
                  )}
                  {isVideoOn ? 'Video On' : 'Video Off'}
                </Button>
                <Button
                  size="sm"
                  variant={isAudioOn ? 'default' : 'secondary'}
                  onClick={() => setIsAudioOn(!isAudioOn)}
                  className="bg-indigo-600 hover:bg-indigo-700"
                >
                  {isAudioOn ? (
                    <Mic className="w-4 h-4 mr-2" />
                  ) : (
                    <MicOff className="w-4 h-4 mr-2" />
                  )}
                  {isAudioOn ? 'Mic On' : 'Mic Off'}
                </Button>
              </div>
            </div>
          </Card>

          {/* Interview Transcript */}
          <InterviewTranscript transcript={interviewData.transcript} />

          {/* Voice Recorder or Text Input */}
          <Card className="p-4 border-slate-200 dark:border-slate-700 space-y-4">
            <div>
              <label className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2 block">
                Record Your Answer
              </label>
              <VoiceRecorderComponent
                onTranscriptionComplete={processAnswer}
                disabled={isLoading}
              />
            </div>

            <div className="relative flex items-center gap-4">
              <div className="flex-1 h-px bg-slate-300 dark:bg-slate-600" />
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 px-2">
                OR TYPE
              </span>
              <div className="flex-1 h-px bg-slate-300 dark:bg-slate-600" />
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your response..."
                value={currentMessage}
                onChange={e => setCurrentMessage(e.target.value)}
                onKeyPress={e => {
                  if (e.key === 'Enter' && !isLoading) {
                    handleSendMessage();
                  }
                }}
                disabled={isLoading}
                className="flex-1 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <Button
                onClick={handleSendMessage}
                disabled={isLoading || !currentMessage.trim()}
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          <Button
            onClick={handleFinishInterview}
            variant="outline"
            className="w-full border-slate-300 dark:border-slate-600"
          >
            Finish Interview & View Results
          </Button>
        </div>

        {/* Behavior Metrics Sidebar */}
        <div className="lg:col-span-1">
          <BehaviorMetrics behaviors={interviewData.behaviors} />
        </div>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </motion.div>
  );
}
