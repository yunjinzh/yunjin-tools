import bpy, os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bpy.ops.export_scene.gltf(filepath=os.path.join(ROOT,'output','forbidden-city-uncompressed.glb'),
    export_format='GLB',export_texcoords=True,export_normals=True,export_tangents=False,
    export_materials=True,export_extras=True,export_cameras=False,export_lights=False,
    export_yup=True,export_animations=False,export_apply=True,
    export_draco_mesh_compression_enable=False)
