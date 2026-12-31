import type { IconStaticType } from "../../../../types/common";

export default function MoonIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  ...props
}: IconStaticType) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-32 -32 576 576" // padding so the stroke isn't clipped
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={Number(strokeWidth)} // 576 / 24
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M229 .5A256 256 0 1 0 511.7 282A13 13 0 0 0 492 270A181 181 0 0 1 241 19A13 13 0 0 0 229 .5ZM206 29.5A206 206 0 0 0 482.7 306A231 231 0 1 1 206 29.5Z" />
    </svg>
  );
}
