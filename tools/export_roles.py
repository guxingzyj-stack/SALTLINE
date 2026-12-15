"""Rebuild SALTLINE's optional role meshes from the supplied Blender scenes.
Run Blender with --background --factory-startup --disable-autoexec --python-exit-code 1
--python tools/export_roles.py from the project directory. Does not save .blend files.
"""
from pathlib import Path
import json
import zlib
from collections import defaultdict
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / 'assets'
DEST = ASSETS / 'roster'
DEST.mkdir(exist_ok=True)
BASE = json.loads((ASSETS / 'hero/parts.json').read_text('utf-8'))
FILES = [
    ('01','01-Infiltrator-RC14','突击渗透手'),
    ('02','02-Scout-RC14','电子侦察兵'),
    ('03','Commander-RC13','战术指挥官'),
    ('04','04-Breacher-RC14','爆破榴弹手'),
    ('05','05-Ghost-RC14','幽灵精确射手')
]
# Only groups with a different mesh require new data. Other parts keep the
# shared RC12 geometry, including any per-suit change in width or depth.
CHANGED = dict.fromkeys(['head','pack'],'0102030405')
CHANGED.update(chest='0204', waist='0204',foreL='020304')
PIVOTS = {'head':(0,698,0),'chest':(0,500,0),'pack':(0,627,-55),'waist':(0,403,0)}
for sign, side in ((1,'L'),(-1,'R')):
    for part,x,y,z in [('arm',108,663,0),('fore',131,532,0),('hand',0,0,0),
                       ('thigh',49,403,0),('shin',68,251,3),('boot',82,82,0)]:
        PIVOTS[part+side] = (sign*x,y,z)
TO_GAME = Matrix(((1,0,0,0),(0,0,1,0),(0,-1,0,0),(0,0,0,1)))
FROM_GAME = TO_GAME.inverted() @ Matrix.Translation((0,-1088,0))
palette = []
blocks = {}
roster = []

HOLOGRAM = {'Projection':.157, 'Grid':.315, 'Bezel':.58, 'Signal':.81}

def color_id(material):
    name = material.name.split('.')[-1]
    holo = name in HOLOGRAM
    shader = 'EMISSION' if holo else 'BSDF_PRINCIPLED'
    node = next(n for n in material.node_tree.nodes if n.type == shader)
    def val(key):
        return node.inputs[key].default_value
    def srgb(c):
        return c*12.92 if c<=.0031308 else 1.055*c**(1/2.4)-.055
    kind = .49 if name in ('weave','cloth','pad') else 0
    if name in ('aqua','cyan','emit','Grid','Signal','Bezel'):
        kind = 1
    if holo:
        entry = [*map(srgb,val('Color')[:3]),0,0,HOLOGRAM[name]]
    else:
        entry = [*map(srgb,val('Base Color')[:3]),val('Metallic'),val('Roughness'),kind]
    entry = [round(max(0,min(1,v))*255) for v in entry]
    if entry not in palette:
        palette.append(entry)
    return palette.index(entry)

def read(mesh, source, length, dims, field, dtype):
    attr = getattr(mesh,source)
    result = np.empty(length*dims,dtype=dtype)
    attr.foreach_get(field,result)
    return result.reshape((length,dims))

def transform(key,obj):
    # Reconstruct each rigid part before the authored animation is applied.
    return Matrix.Translation(PIVOTS[key]) @ TO_GAME @ obj.matrix_parent_inverse @ obj.matrix_basis

def capture(key,objects,graph):
    positions, normals, colors = [], [], []
    for obj in objects:
        ev = obj.evaluated_get(graph)
        mesh = ev.data
        mesh.calc_loop_triangles()
        if not len(mesh.loop_triangles):
            continue
        m = transform(key,obj)
        pos = read(mesh,'vertices',len(mesh.vertices),3,'co',np.float32)
        nrm = read(mesh,'corner_normals',len(mesh.loops),3,'vector',np.float32)
        verts = read(mesh,'loop_triangles',len(mesh.loop_triangles),3,'vertices',np.int32)
        loops = read(mesh,'loop_triangles',len(mesh.loop_triangles),3,'loops',np.int32)
        mat = read(mesh,'loop_triangles',len(mesh.loop_triangles),1,'material_index',np.int32)
        materials = np.array([color_id(k) for k in mesh.materials],dtype=np.uint8)
        R = np.asarray(m,dtype=np.float32)[:3,:3]
        if np.linalg.det(R) < 0:
            verts,loops=verts[:,::-1],loops[:,::-1]
        positions.append((pos @ R.T + np.array(m.translation))[verts.flatten()])
        normals.append((nrm @ np.linalg.inv(R))[loops.flatten()])
        colors.append(np.repeat(materials[mat.flatten()],3))
    p, n, c = map(np.concatenate, (positions,normals,colors))
    n /= np.maximum(.0001,np.linalg.norm(n,axis=1,keepdims=True))
    return p,n,c

