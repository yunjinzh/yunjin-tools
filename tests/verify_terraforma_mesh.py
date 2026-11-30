"""Independently inspect actual browser-exported STL/3MF geometry."""
import argparse
from collections import Counter
import hashlib
import io
import json
import math
from pathlib import Path
import struct
import xml.etree.ElementTree as ET
import zipfile

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('file', type=Path)
parser.add_argument('--size', type=float, required=True)
parser.add_argument('--color')
args = parser.parse_args()
payload = args.file.read_bytes()
vertices, triangles, normals = [], [], []
color = None
if args.file.suffix == '.3mf':
    with zipfile.ZipFile(io.BytesIO(payload)) as archive:
        assert archive.testzip() is None, '3MF ZIP CRC failure'
        assert set(archive.namelist()) == {'[Content_Types].xml', '_rels/.rels', '3D/3dmodel.model'}
        document = ET.fromstring(archive.read('3D/3dmodel.model'))
        ET.fromstring(archive.read('[Content_Types].xml'))
        rels = ET.fromstring(archive.read('_rels/.rels'))
        assert list(rels)[0].attrib['Target'] == '/3D/3dmodel.model'
    ns = {'m': 'http://schemas.microsoft.com/3dmanufacturing/core/2015/02'}
    assert document.attrib['unit'] == 'millimeter'
    vertices = [tuple(float(el.attrib[k]) for k in ['x', 'y', 'z']) for el in document.findall('.//m:vertex', ns)]
    triangles = [tuple(int(el.attrib[k]) for k in ['v1', 'v2', 'v3']) for el in document.findall('.//m:triangle', ns)]
    color = document.find('.//m:base', ns).attrib['displaycolor']
    if args.color:
        assert color == args.color, (color, args.color)
    obj = document.find('.//m:object', ns)
    assert document.find('.//m:build/m:item', ns).attrib['objectid'] == obj.attrib['id']
else:
    assert args.file.suffix == '.stl' and b'millimetres' in payload[:80]
    count = struct.unpack_from('<I', payload, 80)[0]
    assert len(payload) == 84 + 50 * count
    pool = {}
    for index in range(count):
        values = struct.unpack_from('<12fH', payload, 84 + index * 50)
        assert values[-1] == 0
        normals.append(values[:3])
        face = []
        for offset in [3, 6, 9]:
            point = values[offset:offset + 3]
            if point not in pool:
                pool[point] = len(vertices)
                vertices.append(point)
            face.append(pool[point])
        triangles.append(tuple(face))

assert vertices and triangles
assert all(math.isfinite(value) for point in vertices for value in point)
bounds = [[min(p[i] for p in vertices), max(p[i] for p in vertices)] for i in range(3)]
dimensions = [hi - lo for lo, hi in bounds]
assert abs(max(dimensions[:2]) - args.size) < .002, dimensions
assert abs(bounds[2][0]) < .00001 and dimensions[2] > .1
edges = Counter()
volume = 0.0
geometry = hashlib.sha256()
for index, (a, b, c) in enumerate(triangles):
    assert len({a, b, c}) == 3 and min(a, b, c) >= 0 and max(a, b, c) < len(vertices)
    A, B, C = vertices[a], vertices[b], vertices[c]
    u, v = [B[i] - A[i] for i in range(3)], [C[i] - A[i] for i in range(3)]
    normal = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    length = math.sqrt(sum(n * n for n in normal))
    assert length > 1e-12, 'Degenerate triangle'
    if normals:
        assert all(math.isfinite(n) for n in normals[index])
        assert sum(normal[i] / length * normals[index][i] for i in range(3)) > .999
    volume += (A[0] * (B[1] * C[2] - B[2] * C[1]) + A[1] * (B[2] * C[0] - B[0] * C[2]) + A[2] * (B[0] * C[1] - B[1] * C[0])) / 6
    for x, y in [(a, b), (b, c), (c, a)]:
        edges[(min(x, y), max(x, y))] += 1 if x < y else 65536
    geometry.update(struct.pack('<9f', *(A + B + C)))
assert all(count == 65537 for count in edges.values()), 'Open, non-manifold or inconsistently oriented edge'
assert volume > 0, 'Non-positive enclosed volume'
print(json.dumps({'file': args.file.name, 'bytes': len(payload), 'sha256': hashlib.sha256(payload).hexdigest(),
                  'triangles': len(triangles), 'vertices': len(vertices), 'dimensions_mm': dimensions,
                  'volume_mm3': volume, 'closed_oriented': True, 'units': 'millimeter', 'color': color,
                  'geometry_sha256': geometry.hexdigest()}))
