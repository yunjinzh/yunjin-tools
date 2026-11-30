"""Actual spatially bounded QA and close-up review of Taihe Hall details.

The four crops run the upstream coplanar-face detector (not max_tris=0).
Attachment islands are warnings because crops intentionally omit their larger
parent supports. UVs are checked in the full scene rather than cropped meshes.
"""
import bpy, os, sys, json, math
import numpy as np
from mathutils import Vector
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKILLS=os.path.join(os.path.dirname(ROOT),'blender-skills-source','skills')
sys.path.insert(0,os.path.join(SKILLS,'blender-asset-qa','scripts'))
import qa_check
qa_check.PROFILES['detail_crop']=dict(qa_check.PROFILES['render'],fl='w')
REGIONS=[
 ('front_dougong_and_lattice',(5.5,176.5,8.0),(14.8,184.2,18.7)),
 ('eave_tiles',(6.0,181.9,18.0),(12.0,187.5,21.9)),
 ('marble_terrace',(28.0,190.0,4.8),(49.0,200.0,10.8)),
 ('stone_stairs',(2.4,194.6,-.05),(11.8,212.1,9.8))]
source=[o for o in bpy.context.scene.objects if o.type=='MESH' and o.get('landmark')=='taihedian']
report={'scope':'Four explicit crops of Taihe Hall; actual upstream z-fighting probes at 2mm.','regions':{},'pass':True,'errors':[]}
for name,low,high in REGIONS:
    copies=[];triangles=0
    for ob in source:
        mesh=ob.data
        # Input crop coordinates are viewer x/z/height. Blender axes are x/-z/h.
        coords=np.empty(len(mesh.vertices)*3,dtype=np.float32)
        mesh.vertices.foreach_get('co',coords)
        coords=coords.reshape((-1,3));coords[:,1]*=-1
        indices=np.empty(len(mesh.polygons)*3,dtype=np.int32)
        mesh.polygons.foreach_get('vertices',indices)
        triangle_coords=coords[indices.reshape((-1,3))]
        pmin=triangle_coords.min(axis=1);pmax=triangle_coords.max(axis=1)
        mask=np.logical_and(pmin<=np.array(high),pmax>=np.array(low)).all(axis=1)
        chosen=[mesh.polygons[int(i)] for i in np.nonzero(mask)[0]]
        if not chosen:continue
        used=sorted({i for p in chosen for i in p.vertices});remap={v:i for i,v in enumerate(used)}
        verts=[tuple(mesh.vertices[i].co) for i in used]
        faces=[tuple(remap[i] for i in p.vertices) for p in chosen]
        m=bpy.data.meshes.new('QA_'+name+'_'+ob.name)
        m.from_pydata(verts,[],faces);m.update()
        for material in mesh.materials:m.materials.append(material)
        o=bpy.data.objects.new(m.name,m);bpy.context.scene.collection.objects.link(o)
        copies.append(o);triangles+=sum(len(p.vertices)-2 for p in m.polygons)
    if not copies:continue
    result=qa_check.run(objects=[o.name for o in copies],profile='detail_crop',eps=.002,tol=.02,max_tris=300000,uv=False)
    report['regions'][name]={'triangles':triangles,'pass':result['pass'],'errors':result['errors'],
        'zfighting':result['zfighting'],'back_to_back':result['back_to_back'],
        'warnings':result['warnings'],'floating_islands':len(result['floating']),
        'detector_executed':not any('checks skipped' in w for w in result['warnings'])}
    if not result['pass']:report['pass']=False;report['errors']+=result['errors']
    for ob in copies:
        m=ob.data;bpy.data.objects.remove(ob,do_unlink=True);bpy.data.meshes.remove(m)
report['stair_connections']={}
for ident,cz,w,d,top in (('taihedian',165,97,66,8.1),('zhonghedian',95,48,42,7.5),('baohedian',30,76,48,7.2)):
    ob=next(o for o in bpy.context.scene.objects if o.type=='MESH' and o.get('landmark')==ident and o.get('material_role')=='Marble')
    offset=(d-6)/2+.175;coping=[];stairs=[]
    for v in ob.data.vertices:
        if abs(v.co.z-top)>.0001:continue
        if abs(abs(-v.co.y-cz)-offset)>.0001:continue
        if abs(abs(v.co.x)-(w-6+.35)/2)<.001:coping.append(v.co)
        if abs(v.co.x)<=11.01:stairs.append(v.co)
    rec={'top_coping_z':[cz-offset,cz+offset],'actual_coping_vertices':len(coping),'actual_stair_top_vertices':len(stairs),'pass':len(coping)>=4 and len(stairs)>=8}
    report['stair_connections'][ident]=rec
    if not rec['pass']:report['pass']=False;report['errors'].append(ident+': upper stair/coping contact vertices missing')
with open(os.path.join(ROOT,'output','detail-qa.json'),'w',encoding='utf-8') as f:json.dump(report,f,ensure_ascii=False,indent=2)
print('@@JSON@@'+json.dumps(report),flush=True)
if '--no-render' in sys.argv:sys.exit(0)

scene=bpy.context.scene
scene.camera.data.type='PERSP';scene.camera.data.lens=46;scene.camera.data.clip_start=.1;scene.camera.data.clip_end=6000
scene.render.resolution_x=1440;scene.render.resolution_y=1080;scene.render.resolution_percentage=100
scene.eevee.taa_render_samples=64
scene.eevee.use_gtao=True;scene.eevee.gtao_distance=2.5;scene.eevee.gtao_factor=1.25
scene.view_settings.view_transform='Filmic';scene.view_settings.look='Medium High Contrast';scene.view_settings.exposure=.6
for name,camera,target in (
 ('dougong',[16,17.3,188],[12,17.0,181.5]),
 ('windows',[8,12.9,184],[8,12.9,178]),
 ('roof',[14,20.8,193],[14,19.2,185.8]),
 ('stone',[38,10.5,202],[38,8.9,195])):
    scene.camera.location=(camera[0],-camera[2],camera[1])
    direction=Vector((target[0],-target[2],target[1]))-scene.camera.location
    scene.camera.rotation_euler=direction.to_track_quat('-Z','Y').to_euler()
    scene.render.filepath=os.path.join(ROOT,'output','detail-'+name+'.png')
    bpy.ops.render.render(write_still=True)
