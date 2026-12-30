# Rebuilds assets/js/assistant-index.js from labs/*.html.  Run after editing labs:  python3 build-assistant-index.py
import glob, json, os, re
from bs4 import BeautifulSoup
out = []
for f in sorted(glob.glob('labs/*.html')):
    slug = os.path.basename(f)[:-5]
    soup = BeautifulSoup(open(f, encoding='utf-8').read(), 'html.parser')
    h1 = soup.find('h1'); lab = h1.get_text(' ', strip=True) if h1 else slug
    parent = ''
    for h in soup.select('h2[id],h3[id],h4[id]'):
        text = []
        for el in h.next_siblings:
            if getattr(el, 'name', None) in ('h2', 'h3', 'h4'): break
            text.append(el.get_text(' ', strip=True) if hasattr(el, 'get_text') else str(el))
        title = h.get_text(' ', strip=True)
        if h.name == 'h2': parent = title
        out.append({'s': slug, 'id': h['id'], 'l': lab, 'n': int(slug[:2]), 'h': title,
                    'p': '' if h.name == 'h2' else parent,
                    't': re.sub(r'\s+', ' ', ' '.join(text)).strip()[:1200]})
open('assets/js/assistant-index.js', 'w', encoding='utf-8').write('window.QTIT_INDEX=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(out), 'sections')
