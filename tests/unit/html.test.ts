import { describe, expect, it } from 'vitest';

import { escapeHtml, renderPage } from '../../src/html.js';

describe('escapeHtml', () => {
  it('escapes every HTML-significant character', () => {
    expect(escapeHtml(`<a href="x" onclick='y'>&</a>`)).toBe(
      '&lt;a href=&quot;x&quot; onclick=&#39;y&#39;&gt;&amp;&lt;/a&gt;',
    );
  });

  it('leaves plain text alone', () => {
    expect(escapeHtml('Northgate Investment Club')).toBe('Northgate Investment Club');
  });
});

describe('renderPage', () => {
  it('escapes the title, heading and paragraphs', () => {
    const html = renderPage({
      title: '<script>t</script>',
      heading: '<b>h</b>',
      paragraphs: ['<img src=x onerror=alert(1)>'],
    });
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('<b>');
    expect(html).not.toContain('<img');
    expect(html).toContain('&lt;img src=x onerror=alert(1)&gt;');
  });

  it('declares the language and character set', () => {
    const html = renderPage({ title: 't', heading: 'h', paragraphs: [] });
    expect(html.startsWith('<!DOCTYPE html>')).toBe(true);
    expect(html).toContain('<html lang="en-GB">');
    expect(html).toContain('<meta charset="utf-8">');
  });
});
