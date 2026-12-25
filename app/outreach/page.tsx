import FadeInSection from "@/app/components/home/FadeInSection";
import SectionDivider from "@/app/components/home/SectionDivider";
import { content, type OutreachEvent } from "@/lib/site-content";

function MetaPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/25 bg-white/10 text-xs md:text-sm">
      <span className="uppercase tracking-[0.15em] font-semibold text-white">
        {label}
      </span>
      <span className="text-white">{value}</span>
    </div>
  );
}

function EventCard({ event }: { event: OutreachEvent }) {
  return (
    <article className="group flex flex-col md:flex-row gap-6 md:gap-8 p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-[rgba(255,45,92,0.4)] hover:bg-white/[0.05] transition duration-300">
      {event.image && (
        <div
          className="w-full md:w-[260px] h-[200px] md:h-[220px] shrink-0 rounded-xl bg-cover bg-center bg-no-repeat border border-white/10 transition duration-500 group-hover:scale-[1.02]"
          style={{ backgroundImage: `url("${event.image}")` }}
          role="img"
          aria-label={event.title}
        />
      )}

      <div className="flex-1 min-w-0 text-left">
        <h3 className="text-2xl md:text-3xl mb-4 leading-tight">{event.title}</h3>

        <div className="flex flex-wrap gap-2 mb-5">
          <MetaPill label="Date" value={event.date} />
          {event.location && <MetaPill label="Location" value={event.location} />}
          {event.age && <MetaPill label="Age" value={event.age} />}
          {event.students && <MetaPill label="Students" value={event.students} />}
        </div>

        <p className="whitespace-pre-line text-white/80 leading-7">{event.description}</p>
      </div>
    </article>
  );
}

export default function OutreachPage() {
  const events = content.outreach;

  return (
    <div className="bg-[#050508] text-white overflow-x-clip">
      <section className="min-h-[calc(100vh-76px)] flex items-center justify-center relative overflow-hidden text-center border-b border-white/10 px-4 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(186,12,47,0.18),transparent_60%)] pointer-events-none" />
        <div className="relative z-10 max-w-4xl">
          <h1 className="text-5xl md:text-7xl mb-6 leading-tight uppercase tracking-[0.15em] text-[#ff2d5c] [text-shadow:0_0_14px_rgba(255,45,92,0.75)] animate-in fade-in slide-in-from-top-8 duration-1000 fill-mode-both">
            Outreach Events
          </h1>
          <p className="text-lg md:text-xl text-white/80 leading-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
            {content.outreachPage.intro}
          </p>
        </div>
      </section>

      <SectionDivider />

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {events.length === 0 ? (
            <p className="text-center text-white/60">No events yet.</p>
          ) : (
            <div className="flex flex-col gap-8">
              {events.map((event, i) => (
                <FadeInSection key={`${event.title}-${i}`}>
                  <EventCard event={event} />
                </FadeInSection>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
