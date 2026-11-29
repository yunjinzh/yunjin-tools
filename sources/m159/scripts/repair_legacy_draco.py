"""Repair Blender 2.83's Draco UV unique-ID metadata for this scene.

The legacy exporter erroneously writes the glTF accessor index for UVs while
the encoder creates attributes POSITION=0, NORMAL=1, TEXCOORD_0=2. This scene
has exactly these three attributes per primitive. Binary geometry is untouched.
"""
import json, struct, os

def repair(path):
    raw=open(path,'rb').read();pos=12;chunks=[]
    while pos<len(raw):
        size,typ=struct.unpack_from('<II',raw,pos);pos+=8
        chunks.append((typ,raw[pos:pos+size]));pos+=size
    doc=json.loads(chunks[0][1].decode('utf-8'))
    count=0
    for mesh in doc.get('meshes',[]):
        for primitive in mesh['primitives']:
            draco=primitive.get('extensions',{}).get('KHR_draco_mesh_compression')
            if draco and 'TEXCOORD_0' in draco['attributes']:
                draco['attributes']['TEXCOORD_0']=2;count+=1
    data=json.dumps(doc,separators=(',',':'),ensure_ascii=False).encode('utf-8')
    data+=b' '*((-len(data))%4)
    chunks[0]=(chunks[0][0],data)
    payload=b''.join(struct.pack('<II',len(data),typ)+data for typ,data in chunks)
    out=struct.pack('<III',0x46546c67,2,12+len(payload))+payload
    with open(path,'wb') as f:f.write(out)
    return count

if __name__=='__main__':
    import sys
    print(repair(sys.argv[1]))
