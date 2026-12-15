"""Check every file listed in this distribution, including non-ASCII paths."""
import hashlib
from pathlib import Path

base = Path(__file__).resolve().parent
manifest = (base / 'SHA256SUMS.txt').read_text(encoding='utf-8').splitlines()
errors = []
for rec in manifest:
    expected, name = rec.split('  ', 1)
    p = (base / name).resolve()
    if base not in p.parents or not p.is_file():
        errors.append(name)
        continue
    h = hashlib.sha256()
    with p.open('rb') as src:
        for block in iter(lambda:src.read(1<<20), b''):
            h.update(block)
    if h.hexdigest() != expected:
        errors.append(name)
for name in errors:
    print('Missing or changed:',name)
if errors:
    raise SystemExit(f'{len(errors)} file(s) missing or changed')
print(f'OK   {len(manifest)} files verified')