def shade(p,n,faces):
    # Short local rays bake crevices. The runtime shader adds the changing
    # sky light, reflections and dynamic map shadows independently.
    tree = BVHTree.FromPolygons(p.tolist(),faces.tolist(),all_triangles=True)
    rays = [Vector((x,y,.63)).normalized() for x,y in
            ((.72,0),(-.72,0),(0,.72),(0,-.72),(.76,.76),(-.76,-.76),(.76,-.76),(-.76,.76))]
    out = np.zeros(len(p),np.uint8)
    for i in range(len(p)):
        normal = Vector(n[i])
        if normal.length_squared < .01:
            out[i] = 22
            continue
        q = normal.to_track_quat('Z','Y')
        origin = Vector(p[i]) + normal*.38
        occlusion = 0
        for r in rays:
            distance = tree.ray_cast(origin,q @ r,46)[3]
            if distance is not None:
                occlusion += 1-distance/46
        out[i] = round(25 - 1.65*occlusion)
    return out

def encode(name,p,n,c):
    lo = p.min(axis=0)
    step = np.maximum(p.max(axis=0)-lo,1e-7)/65535
    v = np.rint((p-lo)/step).astype(np.int32)
    nn = np.rint(n*127).clip(-127,127).astype(np.int32)
    # Merge equal position/normal/material tuples in draw order.
    _,first,remap = np.unique(np.column_stack((v,nn,c)),axis=0,return_index=True,return_inverse=True)
    order = first.argsort()
    first = first[order]
    tri = order.argsort()[remap.ravel()].reshape(-1,3)
    tri = tri[(tri[:,0]!=tri[:,1])&(tri[:,0]!=tri[:,2])&(tri[:,1]!=tri[:,2])]
    ao = shade(p[first],n[first],tri)
    idx = tri.ravel()
    delta = np.diff(v[first],axis=0,prepend=0)
    # RC12 decoder expects X-low, X-high, Y-low, Y-high, Z-low, Z-high.
    xyz = np.stack((delta.T & 255,delta.T >> 8),axis=1).reshape(6,-1)
    raw = b''.join([np.vstack((xyz,nn[first].T,c[first],ao)).astype('u1').tobytes(),
                    np.diff(idx,prepend=0).astype('<i4').view(np.uint8).reshape(-1,4).T.tobytes()])
    zipobj = zlib.compressobj(9,zlib.DEFLATED,-15)
    data = zipobj.compress(raw)+zipobj.flush()
    rec = [len(first),len(idx),*lo.tolist(),*step.tolist()]
    for existing,other in blocks.items():
        if rec == other[:8] and (DEST/(existing+'.deflate')).read_bytes()==data:
            return existing
    assert len(raw)==len(first)*11 + len(idx)*4
    (DEST/(name+'.deflate')).write_bytes(data)
    blocks[name] = rec+['@file:roster/'+name+'.deflate']
    print(name,len(first),len(idx)//3,len(data),flush=True)
    return name

def export(code,source,name):
    path = ROOT/'blender'/('SALTLINE-'+source+'.blend')
    bpy.ops.wm.open_mainfile(filepath=str(path),use_scripts=False,load_ui=False)
    graph = bpy.context.evaluated_depsgraph_get()
    groups = defaultdict(list)
    for obj in bpy.context.scene.objects:
        if obj.type!='MESH' or obj.hide_render or not obj.parent:
            continue
        part = obj.parent.name.split('  /  pivot')[0]
        if part not in BASE or (part=='handR' and not obj.name.startswith('handR')):
            continue
        groups[part].append(obj)
    assert set(groups)==set(BASE), (source,set(BASE)-set(groups))
    overrides = {}
    for key in sorted(groups):
        objects = sorted(groups[key],key=lambda obj:obj.name)
        if key=='foreL':
            projection = [o for o in objects if o.active_material.name.split('.')[-1] in HOLOGRAM]
            if projection:
                overrides['holo'] = encode(code+'-holo',*capture(key,projection,graph))
                objects = [o for o in objects if o not in projection]
        if code in CHANGED.get(key,''):
            overrides[key] = encode(code+'-'+key,*capture(key,objects,graph))
        else:
            transforms = {tuple(round(v,5) for row in transform(key,obj) @ FROM_GAME for v in row) for obj in objects}
            assert len(transforms)==1,(key,transforms)
            m = np.asarray(next(iter(transforms))).reshape((4,4))
            if not np.allclose(m,np.eye(4),atol=.001):
                assert np.allclose(m[:3,:3],np.diag(m.diagonal()[:3]))
                overrides[key] = [*m.diagonal()[:3],*m[:3,3]]
    roster.append({'id':code,'name':name,'parts':overrides})

for code,file,title in FILES:
    export(code,file,title)
assert len(palette)<=256
roster.append({'id':'06','name':'重装火力支援手','parts':{}})
for key,data in [('blocks',blocks),('roles',roster),('palette',palette)]:
    (DEST/(key+'.json')).write_bytes((json.dumps(data,indent=2,ensure_ascii=False,allow_nan=False)+'\n').encode('utf8'))
