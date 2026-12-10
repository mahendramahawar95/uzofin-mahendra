"use client";

import Logo from "../header/Logo";
import { cn } from "@repo/ui/lib/cn";
import { LinkedInIcon } from "../icons/LinkedInIcon";
import { InstagramIcon } from "../icons/InstagramIcon";
import { TwitterIcon } from "../icons/TwitterIcon";
import { FacebookIcon } from "../icons/FacebookIcon";
import ViewportAnimation from "../hooks/viewport-animation";

// Types
interface FooterLink {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

// Footer data
const columns: FooterColumn[] = [
  {
    heading: "Products",
    links: [
      { label: "AI Banking", href: "#" },
      { label: "Payment", href: "#" },
      { label: "Payout", href: "#" },
      { label: "Merchant Onboarding", href: "#" },
      { label: "FRM", href: "#" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Help Center", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Cookie Policy", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
  {
    heading: "Social",
    links: [
      {
        label: "Email",
        href: "mailto:hello@example.com",
        icon: <LinkedInIcon />,
      },
      { label: "LinkedIn", href: "#", icon: <TwitterIcon /> },
      { label: "Instagram", href: "#", icon: <InstagramIcon /> },
      { label: "GitHub", href: "#", icon: <FacebookIcon /> },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-background">
      <div className="container">
        <div className="border-gradient-top py-12">
          <div className="flex flex-col gap-10 lg:flex-row">
            {/* Brand Section */}
            <div className="w-full lg:w-[30%] animate-card-entry">
              <Logo />

              <p className="mt-4 text-16 text-paragraph">
                Experience the new age of payments with UzOFin and explore new
                growth opportunities to reach greater heights.
              </p>
            </div>

            {/* Footer Links */}
            <div className="w-full lg:w-[70%]">
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
                {columns.map((col) => (
                  <div key={col.heading}>
                    <span className="mb-4 block text-14 font-semibold text-brand-gradient-text-7">
                      {col.heading}
                    </span>

                    <ul className="space-y-2.5 ">
                      {col.links.map((link, index) => (
                        <li key={link.label}>
                          <ViewportAnimation
                            className={`[animation-delay:${index * 200}ms] w-full flex items-center gap-2`}
                            animation="animate-footer-item"
                          >
                            <a
                              href={link.href}
                              aria-label={link.icon ? link.label : undefined}
                              target={
                                link.href.startsWith("http")
                                  ? "_blank"
                                  : undefined
                              }
                              rel={
                                link.href.startsWith("http")
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                              className={cn(
                                "transition-colors hover:text-foreground",
                                link.icon
                                  ? "flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-foreground"
                                  : "text-16 text-paragraph",
                              )}
                            >
                              {link.icon || link.label}
                            </a>

                            {link.icon && <p> /uzofin</p>}
                          </ViewportAnimation>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-10 flex flex-col items-center justify-between gap-sm border-t border-border pt-6 sm:flex-row">
            <p className="text-14 text-paragraph font-regular">
              Copyright © {new Date().getFullYear()} UzOFin. All rights reserved
            </p>

            <div className="flex items-center gap-6">
              <p className="text-14 text-paragraph font-regular">India (EN)</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
