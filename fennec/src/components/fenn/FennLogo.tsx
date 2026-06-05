import { type SVGProps } from 'react';

export default function FennLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="40" height="40" rx="10" className="fill-[var(--brand)]" />
      <g transform="translate(8, 10)">
        <ellipse cx="12" cy="14" rx="10" ry="8" className="fill-white" />
        <ellipse cx="12" cy="10" rx="8" ry="6" className="fill-[var(--brand)]" opacity="0.3" />
        <ellipse cx="8" cy="9" rx="1.5" ry="2" fill="#1C160E" />
        <ellipse cx="16" cy="9" rx="1.5" ry="2" fill="#1C160E" />
        <ellipse cx="8" cy="8" rx="0.6" ry="0.8" className="fill-white" opacity="0.6" />
        <ellipse cx="16" cy="8" rx="0.6" ry="0.8" className="fill-white" opacity="0.6" />
        <ellipse cx="12" cy="14" rx="2" ry="1.2" fill="#1C160E" opacity="0.7" />
        <ellipse cx="12" cy="13" rx="1" ry="0.5" fill="#E06060" />
        <g transform="translate(12, 14)">
          <path d="M0,0 Q3,3 6,0" stroke="#1C160E" strokeWidth="0.8" fill="none" />
        </g>
      </g>
      <g transform="translate(4, 6)">
        <path
          d="M0,18 Q-5,12 0,8 Q5,4 2,0"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
      </g>
      <g transform="translate(24, 6)">
        <path
          d="M0,18 Q5,12 0,8 Q-5,4 -2,0"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
      </g>
    </svg>
  );
}
