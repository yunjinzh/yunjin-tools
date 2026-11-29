"""Export Draco-compressed web GLB from the editable Blender scene."""
import bpy, os, json, struct, shutil, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
dst=os.path.join(ROOT,'dist','assets','forbidden-city.glb')
raw=os.path.join(ROOT,'output','forbidden-city-uncompressed.glb')
if os.path.exists(dst) and not os.path.exists(raw):shutil.copyfile(dst,raw)
bpy.ops.export_scene.gltf(filepath=dst,export_format='GLB',export_texcoords=True,
    export_normals=True,export_tangents=False,export_materials=True,export_extras=True,
    export_cameras=False,export_lights=False,export_yup=True,export_animations=False,
    export_apply=True,export_draco_mesh_compression_enable=True,
    export_draco_mesh_compression_level=6,export_draco_position_quantization=14,
    export_draco_normal_quantization=10,export_draco_texcoord_quantization=12)
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from repair_legacy_draco import repair
repair(dst)
with open(dst,'rb') as f:
    f.read(12);length,typ=struct.unpack('<II',f.read(8));doc=json.loads(f.read(length).decode('utf-8'))
p=os.path.join(ROOT,'output','model-statistics.json')
with open(p,encoding='utf-8') as f:s=json.load(f)
s['glb_uncompressed_bytes']=os.path.getsize(raw)
s['glb_bytes']=os.path.getsize(dst)
s['extensions_required']=doc.get('extensionsRequired',[])
s['glb_primitives']=sum(len(m['primitives']) for m in doc.get('meshes',[]))
with open(p,'w',encoding='utf-8') as f:json.dump(s,f,ensure_ascii=False,indent=2)
print('@@JSON@@'+json.dumps(s),flush=True)
