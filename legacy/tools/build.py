#!/usr/bin/env python3
"""
Inline css/ and js/ into a single self-contained HTML file.

Produces two builds in dist/:

  dist/index.html     complete standalone page — host it anywhere, or just
                      email the file; it opens straight from disk
  dist/artifact.html  same content without the <!doctype>/<html>/<head>/<body>
                      wrapper, for hosts that supply their own skeleton

Run from the project root:   python tools/build.py
"""

import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')


def read(rel):
    with io.open(os.path.join(ROOT, rel), encoding='utf-8') as fh:
        return fh.read()


def guard(text, rel):
    """A closing tag inside the payload would end the block early."""
    for bad in ('</script', '</style'):
        if bad in text.lower():
            sys.exit('error: %s contains a literal %s>' % (rel, bad))
    return text


def main():
    html = read('index.html')

    # ---- inline the stylesheet ------------------------------------
    link = re.search(r'[ \t]*<link rel="stylesheet" href="([^"]+)">\n?', html)
    if not link:
        sys.exit('error: no <link rel="stylesheet"> found in index.html')
    css = guard(read(link.group(1)), link.group(1))
    html = html[:link.start()] + '<style>\n%s\n</style>\n' % css + html[link.end():]

    # ---- inline every script, in source order --------------------
    scripts = re.findall(r'[ \t]*<script src="([^"]+)"></script>\n?', html)
    if not scripts:
        sys.exit('error: no <script src> tags found in index.html')
    for rel in scripts:
        js = guard(read(rel), rel)
        html = re.sub(
            r'[ \t]*<script src="%s"></script>\n?' % re.escape(rel),
            lambda _m, body=js: '<script>\n%s\n</script>\n' % body,
            html, count=1)

    if not os.path.isdir(DIST):
        os.makedirs(DIST)

    standalone = os.path.join(DIST, 'index.html')
    with io.open(standalone, 'w', encoding='utf-8', newline='\n') as fh:
        fh.write(html)

    # ---- wrapper-free variant ------------------------------------
    # Keep <title> and <style> (both legal in <body>), drop the skeleton.
    title = re.search(r'<title>.*?</title>', html, re.S)
    style = re.search(r'<style>.*?</style>', html, re.S)
    body = re.search(r'<body>(.*)</body>', html, re.S)
    if not (title and style and body):
        sys.exit('error: could not locate title/style/body for the artifact build')

    fragment = '%s\n%s\n%s' % (title.group(0), style.group(0), body.group(1).strip())
    with io.open(os.path.join(DIST, 'artifact.html'), 'w', encoding='utf-8', newline='\n') as fh:
        fh.write(fragment + '\n')

    kb = os.path.getsize(standalone) / 1024.0
    print('inlined 1 stylesheet + %d scripts' % len(scripts))
    print('dist/index.html     %6.1f KB  (standalone)' % kb)
    print('dist/artifact.html  %6.1f KB  (no wrapper)'
          % (os.path.getsize(os.path.join(DIST, 'artifact.html')) / 1024.0))
    print('\nno external requests: %s'
          % ('none found' if not re.search(r'(src|href)="https?://', html) else 'CHECK — found one'))


if __name__ == '__main__':
    main()
