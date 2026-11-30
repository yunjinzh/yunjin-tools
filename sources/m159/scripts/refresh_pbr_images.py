"""Reload the final authored PBR maps from disk into the saved scene."""
import bpy,os,sys,json
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from palace_materials import VERSION
directory=os.path.join(ROOT,'output','pbr-textures')
count=0
for image in bpy.data.images:
    path=bpy.path.abspath(image.filepath)
    if not path or not os.path.isfile(path) or os.path.normcase(directory) not in os.path.normcase(path):continue
    if image.packed_file:image.unpack(method='USE_ORIGINAL')
    image.reload();image.pack();count+=1
for material in bpy.data.materials:
    if material.get('texture_authoring'):material['texture_authoring']=VERSION
bpy.context.scene['texture_authoring']=VERSION
bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath)
print('@@JSON@@'+json.dumps({'images_reloaded':count,'version':VERSION}),flush=True)
