"""Offline SALTLINE RC18 build. Python 3.9+, standard library only."""
import argparse
import base64
import hashlib
import json
import os
from pathlib import Path
import re
import tempfile
import zlib

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'src'
ASSETS = ROOT / 'assets'
RELEASE = ROOT / 'dist' / 'SALTLINE-Armory-RC18.html'

def sha(data):
    return hashlib.sha256(data).hexdigest()

def inside(folder, name):
    p = (folder / name).resolve()
    if folder.resolve() not in p.parents:
        raise ValueError(f'Invalid path in project: {name}')
    return p

def read_text(path):
    return path.read_bytes().decode('utf-8-sig').replace('\r\n', '\n')

def asset(relative):
    """Restore embedded data from editable JSON and the external binary blocks."""
    table = json.loads(read_text(inside(ASSETS, relative)))
    def convert(x):
        if isinstance(x, list):
            return [convert(v) for v in x]
        if isinstance(x, dict):
            return {k: convert(v) for k, v in x.items()}
        if isinstance(x, str) and x.startswith('@file:'):
            block = inside(ASSETS, x[6:]).read_bytes()
            if not block:
                raise ValueError('Empty asset '+x)
            return base64.b64encode(block).decode('ascii')
        return x
    if relative in ('gallery/parts.json','hero/parts.json','roster/blocks.json'):
        for name, rec in table.items():
            if len(rec) != 9 or not rec[8].startswith('@file:'):
                raise ValueError(f'Invalid geometry record for {name}')
            blob = inside(ASSETS, rec[8][6:]).read_bytes()
            if len(zlib.decompress(blob,-15)) != rec[0]*11 + rec[1]*4:
                raise ValueError('Wrong mesh length for '+name)
    return json.dumps(convert(table), ensure_ascii=False, separators=(',', ':'), allow_nan=False)

def unpack_layout(source, mapping):
    """Join only the extra line breaks of unchanged files. Preserve all edits."""
    if not mapping or sha(source.encode('utf8')) != mapping['sha256']:
        return source
    extras = dict(mapping['join'])
    lines = source.split('\n')
    out = []
    i = 0
    while i < len(lines):
        take = extras.get(len(out), 0)
        out.append(lines[i] + ''.join(x.lstrip(' ') for x in lines[i+1:i+1+take]))
        i += 1 + take
    return '\n'.join(out)

def compile_page(readable=False):
    page = read_text(SRC / 'index.html')
    layout = {} if readable else json.loads(read_text(ROOT / 'tools' / 'layout.json'))
    names = json.loads(read_text(SRC / 'order.json'))
    if len(names) != len(set(names)):
        raise ValueError('Duplicate entry in order.json')
    css = r'<!--@style ([^> ]+)-->'
    page = re.sub(css, lambda m: read_text(inside(SRC, m[1])), page)
    body = []
    for name in names:
        raw = read_text(inside(SRC, name))
        raw = unpack_layout(raw, layout.get(name))
        raw = re.sub(r'/\*@asset ([^ *]+)\*/null', lambda m: asset(m[1]), raw)
        body.append(raw)
    if page.count('/*@bundle*/') != 1:
        raise ValueError('Missing or repeated @bundle in src/index.html')
    return page.replace('/*@bundle*/',''.join(body)).encode('utf8')

def main():
    p = argparse.ArgumentParser(description='SALTLINE RC18 offline packer')
    p.add_argument('--verify', action='store_true', help='require byte-identical RC18 output')
    p.add_argument('--readable', action='store_true', help='keep added whitespace for debugging')
    p.add_argument('--output', type=Path, help='custom HTML path')
    args = p.parse_args()
    output = args.output or (RELEASE.with_name('SALTLINE-debug.html') if args.readable else RELEASE)
    data = compile_page(args.readable)
    computed = sha(data)
    expected = read_text(ROOT / 'release.sha256').split()[0]
    print('SHA-256', computed)
    if args.verify and computed != expected:
        raise SystemExit('Different from RC18. For edited sources, run without --verify.')
    output.parent.mkdir(exist_ok=True, parents=True)
    with tempfile.NamedTemporaryFile(dir=output.parent, delete=False) as tmp:
        tmp.write(data)
    try:
        os.replace(tmp.name, output)
    finally:
        Path(tmp.name).unlink(missing_ok=True)
    print('RC18 release verified.' if computed == expected else 'Custom build.')
    print(output.name, len(data), 'bytes')

if __name__ == '__main__':
    main()
