import { Link } from "react-router-dom";

const TOKEN = /(\[[^\]]+\]\([^)]+\))/g;

export function stripMarkdownLinks(text) {
  return String(text).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

export function RichText({ text, className }) {
  const parts = String(text).split(TOKEN);
  return (
    <p className={className}>
      {parts.map((part, index) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!match) return part;
        const [, label, href] = match;
        if (href.startsWith("/")) {
          return (
            <Link key={`${href}-${index}`} to={href} data-cursor="link" className="article-link">
              {label}
            </Link>
          );
        }
        return (
          <a
            key={`${href}-${index}`}
            href={href}
            data-cursor="link"
            className="article-link"
            {...(href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {label}
          </a>
        );
      })}
    </p>
  );
}
