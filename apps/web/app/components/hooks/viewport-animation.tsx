"use client";

import { cn } from "@repo/ui/lib/cn";
import { useInView } from "./use-in-view";

interface ViewportAnimationProps {
  children: React.ReactNode;
  animation: string;
  className?: string;
}

export default function ViewportAnimation({
  children,
  animation,
  className,
}: ViewportAnimationProps) {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={cn(className, "opacity-0", isInView && animation)}
    >
      {children}
    </div>
  );
}
