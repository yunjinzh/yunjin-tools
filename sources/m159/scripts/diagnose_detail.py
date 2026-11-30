import bpy, json, os, sys
from mathutils import Vector
from mathutils.bvhtree import BVHTree
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0,os.path.join(os.path.dirname(ROOT),'blender-skills-source','skills','blender-asset-qa','scripts'))
from qa_check import _point_in_tri
verts=[];tris=[];meta=[]
for ob in bpy.context.scene.objects:
 if ob.type!='MESH' or ob.get('landmark')!='taihedian':continue
 mesh=ob.data;offset=len(verts);verts.extend([v.co.copy() for v in mesh.vertices])
 for poly in mesh.polygons:
  coords=[mesh.vertices[i].co for i in poly.vertices]
  viewer=[(p.x,-p.y,p.z) for p in coords]
  if not all(max(p[k] for p in viewer)>=lo and min(p[k] for p in viewer)<=hi for k,lo,hi in ((0,2,49),(1,176,213),(2,-.1,22))):continue
  tris.append(tuple(offset+i for i in poly.vertices));meta.append((ob.name,poly.index,poly.normal.copy()))
bvh=BVHTree.FromPolygons(verts,tris,epsilon=0);out={};seen=set()
for ti,t in enumerate(tris):
 a,b,c=[verts[v] for v in t];n=meta[ti][2];cen=(a+b+c)/3
 for p in (cen,cen.lerp(a,.6),cen.lerp(b,.6),cen.lerp(c,.6)):
  for _,_,tj,_ in bvh.find_nearest_range(p,.002):
   if tj is None or tj<=ti or set(t)&set(tris[tj]):continue
   n2=meta[tj][2]
   if n.dot(n2)<.999:continue
   a2,b2,c2=[verts[v] for v in tris[tj]];q=p-n2*n2.dot(p-a2)
   if not _point_in_tri(q,a2,b2,c2,n2):continue
   key=meta[ti][0]+' / '+meta[tj][0]
   if len(out.get(key,[]))>=8:continue
   pair=(ti,tj)
   if pair in seen:continue
   seen.add(pair)
   rec={'a':meta[ti][:2],'b':meta[tj][:2],
    'points_a':[[round(float(v),4) for v in verts[i]] for i in t],
    'points_b':[[round(float(v),4) for v in verts[i]] for i in tris[tj]]}
   out.setdefault(key,[]).append(rec)
with open(os.path.join(ROOT,'output','detail-zfight-diagnostic.json'),'w') as f:json.dump(out,f,indent=2)
print('@@JSON@@'+json.dumps(out),flush=True)
