import { describe, expect, it } from 'vitest';
import { createScrollVideoController } from './videoSync';

type Listener = () => void;

function makeVideo() {
  const listeners = new Map<string, Listener>();
  return {
    currentTime: 0,
    duration: 8,
    seeking: false,
    addEventListener: (name: string, listener: Listener) => listeners.set(name, listener),
    removeEventListener: (name: string) => listeners.delete(name),
    fire: (name: string) => listeners.get(name)?.(),
  };
}

describe('createScrollVideoController', () => {
  it('coalesces scroll targets until the active seek completes', () => {
    const video = makeVideo();
    const frames: Array<() => void> = [];
    let progress = 0.5;
    const controller = createScrollVideoController({
      video,
      getProgress: () => progress,
      requestFrame: (callback) => {
        frames.push(callback);
        return frames.length;
      },
      cancelFrame: () => undefined,
    });

    controller.requestSync();
    frames.shift()?.();
    expect(video.currentTime).toBe(4);

    progress = 0.8;
    controller.requestSync();
    frames.shift()?.();
    progress = 0.95;
    controller.requestSync();
    frames.shift()?.();
    expect(video.currentTime).toBe(4);

    video.fire('seeked');
    frames.shift()?.();
    expect(video.currentTime).toBe(7.6);
  });

  it('skips writes for a target within the seek threshold', () => {
    const video = makeVideo();
    video.currentTime = 4;
    const frames: Array<() => void> = [];
    const controller = createScrollVideoController({
      video,
      getProgress: () => 0.502,
      requestFrame: (callback) => {
        frames.push(callback);
        return frames.length;
      },
      cancelFrame: () => undefined,
    });

    controller.requestSync();
    frames.shift()?.();
    expect(video.currentTime).toBe(4);
  });
});
