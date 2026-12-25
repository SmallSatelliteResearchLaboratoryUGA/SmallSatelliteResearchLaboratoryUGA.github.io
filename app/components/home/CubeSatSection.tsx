import { content } from "@/lib/site-content";

export default function CubeSatSection() {
  const { title, text } = content.homeCubesat;
  return (
    <section
      id="cubesat"
      className="min-h-screen flex flex-col justify-center items-center text-center px-4 scroll-mt-10"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl mb-8">{title}</h2>
        <p className="max-w-3xl mx-auto whitespace-pre-line text-white/90 leading-8">
          {text}
        </p>
      </div>
    </section>
  );
}