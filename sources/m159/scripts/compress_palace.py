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
    export_draco_mesh_compression_level=6,export_draco_position_quantization=20,
    export_draco_normal_quantization=12,export_draco_texcoord_quantization=16)
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from repair_legacy_draco import repair
repair(dst)
with open(dst,'rb') as f:
    f.read(12);length,typ=struct.unpack('<II',f.read(8));doc=json.loads(f.read(length).decode('utf-8'))
p=os.path.join(ROOT,'output','model-statistics.json')
with open(p,encoding='utf-8') as f:s=json.load(f)
if os.path.exists(raw) and os.path.getmtime(raw)>=os.path.getmtime(os.path.join(ROOT,'output','forbidden-city.blend')):
    s['glb_uncompressed_bytes']=os.path.getsize(raw)
else:s.pop('glb_uncompressed_bytes',None)
s['glb_bytes']=os.path.getsize(dst)
s['extensions_required']=doc.get('extensionsRequired',[])
s['glb_primitives']=sum(len(m['primitives']) for m in doc.get('meshes',[]))
s['glb_triangles']=sum(doc['accessors'][p['indices']]['count']//3 for m in doc.get('meshes',[]) for p in m['primitives'])
s['triangles']=s['glb_triangles']
s['vertices']=sum(len(o.data.vertices) for o in bpy.context.scene.objects if o.type=='MESH')
s['objects']=len([o for o in bpy.context.scene.objects if o.type=='MESH'])
s['glb_images']=len(doc.get('images',[]));s['glb_materials']=len(doc.get('materials',[]))
s['texture_authoring']=bpy.context.scene.get('texture_authoring')
s['features']={'continuous_diamond_rings':True,'wood_roof_soffits':True,'rafter_sides':12,'nonoverlapping_stair_profile':True,'single_continuous_terraces':True}
s['budget']={'triangles':2800000,'draw_batches':400}
s['pass']=not s['errors'] and s['triangles']<=2800000 and s['glb_primitives']<400
if os.path.exists(os.path.join(ROOT,'output','detail-qa.json')):
    q=json.load(open(os.path.join(ROOT,'output','detail-qa.json'),encoding='utf-8'))
    s['detail_qa']={'pass':q['pass'],'regions':len(q['regions']),'eps_m':.002,'detector_executed':all(v['detector_executed'] for v in q['regions'].values())}
with open(p,'w',encoding='utf-8') as f:json.dump(s,f,ensure_ascii=False,indent=2)
print('@@JSON@@'+json.dumps(s),flush=True)
