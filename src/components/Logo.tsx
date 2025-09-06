import { cn } from '@/lib/utils';
import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('text-primary', props.className)}
      {...props}
    >
      <path d="M7 19H4.6c-.9-.9-1.6-2-1.6-3.2C3 12.5 5.2 10 8.2 10c.2 0 .5 0 .7.1" />
      <path d="m11.3 14.8 3.4-2.1" />
      <path d="M12.5 12.7 9.1 14.8" />
      <path d="M14.7 16.9 11.3 19" />
      <path d="m16 14-3.4 2.1" />
      <path d="M18.8 15.6c.8 1.2 1.2 2.7 1.2 4.2 0 3.2-3.2 5.8-7 5.8s-7-2.6-7-5.8c0-1.5.4-2.9 1.2-4.2" />
      <path d="M10 11.1V9l3-3 3 3v2.1" />
      <path d="M17.7 10.1c.2 0 .5-.1.7-.1 3 0 5.2 2.5 5.2 5.8 0 1.2-.6 2.3-1.6 3.2H17" />
    </svg>
  );
}
