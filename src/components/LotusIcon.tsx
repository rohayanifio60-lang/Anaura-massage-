interface LotusIconProps {
  className?: string;
  strokeWidth?: number;
}

/**
 * Refined minimalist lotus flower icon representing luxury spa and wellness services.
 */
export function LotusIcon({ className = 'w-5 h-5', strokeWidth = 1.8 }: LotusIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* Center upright petal */}
      <path d="M12 4c-2.2 2.9-3.1 6.1-2.5 9.1.5 2.1 1.4 3.4 2.5 4.2 1.1-.8 2-2.1 2.5-4.2C15.1 10.1 14.2 6.9 12 4Z" />
      {/* Inner left petal */}
      <path d="M9.6 14.4C7.7 13.7 6.3 11.9 5.9 9.5c-.1-.7 0-1.3.1-1.9 1.9.7 3.3 2.1 4.1 3.9" />
      {/* Inner right petal */}
      <path d="M14.4 14.4c1.9-.7 3.3-2.5 3.7-4.9.1-.7 0-1.3-.1-1.9-1.9.7-3.3 2.1-4.1 3.9" />
      {/* Outer left leaf */}
      <path d="M11.6 17.5C8.5 17.5 5.4 16 3.5 13.5c2.2-.4 4.2.1 5.9 1.1" />
      {/* Outer right leaf */}
      <path d="M12.4 17.5c3.1 0 6.2-1.5 8.1-4-2.2-.4-4.2.1-5.9 1.1" />
      {/* Grounded serene base curve */}
      <path d="M6.5 19.6c1.7.6 3.6.9 5.5.9s3.8-.3 5.5-.9" />
    </svg>
  );
}
