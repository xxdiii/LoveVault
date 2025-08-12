import type { SVGProps } from "react";

export function LoveVaultIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 20.25c-4.97 0-9-4.03-9-9s4.03-9 9-9 9 4.03 9 9-4.03 9-9 9z" />
      <path d="M12 14.25a4.5 4.5 0 100-9 4.5 4.5 0 000 9z" />
      <path d="M12 20.25a4.5 4.5 0 000-9 4.5 4.5 0 000 9z" />
    </svg>
  );
}
