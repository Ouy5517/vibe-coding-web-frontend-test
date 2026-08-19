import { describe, expect, it } from 'vitest';
import { getSectionVideoSegment } from './sectionTimeline';

describe('section video segments', () => {
  it('uses a two-second forward video segment for each forward section change', () => {
    expect(getSectionVideoSegment(0, 1)).toEqual({ fromTime: 0, toTime: 2 });
    expect(getSectionVideoSegment(1, 2)).toEqual({ fromTime: 2, toTime: 4 });
    expect(getSectionVideoSegment(2, 3)).toEqual({ fromTime: 4, toTime: 6 });
  });
});
