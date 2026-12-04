import json, sys, re
from pathlib import Path
from urllib.parse import quote
repo = Path(sys.argv[1])
result = {'complete': True, 'pl': [], 'en': []}
for lang in ('pl','en'):
    folder = repo / lang.upper()
    if not folder.is_dir():
        raise SystemExit(f'Missing folder: {folder}')
    for p in sorted(folder.iterdir(), key=lambda p:p.name):
        if p.is_file() and re.fullmatch(r'\d+_.+\.md', p.name, re.I):
            result[lang].append({'type':'file','name':p.name,'html_url':f'https://github.com/IgorPieper/Book_Takeaways/blob/main/{lang.upper()}/{quote(p.name)}'})
Path(sys.argv[2]).write_text('window.BOOK_DATA = '+json.dumps(result,ensure_ascii=True)+';\n', encoding='utf-8')
