import { Fragment, type ReactNode } from "react";

// A small, safe subset of Markdown: paragraphs, "- " lists, **bold**, `code`
// and [links](https://…). Text is never injected as HTML.

const INLINE = /(\*\*[^*\n]+\*\*|`[^`\n]+`|\[[^\]\n]+\]\((?:https?:\/\/|mailto:|\/)[^\s)]+\))/g;

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4)
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2)
      return <code key={i}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return (
        <a
          key={i}
          href={link[2]}
          className="link"
          {...(link[2].startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {link[1]}
        </a>
      );
    return <Fragment key={i}>{part}</Fragment>;
  });
}

const isBullet = (line: string) => /^\s*[-*•]\s+/.test(line);

export default function RichText({ text }: { text: string }) {
  // Lines group into runs: bullets become a list, other lines become paragraphs.
  const blocks: { list: boolean; lines: string[] }[] = [];
  for (const line of text.replace(/\r/g, "").split("\n")) {
    if (!line.trim()) continue;
    const list = isBullet(line);
    const last = blocks[blocks.length - 1];
    if (list && last?.list) last.lines.push(line);
    else blocks.push({ list, lines: [line] });
  }

  return (
    <div className="post-text">
      {blocks.map((block, i) =>
        block.list ? (
          <ul key={i}>
            {block.lines.map((line, j) => (
              <li key={j}>{inline(line.replace(/^\s*[-*•]\s+/, ""))}</li>
            ))}
          </ul>
        ) : (
          <p key={i}>{inline(block.lines[0])}</p>
        )
      )}
    </div>
  );
}
