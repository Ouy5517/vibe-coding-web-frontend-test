import { describe, expect, it } from 'vitest';
import { getSectionDestinationVideoSegment } from './sectionTimeline';

describe('section destination video segments', () => {
  it('plays the two-second clip that leads into the target section', () => {
    expect(getSectionDestinationVideoSegment(1)).toEqual({ fromTime: 0, toTime: 2 });
    expect(getSectionDestinationVideoSegment(2)).toEqual({ fromTime: 2, toTime: 4 });
    expect(getSectionDestinationVideoSegment(3)).toEqual({ fromTime: 4, toTime: 6 });
  });
});
