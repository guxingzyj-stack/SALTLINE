"""Build an exact shared dictionary for meshes. All transforms are lossless."""
import zlib
from array import array
import sys

def compress(data):
    coder = zlib.compressobj(9, zlib.DEFLATED, -15)
    return coder.compress(data) + coder.flush()

def varint(data, v):
    while v > 127:
        data.append((v & 127) | 128)
        v >>= 7
    data.append(v)

def encode(raw,n,q):
    # Source contains signed deltas stored in four byte planes.
    start = n * 11
    if len(raw) != start + q * 4:
        raise ValueError('Bad mesh size')
    tmp = bytearray(4*q)
    for i in range(4):
        tmp[i::4] = raw[start+i*q:start+(i+1)*q]
    indices = array('i', tmp)
    if sys.byteorder != 'little':
        indices.byteswap()
    out = bytearray(raw[:start])
    for v in indices:
        code = v*2 if v >= 0 else -1-v*2
        if code < 128:
            out.append(code)
        else:
            varint(out,code)
    return bytes(out)

# A rolling boundary recovers shared runs even when a vertex list was shifted.
_WEIGHTS = tuple(i*i*i & 127 for i in range(256))
def chunks(data):
    start, size = 0,len(data)
    w = _WEIGHTS
    while start+176<size:
        pos = start+80
        h = sum(map(w.__getitem__, data[pos-16:pos]))
        stop = min(size,start+1024)
        while h&127 and pos<stop:
            h += w[data[pos]] - w[data[pos-16]]
            pos += 1
        yield data[start:pos]
        start = pos
    if size>start:
        yield data[start:]

def pack(blocks):
    references, pieces = {}, {}
    for key,(n,q,data) in blocks.items():
        pieces[key] = seq = []
        for part in chunks(encode(zlib.decompress(data,-15),n,q)):
            seq.append(part)
            owner = references.setdefault(part,key)
            if owner != key:
                references[part] = None
    dictionary = bytearray()
    shared = {}
    encoded = {}
    for key,seq in pieces.items():
        ops, literals = bytearray(),bytearray()
        pending = base = 0
        for part in seq:
            if references[part] is not None:
                literals.extend(part)
                pending += len(part)
                continue
            if part not in shared:
                shared[part] = len(dictionary)
                dictionary.extend(part)
            addr = shared[part]
            off = addr-base
            varint(ops,pending)
            varint(ops,len(part))
            varint(ops,off*2 if off>=0 else -1-off*2)
            pending = 0
            base = addr+len(part)
        varint(ops,pending)
        varint(ops,0)
        encoded[key] = compress(len(ops).to_bytes(4,'little') + ops + literals)
    return compress(dictionary),encoded
