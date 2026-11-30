"""Instrument the upstream detector in memory to locate its exact final pair."""
import os,sys,inspect,json
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0,os.path.join(os.path.dirname(ROOT),'blender-skills-source','skills','blender-asset-qa','scripts'))
import qa_check
source=inspect.getsource(qa_check.run)
statement="    print('@@PAIRS@@'+json.dumps([{'a':obs[tri_meta[i][0]].name,'b':obs[tri_meta[j][0]].name,'coords_a':[list(verts[k]) for k in tris[i]],'coords_b':[list(verts[k]) for k in tris[j]],'normal_a':list(tri_meta[i][2]),'normal_b':list(tri_meta[j][2])} for i,j in sorted(zf_pairs)[:8]]),flush=True)\n"
source=source.replace('    zf = _describe(zf_pairs)',statement+'    zf = _describe(zf_pairs)')
qa_check.__dict__['json']=json
exec(compile(source,'in-memory-qa-trace','exec'),qa_check.__dict__)
path=os.path.join(ROOT,'scripts','detail_qa.py')
exec(compile(open(path,encoding='utf-8').read(),path,'exec'),{'__file__':path,'__name__':'__main__'})
