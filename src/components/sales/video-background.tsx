import { useEffect, useRef } from "react";
import backgroundVideo from "@/assets/gta-jornada-fundo.mp4.asset.json";
import backgroundPoster from "@/assets/gta-jornada-poster.jpg.asset.json";

export function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => {
      const video = videoRef.current;
      if (!video) return;
      if (preference.matches || document.hidden) video.pause();
      else void video.play().catch(() => {});
    };
    updatePlayback();
    preference.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      preference.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
    };
  }, []);

  return <div className="page-video-background" aria-hidden="true">
    <video ref={videoRef} src={backgroundVideo.url} poster={backgroundPoster.url} muted loop playsInline preload="auto" tabIndex={-1} />
  </div>;
}