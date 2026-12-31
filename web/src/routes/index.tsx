import { createFileRoute } from "@tanstack/react-router";

// components
import HeaderSection from "../components/index/HeaderSection";
import FooterSection from "../components/index/FooterSection";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center overflow-x-clip">
      <div className="flex w-full flex-col items-center p-4 pt-5">
        <HeaderSection />

        <main className="flex w-full flex-col items-center">
          <section
            aria-labelledby="hero-heading"
            className="mt-20 flex max-w-170 flex-col items-center gap-4 p-4 text-center"
          >
            <h1
              id="hero-heading"
              className="text-[clamp(1.5rem,5vw,2.1rem)] font-medium"
            >
              Check and try out my free open-source Machine Learning models
            </h1>
            <p className="font-sub text-foreground-secondary max-w-100 text-center text-sm">
              You can download a model, check the code, and see how it works
              from the documentation.
            </p>
          </section>

          <section
            aria-labelledby="algorithms-heading"
            className="mt-30 flex w-full max-w-250 flex-col items-center gap-5"
          >
            <h2 id="algorithms-heading" className="font-sub">
              Model Algorithms
            </h2>

            {/* just ingore it for now */}
            <div className="grid w-full grid-cols-2 gap-4 min-[900px]:grid-cols-3">
              <div className="h-80 flex-1 bg-gray-400"></div>
              <div className="h-80 flex-1 bg-gray-400"></div>
              <div className="h-80 flex-1 bg-gray-400"></div>
            </div>
            {/*  ======= */}
          </section>
        </main>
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
