interface LogoProps {
  size?: number;
  className?: string;
}

/**
 * Minimal interlocking "AK" lettermark. The vertical stroke doubles as the
 * A's right leg and the K's spine — a single continuous mark rather than two
 * separate letters glued together.
 */
const Logo: React.FC<LogoProps> = ({ size = 36, className }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Akanto logo"
    >
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        rx="8.25"
        className="fill-white/[0.03] stroke-white/10"
      />
      <path
        d="M16 7v18M16 7l-7.5 18M11.4 18.4h4.6M16 16l8-9M16 16l8 9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-accent"
      />
    </svg>
  );
};

export default Logo;
