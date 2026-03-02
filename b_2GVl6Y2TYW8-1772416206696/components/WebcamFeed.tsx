'use client';

import { useEffect, RefObject } from 'react';

interface WebcamFeedProps {
  videoRef: RefObject<HTMLVideoElement>;
}

export function WebcamFeed({ videoRef }: WebcamFeedProps) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Play the video stream when it's available
    const handleLoadedMetadata = () => {
      video.play();
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, [videoRef]);

  return (
    <video
      ref={videoRef}
      autoPlay
      playsInline
      muted
      className="w-full h-full object-cover rounded-lg"
      style={{ transform: 'scaleX(-1)' }} // Mirror effect
    />
  );
}
