import type { IconStaticType } from "../../../../types/common";

export default function LaptopIcon({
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
      <path
        fillRule="evenodd"
        d="M47 115C47 84.6 71.6 60 102 60H410C440.4 60 465 84.6 465 115V342L505 396C509.5 402 512 409 512 416C512 436 496 452 476 452H36C16 452 0 436 0 416C0 409 2.5 402 7 396L47 342ZM77 115V332H435V115C435 101.2 423.8 90 410 90H102C88.2 90 77 101.2 77 115ZM70 362L30.5 415C29 418 31.5 422 35 422H477C480.5 422 483 418 481.5 415L442 362Z"
      />
      <rect x="200" y="120" width="112" height="30" rx="15" />
    </svg>
  );
}
