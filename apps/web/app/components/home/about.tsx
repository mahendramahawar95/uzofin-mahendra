import Image from "next/image";
import { Section } from "../shared/section/section";
import { AnimatedCount } from "../../../components/counts/animated-count";
import { features } from "../data/features";
import { FeatureCard } from "../featurecards/feature-card";

export default function About() {
  return (
    <Section className="relative w-full min-w-0 overflow-hidden py-3xl ">
      <div className="absolute z-0 inset-0 left-0 top-0 h-full w-full ">
        <Image
          src="/about-bg.svg"
          alt=""
          fill
          priority
          className="absolute object-cover -z-10 inset-0  top-0 h-full w-full"
        />
      </div>
      <div className="container">
        <div className="grid gap-md sm:grid-cols-1 lg:grid-cols-2">
          <div className="image-section">
            <h5 className="text-foreground font-regular relative z-10  text-h5 ">
              Your Business Pays Are Now Faster and Secure
            </h5>
            <div className="group relative mt-2xl ">
              <div className="animate-ring-pulse flex justify-center transition-transform duration-700 ease-out group-hover:scale-105">
                <div className="animate-ring-spin w-[clamp(220px,42vw,440px)] transition-all duration-700 ease-out group-hover:[animation-play-state:paused] group-hover:rotate-12">
                  <Image
                    src="/ring.svg"
                    alt="Hero background"
                    width={500}
                    height={526}
                    priority
                    className="h-auto w-full object-contain transition-all duration-700 ease-out group-hover:drop-shadow-[0_0_30px_rgba(171,94,255,0.45)]"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="content-section relative z-10 flex text-center sm:text-left flex-col gap-lg pl-0 sm:pl-5xl">
            <div className="content-inner">
              <AnimatedCount
                value={11.5}
                decimals={1}
                suffix="M+"
                className="text-display font-regular text-brand-gradient-text-1"
              />
              <p className="text-16 text-paragraph ">
                Transactions processed monthly
              </p>
            </div>
            <div className="content-inner">
              <AnimatedCount
                value={99.9}
                decimals={1}
                suffix="%"
                className="text-display font-regular text-brand-gradient-text-2"
              />
              <p className="text-16 text-paragraph">
                Platform uptime and reliability
              </p>
            </div>
            <div className="content-inner">
              <AnimatedCount
                value={70}
                decimals={1}
                suffix={
                  <>
                    % <span className="text-h3">Faster</span>
                  </>
                }
                className="text-display font-regular text-brand-gradient-text-3"
              />
              <p className="text-16 text-paragraph">
                Merchant onboarding with AI automation
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2xl lg:flex-row">
          <div className="csection-left w-full lg:w-[35%] mt-lg pt-lg sm:mt-5xl sm:pt-4xl">
            <h4 className="text-h4 text-foreground max-w-100 relative z-10 ">
              Our Intelligent Financial Suite
            </h4>
            <p className="text-16 max-w-70 mt-sm text-paragraph relative z-10 ">
              Tools that accelerate every step of your financial workflow.
            </p>
          </div>
          <div className="w-full lg:w-[65%]">
            <div className="grid grid-cols-1 gap-md sm:grid-cols-2 ">
              {features.map((feature, index) => (
                <FeatureCard
                  key={feature.title}
                  feature={feature}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
