import { createFileRoute } from "@tanstack/react-router";

// components
import { HeaderSection } from "../components/index/HeaderSection";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="h-dvh w-dvw">
      <div className="flex flex-col items-center p-4">
        <HeaderSection />

        <div className="mt-20 flex max-w-180 flex-col items-center gap-4 p-4 text-center">
          <h1 className="text-[clamp(1.5rem,5vw,2.3rem)] font-medium">
            Check and try out my Machine Learning free open source model
          </h1>
          <p className="font-sub max-w-100 text-center text-sm">
            You guys can download a model, see the code and see how model work
            by the docs of the model
          </p>
        </div>
      </div>
    </div>
  );
}
