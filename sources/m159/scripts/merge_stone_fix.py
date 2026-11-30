"""Replace three stone primitives in a complete GLB using a selected export.

Existing scene nodes, PBR materials, images and geometry are retained. The new
Draco buffer views/accessors replace the affected mesh primitives atomically.
Unused old buffer views remain valid unreferenced data; a full build compacts
them naturally. No geometry is approximated by this incremental merge.
"""
import os,json,struct,copy,hashlib
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def read(path):
    raw=open(path,'rb').read();p=12;doc=None;binary=None
    while p<len(raw):
        size,kind=struct.unpack_from('<II',raw,p);p+=8;data=raw[p:p+size];p+=size
        if kind==0x4e4f534a:doc=json.loads(data.decode('utf-8'))
        elif kind==0x004e4942:binary=data
    return doc,binary
dst=os.path.join(ROOT,'dist','assets','forbidden-city.glb')
doc,binary=read(dst)
patch,patch_binary=read(os.path.join(ROOT,'output','primary-stone-fix.glb'))
replacements={m['name']:m for m in patch['meshes']}
assert len(replacements)==3, list(replacements)
payload=bytearray(binary);count=0
for mesh in doc['meshes']:
    if mesh['name'] not in replacements:continue
    old_materials=[p['material'] for p in mesh['primitives']]
    new=[]
    for i,primitive in enumerate(replacements[mesh['name']]['primitives']):
        p=copy.deepcopy(primitive)
        for key,index in list(p['attributes'].items()):
            ac=copy.deepcopy(patch['accessors'][index]);assert 'bufferView' not in ac
            p['attributes'][key]=len(doc['accessors']);doc['accessors'].append(ac)
        ac=copy.deepcopy(patch['accessors'][p['indices']]);assert 'bufferView' not in ac
        p['indices']=len(doc['accessors']);doc['accessors'].append(ac)
        draco=p['extensions']['KHR_draco_mesh_compression']
        view=patch['bufferViews'][draco['bufferView']]
        raw=patch_binary[view.get('byteOffset',0):view.get('byteOffset',0)+view['byteLength']]
        payload.extend(b'\0'*((-len(payload))%4))
        new_view={'buffer':0,'byteOffset':len(payload),'byteLength':len(raw)}
        payload.extend(raw)
        draco['bufferView']=len(doc['bufferViews']);doc['bufferViews'].append(new_view)
        p['material']=old_materials[i];new.append(p)
    mesh['primitives']=new;count+=1
assert count==3
doc['buffers'][0]['byteLength']=len(payload)
js=json.dumps(doc,separators=(',',':'),ensure_ascii=False).encode('utf-8');js+=b' '*((-len(js))%4)
payload.extend(b'\0'*((-len(payload))%4))
out=struct.pack('<III',0x46546c67,2,12+8+len(js)+8+len(payload))+struct.pack('<II',len(js),0x4e4f534a)+js+struct.pack('<II',len(payload),0x004e4942)+payload
temp=dst+'.tmp';open(temp,'wb').write(out);os.replace(temp,dst)
p=os.path.join(ROOT,'output','model-statistics.json')
s=json.load(open(p,encoding='utf-8'))
s['glb_bytes']=len(out);s['glb_triangles']=sum(doc['accessors'][p['indices']]['count']//3 for m in doc['meshes'] for p in m['primitives']);s['triangles']=s['glb_triangles']
s['incremental_stone_primitives']=3
q=json.load(open(os.path.join(ROOT,'output','detail-qa.json'),encoding='utf-8'))
s['detail_qa']={'pass':q['pass'],'regions':len(q['regions']),'eps_m':.002,'detector_executed':all(v['detector_executed'] for v in q['regions'].values()),'stair_connections':q['stair_connections']}
s['pass']=not s['errors'] and s['triangles']<=2800000 and s['glb_primitives']<400 and q['pass']
s['sha256']=hashlib.sha256(out).hexdigest()
json.dump(s,open(p,'w',encoding='utf-8'),ensure_ascii=False,indent=2)
print(json.dumps({'replaced_stone_primitives':count,'bytes':len(out),'triangles':s['triangles'],'sha256':s['sha256'],'pass':s['pass']}))
