"""Create the six-person linked studio. Run with Blender --background --factory-startup
--disable-autoexec --python-exit-code 1 --python tools/build_lineup.py .
The only output is the new overview, never any of its six source scenes.
"""
import bpy
import math
from mathutils import Vector
from pathlib import Path
import sys

folder = Path(__file__).resolve().parents[1] / 'blender'
target = folder / 'SALTLINE-RC15-Roster.blend'
if target.exists() and '--replace-lineup' not in sys.argv:
    raise FileExistsError('Keep the existing studio or pass -- --replace-lineup to rebuild it.')
source = [
    ('01-Infiltrator-RC14','INFILTRATOR','突击渗透手',(.08,.83,.58)),
    ('02-Scout-RC14','SCOUT','电子侦察兵',(.09,.58,1.)),
    ('Commander-RC13','COMMANDER','战术指挥官',(1.,.58,.115)),
    ('04-Breacher-RC14','BREACHER','爆破榴弹手',(1.,.185,.06)),
    ('05-Ghost-RC14','GHOST','幽灵精确射手',(.62,.42,1.)),
    ('Hero-RC12','SUPPORT','重装火力支援手',(1.,.35,.055)),
]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0
s = bpy.context.scene
s.name = 'SALTLINE   /   RC15   ·   六人总览'
s.render.engine = 'CYCLES'
s.cycles.samples = 12
s.cycles.max_bounces = 3
s.cycles.use_denoising = True
s.render.resolution_x,s.render.resolution_y = 2160,960
s.render.resolution_percentage = 100
s.render.fps = 24
s.render.filepath = '//renders/roster-'
s.render.image_settings.file_format='PNG'
s.frame_start,s.frame_end = 1,144
s.world=bpy.data.worlds.new('Dock ambient')
s.world.color=(.145,.192,.28)
def collection(name):
    c=bpy.data.collections.new(name)
    s.collection.children.link(c)
    return c
cast=collection('01   /   角色实例  ·  Cast')
walls=collection('02   /   编号背景  ·  Panels')
floor=collection('03   /   展台  ·  Deck')
rig=collection('04   /   灯光及相机  ·  Studio')

def put(c,name,data,p):
    o=bpy.data.objects.new(name,data)
    c.objects.link(o)
    o.location=p
    return o

def material(name,col,energy=0,metal=0):
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*col,1)
    if not m.use_nodes:
        m.use_nodes=True
    shader=next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED')
    shader.inputs['Base Color'].default_value=(*col,1)
    shader.inputs['Metallic'].default_value=metal
    shader.inputs['Roughness'].default_value=.43
    if energy:
        shader.inputs['Emission Color'].default_value=(*col,1)
        shader.inputs['Emission Strength'].default_value=energy
    return m

def prop(obj,c,name,mat,bevel=0):
    obj.name=name
    for group in list(obj.users_collection):
        group.objects.unlink(obj)
    c.objects.link(obj)
    obj.data.materials.append(mat)
    if bevel:
        mod=obj.modifiers.new('Edge bevel','BEVEL')
        mod.width=bevel
        mod.segments=3
    return obj

def box(c,name,location,size,mat,bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=location)
    o=bpy.context.object
    o.data.transform(__import__('mathutils').Matrix.Diagonal((*size,1.)))
    return prop(o,c,name,mat,bevel)

def label(text,p,size,mat,align='CENTER'):
    font=bpy.data.curves.new(text,'FONT')
    font.body=text
    font.align_x, font.align_y=align,'CENTER'
    font.space_character=1.19
    font.size=size
    font.extrude=.001
    font.materials.append(mat)
    put(walls,text,font,p).rotation_euler.x=math.pi/2

def point(o,at):
    o.rotation_euler=(Vector(at)-o.location).to_track_quat('-Z','Y').to_euler()

