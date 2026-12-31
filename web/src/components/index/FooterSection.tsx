import { useState } from "react";

// components
import IconStatic from "../icon/static/IconStatic";
import IconAnimate from "../icon/animate/IconAnimate";

// hooks
import useTheme from "../../hooks/useTheme";

import type { Theme } from "../../hooks/useTheme";

const THEME_OPTIONS: Array<{
  value: Theme;
  label: string;
  icon: "laptop" | "sun" | "moon";
  size: number;
  strokeWidth: number;
}> = [
  {
    value: "system",
    label: "Use system theme",
    icon: "laptop",
    size: 13.5,
    strokeWidth: 10,
  },
  {
    value: "light",
    label: "Use light theme",
    icon: "sun",
    size: 14,
    strokeWidth: 10,
  },
  {
    value: "dark",
    label: "Use dark theme",
    icon: "moon",
    size: 12,
    strokeWidth: 30,
  },
];

export default function FooterSection() {
  const [isHover, setIsHover] = useState(false);

  const { theme, changeTheme } = useTheme();

  function isCurrentTheme(value: Theme) {
    return theme === value ? "text-foreground" : "text-foreground-muted";
  }

  return (
    <footer className="mt-10 flex w-full items-center justify-between p-4">
      <div className="flex flex-1">
        <button
          type="button"
          aria-label="Change language"
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
          className="hover:bg-background-secondary flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-150"
        >
          <IconAnimate
            name="world"
            size={18}
            animate={isHover}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 justify-center">
        <p className="text-foreground-muted text-[10px] font-light italic">
          <small className="text-inherit">ViewML 2027</small>
        </p>
      </div>

      <div className="flex flex-1 justify-end">
        <div
          role="group"
          aria-label="Theme switcher"
          className="border-background-secondary bg-background/70 flex h-8 items-center rounded-full border px-1"
        >
          {THEME_OPTIONS.map(({ value, label, icon, size, strokeWidth }) => {
            const isSelected = theme === value;

            return (
              <button
                key={value}
                type="button"
                aria-label={label}
                aria-pressed={isSelected}
                onClick={() => changeTheme(value)}
                className={`theme-button ${isCurrentTheme(value)}`}
              >
                <IconStatic
                  name={icon}
                  size={isSelected ? size + 3 : size}
                  strokeWidth={strokeWidth}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
