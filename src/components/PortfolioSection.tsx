import { useCallback, useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import kitchen from "@/assets/kitchen.jpg";
import bedroom from "@/assets/bedroom.jpg";
import bathroom from "@/assets/bathroom.jpg";
import dining from "@/assets/dining-room.jpg";
import study from "@/assets/study.jpg";
import living from "@/assets/double-height-living.jpg";

const images = [
  { src: living, alt: "Open-plan living space with a double-height ceiling", span: "md:col-span-2 md:row-span-2" },
  { src: kitchen, alt: "Kitchen with marble countertops and brass fixtures", span: "" },
  { src: bedroom, alt: "Minimalist bedroom with linen bedding in warm tones", span: "" },
  { src: dining, alt: "Dining room with designer pendant lights at sunset", span: "" },
  { src: bathroom, alt: "Stone bathroom with a freestanding bathtub", span: "" },
  { src: study, alt: "Home office with built-in walnut bookshelves", span: "" },
];

const PortfolioSection = () => {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const lastIndex = useRef(0);
  if (index !== null) lastIndex.current = index;

  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <section id="portfolio" className="section" aria-labelledby="portfolio-title">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="portfolio-title" className="section-title">
            Selected work
          </h2>
          <p className="text-sm text-muted-foreground">{images.length} interiors · select one to enlarge</p>
        </div>

        <ul className="mt-12 grid auto-rows-[70vw] grid-cols-1 gap-3 sm:auto-rows-[44vw] sm:grid-cols-2 md:auto-rows-[24vw] md:grid-cols-3 md:gap-4 xl:auto-rows-[20rem]">
          {images.map((img, i) => (
            <li key={img.src} className={cn(img.span, i === 0 && "sm:col-span-2")}>
              <button
                ref={(el) => (tiles.current[i] = el)}
                type="button"
                onClick={() => setIndex(i)}
                className="group block h-full w-full overflow-hidden bg-secondary"
                aria-label={`Enlarge photo: ${img.alt}`}
              >
                <img
                  src={img.src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog.Root open={open} onOpenChange={(o) => !o && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[hsl(28_14%_8%/0.96)]" />
          <Dialog.Content
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 outline-none md:p-12"
            aria-describedby={undefined}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              tiles.current[lastIndex.current]?.focus();
            }}
          >
            {index !== null && (
              <>
                <Dialog.Title className="sr-only">{images[index].alt}</Dialog.Title>
                <figure className="flex max-h-full flex-col items-center">
                  <img
                    src={images[index].src}
                    alt={images[index].alt}
                    className="max-h-[78vh] w-auto max-w-full object-contain"
                  />
                  <figcaption className="mt-4 flex items-center gap-4 text-sm text-white/80">
                    <span className="tabular-nums">
                      {index + 1} / {images.length}
                    </span>
                    <span>{images[index].alt}</span>
                  </figcaption>
                </figure>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center text-white hover:bg-white/10 md:left-6"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-7 w-7" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center text-white hover:bg-white/10 md:right-6"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-7 w-7" strokeWidth={1.5} />
                </button>
                <Dialog.Close
                  className="absolute right-3 top-3 grid h-12 w-12 place-items-center text-white hover:bg-white/10 md:right-6 md:top-6"
                  aria-label="Close gallery"
                >
                  <X className="h-6 w-6" strokeWidth={1.5} />
                </Dialog.Close>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
};

export default PortfolioSection;
