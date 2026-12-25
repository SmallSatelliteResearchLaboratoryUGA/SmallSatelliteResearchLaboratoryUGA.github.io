// Shows text typed in the dashboard: blank lines separate paragraphs, [words](link) is a
// link, and a paragraph starting with > is a quote. Anything else is shown as typed.
const LINK = /\[([^\]\n]+)\]\(((?:https?:\/\/|\/(?!\/))[^)\s]+)\)/g;

function withLinks(text: string) {
  const parts: React.ReactNode[] = [];
  let end = 0;
  for (const match of text.matchAll(LINK)) {
    parts.push(
      text.slice(end, match.index),
      <a key={match.index} href={match[2]} target="_blank" rel="noopener noreferrer">
        {match[1]}
      </a>
    );
    end = match.index + match[0].length;
  }
  return [...parts, text.slice(end)];
}

export default function RichText({ text }: { text: string }) {
  return text.split(/\n\s*\n/).map((paragraph, i) => {
    const quote = paragraph.startsWith(">");
    const spacing = i > 0 ? "mt-4 " : "";
    return (
      <p
        key={i}
        className={`${spacing}whitespace-pre-line${quote ? " text-center italic text-white/90 border-l-2 border-[#ff2d5c] pl-4" : ""}`}
      >
        {withLinks(quote ? paragraph.slice(1).trim() : paragraph)}
      </p>
    );
  });
}
