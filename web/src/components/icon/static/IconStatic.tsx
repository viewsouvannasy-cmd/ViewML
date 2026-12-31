import { ViewMLIcon } from "./icon-static-lists/ViewMLIcon";
import { WorldIcon } from "./icon-static-lists/WorldIcon";

// types
import type { IconStaticType } from "../../../types/common";
import type { ComponentType } from "react";

const icons = {
  view_ml: ViewMLIcon,
  world: WorldIcon,
} satisfies Record<string, ComponentType<IconStaticType>>;

type IconName = keyof typeof icons;

interface Props extends IconStaticType {
  name: IconName;
}

export default function IconStatic({ name, ...props }: Props) {
  const Component = icons[name];
  return <Component {...props} />;
}
