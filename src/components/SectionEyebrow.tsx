import type { ReactNode } from 'react';

type SectionEyebrowProps = {
  children: ReactNode;
  tone?: 'muted' | 'accent';
};

export function SectionEyebrow({ children, tone = 'muted' }: SectionEyebrowProps) {
  return <span className={`section-eyebrow font-pixel section-eyebrow--${tone}`}>{children}</span>;
}
