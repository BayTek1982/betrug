"""Baut aus vorlage.html + daten.js + app.js:
   ../index.html (Webseite) und die Artefakt-Fassung (Pfad als Argument, ohne Web-Dateien)."""
import re, sys, pathlib
h = pathlib.Path(__file__).parent
s = (h/'vorlage.html').read_text()
for f in ('daten.js', 'app.js'):
    s = s.replace(f'<script src="{f}"></script>', '<script>\n' + (h/f).read_text() + '</script>')
(h.parent/'index.html').write_text(re.sub(r'<!--/?WEB-->\n', '', s))
if len(sys.argv) > 1:
    pathlib.Path(sys.argv[1]).write_text(re.sub(r'<!--WEB-->.*?<!--/WEB-->\n', '', s, flags=re.S))
