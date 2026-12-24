// Minimal helpers for server-rendered pages. Every value placed in a page goes
// through escapeHtml, so text from users or clubs can never become markup.

const HTML_ESCAPES: Readonly<Record<string, string>> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch] ?? ch);
}

export interface PageOptions {
  readonly title: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

export function renderPage({ title, heading, paragraphs }: PageOptions): string {
  const body = paragraphs.map((p) => `    <p>${escapeHtml(p)}</p>`).join('\n');
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
</head>
<body>
  <main>
    <h1>${escapeHtml(heading)}</h1>
${body}
  </main>
</body>
</html>
`;
}
