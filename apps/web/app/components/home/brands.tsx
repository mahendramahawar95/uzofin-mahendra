import { LogoMarquee } from "@repo/ui";
import { Section } from "../shared/section/section";

import Image from "next/image";

const logos = [
  {
    name: "Partner 1",
    image: (
      <Image
        src="/brand-1.svg"
        alt="Partner 1"
        width={114}
        height={38}
        className=" object-contain"
      />
    ),
  },
  {
    name: "Partner 2",
    image: (
      <Image
        src="/brand-2.svg"
        alt="Partner 2"
        width={114}
        height={38}
        className=" object-contain"
      />
    ),
    href: "https://example.com",
  },
  {
    name: "Partner 3",
    image: (
      <Image
        src="/brand-3.svg"
        alt="Partner 3"
        width={114}
        height={38}
        className=" object-contain"
      />
    ),
    href: "https://example.com",
  },
  {
    name: "Partner 4",
    image: (
      <Image
        src="/brand-4.svg"
        alt="Partner 4"
        width={114}
        height={38}
        className=" object-contain"
      />
    ),
    href: "https://example.com",
  },
  {
    name: "Partner 5",
    image: (
      <Image
        src="/brand-5.svg"
        alt="Partner 5"
        width={114}
        height={38}
        className=" object-contain"
      />
    ),
    href: "https://example.com",
  },
  {
    name: "Partner 6",
    image: (
      <Image
        src="/brand-6.svg"
        alt="Partner 6"
        width={114}
        height={38}
        className=" object-contain"
      />
    ),
    href: "https://example.com",
  },
  {
    name: "Partner 7",
    image: (
      <Image
        src="/brand-7.svg"
        alt="Partner 7"
        width={114}
        height={38}
        className=" object-contain"
      />
    ),
    href: "https://example.com",
  },
];

export default function Brands() {
  return (
    <Section className="bg-background py-md">
      <div className="container">
        <>
          <p className="mb-md text-center text-20 font-regular uppercase tracking-kicker text-color-3">
            Powering tools and integration for companies around the world
          </p>
          <LogoMarquee logos={logos} />
        </>
      </div>
    </Section>
  );
}
