import type { IconStaticType } from "../../../../types/common";

export default function ViewMLIcon({
  size = 24,
  color = "currentColor",
  ...props
}: IconStaticType) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 241 140"
      width={size}
      height={size}
      fill={color}
      {...props}
    >
      <g transform="translate(30 0) skewX(-12)">
        <path d="M0 32H13L23 55V140H0ZM160 32H147L137 55V140H160ZM176 0H199V118H236V140H176Z" />
        <path d="M0 0H30L80 108L130 0H160V20H144L92 140H68L16 20H0Z" />
      </g>
    </svg>
  );
}
