"""Build a small offline player ZIP from the verified HTML release."""
import hashlib
from pathlib import Path
import re
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]


def digest(data):
    return hashlib.sha256(data).hexdigest()


def main():
    checksum, path = (ROOT / 'release.sha256').read_text('utf8').split()
    match = re.fullmatch(r'dist/SALTLINE-Armory-(RC[0-9]+)\.html', path)
    if not match:
        raise ValueError('Invalid release path')
    html = (ROOT / path).read_bytes()
    if digest(html) != checksum:
        raise ValueError('Release HTML checksum mismatch')

    # Keep the play path stable between releases. The HTML also retains
    # the vendor copyright and license comments in its inline scripts.
    files = {
        'SALTLINE.html': html,
        'RC25-试玩说明.txt': (ROOT / 'docs/RC25-试玩说明.txt').read_bytes(),
        '桌面版上手指南.txt': (ROOT / 'docs/桌面版上手指南.txt').read_bytes(),
        'ThirdParty.txt': (ROOT / 'docs/ThirdParty.txt').read_bytes(),
    }
    files['SHA256SUMS.txt'] = ''.join(
        f'{digest(data)}  {name}\n' for name, data in files.items()
    ).encode('utf8')
    target = ROOT / 'releases' / f'SALTLINE-{match[1]}-Desktop.zip'
    target.parent.mkdir(exist_ok=True)
    with ZipFile(target, 'w', ZIP_DEFLATED, compresslevel=9) as archive:
        for name, data in files.items():
            archive.writestr('SALTLINE/' + name, data)
    with ZipFile(target) as archive:
        for name, data in files.items():
            if archive.read('SALTLINE/' + name) != data:
                raise ValueError('Archive mismatch for ' + name)
    print(target.name, target.stat().st_size, 'bytes', digest(target.read_bytes()))


if __name__ == '__main__':
    main()
