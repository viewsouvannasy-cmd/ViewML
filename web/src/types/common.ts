import type { SVGProps } from "react";

export interface IconStaticType extends SVGProps<SVGSVGElement> {
  size?: number;
}

export interface IconAnimateType extends IconStaticType {
  animate: boolean;
  duration?: number; // the number is in seconds exmaple: 1 = one second
}
