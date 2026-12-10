import { cn } from "@repo/ui/lib/cn";
import { HTMLAttributes, ReactNode } from "react";
import { Badge } from "../badge/badge";
import ViewportAnimation from "../../hooks/viewport-animation";

export interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  descClass?: string;
  headingClass?: string;
  badgeClass?: string;
  heading?: ReactNode;
  description?: ReactNode;
  badge?: string;
  flexRow?: boolean;
  badgeSecond?: boolean;
  align?: "left" | "center";
}

export function SectionHeading({
  descClass,
  headingClass,
  heading,
  description,
  align = "left",
  badge,
  className,
  flexRow,
  badgeSecond,
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-sm mb-lg",
        align === "center" && "items-center text-center",
        flexRow === true &&
          "lg:flex-row lg:tems-end  wrap-break-word lg:grid-cols-2 lg:justify-between lg:items-end",
        className,
      )}
      {...props}
    >
      <div className="wrapper">
        {badge && (
          <Badge
            className={`${badgeSecond === true && "bg-fadeBg border-border-2 border"} mb-0`}
            text={badge}
          />
        )}
        {heading && (
          <ViewportAnimation
            className="[animation-delay:100ms]"
            animation="animate-banner-entry"
          >
            <h2 className={cn("text-h1 ", headingClass)}>{heading}</h2>
          </ViewportAnimation>
        )}
      </div>

      {description && (
        <ViewportAnimation
          className="[animation-delay:200ms]"
          animation="animate-banner-entry"
        >
          <p
            className={cn(
              "max-w-[95ch] text-20 text-paragraph mt-1 ",
              flexRow === true && "lg:max-w-130",
              descClass,
            )}
          >
            {description}
          </p>
        </ViewportAnimation>
      )}
    </div>
  );
}
