"""Rebuild just the three Great Halls with the canonical source functions.

This incremental build uses the same functions/mesh-finalization loop as the
full build. Other palace geometry and final packed PBR maps stay untouched.
"""
import bpy,bmesh,math,json,os,random,struct,sys,time,ast
import numpy as np
from mathutils import Vector
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from palace_materials import UV_SCALE_BY_MATERIAL
path=os.path.join(ROOT,'scripts','build_palace.py')
tree=ast.parse(open(path,encoding='utf-8').read(),path)
ns=globals().copy()
ns.update({'batch':{},'SOFFIT_FACES':{},'MATS':{},'PARENTS':{},'BUILDINGS':0,
    'DETAIL_COUNTS':{'barrel_tiles':0,'end_tiles':0,'drip_tiles':0,'dougong_sets':0,'lattice_leaves':0,'carved_stone_posts':0},
    'stats':{'objects':0,'vertices':0,'triangles':0,'errors':[],'warnings':[]},
    'col':bpy.data.collections['ASSET_ForbiddenCity']})
for ob in bpy.context.scene.objects:
    if ob.type=='MESH' and ob.get('material_role'):
        ns['MATS'][ob['material_role']]=ob.data.materials[0]
    elif ob.type=='EMPTY' and ob.get('landmark'):
        ns['PARENTS'][ob['landmark']]=ob
functions=ast.Module(body=[n for n in tree.body if isinstance(n,ast.FunctionDef)])
exec(compile(functions,path,'exec'),ns)
primary={'taihedian','zhonghedian','baohedian'}
for ob in list(bpy.context.scene.objects):
    if ob.type=='MESH' and ob.get('landmark') in primary:
        mesh=ob.data;bpy.data.objects.remove(ob,do_unlink=True)
        if mesh.users==0:bpy.data.meshes.remove(mesh)
ns['platform']('taihedian',0,165,97,66,8.1,3,True)
ns['hall']('taihedian',0,165,63.96,37.17,10.1,8.1,True,'hip',3,89,58,False)
ns['platform']('zhonghedian',0,95,48,42,7.5,3,True)
ns['hall']('zhonghedian',0,95,22,22,6.1,7.5,False,'pyramid',2,42,36,False)
ns['platform']('baohedian',0,30,76,48,7.2,3,True)
ns['hall']('baohedian',0,30,49,25,8.1,7.2,True,'gable',2,69,42,False)
for g,x,z in (('taihedian',-39,190),('taihedian',39,190),('baohedian',-28,49),('baohedian',28,49)):
    ns['cyl'](g,x,z,8.2 if g=='taihedian' else 7.3,1.1,1.7,'Bronze',12,r2=1.4)
finalizer=next(n for n in tree.body if isinstance(n,ast.For) and isinstance(n.target,ast.Tuple) and 'vs' in ast.dump(n.target))
exec(compile(ast.Module(body=[finalizer]),path,'exec'),ns)
bpy.context.scene['primary_stair_connections']='Taihe +/-30.175m from centre; Zhonghe +/-18.175m; Baohe +/-21.175m; flights meet top coping.'
bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath)
print('@@JSON@@'+json.dumps({'primary_geometry':ns['stats'],'recreated_buildings':ns['BUILDINGS'],'stair_top_offsets_m':[30.175,18.175,21.175]}),flush=True)
