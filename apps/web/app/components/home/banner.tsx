import type { ReactNode } from "react";
import { cn } from "@repo/ui/lib/cn";
import { Section } from "../shared/section/section";
import Image from "next/image";
import { AnimatedButton } from "../shared/animated-button/AnimatedButton";
import ViewportAnimation from "../hooks/viewport-animation";

export interface HeroSectionProps {
  heading?: ReactNode;
  description?: ReactNode;
  /** Replace the default button (for example with a link-based CTA). */
  cta?: ReactNode;
  /** Replace the default gradient mesh + particle network. Pass `null` for none. */
  background?: ReactNode;
  className?: string;
}

export default function HeroSection({
  heading = (
    <>
      AI-powered{" "}
      <span className="text-brand-gradient-text">
        {" "}
        Banking & Payment Solutions{" "}
      </span>{" "}
      <br /> built for Modern Businesses
    </>
  ),
  description = "UzOfin brings intelligent automation, real-time payments, and seamless financial operations together so you can scale without friction.",

  className,
}: HeroSectionProps) {
  return (
    <>
      <Section
        className={cn(
          "relative isolate w-full overflow-hidden bg-background",
          className,
        )}
      >
        <div className="image-left absolute inset-y-0 -left-5 -z-10">
          <Image
            src="/frame-l.svg"
            alt="Hero background"
            width={300}
            height={360}
            priority
            className="h-[clamp(180px,35vw,560px)] w-[clamp(180px,40vw,600px)] object-contain"
          />
        </div>

        <div className="image-right absolute inset-y-0 -right-10 -top-2xl -z-10">
          <Image
            src="/frame-r.svg"
            alt="Hero background"
            width={300}
            height={360}
            priority
            className="h-[clamp(180px,35vw,560px)] w-[clamp(180px,40vw,600px)] object-contain"
          />
        </div>
        <div className="relative container text-center py-0 sm:py-md mt-5xl ">
          <ViewportAnimation
            animation="animate-banner-entry"
            className="[animation-delay:100ms]"
          >
            <h1 className="mt-sm font-medium text-h3 tracking-wide">
              {heading}
            </h1>
          </ViewportAnimation>
          <ViewportAnimation
            animation="animate-banner-entry"
            className="[animation-delay:250ms]"
          >
            <p className="mx-auto mb-lg mt-md max-w-170 text-small leading-8 text-paragraph">
              {description}
            </p>
          </ViewportAnimation>
          <ViewportAnimation
            animation="animate-banner-entry"
            className="[animation-delay:250ms] flex flex-wrap items-center justify-center gap-4"
          >
            <AnimatedButton variant="primary">start building</AnimatedButton>
            <AnimatedButton variant="outline">Read Docs</AnimatedButton>
          </ViewportAnimation>
        </div>
      </Section>
    </>
  );
}
