'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, Square, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { VoiceRecorder as VoiceRecorderClass, transcribeAudio } from '@/lib/voice-recorder';

interface VoiceRecorderComponentProps {
  onTranscriptionComplete: (text: string) => void;
  disabled?: boolean;
}

export function VoiceRecorderComponent({
  onTranscriptionComplete,
  disabled = false,
}: VoiceRecorderComponentProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [error, setError] = useState('');
  const [recordingTime, setRecordingTime] = useState(0);
  const recorderRef = useRef<VoiceRecorderClass | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startRecording = async () => {
    try {
      setError('');
      if (!recorderRef.current) {
        recorderRef.current = new VoiceRecorderClass();
      }
      await recorderRef.current.startRecording();
      setIsRecording(true);
      setRecordingTime(0);

      // Timer for recording duration
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (err) {
      setError('Failed to start recording. Please check microphone permissions.');
      console.error(err);
    }
  };

  const stopRecording = async () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    try {
      setIsRecording(false);
      setIsTranscribing(true);

      if (!recorderRef.current) {
        throw new Error('Recorder not initialized');
      }

      const audioBlob = await recorderRef.current.stopRecording();
      const transcription = await transcribeAudio(audioBlob);
      
      onTranscriptionComplete(transcription);
      setIsTranscribing(false);
    } catch (err) {
      setError('Failed to transcribe audio. Please try again.');
      console.error(err);
      setIsTranscribing(false);
    }
  };

  const cancelRecording = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    if (recorderRef.current) {
      recorderRef.current.cancelRecording();
    }
    setIsRecording(false);
    setRecordingTime(0);
    setError('');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-3">
      {isRecording && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg"
        >
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <div className="w-3 h-3 rounded-full bg-red-600" />
            </motion.div>
            <span className="font-semibold text-red-700 dark:text-red-300">
              Recording... {formatTime(recordingTime)}
            </span>
          </div>
        </motion.div>
      )}

      {isTranscribing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg"
        >
          <Loader2 className="w-5 h-5 text-blue-600 dark:text-blue-400 animate-spin" />
          <span className="font-semibold text-blue-700 dark:text-blue-300">
            Transcribing your response...
          </span>
        </motion.div>
      )}

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg"
        >
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
          <p className="text-red-700 dark:text-red-300">{error}</p>
        </motion.div>
      )}

      <div className="flex gap-3">
        {!isRecording ? (
          <Button
            onClick={startRecording}
            disabled={disabled || isTranscribing}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            <Mic className="w-4 h-4 mr-2" />
            Start Recording
          </Button>
        ) : (
          <>
            <Button
              onClick={stopRecording}
              disabled={isTranscribing}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
            >
              <Square className="w-4 h-4 mr-2" />
              Stop & Transcribe
            </Button>
            <Button
              onClick={cancelRecording}
              variant="outline"
              className="flex-1"
            >
              Cancel
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
