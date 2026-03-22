'use client';

import { cn } from '@/lib/utils';

interface LoadingDotsProps {
  className?: string;
  size?: 'sm' | 'md';
}

export function LoadingDots({ className, size = 'md' }: LoadingDotsProps) {
  const dotSize = size === 'sm' ? 'size-1' : 'size-1.5';

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <span
        className={cn("inline-block rounded-full bg-primary", dotSize)}
        style={{
          animation: 'pulse 1.4s ease-in-out infinite',
          animationDelay: '0s'
        }}
      />
      <span
        className={cn("inline-block rounded-full bg-primary", dotSize)}
        style={{
          animation: 'pulse 1.4s ease-in-out infinite',
          animationDelay: '0.2s'
        }}
      />
      <span
        className={cn("inline-block rounded-full bg-primary", dotSize)}
        style={{
          animation: 'pulse 1.4s ease-in-out infinite',
          animationDelay: '0.4s'
        }}
      />

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.85);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
