import ViewMLIcon from "./icon-static-lists/ViewMLIcon";
import WorldIcon from "./icon-static-lists/WorldIcon";
import SunIcon from "./icon-static-lists/SunIcon";
import MoonIcon from "./icon-static-lists/MoonIcon";
import LaptopIcon from "./icon-static-lists/LaptopIcon";

// types
import type { IconStaticType } from "../../../types/common";
import type { ComponentType } from "react";

const icons = {
  view_ml: ViewMLIcon,
  world: WorldIcon,
  sun: SunIcon,
  moon: MoonIcon,
  laptop: LaptopIcon,
} satisfies Record<string, ComponentType<IconStaticType>>;

type IconName = keyof typeof icons;

interface Props extends IconStaticType {
  name: IconName;
}

export default function IconStatic({ name, ...props }: Props) {
  const Component = icons[name];
  return <Component {...props} />;
}
