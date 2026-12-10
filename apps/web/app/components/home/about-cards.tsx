// apps/web/components/sections/culture-cards.tsx
import { cn } from "@repo/ui/lib/cn";

export interface CultureValue {
  title: string;
  text: string;
  tone: string;
  count: string;
  para: string;
}

export interface CultureCardsProps {
  values?: CultureValue[];
  className?: string;
}

const defaultValues: CultureValue[] = [
  {
    title: "AI Banking",
    text: "Smart, automated digital banking for businesses. Instant onboarding, intelligent insights, and real-time account operations.",
    count: "3,969",
    para: "Transactions per second",
    tone: "navy",
  },
  {
    title: "Payments",
    text: "Fast, secure, and scalable payment infrastructure. Send and receive money globally with ease.",
    count: "1,675",
    para: "Validator nodes",
    tone: "navy",
  },
  {
    title: "Payouts",
    text: "Bulk, automated payouts built for high-volume businesses. Reliable, trackable, and lightning-fast disbursements.",
    count: "163,077,581,394",
    para: "Total transactions",
    tone: "navy",
  },
];

export function AbouCards({
  values = defaultValues,
  className,
}: CultureCardsProps) {
  return (
    <div aria-label="Our culture" className={cn("relative z-1", className)}>
      <div className="container">
        <div className="grid gap-md sm:grid-cols-2 lg:grid-cols-2">
          {values.map((value) => {
            return (
              <article
                key={value.title}
                className="bg-background-opacity backdrop-blur-[3px] rounded-xl"
              >
                <h5 className="text-28 text-foreground font-regular leading-tight tracking-tight">
                  {value.title}
                </h5>
                <p className="text-xs text-paragraph leading-relaxed">
                  {value.text}
                </p>
                <h5 className="text-28 text-foreground font-regular leading-tight tracking-tight">
                  {value.count}
                </h5>
                <p className="text-16 text-paragraph uppercase leading-relaxed">
                  {value.para}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
