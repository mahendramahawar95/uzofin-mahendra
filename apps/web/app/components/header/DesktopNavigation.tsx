import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { navigation } from "./navigation";

export default function DesktopNavigation() {
  return (
    <ul className="m-0 hidden list-none items-center gap-8 p-0 xl:flex">
      {navigation.map((item) => {
        const hasChildren = !!item.children?.length;
        const isWide = (item.children?.length ?? 0) > 6;

        return (
          <li key={item.href} className="group relative">
            <Link
              href={item.href}
              className="inline-flex items-center gap-1 py-2 font-medium text-color-20 text-16 no-underline transition-colors duration-300 hover:text-white"
            >
              {item.label}
              {hasChildren && (
                <ChevronDown
                  aria-hidden="true"
                  className="size-3.5 text-content-secondary transition-transform duration-300 group-hover:rotate-180 group-hover:text-primary group-focus-within:rotate-180"
                />
              )}
            </Link>

            {hasChildren && (
              <div className="pointer-events-none absolute left-1/2 top-full z-50 -translate-x-1/2 translate-y-2 pt-3 opacity-0 invisible transition-all duration-300 ease-out group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <ul
                  className={`m-0 bg-background grid list-none gap-1 rounded-xl border border-border/70 bg-card/95 p-2 shadow-xl shadow-black/10 backdrop-blur-xl ${
                    isWide ? "min-w-120 grid-cols-2" : "min-w-55 grid-cols-1"
                  }`}
                >
                  {item.children!.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className="group/link relative flex items-center rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 no-underline transition-all duration-200 hover:bg-primary/10 hover:pl-4 hover:text-primary focus-visible:bg-primary/10 focus-visible:text-primary focus-visible:outline-none"
                      >
                        <span className="absolute mr-2 left-2 h-1.5 w-1.5 scale-0 rounded-full bg-primary transition-transform duration-200 group-hover/link:scale-100" />
                        <span className="pl-1">{child.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
