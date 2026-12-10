import { cn } from "../../lib/cn";

export interface PartnerLogo {
  name: string;
  image: React.ReactNode;
  href?: string;
}

interface LogoMarqueeProps {
  logos: PartnerLogo[];
  reverse?: boolean;
  className?: string;
  trackClassName?: string;
}

function LogoList({
  logos,
  hidden,
}: {
  logos: PartnerLogo[];
  hidden?: boolean;
}) {
  return (
    <ul
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-16 pe-16"
    >
      {logos.map((logo) => {
        const content = (
          <div className="opacity-60  transition duration-300 group-hover/logo:opacity-100">
            {logo.image}
          </div>
        );

        return (
          <li key={logo.name} className="group/logo shrink-0">
            {logo.href ? (
              <a
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={hidden ? -1 : undefined}
              >
                {content}
              </a>
            ) : (
              content
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function LogoMarquee({
  logos,
  reverse = false,
  className,
  trackClassName,
}: LogoMarqueeProps) {
  return (
    <div dir="ltr" className={cn("group overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max animate-marquee hover:[animation-play-state:paused]",
          reverse && "[animation-direction:reverse]",
          trackClassName,
        )}
      >
        <LogoList logos={logos} />
        <LogoList logos={logos} hidden />
      </div>
    </div>
  );
}
