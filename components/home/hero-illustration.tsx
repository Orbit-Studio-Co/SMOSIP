import type { SVGProps } from "react";

export function HeroIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 480 480"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M120 190h190a10 10 0 0 1 10 10v18c0 66-49 120-115 120h-10c-66 0-115-54-115-120v-18a10 10 0 0 1 10-10Z" />
      <path d="M320 205h22a34 34 0 0 1 0 68h-14" />
      <path d="M150 190c-4-22 8-30 8-48 0-14-8-20-8-34" opacity={0.6} />
      <path d="M198 190c-4-26 10-36 10-56 0-16-10-24-10-40" opacity={0.6} />
      <path d="M246 190c-4-22 8-30 8-48 0-14-8-20-8-34" opacity={0.6} />
      <path d="M90 358h270" opacity={0.5} />
      <ellipse cx="392" cy="120" rx="46" ry="46" opacity={0.35} />
      <path d="M52 96c18 0 18 16 36 16s18-16 36-16 18 16 36 16" opacity={0.35} />
    </svg>
  );
}
