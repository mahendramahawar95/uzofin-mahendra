import Link from "next/link";
import { Section } from "../shared/section/section";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "../shared/section-heading/section-heading";

export const features1 = [
  {
    id: "1",
    heading: "Unified Dashboard",
    text: "Manage banking, payments, and merchants from one centralized dashboard.",
    href: "https://example.com",
  },
  {
    id: "2",
    heading: "AI-Driven Decisions",
    text: "Automate approvals, verification, and financial operations with intelligent AI.",
    href: "https://example.com",
  },

  {
    id: "3",
    heading: "AI-Powered Payment Gateway",
    text: "Deliver smooth, secure, and intelligent checkout experiences.",
    href: "https://example.com",
  },
  {
    id: "4",
    heading: "AI-Powered Payment Gateway",
    text: "Deliver smooth, secure, and intelligent checkout experiences.",
    href: "https://example.com",
  },
  {
    id: "5",
    heading: "AI-Powered Payment Gateway",
    text: "Deliver smooth, secure, and intelligent checkout experiences.",
    href: "https://example.com",
  },
  {
    id: "6",
    heading: "AI-Powered Payment Gateway",
    text: "Deliver smooth, secure, and intelligent checkout experiences.",
    href: "https://example.com",
  },
];

export const features2 = [
  {
    id: "1",
    heading: "Multiple Payment Options",
    text: "Give customers the flexibility to pay using cards, digital wallets, and more.",
    href: "https://example.com",
  },
  {
    id: "2",
    heading: "Seamless Payment Automation",
    text: "Automate the entire payment journey, from authorization to settlement.",
    href: "https://example.com",
  },
  {
    id: "3",
    heading: "Transparent Pricing",
    text: "Enjoy clear, predictable pricing with no hidden surprises.",
    href: "https://example.com",
  },
  {
    id: "4",
    heading: "AI-Powered Payment Gateway",
    text: "Deliver smooth, secure, and intelligent checkout experiences.",
    href: "https://example.com",
  },
  {
    id: "5",
    heading: "AI-Powered Payment Gateway",
    text: "Deliver smooth, secure, and intelligent checkout experiences.",
    href: "https://example.com",
  },
  {
    id: "6",
    heading: "AI-Powered Payment Gateway",
    text: "Deliver smooth, secure, and intelligent checkout experiences.",
    href: "https://example.com",
  },
];

export const features3 = [
  {
    id: "1",
    heading: "Enterprise-Grade Security",
    text: "Protect customer data and transactions with robust encryption and security.",
    href: "https://example.com",
  },
  {
    id: "2",
    heading: "Developer-Friendly APIs",
    text: "Integrate payment capabilities and launch faster with flexible APIs.",
    href: "https://example.com",
  },
  {
    id: "3",
    heading: "Scalable Infrastructure",
    text: "Grow confidently with infrastructure built for startups and enterprises.",
    href: "https://example.com",
  },
  {
    id: "4",
    heading: "AI-Powered Payment Gateway",
    text: "Deliver smooth, secure, and intelligent checkout experiences.",
    href: "https://example.com",
  },
  {
    id: "5",
    heading: "AI-Powered Payment Gateway",
    text: "Deliver smooth, secure, and intelligent checkout experiences.",
    href: "https://example.com",
  },
  {
    id: "6",
    heading: "AI-Powered Payment Gateway",
    text: "Deliver smooth, secure, and intelligent checkout experiences.",
    href: "https://example.com",
  },
];

export default function WhyUzo() {
  return (
    <Section className="bg-background py-md overflow-hidden">
      <div className="container">
        <>
          <div className="heading-content text-center mb-3xl">
            <SectionHeading
              align="center"
              heading={
                <>
                  Why{" "}
                  <span className="text-brand-gradient-text-5">UzOFin?</span>
                </>
              }
              description="Discover endless creativity with PromptVerse. Generate diverse content effortlessly using prompts. Stay updated with real-time trends, automate tasks, and extract insights from any document or URL. All within a sleek, futuristic design. Create more, effortlessly."
            />
          </div>

          <div className="flex  mb-2xl w-max gap-2xl opacity-100 animate-marquee-2 [animation-direction:reverse] hover:[animation-play-state:paused]">
            {features1.map((feature) => (
              <Link
                href={feature.href}
                key={feature.id}
                className="transition relative duration-300"
              >
                <ArrowRight className="absolute size-4 right-0 top-0 -rotate-45" />
                <h5 className="text-20  mb-2 opacity-100  text-foreground ">
                  {feature.heading}
                </h5>
                <span className="mb-md opacity-100! text-brand-gradient-text-4 font-regular uppercase tracking-kicker">
                  {feature.text}
                </span>
              </Link>
            ))}
          </div>
          <div className="flex mb-2xl w-max gap-2xl opacity-100 animate-marquee-3 hover:[animation-play-state:paused]">
            {features2.map((feature) => (
              <Link
                href={feature.href}
                key={feature.id}
                className="transition nimate-feature-reveal relative duration-300"
              >
                <ArrowRight className="absolute size-4 right-0 top-0 -rotate-45" />
                <h5 className="text-20 mb-2 opacity-100  text-foreground ">
                  {feature.heading}
                </h5>
                <span className="mb-md opacity-100! text-brand-gradient-text-4 font-regular uppercase tracking-kicker">
                  {feature.text}
                </span>
              </Link>
            ))}
          </div>
          <div className="flex mb-2xl w-max gap-2xl opacity-100 animate-marquee-2 [animation-direction:reverse] hover:[animation-play-state:paused]">
            {features3.map((feature) => (
              <Link
                href={feature.href}
                key={feature.id}
                className="transition nimate-feature-reveal relative duration-300"
              >
                <ArrowRight className="absolute size-4 right-0 top-0 -rotate-45" />
                <h5 className="text-20 mb-2 opacity-100  text-foreground ">
                  {feature.heading}
                </h5>
                <span className="mb-md opacity-100! text-brand-gradient-text-4 font-regular uppercase tracking-kicker">
                  {feature.text}
                </span>
              </Link>
            ))}
          </div>
        </>
      </div>
    </Section>
  );
}
