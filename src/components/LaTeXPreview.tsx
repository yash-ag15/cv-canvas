import { useEffect, useRef, useState } from "react";
import { parse, HtmlGenerator } from "latex.js";

interface LaTeXPreviewProps {
  latex: string;
}

/**
 * Strip trailing-line comments (%…) but preserve escaped \%.
 */
function stripComments(src: string): string {
  return src.replace(/(?<!\\)%[^\n]*/g, "");
}

/**
 * Produce a latex.js-compatible document from the full LaTeX source.
 *
 * latex.js only understands a subset of LaTeX; professional packages like
 * titlesec, needspace, enumitem, geometry, graphicx, hyperref are not
 * implemented and crash the parser.  We therefore:
 *   1. Pull only the document body (between \begin{document}…\end{document}).
 *   2. Expand / remove the handful of custom commands we define in the preamble.
 *   3. Wrap the cleaned body in a minimal, parser-safe preamble.
 */
function preprocessForPreview(rawLatex: string): string {
  const src = stripComments(rawLatex);

  // --- Extract document body ---
  const bodyMatch = src.match(/\\begin\{document\}([\s\S]*?)\\end\{document\}/);
  if (!bodyMatch) throw new Error("No \\begin{document} found");
  let body = bodyMatch[1];

  // --- Expand / remove custom commands ---

  // \startSection{title}  →  \section*{title}
  body = body.replace(/\\startSection\{([^}]*)\}/g, "\\section*{$1}");

  // \includegraphics[…]{…}  →  (removed — no image in preview)
  body = body.replace(/\\includegraphics(?:\[[^\]]*\])?\{[^}]*\}/g, "");

  // \href{url}{text}  →  text
  body = body.replace(/\\href\{[^}]*\}\{([^}]*)\}/g, "$1");

  // \needspace{…}  →  (removed)
  body = body.replace(/\\needspace\{[^}]*\}/g, "");

  // \text{…}  →  content  (used in math-like contexts in the CV)
  body = body.replace(/\\text\{([^}]*)\}/g, "$1");

  // Custom length declarations / settings → (removed)
  body = body.replace(/\\newlength\{\\[a-zA-Z]+\}[ \t]*\n?/g, "");
  body = body.replace(/\\setlength\{\\[a-zA-Z]+\}\{[^}]*\}[ \t]*\n?/g, "");

  // Minimal preamble that latex.js handles cleanly
  return [
    "\\documentclass{article}",
    "\\begin{document}",
    body.trim(),
    "\\end{document}",
  ].join("\n");
}

export default function LaTeXPreview({ latex }: LaTeXPreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!latex) return;

    try {
      const cleaned = preprocessForPreview(latex);
      const generator = new HtmlGenerator({ hyphenate: false });
      const doc = parse(cleaned, { generator });
      const htmlDoc = doc.htmlDocument();

      const html = "<!DOCTYPE html>\n" + htmlDoc.documentElement.outerHTML;
      const blob = new Blob([html], { type: "text/html" });
      const url = URL.createObjectURL(blob);

      const iframe = iframeRef.current;
      if (iframe) {
        const prev = iframe.src;
        iframe.src = url;
        if (prev.startsWith("blob:")) URL.revokeObjectURL(prev);
      }

      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  }, [latex]);

  if (error) {
    return (
      <div className="p-4 text-sm text-destructive font-mono bg-destructive/10 rounded">
        <p className="font-semibold mb-1">LaTeX parse error</p>
        <pre className="whitespace-pre-wrap text-xs">{error}</pre>
      </div>
    );
  }

  return (
    <iframe
      ref={iframeRef}
      title="LaTeX Preview"
      className="w-full border-0"
      style={{ height: "75vh" }}
      sandbox="allow-same-origin"
    />
  );
}
