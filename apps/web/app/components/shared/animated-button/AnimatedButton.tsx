import { Button } from "@repo/ui";
import { cn } from "@repo/ui/lib/cn";
import { ArrowRight } from "lucide-react";

interface AnimatedButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
  onClick?: () => void;
}

export function AnimatedButton({
  children,
  variant = "primary",
  className,
  onClick,
}: AnimatedButtonProps) {
  return (
    <Button
      onClick={onClick}
      variant="ghost"
      className={cn(
        "group relative sm:w-fit w-full inline-flex items-center gap-2 overflow-hidden",
        "rounded-[100px]! px-6 py-3 font-medium uppercase text-white",
        "transition-all duration-300",
        variant === "primary" &&
          "border border-brand-gradient bg-[linear-gradient(98.88deg,#8C01FA_-2.99%,#000000_102.28%)] opacity-90 hover:opacity-100",
        variant === "outline" &&
          "border border-brand-gradient-2 bg-transparent hover:bg-color-1",
        className,
      )}
    >
      <span className="relative z-10 text-16">{children}</span>

      <span
        className="relative z-10 block size-3.5 overflow-hidden"
        aria-hidden="true"
      >
        <ArrowRight className="absolute inset-0 size-3.5 translate-x-0 opacity-100 transition-all duration-300 ease-out group-hover:translate-x-full group-hover:opacity-0" />

        <ArrowRight className="absolute inset-0 size-3.5 -translate-x-full opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100" />
      </span>
    </Button>
  );
}
