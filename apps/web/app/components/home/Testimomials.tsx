"use client";
import { Carousel, CarouselContent, CarouselItem, useCarousel } from "@repo/ui";
import Image from "next/image";
import { Section } from "../shared/section/section";
import { SectionHeading } from "../shared/section-heading/section-heading";
import { useIsMobile } from "../hooks/useWindowSize";

type Testimonial = {
  description: string;
  name: string;
  id: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Scalability & Integration",
    description:
      "Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. Know more",
  },
  {
    id: "2",
    name: "Step-by-step guide",
    description:
      "Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. Know more",
  },
  {
    id: "3",
    name: "SaaS based solution",
    description:
      "Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. Know more",
  },
  {
    id: "4",
    name: "Modern & clean design",
    description:
      "Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. Know more",
  },
  {
    id: "5",
    name: "Easy to customize",
    description:
      "Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. Know more",
  },
];

/* Minimum slides needed for the 3D loop to look right (center + 3 each side) */
const MIN_SLIDES = 7;

/* Repeats items until we reach MIN_SLIDES, so any count (1, 3, 5, 50...) works */
function fillSlides<T>(items: T[], min = MIN_SLIDES): T[] {
  if (items.length === 0) return [];
  if (items.length >= min) return items;
  const repeats = Math.ceil(min / items.length);
  return Array.from({ length: repeats }, () => items).flat();
}
interface CoverflowStyleProps {
  offset: number;
  isMobile: boolean;
}

const getCoverflowStyle = ({ offset, isMobile }: CoverflowStyleProps) => {
  const abs = Math.abs(offset);

  if (abs === 0) {
    return {
      transform: "translate3d(0px, 0px, 0px)",
      zIndex: 30,
      opacity: 1,
    };
  }

  if (abs === 1) {
    return {
      transform: `translate3d(0px, ${isMobile ? "-30px" : "-100px"}, 0px)`,
      zIndex: 20,
      opacity: 0.9,
    };
  }

  if (abs === 2) {
    return {
      transform: `translate3d(0px, 0px, 0px)`,
      zIndex: 10,
      opacity: 0.6,
    };
  }

  return {
    transform: `translate3d(0px, 0px, 0px)`,
    opacity: 0,
  };
};

function CoverflowSlide({
  index,
  total,
  children,
}: {
  index: number;
  total: number;
  children: React.ReactNode;
}) {
  const { selectedIndex } = useCarousel();
  const isMobile = useIsMobile();

  let offset = index - selectedIndex;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;

  return (
    <div
      className="h-full transition-all duration-500 ease-out will-change-transform"
      style={getCoverflowStyle({ offset, isMobile })}
    >
      {children}
    </div>
  );
}

export default function Testimomials({
  items = TESTIMONIALS,
}: {
  items?: Testimonial[];
}) {
  const slides = fillSlides(items);

  if (slides.length === 0) return null;

  return (
    <Section
      id="testimonial"
      className="relative w-full overflow-hidden bg-background py-2xl "
    >
      <Image
        src="/bg-industry.svg"
        alt=""
        fill
        priority
        className="absolute object-cover z-0 inset-0 left-0 top-0 h-full w-full"
      />
      <div className="container heading-content text-center mb-3xl">
        <SectionHeading
          headingClass="[animation-delay:200ms]"
          className="heading-content text-center mb-0 flex-col-reverse"
          align="center"
          heading={
            <>
              Industry{" "}
              <span className="text-brand-gradient-text-5">Standard</span>
            </>
          }
          descClass="text-body-lg text-color-3 [animation-delay:100ms]!"
          description="24/7 support"
        />
      </div>

      <Carousel
        opts={{ align: "center", loop: slides.length > 1 }}
        className="w-full mx-auto"
      >
        <CarouselContent className="py-2xl">
          {slides.map((t, index) => (
            <CarouselItem
              key={`${t.id}-${index}`}
              className="basis-[70.380%]  pt-0 sm:pt-xl  sm:basis-[50.380%] lg:basis-[26.380%] ps-6 "
            >
              <CoverflowSlide index={index} total={slides.length}>
                <div
                  className={`p-0 w-full  rounded-xl group animate-card-float relative overflow-hidden
                    border border-white/10 bg-background/20
                    backdrop-blur-[3px]

                    transition-all duration-500 ease-out
                    hover:-translate-y-2 hover:border-primary/50
                    hover:shadow-[0_12px_40px_rgba(171,94,255,0.16)]`}
                >
                  <div className="text-center  rounded-xl p-md ">
                    <h5 className="text-body mb-2 mt-0 font-regular text-white [-webkit-text-stroke:1px_#440178]">
                      {t.name}
                    </h5>
                    <p className="text-small text-foreground/80 mb-4 max-w-70 m-auto">
                      {t.description}
                    </p>
                  </div>
                </div>
              </CoverflowSlide>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </Section>
  );
}
