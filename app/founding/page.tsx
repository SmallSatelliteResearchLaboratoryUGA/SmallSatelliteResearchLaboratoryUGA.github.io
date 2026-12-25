import FadeInSection from "@/app/components/home/FadeInSection";
import SectionDivider from "@/app/components/home/SectionDivider";
import RichText from "@/app/components/RichText";
import { content, type Milestone } from "@/lib/site-content";

function TimelineNode({
  entry,
  index,
}: {
  entry: Milestone;
  index: number;
}) {
  const isRight = index % 2 === 1;

  return (
    <div className="relative mb-12 md:mb-16">
      {/* Center dot */}
      <div className="hidden md:block absolute left-1/2 top-6 -translate-x-1/2 z-10">
        <div className="w-4 h-4 rounded-full bg-[#ff2d5c] shadow-[0_0_15px_rgba(255,45,92,0.9),0_0_25px_rgba(186,12,47,0.6)]" />
        <div className="absolute inset-0 w-4 h-4 rounded-full bg-[#ff2d5c] animate-ping opacity-30" />
      </div>

      <div
        className={`flex flex-col md:flex-row items-start gap-4 md:gap-8 ${
          isRight ? "md:flex-row-reverse" : ""
        }`}
      >
        {/* Card */}
        <div className="w-full md:w-5/12">
          <article className="group relative rounded-2xl border border-white/10 bg-white/[0.03] hover:border-[rgba(255,45,92,0.45)] hover:bg-white/[0.05] transition duration-300">
            <div className="px-5 md:px-6 py-4 border-b border-white/10">
              <h3
                className="text-xl md:text-2xl text-[#ff2d5c] [text-shadow:0_0_10px_rgba(255,45,92,0.6)] leading-tight"
                style={{ textAlign: isRight ? "right" : "left" }}
              >
                {entry.title}
              </h3>
            </div>
            <div
              className="px-5 md:px-6 py-5 text-white/85 leading-7 [&_a]:text-[#ff2d5c] [&_a]:underline [&_a:hover]:text-white [&_a:hover]:[text-shadow:0_0_10px_rgba(255,45,92,0.9)] [&_a]:transition"
              style={{ textAlign: isRight ? "right" : "left" }}
            >
              <RichText text={entry.text} />
              {entry.video && (
                <iframe
                  width="100%"
                  height="220"
                  src={entry.video.replace("/watch?v=", "/embed/")}
                  title={entry.title}
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="mt-4 rounded-lg border border-white/10"
                />
              )}
            </div>
            {/* Pointer arrow toward center line */}
            <div
              aria-hidden
              className={`hidden md:block absolute top-6 w-0 h-0 border-y-[10px] border-y-transparent ${
                isRight
                  ? "right-full border-r-[10px] border-r-[rgba(255,45,92,0.45)]"
                  : "left-full border-l-[10px] border-l-[rgba(255,45,92,0.45)]"
              }`}
            />
          </article>
        </div>

        {/* Date */}
        <div
          className={`w-full md:w-5/12 md:pt-5 ${
            isRight ? "md:text-left" : "md:text-right"
          }`}
        >
          <time className="inline-block text-sm md:text-base uppercase tracking-[0.25em] text-white font-semibold px-3 py-1 rounded-full border border-white/25 bg-white/10">
            {entry.date}
          </time>
        </div>
      </div>
    </div>
  );
}

export default function FoundingPage() {
  return (
    <div className="bg-[#050508] text-white overflow-x-clip">
      <section className="min-h-[calc(100vh-76px)] flex items-center justify-center relative overflow-hidden text-center border-b border-white/10 px-4 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(186,12,47,0.18),transparent_60%)] pointer-events-none" />
        <div className="relative z-10 max-w-4xl">
          <h1 className="text-5xl md:text-7xl mb-6 leading-tight uppercase tracking-[0.15em] text-[#ff2d5c] [text-shadow:0_0_14px_rgba(255,45,92,0.75)] animate-in fade-in slide-in-from-top-8 duration-1000 fill-mode-both">
            Founding & History
          </h1>
          <p className="text-lg md:text-xl text-white/80 leading-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
            {content.historyPage.intro}
          </p>
        </div>
      </section>

      <SectionDivider />

      <section className="py-20 md:py-28 px-4">
        <div className="max-w-6xl mx-auto relative">
          {/* Vertical center line */}
          <div
            aria-hidden
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,45,92,0.6)_5%,rgba(255,45,92,0.6)_95%,transparent_100%)] shadow-[0_0_15px_rgba(255,45,92,0.4)]"
          />

          <div className="relative">
            {content.history.map((entry, i) => (
              <FadeInSection key={i}>
                <TimelineNode entry={entry} index={i} />
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
