"""Remove the buried caps also omitted by the canonical platform generator."""
import bpy,bmesh,os,sys,json
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from repair_legacy_draco import repair
ids={'taihedian','zhonghedian','baohedian'}
deleted={};targets=[]
bpy.ops.object.select_all(action='DESELECT')
for ob in bpy.context.scene.objects:
    if ob.type!='MESH' or ob.get('landmark') not in ids or ob.get('material_role')!='Marble':continue
    bm=bmesh.new();bm.from_mesh(ob.data)
    hidden=[f for f in bm.faces if all(abs(v.co.z)<.0001 and abs(v.co.x)<=11.05 for v in f.verts)]
    deleted[ob.name]=len(hidden)
    if hidden:bmesh.ops.delete(bm,geom=hidden,context='FACES')
    bm.to_mesh(ob.data);bm.free();ob.data.update();ob.select_set(True);targets.append(ob)
    parent=ob.parent
    while parent:parent.select_set(True);parent=parent.parent
bpy.context.scene['hidden_primary_stair_floor_caps_removed']=True
bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath)
dst=os.path.join(ROOT,'output','primary-stone-fix.glb')
bpy.ops.export_scene.gltf(filepath=dst,export_format='GLB',use_selection=True,export_selected=True,
    export_texcoords=True,export_normals=True,export_tangents=False,
    export_materials=True,export_extras=True,export_cameras=False,export_lights=False,
    export_yup=True,export_animations=False,export_apply=True,
    export_draco_mesh_compression_enable=True,export_draco_mesh_compression_level=6,
    export_draco_position_quantization=20,export_draco_normal_quantization=12,
    export_draco_texcoord_quantization=16)
repair(dst)
print('@@JSON@@'+json.dumps({'deleted_buried_floor_triangles':deleted,'export':dst}),flush=True)
