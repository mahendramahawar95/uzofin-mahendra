"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation } from "./navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { AnimatedButton } from "../shared/animated-button/AnimatedButton";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Menu trigger */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="xl:hidden flex size-11.5 items-center justify-center rounded-full bg-primary text-white transition-transform hover:scale-105"
      >
        <Menu size={22} />
      </button>

      {/* Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 xl:hidden">
          {/* Overlay */}
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 size-full cursor-default bg-black/60 backdrop-blur-sm animate-fade-in"
          />

          {/* Sidebar */}
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="absolute inset-y-0 h-screen right-0 flex w-[min(380px,88vw)] flex-col overflow-y-auto bg-white p-6 shadow-2xl animate-fade-in-right"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border pb-6">
              <div>
                <span className="text-xl font-bold tracking-tight text-primary">
                  UzOFin
                </span>
                <p className="mt-1 text-xs text-gray-500">
                  Payments. Simplified.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex size-10 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition-colors hover:bg-gray-200"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-8">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
                Navigation
              </p>

              <ul className="m-0 list-none p-0">
                {navigation.map((item, index) => (
                  <li
                    key={item.href}
                    style={{ animationDelay: `${index * 70}ms` }}
                    className="animate-fade-in-up border-b border-gray-100"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between py-4 text-lg font-medium text-gray-800 transition-colors hover:text-primary"
                    >
                      {item.label}

                      <ArrowRight
                        size={18}
                        className="-translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Bottom CTA */}
            <div className="mt-auto rounded-2xl bg-linear-to-br from-[#8C01FA] to-[#450080] p-5 text-white">
              <p className="text-lg font-semibold">Ready to get started?</p>

              <p className="mt-2 text-sm text-white/75">
                Build smarter payment experiences with UzOFin.
              </p>

              <div
                onClick={() => setOpen(false)}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full text-sm font-semibold text-primary transition-transform hover:scale-[1.02]"
              >
                <AnimatedButton className=" mb-3" variant="primary">
                  start building
                </AnimatedButton>
              </div>
            </div>

            <p className="pt-5 text-center text-xs text-gray-400">
              © {new Date().getFullYear()} UzOFin. All rights reserved.
            </p>
          </aside>
        </div>
      )}
    </>
  );
}
