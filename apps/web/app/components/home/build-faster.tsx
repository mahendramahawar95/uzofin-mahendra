import { Section } from "../shared/section/section";
import Image from "next/image";
import ViewportAnimation from "../hooks/viewport-animation";
import { SectionHeading } from "../shared/section-heading/section-heading";
import { AnimatedButton } from "../shared/animated-button/AnimatedButton";

export default function BuildFaster() {
  return (
    <Section className="relative pt-4xl pb-2xl sm:pb-5xl">
      <div className="bg-background w-full -z-10  h-full absolute top-0 left-0" />
      <ViewportAnimation
        animation="animate-image-zoom"
        className="absolute  z-0  inset-0 left-0 top-0 h-full w-full"
      >
        <Image
          src="/faster-bg.svg"
          alt=""
          fill
          priority
          className=" object-cover "
        />
      </ViewportAnimation>
      <div className="container">
        <div className="text-center mb-2xl">
          <SectionHeading
            className="heading-content text-center mb-0"
            align="center"
            heading={
              <>
                {" "}
                Build Faster with Our{" "}
                <span className="text-brand-gradient-text-5">
                  Powerful API’s?
                </span>
              </>
            }
            description="Plug into secure, developer-friendly financial API’s and launch in days, not months"
          />
          <ViewportAnimation
            className="[animation-delay:400ms]"
            animation="animate-banner-entry"
          >
            <AnimatedButton className=" mb-4" variant="primary">
              start building
            </AnimatedButton>
          </ViewportAnimation>
        </div>
      </div>
    </Section>
  );
}
