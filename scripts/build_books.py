import json, sys, re
from pathlib import Path
from urllib.parse import quote

repo = Path(sys.argv[1])
result = {'complete': True, 'pl': [], 'en': []}

def unquote(value):
    return value.strip().strip('„”«»“"').strip()

def metadata(path):
    # The catalog has two header conventions: Book PL / Book EN or Książka: „original” („translation”).
    head = '\n'.join(path.read_text(encoding='utf-8-sig').splitlines()[:20])
    fields = {}
    for key, pattern in [('title_pl', r'^\s*Book PL:\s*(.+)$'), ('title_original', r'^\s*Book EN:\s*(.+)$'), ('author', r'^\s*(?:Autorzy?|Authors?):\s*(.+)$')]:
        match = re.search(pattern, head, re.M | re.I)
        if match:
            fields[key] = unquote(match.group(1))
    line = re.search(r'^\s*(?:Książka|Book):\s*(.+)$', head, re.M | re.I)
    if line:
        quoted = re.findall(r'„([^”]+)”|“([^”]+)”|"([^"]+)"|«([^»]+)»', line.group(1))
        titles = [next(x for x in group if x) for group in quoted]
        if titles:
            fields.setdefault('title_original', titles[0].strip())
        if len(titles) >= 2:
            fields.setdefault('title_pl', titles[1].strip())
    return fields

for lang in ('pl','en'):
    folder = repo / lang.upper()
    if not folder.is_dir():
        raise SystemExit(f'Missing folder: {folder}')
    for p in sorted(folder.iterdir(), key=lambda p:p.name):
        if p.is_file() and re.fullmatch(r'\d+_.+\.md', p.name, re.I):
            item = {'type':'file','name':p.name,'html_url':f'https://github.com/IgorPieper/Book_Takeaways/blob/main/{lang.upper()}/{quote(p.name)}'}
            item.update(metadata(p))
            result[lang].append(item)
Path(sys.argv[2]).write_text('window.BOOK_DATA = '+json.dumps(result,ensure_ascii=True)+';\n', encoding='utf-8')
