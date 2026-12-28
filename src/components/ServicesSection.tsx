import { services } from "@/data/site";

const ServicesSection = () => (
  <section id="services" className="section" aria-labelledby="services-title">
    <div className="container grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-24">
      <div>
        <h2 id="services-title" className="section-title">
          Services
        </h2>
        <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground md:text-lg">
          From a single holiday flat to a full architectural portfolio. Every shoot starts with a
          short call about the space and what the images need to do.
        </p>
      </div>
      <ul className="divide-y divide-border border-y border-border">
        {services.map((s) => (
          <li key={s.title} className="grid gap-2 py-8 md:grid-cols-[1fr_1.3fr] md:gap-10">
            <h3 className="text-2xl md:text-3xl">{s.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{s.description}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ServicesSection;
