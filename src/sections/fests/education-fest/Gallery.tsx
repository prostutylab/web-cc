import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { FEST } from "@/content/educationFest";

// Photos from the fest. Hidden while FEST.gallery is empty (the project has no
// photos of the event yet). Add images to the list in content/educationFest.ts
// and this section appears by itself.
export default function GallerySection() {
  if (FEST.gallery.length === 0) return null;

  return (
    <section
      aria-labelledby="fest-gallery-title"
      className="bg-surface py-14 lg:py-20"
    >
      <Container>
        <SectionHeading
          eyebrow="Photos"
          title="From the fest"
          id="fest-gallery-title"
        />
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
          {FEST.gallery.map((photo) => (
            <li key={photo.src}>
              <figure className="overflow-hidden rounded-xl border border-border">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover"
                  />
                </div>
                {photo.caption && (
                  <figcaption className="p-3 text-sm text-muted">
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
