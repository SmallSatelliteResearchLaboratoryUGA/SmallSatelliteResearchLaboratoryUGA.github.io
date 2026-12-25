import SectionDivider from "@/app/components/home/SectionDivider";
import { content } from "@/lib/site-content";
import PublicationList from "./PublicationList";

export default function ResearchPage() {
  return (
    <div className="bg-[#050508] text-white overflow-x-clip">
      {/* Hero */}
      <section className="min-h-[calc(100vh-76px)] flex items-center justify-center relative overflow-hidden text-center border-b border-white/10 px-4 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(186,12,47,0.18),transparent_60%)] pointer-events-none" />
        <div className="relative z-10 max-w-4xl">
          <h1 className="text-5xl md:text-7xl mb-6 leading-tight uppercase tracking-[0.15em] text-[#ff2d5c] [text-shadow:0_0_14px_rgba(255,45,92,0.75)] animate-in fade-in slide-in-from-top-8 duration-1000 fill-mode-both">
            Publications & Research
          </h1>
          <p className="text-lg md:text-xl text-white/80 leading-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
            {content.publicationsPage.intro}
          </p>
        </div>
      </section>

      <SectionDivider />

      <PublicationList items={content.publications} />
    </div>
  );
}