carbon=material('Carbon',(.025,.038,.051),0,.38)
blue=material('Panel',(.033,.063,.087),0,.25)
midnight=material('Backing',(.009,.02,.031))
white=material('Type',(.69,.84,.93),.38)
gold=material('SALTLINE',(.99,.50,.1),.56)
box(floor,'Deck',(0,0,-.153),(40,30,.1),carbon)
box(walls,'Backing',(0,1.1,1.7),(24,.2,6),midnight)
label('SALTLINE',(-3.23,.86,2.52),.168,gold,'LEFT')
label('CHARACTER  LINEUP    /    RC15',(3.23,.86,2.51),.078,white,'RIGHT')
for i,(_,title,_,color) in enumerate(source):
    num='%02d'%(i+1)
    x=(i-2.5)*1.1
    bright=material(num+' / accent',color,1.5)
    box(walls,num+' / panel',(x,.89,1.14),(1.075,.09,2.48),blue,.018)
    box(walls,num+' / stripe',(x,.835,2.331),(.96,.012,.008),bright)
    label(num,(x,.822,2.205),.147,bright)
    label(title,(x,.822,2.063),.082,white)
    for z,rad,depth,m in ((-.076,.502,.05,carbon),(-.048,.499,.009,bright),(-.022,.5,.044,carbon)):
        bpy.ops.mesh.primitive_cylinder_add(vertices=96,location=(x,0,z),radius=rad,depth=depth)
        prop(bpy.context.object,floor,num+' / platform',m,.003)

for name,p,at,watts,width,height,col in [
    ('Key',(-2,-3.6,4.7),(0,0,1),510,5.6,2.4,(.85,.94,1)),
    ('Fill',(3,-3,2.35),(1,0,1.1),235,3.8,2.8,(1,.86,.75)),
    ('Rim',(0,.52,3.1),(0,-.35,1.05),560,7.5,.4,(.59,.77,1))]:
    d=bpy.data.lights.new(name,'AREA')
    d.energy,d.color,d.shape,d.size,d.size_y=watts,col,'RECTANGLE',width,height
    point(put(rig,name,d,p),at)
d=bpy.data.cameras.new('Lineup')
d.type,d.ortho_scale='ORTHO',7.05
s.camera=put(rig,'Overview',d,(0,-14,2.77))
point(s.camera,(0,0,1.18))

# Link body, pivots and outfit in a single instance to preserve their local axes
# and authored actions without duplicating any scene-owned lighting or cameras.
for i,(stem,title,cn,_) in enumerate(source):
    path=folder/('SALTLINE-'+stem+'.blend')
    num='%02d'%(i+1)
    group=bpy.data.collections.new(num+' / '+title)
    with bpy.data.libraries.load(str(path),link=True) as (available,linked):
        linked.collections=[k for k in available.collections if 'Studio' not in k]
    assert len(linked.collections)==18 and all(linked.collections)
    for child in linked.collections:
        group.children.link(child)
    k=1.86/820
    inst=put(cast,num+'   /   '+cn,None,((i-2.5)*1.1,0,1088*k))
    inst.instance_type='COLLECTION'
    inst.instance_collection=group
    inst.scale=(k,k,k)
    inst.rotation_euler.z=(2.5-i)*.067
    inst.empty_display_size=.1
    inst['Source']=path.name
    print('Linked',num,len(group.all_objects),flush=True)

for space in bpy.context.screen.areas:
    if space.type=='VIEW_3D':
        view=space.spaces.active
        view.overlay.show_overlays=False
        view.shading.type='SOLID'
        view.shading.color_type='MATERIAL'
        view.shading.show_cavity=True
        view.region_3d.view_distance=6.
        view.region_3d.view_location=(0,0,1.05)
        view.region_3d.view_perspective='CAMERA'
        view.region_3d.view_camera_zoom=13
for frame,label_text in ((1,'Carry'),(66,'Ready'),(144,'Loop')):
    s.timeline_markers.new(label_text,frame=frame)
s.frame_set(1)
bpy.ops.object.select_all(action='DESELECT')
for lib in bpy.data.libraries:
    lib.filepath='//'+Path(lib.filepath).name
bpy.ops.wm.save_as_mainfile(filepath=str(target),compress=True,relative_remap=False)
