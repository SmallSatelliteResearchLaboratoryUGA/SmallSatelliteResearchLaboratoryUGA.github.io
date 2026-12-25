import { content } from "@/lib/site-content";

export default function MissionSection() {
  const { title, updated, mission, vision } = content.homeMission;
  return (
    <section
      id="mission"
      className="min-h-screen flex flex-col justify-center items-center px-4 scroll-mt-10 py-20"
    >
      <div className="max-w-6xl mx-auto w-full text-center">
        <h2 className="text-5xl md:text-6xl mb-4">{title}</h2>
        <p className="text-sm md:text-base italic tracking-wide text-white/50 mb-12">
          {updated}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 text-left">
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
            <p className="text-xs italic tracking-wide text-[#ff2d5c] [text-shadow:0_0_10px_rgba(255,45,92,0.6)] mb-4">
              Mission
            </p>
            <p className="whitespace-pre-line text-white/90 leading-8 text-base md:text-lg">
              {mission}
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
            <p className="text-xs italic tracking-wide text-[#ff2d5c] [text-shadow:0_0_10px_rgba(255,45,92,0.6)] mb-4">
              Vision
            </p>
            <p className="whitespace-pre-line text-white/90 leading-8 text-base md:text-lg">
              {vision}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
