"""Run upstream Blender asset QA and write a compact report for the reconstruction."""
import bpy, os, sys, json
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKILLS=os.path.join(os.path.dirname(ROOT),'blender-skills-source','skills')
sys.path.insert(0,os.path.join(SKILLS,'blender-asset-qa','scripts'))
import qa_check
obs=[o.name for o in bpy.context.scene.objects if o.type=='MESH']
try:
    result=qa_check.run(objects=obs,profile='render',max_tris=0)
except Exception as ex:
    result={'pass':False,'compatibility_error':type(ex).__name__+': '+str(ex)}
result['scope']='Full-scene topology, normals, UV and material checks. Pairwise z-fighting/floating intentionally skipped at city scale; four real 2mm detail crops are reported separately in detail-qa.json.'
result['spatial_pair_checks_executed']=False
result['detail_spatial_report']='detail-qa.json'
with open(os.path.join(ROOT,'output','upstream-qa.json'),'w',encoding='utf-8') as f:json.dump(result,f,ensure_ascii=False,indent=2)
print('@@JSON@@'+json.dumps({k:v for k,v in result.items() if k!='objects'}),flush=True)

