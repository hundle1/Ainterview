'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Upload, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRecruitment } from '@/context/RecruitmentContext';

export function CVUpload() {
  const { setCVData, setPhase } = useRecruitment();
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const processFile = async (file: File) => {
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/parse-cv', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to parse CV');
      }

      const parsedCV = await response.json();
      
      setCVData({
        fileName: file.name,
        name: parsedCV.name,
        email: parsedCV.email,
        phone: parsedCV.phone,
        position: parsedCV.position,
        totalExperience: parsedCV.totalExperience,
        skills: parsedCV.skills,
        jobRequirements: parsedCV.jobRequirements,
        workHistory: parsedCV.workHistory,
        githubUrl: parsedCV.githubUrl,
        topLanguages: parsedCV.topLanguages,
      });

      setUploadedFile(file.name);
      
      // Auto navigate to upload phase to show CV details
      setTimeout(() => {
        setPhase('upload');
      }, 1000);
    } catch (err) {
      setError('Failed to process CV. Please try again.');
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto space-y-6"
    >
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
          Upload Your CV
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg">
          Upload a PDF to get started with AI-powered recruitment analysis
        </p>
      </div>

      <Card
        className={`relative border-2 border-dashed cursor-pointer transition-all ${
          isDragging
            ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950'
            : 'border-slate-300 dark:border-slate-600 hover:border-indigo-400'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="p-12 flex flex-col items-center justify-center text-center">
          <motion.div
            animate={{ scale: isDragging ? 1.1 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <Upload className="w-16 h-16 mx-auto mb-4 text-indigo-500 dark:text-indigo-400" />
          </motion.div>

          <h3 className="text-2xl font-semibold mb-2 text-slate-900 dark:text-slate-100">
            Drag and drop your CV
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            or click to browse for a PDF file
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={handleFileSelect}
            disabled={isProcessing}
          />

          <Button
            onClick={() => fileInputRef.current?.click()}
            disabled={isProcessing}
            size="lg"
            className="bg-indigo-600 hover:bg-indigo-700 text-white mb-4"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Select CV File
              </>
            )}
          </Button>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            PDF format only, up to 10MB
          </p>
        </div>
      </Card>

      {uploadedFile && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg"
        >
          <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
          <p className="text-green-700 dark:text-green-300">
            Successfully uploaded: {uploadedFile}
          </p>
        </motion.div>
      )}

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg"
        >
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
          <p className="text-red-700 dark:text-red-300">{error}</p>
        </motion.div>
      )}
    </motion.div>
  );
}
