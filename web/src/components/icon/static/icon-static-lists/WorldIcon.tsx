import type { IconStaticType } from "../../../../types/common";

export default function WorldIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 2.8,
  ...props
}: IconStaticType) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      {...props}
    >
      <circle cx="24" cy="24" r="22.6" />
      <ellipse cx="24" cy="24" rx="9.4" ry="22.6" />
      <line x1="1.4" y1="24" x2="46.6" y2="24" />
      <path d="M7 9.1Q24 16.4 41 9.1" />
      <path d="M7 38.9Q24 31.6 41 38.9" />
    </svg>
  );
}
