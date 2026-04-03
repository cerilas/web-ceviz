export default function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Walnut shell shape */}
      <ellipse cx="20" cy="21" rx="16" ry="15" fill="currentColor" opacity="0.12" />
      <path
        d="M20 4C12 4 6 10.5 6 19.5C6 28.5 12 36 20 36C28 36 34 28.5 34 19.5C34 10.5 28 4 20 4Z"
        stroke="currentColor"
        strokeWidth="2.2"
        fill="none"
      />
      {/* Center line (walnut seam) */}
      <path
        d="M20 6C20 6 20 34 20 34"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.4"
      />
      {/* Left brain-like curve */}
      <path
        d="M20 10C16 13 10 16 12 22C14 28 18 32 20 34"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
      {/* Right brain-like curve */}
      <path
        d="M20 10C24 13 30 16 28 22C26 28 22 32 20 34"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
      {/* Health plus sign */}
      <rect x="17" y="16" width="6" height="2" rx="1" fill="currentColor" />
      <rect x="19" y="14" width="2" height="6" rx="1" fill="currentColor" />
    </svg>
  );
}
