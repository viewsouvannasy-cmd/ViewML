import { useState } from "react";

// components
import LinearRegressionChart from "../../components/index/model_chart/LinearRegressionChart";

// hooks
import useTheme from "../../hooks/useTheme";

type HoverModel = "regression" | "classification" | "neural_netwrok" | null;

export default function HeroSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [isHover, setIsHover] = useState<HoverModel>(null);

  function isHovering(value: HoverModel) {
    return isHover === value;
  }

  return (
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
          You can download a model, check the code, and see how it works from
          the documentation.
        </p>
      </section>

      <section
        aria-labelledby="algorithms-heading"
        className="mt-30 flex w-full max-w-250 flex-col items-center gap-5"
      >
        <h2 id="algorithms-heading" className="font-sub">
          Model Algorithms
        </h2>

        <div className="grid w-full grid-cols-1 gap-4 min-[680px]:grid-cols-2 min-[900px]:grid-cols-3">
          {/* item */}
          <div
            className="border-border bg-background/80 flex min-h-80 flex-1 cursor-pointer flex-col gap-5 rounded-2xl border p-4"
            onMouseEnter={() => setIsHover("regression")}
            onMouseLeave={() => setIsHover(null)}
          >
            <LinearRegressionChart
              height="50%"
              width="100%"
              targetColor={isDark ? "#60a5fa" : "#2563eb"}
              lineColor={isDark ? "" : "#f97316"}
              animate={isHovering("regression")}
              duration={0.5}
            />
            <div className="flex flex-col gap-1">
              <p className="text-foreground text-lg font-medium">
                Linear Regression
              </p>
              <span className="text-foreground-secondary font-sub text-sm">
                Predicts a numeric value from one or more input features
              </span>
            </div>
          </div>
          <div className="h-80 flex-1 bg-gray-400"></div>
          <div className="h-80 flex-1 bg-gray-400"></div>
        </div>
      </section>
    </main>
  );
}
