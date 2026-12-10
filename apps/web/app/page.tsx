import About from "./components/home/about";
import HeroSection from "./components/home/banner";
import Brands from "./components/home/brands";
import BuildFaster from "./components/home/build-faster";
import FutureSection from "./components/home/future";
import Testimomials from "./components/home/Testimomials";
import WhyUzo from "./components/home/why-uzofine";

export default function Page() {
  return (
    <main className="flex flex-col items-center bg-background justify-between min-h-screen ">
      <HeroSection />
      <Brands />
      <About />
      <WhyUzo />
      <BuildFaster />
      <Testimomials />
      <FutureSection />
    </main>
  );
}
