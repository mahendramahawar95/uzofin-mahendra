import type { Feature } from "../data/features";
import ViewportAnimation from "../hooks/viewport-animation";

interface FeatureCardProps {
  feature: Feature;
  index?: number;
}

export function FeatureCard({ feature, index = 0 }: FeatureCardProps) {
  return (
    <div
      style={{ animationDelay: `${index * 150}ms` }}
      className="animate-card-entry h-full"
    >
      <ViewportAnimation animation="animate-card-entry h-full">
        <article
          className={`${feature.margin} animate-icon-float h-full group  relative overflow-hidden rounded-xl
        border border-white/10 bg-background-opacity
        p-md backdrop-blur-[3px]

        transition-all duration-500 ease-out
        hover:-translate-y-2 hover:border-primary/50
        hover:shadow-[0_12px_40px_rgba(171,94,255,0.16)]`}
        >
          {/* Hover glow */}
          <div
            className="
          pointer-events-none absolute -right-16 -top-16
          h-40 w-40 rounded-full bg-primary/20
          opacity-0 blur-3xl transition-opacity duration-500
          group-hover:opacity-100
        "
          />

          <div className="relative z-10">
            <h5 className="mb-sm border-l-2 border-l-secondary pl-4 text-28 font-regular leading-tight tracking-tight text-foreground transition-colors duration-300 group-hover:text-secondary">
              {feature.title}
            </h5>

            <p className="mb-sm text-xs leading-relaxed text-paragraph">
              {feature.description}
            </p>

            <h5 className="dot-before mb-2 text-26 font-regular leading-tight tracking-tight text-foreground transition-transform duration-300 group-hover:translate-x-1">
              {feature.value}
            </h5>

            <p className="text-16 uppercase leading-relaxed text-paragraph">
              {feature.label}
            </p>
          </div>
        </article>
      </ViewportAnimation>
    </div>
  );
}
