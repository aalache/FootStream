"use client";

import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";

interface Props {
  src: string;
}

export default function IptvPlayer({ src }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const video = videoRef.current;

    if (!video || !src) {
      console.warn("[Player] Missing video element or stream URL");
      return;
    }

    let hls: Hls | undefined;

    setError("");

    if (Hls.isSupported()) {
      hls = new Hls();

      hls.loadSource(src);
      hls.attachMedia(video);
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    } else {
      setError("HLS playback is not supported.");
    }

    return () => {
      // console.log("[Player] Cleaning up");
      hls?.destroy();
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [src]);

  return (
    <div className="w-full rounded-lg">
      <video
        ref={videoRef}
        controls
        playsInline
        autoPlay
        muted
        preload="metadata"
        className="w-full aspect-video bg-black rounded-xl"
      />

      {error && <p role="alert">{error}</p>}
    </div>
  );
}
