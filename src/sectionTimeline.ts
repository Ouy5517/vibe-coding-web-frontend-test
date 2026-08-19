const sectionVideoTimes = [0, 2, 4, 6] as const;

export function getSectionVideoTime(index: number) {
  const boundedIndex = Math.min(sectionVideoTimes.length - 1, Math.max(0, index));
  return sectionVideoTimes[boundedIndex];
}

export function getSectionDestinationVideoSegment(index: number) {
  const targetIndex = Math.min(sectionVideoTimes.length - 1, Math.max(0, index));
  return {
    fromTime: getSectionVideoTime(Math.max(0, targetIndex - 1)),
    toTime: getSectionVideoTime(targetIndex),
  };
}

export function getSectionVideoSegment(fromIndex: number, toIndex: number) {
  const fromTime = getSectionVideoTime(fromIndex);
  const toTime = getSectionVideoTime(toIndex);

  if (fromTime === toTime) return { fromTime, toTime };
  if (toTime === fromTime + 2) return { fromTime, toTime };
  return getSectionDestinationVideoSegment(toIndex);
}

export function getAdjacentSectionIndex(currentIndex: number, direction: number, sectionCount: number) {
  const step = direction > 0 ? 1 : direction < 0 ? -1 : 0;
  return Math.min(sectionCount - 1, Math.max(0, currentIndex + step));
}
