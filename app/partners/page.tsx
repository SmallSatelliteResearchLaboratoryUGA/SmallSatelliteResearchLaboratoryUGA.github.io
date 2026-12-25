import Image from "next/image";
import { StarfieldBackground } from "@/components/ui/starfield";
import SectionDivider from "@/app/components/home/SectionDivider";
import { content, type Partner } from "@/lib/site-content";

const { partners } = content;

function PartnerCard({
  partner,
  className = "",
}: {
  partner: Partner;
  className?: string;
}) {
  return (
    <a
      href={partner.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`cursor-pointer block no-underline group w-[250px] h-[350px] ${className}`}
      style={{ perspective: "1000px" }}
    >
      <div
        className="relative w-full h-full transition-transform duration-700 ease-out group-hover:[transform:rotateY(180deg)]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front — logo */}
        <div
          className="absolute inset-0 bg-white rounded-[10%] shadow-[0_2px_6px_1px_#000000] p-8 overflow-hidden"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          <div className="relative w-full h-full">
            <Image
              src={partner.image}
              alt={partner.name}
              fill
              className="object-contain"
              unoptimized
            />
          </div>
        </div>

        {/* Back — description */}
        <div
          className="absolute inset-0 bg-[#BA0C2F] rounded-[10%] shadow-[0_2px_6px_1px_#000000] p-8 flex items-center justify-center"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="text-center">
            <h2 className="text-white! text-[22px] font-semibold leading-tight mb-3">
              {partner.name}
            </h2>
            <p className="text-white! text-[13px] leading-snug">
              {partner.description}
            </p>
          </div>
        </div>
      </div>
    </a>
  );
}

export default function PartnersPage() {
  return (
    <div className="bg-[#050508] text-white overflow-x-clip">
      {/* Hero */}
      <section className="min-h-[calc(100vh-76px)] flex items-center justify-center relative overflow-hidden text-center border-b border-white/10 px-4 py-24">
          <StarfieldBackground className="absolute" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(186,12,47,0.18),transparent_60%)] pointer-events-none" />
          <div className="relative z-10 max-w-4xl">
            <h1 className="text-5xl md:text-7xl mb-6 leading-tight uppercase tracking-[0.15em] text-[#ff2d5c] [text-shadow:0_0_14px_rgba(255,45,92,0.75)] animate-in fade-in slide-in-from-top-8 duration-1000 fill-mode-both">
              Partners & Affiliates
            </h1>
            <p className="text-lg md:text-xl text-white/85 leading-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
              {content.partnersPage.intro}
            </p>
          </div>
        </section>

        <SectionDivider />

        {/* Partner grid */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-sm italic tracking-wide text-[#ff2d5c] [text-shadow:0_0_10px_rgba(255,45,92,0.6)] mb-3">
                Hover to learn more
              </p>
              <h2 className="text-3xl md:text-4xl">Who We Work With</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[repeat(3,250px)] gap-8 justify-center">
              {partners.map((partner, index) => (
                <PartnerCard
                  key={`${partner.name}-${index}`}
                  partner={partner}
                  className={
                    index === partners.length - 1 && partners.length % 3 === 1
                      ? "md:col-start-2"
                      : ""
                  }
                />
              ))}
            </div>
          </div>
        </section>
    </div>
  );
}
