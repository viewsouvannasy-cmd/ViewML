import { WorldIcon } from "./icon-animate-lists/WorldIcon";

// types
import type { IconAnimateType } from "../../../types/common";
import type { ComponentType } from "react";

const icons = {
  world: WorldIcon,
} satisfies Record<string, ComponentType<IconAnimateType>>;

type IconName = keyof typeof icons;

interface Props extends IconAnimateType {
  name: IconName;
}

export default function IconAnimate({ name, ...props }: Props) {
  const Component = icons[name];
  return <Component {...props} />;
}
