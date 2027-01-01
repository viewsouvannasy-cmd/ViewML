import { createFileRoute } from "@tanstack/react-router";

// components
import HeaderSection from "../components/index/HeaderSection";
import HeroSection from "../components/index/HeroSection";
import FooterSection from "../components/index/FooterSection";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center overflow-x-clip">
      <div className="flex w-full flex-col items-center p-4 pt-5">
        {/* header */}
        <HeaderSection />

        {/* hero */}
        <HeroSection />
      </div>

      {/* footer */}
      <FooterSection />

      {/* shadow */}
      <div
        aria-hidden="true"
        className="bg-background pointer-events-none absolute bottom-40 -z-1 h-150 w-[150%] justify-center rounded-[50%] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="bg-background pointer-events-none absolute bottom-0 -z-1 h-140 w-[90%] justify-center rounded-[50%] blur-3xl"
      />

      {/* dot grid container */}
      <div
        aria-hidden="true"
        className="bg-background-grid-dots absolute bottom-0 -z-10 h-90 w-full bg-[radial-gradient(var(--dot)_1.5px,transparent_1.5px)] bg-size-[24px_24px] bg-center"
      />
    </div>
  );
}
