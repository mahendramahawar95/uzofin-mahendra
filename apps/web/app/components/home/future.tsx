import { Section } from "../shared/section/section";
import Image from "next/image";
import ViewportAnimation from "../hooks/viewport-animation";
import { SectionHeading } from "../shared/section-heading/section-heading";
import { AnimatedButton } from "../shared/animated-button/AnimatedButton";

export default function FutureSection() {
  return (
    <>
      <Section className="isolate w-full py-3xl bg-background">
        <div className="relative container text-center ">
          <div className="relative w-full ">
            <SectionHeading
              headingClass="py-3xl max-w-200 m-auto"
              className="heading-content text-center mb-0 flex-col-reverse"
              align="center"
              heading={
                <>
                  The future of your industry
                  <span className="text-brand-gradient-text-6">
                    {" "}
                    starts here{" "}
                  </span>
                </>
              }
            />
            <ViewportAnimation
              animation="animate-image-zoom"
              className="absolute -left-0 sm:-left-18.25! -z-10 inset-0  top-0 h-full w-full"
            >
              <Image
                src="/future.svg"
                alt=""
                fill
                priority
                className="animate-icon-float object-contain"
              />
            </ViewportAnimation>
          </div>

          <div className="">
            <ViewportAnimation
              className="[animation-delay:400ms] flex -mt-2xl flex-wrap items-center justify-center gap-4"
              animation="animate-banner-entry"
            >
              <AnimatedButton variant="primary">Book A Demo</AnimatedButton>
              <AnimatedButton variant="outline">Build AI</AnimatedButton>
            </ViewportAnimation>
          </div>
        </div>
      </Section>
    </>
  );
}
