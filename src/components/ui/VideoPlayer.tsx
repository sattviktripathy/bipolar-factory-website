"use client";

import { useState, useRef } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface VideoPlayerProps {
  src: string;
  poster?: string;
  className?: string;
  background?: boolean;
}

export default function VideoPlayer({
  src,
  poster,
  className,
  background = false,
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  if (background) {
    return (
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={poster}
        className={cn("w-full h-full object-cover", className)}
      >
        <source src={src} type="video/mp4" />
      </video>
    );
  }

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className={cn("relative rounded-xl overflow-hidden group", className)}>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        poster={poster}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        controls={isPlaying}
        className="w-full h-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
      {!isPlaying && (
        <button
          onClick={handlePlay}
          className="absolute inset-0 flex items-center justify-center bg-black/40 transition-all duration-300 cursor-pointer hover:bg-black/30"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-brand-orange/90 flex items-center justify-center transition-transform duration-300 hover:scale-110 glow-orange">
            <Play className="w-7 h-7 sm:w-8 sm:h-8 text-white ml-1" fill="white" />
          </div>
        </button>
      )}
    </div>
  );
}
