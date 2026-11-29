import bpy, os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
scene=bpy.context.scene
scene.camera.data.clip_end=6000
scene.render.resolution_x=1440
scene.render.resolution_y=1080
scene.render.resolution_percentage=100
scene.eevee.taa_render_samples=24
scene.render.filepath=os.path.join(ROOT,'output','palace-review.png')
scene.render.image_settings.file_format='PNG'
bpy.ops.render.render(write_still=True)
