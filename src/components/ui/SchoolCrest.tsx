interface SchoolCrestProps {
  className?: string;
  variant?: "light" | "dark";
}

export function SchoolCrest({
  className = "w-10 h-11",
  variant = "light",
}: SchoolCrestProps) {
  const outerFill = variant === "dark" ? "#091A30" : "#0F294A";
  const goldStroke = variant === "dark" ? "#D99B26" : "#F5A623";
  const redFill = variant === "dark" ? "#A61C24" : "#C81E2B";

  return (
    <svg
      viewBox="0 0 42 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M21 2L4 9V22C4 33.1 11.2 41.8 21 44C30.8 41.8 38 33.1 38 22V9L21 2Z"
        fill={outerFill}
        stroke={goldStroke}
        strokeWidth="2"
      />
      {variant === "light" && (
        <path
          d="M21 6L8 11.3V22C8 30.8 13.5 37.8 21 39.8V6Z"
          fill="#1A3D6B"
        />
      )}
      <path
        d="M21 15L28 19V27C28 31.2 25 34.4 21 35.6C17 34.4 14 31.2 14 27V19L21 15Z"
        fill={redFill}
        stroke={goldStroke}
        strokeWidth="1.5"
      />
      <path
        d="M18 24H24M21 21V27"
        stroke="#FFFDF7"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
