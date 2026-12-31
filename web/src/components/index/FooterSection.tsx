import { useState } from "react";

// components
import IconAnimate from "../icon/animate/IconAnimate";

export default function FooterSection() {
  const [isHover, setIsHover] = useState(false);

  return (
    <div className="mt-10 flex w-full items-center justify-between p-4">
      <button
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
        className="hover:bg-background-secondary flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-150"
      >
        <IconAnimate name="world" size={18} animate={isHover} />
      </button>
      <p className="text-foreground-muted text-[10px] font-light italic">
        ViewML 2027
      </p>
      <div></div>
    </div>
  );
}
