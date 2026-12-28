import heroImage from "@/assets/living-room.jpg";
import { STUDIO } from "@/data/site";

const HeroSection = () => (
  <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden">
    <img
      src={heroImage}
      alt="Sunlit living room with linen curtains, a low sofa and tall plants"
      width={1920}
      height={1080}
      fetchPriority="high"
      className="absolute inset-0 h-full w-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/5" aria-hidden="true" />
    <div className="absolute inset-0 bg-gradient-to-r from-black/35 to-transparent md:via-transparent" aria-hidden="true" />

    <div className="container relative z-10 pb-16 pt-32 text-white md:pb-24">
      <h1 className="rise font-display text-6xl font-normal leading-none tracking-wide md:text-8xl">{STUDIO}</h1>
      <p className="rise mt-5 max-w-xl font-display text-2xl italic leading-snug text-white/90 [animation-delay:120ms] md:text-3xl">
        Interior photography that captures spaces with light, detail and atmosphere.
      </p>
      <div className="rise mt-10 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
        <a href="#contact" className="btn-light">
          Book a shoot
        </a>
        <a href="#portfolio" className="btn-ghost-light">
          View portfolio
        </a>
      </div>
    </div>
  </section>
);

export default HeroSection;
