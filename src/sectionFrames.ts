const keyframes: Record<number, string> = {
  0: './assets/section-hero.jpg',
  2: './assets/section-services.jpg',
  4: './assets/section-archive.jpg',
  6: './assets/section-contact-clean.jpg',
};

export function getSectionKeyframeSource(time: number) {
  return keyframes[time] ?? keyframes[0];
}

export function shouldShowSectionKeyframe(segmentId: number, completedSegmentId: number) {
  return segmentId === completedSegmentId;
}

export function shouldShowSectionVideo(segmentId: number, completedSegmentId: number) {
  return !shouldShowSectionKeyframe(segmentId, completedSegmentId);
}
