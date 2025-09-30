import type { SVGProps } from "react";

export function ReactLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      {...props}
    >
      <circle cx="12" cy="12" r="2" fill="currentColor"></circle>
      <g
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1"
        fill="none"
      >
        <ellipse cx="12" cy="12" rx="11" ry="4"></ellipse>
        <ellipse
          cx="12"
          cy="12"
          rx="11"
          ry="4"
          transform="rotate(60 12 12)"
        ></ellipse>
        <ellipse
          cx="12"
          cy="12"
          rx="11"
          ry="4"
          transform="rotate(120 12 12)"
        ></ellipse>
      </g>
    </svg>
  );
}
