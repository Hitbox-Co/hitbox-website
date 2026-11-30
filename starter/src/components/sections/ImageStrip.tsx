import Image from "next/image";

import type { ImageAsset } from "@/types";

type ImageStripProps = {
  label: string;
  images: ImageAsset[];
};

/**
 * Edge-to-edge strip of key art, hairline-gapped. From `md` the images share the
 * width equally; on phones the strip swipes and snaps, with the next frame
 * peeking in so it reads as scrollable.
 */
export function ImageStrip({ label, images }: ImageStripProps) {
  return (
    <section aria-label={label} className="bg-[#05081c] py-1">
      <ul className="scroll-rail flex snap-x snap-mandatory gap-1 overflow-x-auto md:overflow-visible">
        {images.map((image) => (
          <li
            key={image.src}
            className="relative aspect-[4/5] w-[78vw] shrink-0 snap-start overflow-hidden sm:aspect-[4/4.6] sm:w-[46vw] md:aspect-[4/3.4] md:w-auto md:min-w-0 md:flex-1 lg:aspect-[16/11]"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 34vw, 78vw"
              className="object-cover object-center"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
