import { Link } from "@tanstack/react-router";

import IconStatic from "../icon/static/IconStatic";

export default function HeaderSection() {
  return (
    <header className="flex w-full max-w-250 items-center justify-between">
      <Link to="/" aria-label="ViewML Home" className="text-foreground">
        <IconStatic name="view_ml" size={32} />
      </Link>

      <nav aria-label="Account navigation" className="flex gap-4">
        <Link
          to="/login"
          className="border-border flex h-8 cursor-pointer items-center rounded-full border px-4 text-sm"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="bg-accent flex cursor-pointer items-center rounded-full px-4 text-sm text-white"
        >
          Register
        </Link>
      </nav>
    </header>
  );
}
