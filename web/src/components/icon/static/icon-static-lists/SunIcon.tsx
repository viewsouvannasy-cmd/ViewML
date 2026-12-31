import type { IconStaticType } from "../../../../types/common";

export default function SunIcon({
  size = 24,
  color = "currentColor",
  ...props
}: IconStaticType) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      stroke={color}
      {...props}
    >
      <path d="M256 127.5a128.5 128.5 0 1 1 0 257 128.5 128.5 0 1 1 0-257ZM256 162.5a93.5 93.5 0 1 0 0 187 93.5 93.5 0 1 0 0-187Z" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <rect
          key={angle}
          x="238.5"
          width="35"
          height="87"
          rx="17.5"
          transform={`rotate(${angle} 256 256)`}
        />
      ))}
    </svg>
  );
}
