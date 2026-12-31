import { useState } from "react";

// components
import IconStatic from "../icon/static/IconStatic";
import IconAnimate from "../icon/animate/IconAnimate";

// hooks
import useTheme from "../../hooks/useTheme";

import type { Theme } from "../../hooks/useTheme";

export default function FooterSection() {
  const [isHover, setIsHover] = useState(false);

  const { theme, changeTheme } = useTheme();

  function isCurrentTheme(value: Theme) {
    return theme === value ? "text-foreground" : "text-foreground-muted";
  }

  return (
    <div className="mt-10 flex w-full items-center justify-between p-4">
      <div className="flex flex-1">
        <button
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
          className="hover:bg-background-secondary flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-150"
        >
          <IconAnimate name="world" size={18} animate={isHover} />
        </button>
      </div>

      <div className="flex flex-1 justify-center">
        <p className="text-foreground-muted text-[10px] font-light italic">
          ViewML 2027
        </p>
      </div>

      <div className="flex flex-1 justify-end">
        <div className="border-background-secondary bg-background/70 flex h-8 items-center rounded-full border px-1">
          <button
            onClick={() => changeTheme("system")}
            className={`theme-button ${isCurrentTheme("system")}`}
          >
            <IconStatic
              name="laptop"
              size={theme == "system" ? 13.5 + 3 : 13.5}
              strokeWidth={10}
            />
          </button>
          <button
            onClick={() => changeTheme("light")}
            className={`theme-button ${isCurrentTheme("light")}`}
          >
            <IconStatic
              name="sun"
              size={theme == "light" ? 14 + 3 : 14}
              strokeWidth={10}
            />
          </button>
          <button
            onClick={() => changeTheme("dark")}
            className={`theme-button ${isCurrentTheme("dark")}`}
          >
            <IconStatic
              name="moon"
              size={theme == "dark" ? 12 + 3 : 12}
              strokeWidth={30}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
