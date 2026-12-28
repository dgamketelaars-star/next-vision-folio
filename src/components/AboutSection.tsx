import aboutImage from "@/assets/reading-nook.jpg";
import { STUDIO } from "@/data/site";

const principles = [
  { title: "Visual storytelling", description: "Every image tells the story of a space: its light, mood and design intent." },
  { title: "Attention to detail", description: "From composition to colour grading, nothing is overlooked." },
  { title: "Reliability", description: "A clear process from booking to final delivery. On time, every time." },
  { title: "Premium quality", description: "Magazine-worthy results that lift your brand and your properties." },
];

const AboutSection = () => (
  <section id="about" className="section bg-secondary" aria-labelledby="about-title">
    <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
      <img
        src={aboutImage}
        alt="Window seat with linen cushions, an open book and a cup of coffee"
        loading="lazy"
        width={1024}
        height={1024}
        className="aspect-[4/5] w-full object-cover"
      />
      <div>
        <h2 id="about-title" className="section-title">
          The eye behind the lens
        </h2>
        <div className="mt-8 max-w-xl space-y-5 leading-relaxed text-muted-foreground md:text-lg">
          <p>
            {STUDIO} is built on a deep appreciation for architecture, natural light and the quiet
            beauty of well-designed spaces.
          </p>
          <p>
            Every shoot is approached with patience and precision: waiting for the right light,
            finding the angle that tells the story of a room, and capturing the atmosphere that makes
            each space unique.
          </p>
          <p>
            Working closely with interior designers, architects and property owners, the goal is
            always the same: images that feel as refined and intentional as the spaces themselves.
          </p>
        </div>
      </div>
    </div>

    <div className="container mt-24">
      <h3 className="text-3xl md:text-4xl">Why {STUDIO}</h3>
      <dl className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((p) => (
          <div key={p.title} className="border-t border-foreground/20 pt-6">
            <dt className="font-display text-2xl">{p.title}</dt>
            <dd className="mt-2 text-muted-foreground">{p.description}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default AboutSection;
