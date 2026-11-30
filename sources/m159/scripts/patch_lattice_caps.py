"""One-time incremental fix matching build_palace.py's grid-bar joins.

Move cap-to-cap mortise contacts out of coincident side planes without changing
the visible lattice design. The build source already generates these dimensions;
this updates the saved first v2 scene without rebuilding unrelated geometry.
"""
import bpy,bmesh,json,os
scene=bpy.context.scene
if scene.get('lattice_caps_patch_v2'):
 print('Already generated/patched with lattice cap fix.')
else:
 counts={'vertical_bars':0,'horizontal_bars':0}
 for ob in scene.objects:
  if ob.type!='MESH' or ob.get('material_role')!='RedLacquer':continue
  bm=bmesh.new();bm.from_mesh(ob.data)
  todo=set(bm.verts)
  while todo:
   seed=todo.pop();component=[seed];stack=[seed]
   while stack:
    v=stack.pop()
    for e in v.link_edges:
     u=e.other_vert(v)
     if u in todo:todo.remove(u);component.append(u);stack.append(u)
   if len(component)!=8:continue
   lo=[min(v.co[k] for v in component) for k in range(3)]
   hi=[max(v.co[k] for v in component) for k in range(3)]
   dim=[hi[k]-lo[k] for k in range(3)]
   if abs(dim[1]-.065)>.0002:continue
   if abs(dim[0]-.045)<.0002 and dim[2]>.4:
    for v in component:v.co.z+=.0225 if abs(v.co.z-lo[2])<.0002 else -.0225
    counts['vertical_bars']+=1
   elif abs(dim[2]-.045)<.0002 and dim[0]>.2:
    for v in component:v.co.z-=.0225
    counts['horizontal_bars']+=1
  bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
  bm.to_mesh(ob.data);bm.free();ob.data.update()
 scene['lattice_caps_patch_v2']=True
 bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath)
 print('@@JSON@@'+json.dumps(counts),flush=True)
