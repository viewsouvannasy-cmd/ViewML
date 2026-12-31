import type { IconAnimateType } from "../../../../types/common";

// Half meridians: one bulging to the right, one to the left edge of the globe.
const RIGHT = "M24 1.4C54.1 1.4 54.1 46.6 24 46.6";
const LEFT = "M24 1.4C-6.1 1.4 -6.1 46.6 24 46.6";

export function WorldIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 2.8,
  animate = false,
  duration = 2,
  ...props
}: IconAnimateType) {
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
      {animate ? (
        [0, 1].map((i) => (
          <path key={i} d={RIGHT}>
            <animate
              attributeName="d"
              values={`${RIGHT};${LEFT}`}
              keyTimes="0;1"
              calcMode="spline"
              keySplines="0.37 0 0.63 1"
              dur={`${duration}s`}
              begin={`${(-i * duration) / 2}s`}
              repeatCount="indefinite"
            />
          </path>
        ))
      ) : (
        <ellipse cx="24" cy="24" rx="9.4" ry="22.6" />
      )}
      <line x1="1.4" y1="24" x2="46.6" y2="24" />
      <path d="M7 9.1Q24 16.4 41 9.1" />
      <path d="M7 38.9Q24 31.6 41 38.9" />
    </svg>
  );
}
