import type { SVGProps } from "react";

export function LaravelLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      {...props}
    >
      <path
        fill="currentColor"
        d="M21.22 3.88L14.39 15.5H16.2l.78-1.39h4.3l.22.39h2.05l-3.33-5.94zm-1.66 4.77l1.44-2.55l1.44 2.55zM.25 19.33l7.92-13.7h2.1l7.85 13.7h-2.05l-1.39-2.43h-8.8l-1.4 2.43zm6.2-8.5l-2.4 4.16h4.79zM12.64 3.88L11.25 1.5h1.9l1.4 2.38z"
      ></path>
    </svg>
  );
}
