"""Export SL_Rover from Blender. Run in background on the saved .blend.
Coordinates: X right, Y up, -Z nose. Each record is deflated little-endian
int16 positions (1/10000 m), uint16 triangles and uint8 face palette IDs.
"""
import json,struct,zlib,bpy
from pathlib import Path
from mathutils import Vector
base=Path(__file__).resolve().parent.parent/'assets'/'transport'
base.mkdir(exist_ok=True)
scene=bpy.context.scene
scene.frame_set(1)
bpy.context.view_layer.update()
deps=bpy.context.evaluated_depsgraph_get()
O=bpy.data.objects
def q(v):
    return (round(v[0]*10000),round(v[2]*10000),-round(v[1]*10000))
def loc(obj):
    return [n/10000 for n in q(obj.location)]
palette=[]
parts={}
shadow={}
for name in ['Body','Crown','Steering','Wheel_FR']:
    parent=O[name]
    collection={}
    for ob in sorted(parent.children,key=lambda ob:ob.name):
        if ob.type!='MESH':
            continue
        # Use the source cage on small trim. Preserve larger highlight bevels.
        detailed=any(m.type=='BEVEL' and m.width>=.008 for m in ob.modifiers)
        obj=ob.evaluated_get(deps) if detailed else ob
        mesh=obj.data
        mesh.calc_loop_triangles()
        points=[q(ob.matrix_local@v.co) for v in mesh.vertices]
        # Store the silhouette first. Shadow maps re-use the same vertex
        # buffer, skipping tiny fittings, tread grooves and badge details.
        broad=max(ob.dimensions) >= .19
        for tri in mesh.loop_triangles:
            mat=mesh.materials[tri.material_index]
            glow=mat.get('glow') and name in ('Body','Crown')
            group=('Light' if name=='Body' else 'CrownLight') if glow else name
            silhouette=mesh.polygons[tri.polygon_index].use_smooth if name=='Wheel_FR' else broad
            tint=int(mat['hex'],16)
            if tint not in palette:
                palette.append(tint)
            index=palette.index(tint)
            lookup,buckets=collection.setdefault(group,({},[([],[]),([],[])]))
            faces,colors=buckets[0 if silhouette else 1]
            a,b,c=(points[i] for i in tri.vertices)
            if not (Vector(b)-Vector(a)).cross(Vector(c)-Vector(a)).length_squared:
                continue
            faces.extend(lookup.setdefault(p,len(lookup)) for p in [a,b,c])
            colors.append(index)
    for group,(lookup,((faces,colors),(trim,tint))) in collection.items():
        if group in ('Body','Crown','Wheel_FR'):
            assert colors
            shadow[group]=len(colors)
        faces.extend(trim)
        colors.extend(tint)
        assert len(lookup)<65536 and len(colors)*3==len(faces)
        blob=b''.join(struct.pack('<hhh',*p) for p in lookup)+struct.pack('<'+'H'*len(faces),*faces)+bytes(colors)
        file=group.lower()+'.deflate'
        coder=zlib.compressobj(9,zlib.DEFLATED,-15)
        (base/file).write_bytes(coder.compress(blob)+coder.flush())
        parts[group]=[len(lookup),len(colors),'@file:transport/'+file]
anchors={name:loc(O[name]) for name in ['CargoSocket','Crown','Steering','Wheel_FL','Wheel_FR','Wheel_RL','Wheel_RR','Seat_FL','Seat_FR','Seat_RL','Seat_RR']}
anchors['tilt']=round(float(O['Steering'].rotation_euler.x),7)
data={'parts':parts,'palette':palette,'anchors':anchors,'shadow':shadow}
(base/'rover.json').write_bytes((json.dumps(data,indent=2)+'\n').encode())
print(parts,anchors)
print('All triangles', sum(v[1]*(4 if k=='Wheel_FR' else 1) for k,v in parts.items()))
