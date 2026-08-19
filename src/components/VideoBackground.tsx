import { type RefObject, useEffect, useRef, useState } from 'react';
import { getSectionKeyframeSource, shouldShowSectionKeyframe } from '../sectionFrames';

export type VideoSegment = { fromTime: number; toTime: number; id: number };
type VideoBackgroundProps = { segment: VideoSegment };

export const videoBackgroundStyles = `
  .video-background, .video-poster { position: fixed; z-index: 0; inset: 0; width: 100%; height: 100%; }
  .video-poster { pointer-events: none; }
  .video-poster.is-hidden { visibility: hidden; }
  .video-poster__image { width: 100%; height: 100%; object-fit: cover; object-position: center; }
  .video-background, .video-poster__image {
    -webkit-mask-image: radial-gradient(ellipse 70% 75% at 50% 48%, #fff 0%, #fff 42%, rgba(255, 255, 255, 0.94) 58%, rgba(255, 255, 255, 0.52) 80%, transparent 100%);
    -webkit-mask-position: center; -webkit-mask-repeat: no-repeat; -webkit-mask-size: 100% 100%;
    mask-image: radial-gradient(ellipse 70% 75% at 50% 48%, #fff 0%, #fff 42%, rgba(255, 255, 255, 0.94) 58%, rgba(255, 255, 255, 0.52) 80%, transparent 100%);
    mask-mode: alpha; mask-position: center; mask-repeat: no-repeat; mask-size: 100% 100%;
  }
  .video-vignette, .video-watermark-guard { position: fixed; z-index: 0; pointer-events: none; }
  .video-vignette {
    inset: 0;
    background:
      linear-gradient(180deg, rgba(0, 0, 0, 0.34) 0%, rgba(0, 0, 0, 0.08) 38%, rgba(0, 0, 0, 0.16) 62%, rgba(0, 0, 0, 0.58) 100%),
      radial-gradient(ellipse 64% 72% at 50% 48%, rgba(0, 0, 0, 0.08) 18%, rgba(0, 0, 0, 0.18) 48%, rgba(0, 0, 0, 0.66) 78%, #000 100%);
  }
  .video-watermark-guard { right: 0; bottom: 0; width: min(31vw, 480px); height: min(25vw, 330px); background: radial-gradient(ellipse 118% 118% at 100% 100%, #000 0%, #000 38%, rgba(0, 0, 0, 0.94) 58%, transparent 100%); }
  .page-content .section-panel { transform: none; transition: opacity 2000ms ease, visibility 0s linear 2000ms; }
  .page-content .section-panel.is-active { transform: none; transition: opacity 2000ms ease, visibility 0s linear 0s; }
  @media (max-width: 767px) {
    .video-background, .video-poster__image { -webkit-mask-image: radial-gradient(ellipse 82% 74% at 50% 46%, #fff 0%, #fff 39%, rgba(255, 255, 255, 0.9) 58%, rgba(255, 255, 255, 0.46) 82%, transparent 100%); mask-image: radial-gradient(ellipse 82% 74% at 50% 46%, #fff 0%, #fff 39%, rgba(255, 255, 255, 0.9) 58%, rgba(255, 255, 255, 0.46) 82%, transparent 100%); }
    .video-watermark-guard { width: 54vw; height: 34vw; }
  }
`;

function useSectionVideo(videoRef: RefObject<HTMLVideoElement | null>, segment: VideoSegment, onSegmentComplete: (segmentId: number) => void) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let frameId: number | null = null;
    let cancelled = false;

    const completeSegment = () => {
      if (!cancelled) onSegmentComplete(segment.id);
    };

    const stopAtTarget = () => {
      if (cancelled) return;
      if (video.currentTime >= segment.toTime - 0.016) {
        video.pause();
        video.currentTime = segment.toTime;
        completeSegment();
        return;
      }
      frameId = window.requestAnimationFrame(stopAtTarget);
    };

    const startPlayback = () => {
      if (cancelled) return;
      video.playbackRate = 1;
      void video.play().catch(completeSegment);
      frameId = window.requestAnimationFrame(stopAtTarget);
    };

    const playSegment = () => {
      video.pause();
      if (segment.toTime <= segment.fromTime) {
        video.currentTime = segment.toTime;
        completeSegment();
        return;
      }
      if (Math.abs(video.currentTime - segment.fromTime) <= 0.016) {
        startPlayback();
        return;
      }
      video.addEventListener('seeked', startPlayback, { once: true });
      video.currentTime = segment.fromTime;
    };

    if (video.readyState >= 1) playSegment();
    else video.addEventListener('loadedmetadata', playSegment, { once: true });
    return () => {
      cancelled = true;
      video.pause();
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      video.removeEventListener('loadedmetadata', playSegment);
      video.removeEventListener('seeked', startPlayback);
    };
  }, [segment, onSegmentComplete]);
}

export function VideoBackground({ segment }: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [completedSegmentId, setCompletedSegmentId] = useState(segment.toTime <= segment.fromTime ? segment.id : -1);
  useSectionVideo(videoRef, segment, setCompletedSegmentId);
  const keyframeSource = getSectionKeyframeSource(segment.toTime);
  const isKeyframeVisible = shouldShowSectionKeyframe(segment.id, completedSegmentId);

  return (
    <>
      <style>{videoBackgroundStyles}</style>
      <video ref={videoRef} aria-hidden="true" className="video-background" loop muted playsInline preload="auto">
        <source src="./assets/portfolio-reel.mp4" type="video/mp4" />
      </video>
      <div aria-hidden="true" className={`video-poster ${isKeyframeVisible ? '' : 'is-hidden'}`}>
        <img className="video-poster__image" src={keyframeSource} alt="" />
      </div>
      <div aria-hidden="true" className="video-vignette" />
      <div aria-hidden="true" className="video-watermark-guard" />
    </>
  );
}
