type VideoLike = {
  currentTime: number;
  duration: number;
  seeking: boolean;
  addEventListener: (name: string, listener: () => void) => void;
  removeEventListener: (name: string, listener: () => void) => void;
};

type ScrollVideoControllerOptions = {
  video: VideoLike;
  getProgress: () => number;
  requestFrame: (callback: () => void) => number;
  cancelFrame: (frameId: number) => void;
  threshold?: number;
};

export function createScrollVideoController({
  video,
  getProgress,
  requestFrame,
  cancelFrame,
  threshold = 0.033,
}: ScrollVideoControllerOptions) {
  let duration = Number.isFinite(video.duration) ? video.duration : 0;
  let frameId: number | null = null;
  let seekInFlight = false;
  let latestTarget: number | null = null;

  const sync = () => {
    frameId = null;
    const nextTime = getProgress() * duration;
    if (!Number.isFinite(nextTime)) return;

    latestTarget = nextTime;
    if (seekInFlight || video.seeking) return;

    if (Math.abs(video.currentTime - nextTime) <= threshold) {
      latestTarget = null;
      return;
    }

    seekInFlight = true;
    video.currentTime = nextTime;
  };

  const requestSync = () => {
    if (frameId === null) frameId = requestFrame(sync);
  };

  const handleSeeked = () => {
    seekInFlight = false;
    if (latestTarget !== null) requestSync();
  };

  const setDuration = (nextDuration: number) => {
    duration = Number.isFinite(nextDuration) ? nextDuration : 0;
    requestSync();
  };

  const dispose = () => {
    video.removeEventListener('seeked', handleSeeked);
    if (frameId !== null) cancelFrame(frameId);
  };

  video.addEventListener('seeked', handleSeeked);

  return { dispose, requestSync, setDuration };
}
