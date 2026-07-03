import Image from "next/image";
import Reveal from "@/components/ui/Reveal";

const BGS = ["F5E0E0", "F5E5E0", "F5E8EA", "E5EAF0", "F2ECEC", "FDF5F5"];

export default function UgcGallery() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <Reveal className="text-center mb-12">
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
            Instagram
          </p>
          <h2 className="font-cormorant text-3xl md:text-4xl mt-3 tracking-wide">
            #PHARMA21
          </h2>
        </Reveal>

        <div className="grid grid-cols-3 gap-2 md:gap-3">
          {BGS.map((bg, i) => (
            <a
              key={i}
              href="#"
              className="group relative aspect-square bg-white border border-pharma-line overflow-hidden"
            >
              <Image
                src={`https://placehold.co/400x400/${bg}/4a4a4a?text=%23PHARMA21`}
                alt={`ユーザー投稿 ${i + 1}`}
                fill
                sizes="(max-width:768px) 33vw, 20vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </a>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-block font-jost text-[11px] tracking-[0.18em] uppercase border border-pharma-ink px-8 py-3.5 hover:bg-pharma-ink hover:text-pharma-cream transition-colors"
          >
            Instagramをフォロー
          </a>
        </div>
      </div>
    </section>
  );
}
