import type { ReactNode } from 'react';
import { cn } from '@/cn';

type FigureProps = {
  title?: string;
  caption?: ReactNode;
  plain?: boolean;
  children: ReactNode;
};

// The frame every graph sits in: breaks out of the text column, carries a caption.
// `plain` drops the frame for figures that are a row of cards themselves.
export function Figure({ title, caption, plain = false, children }: FigureProps) {
  return (
    <figure
      className={cn(
        'my-10 -mx-4 px-4 font-sans text-[15px] leading-normal md:my-12 md:-mx-16 md:px-8',
        !plain && 'rounded-[18px] border border-line bg-surface py-6 md:py-7',
      )}
    >
      {(title || caption) && (
        <figcaption className="mb-5 text-ink-2">
          {title && <strong className="text-ink">{title}</strong>} {caption}
        </figcaption>
      )}
      {children}
    </figure>
  );
}
