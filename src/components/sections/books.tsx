import Image from "next/image";
import { SectionHeading, FadeIn } from "@/components/motion";
import { books } from "@/data/misc";

export function Books() {
  return (
    <section className="section-padding border-t border-border">
      <div className="container-narrow">
        <SectionHeading
          title="Bookshelf"
          subtitle="The reading that shaped how I think about investing and building."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {books.map((book, i) => (
            <FadeIn key={book.title} delay={i * 0.05}>
              <div className="group cursor-default">
                <div className="relative mb-3 aspect-[2/3] overflow-hidden rounded-md border border-border bg-card transition-colors group-hover:border-foreground/20 group-hover:shadow-md">
                  <Image
                    src={book.cover}
                    alt={`${book.title} by ${book.author}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 16vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <h3 className="text-xs font-semibold leading-tight">{book.title}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{book.author}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
