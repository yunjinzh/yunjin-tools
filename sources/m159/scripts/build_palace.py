"""Build a metre-scale, presentation reconstruction of the Forbidden City.

Compatible with the locally installed Blender 2.83. Uses data API geometry,
shared materials, spatial/landmark batches and glTF 2.0 export. Major dimensions
and architectural sequence follow Palace Museum sources; local placement and
minor buildings are interpretive rather than surveyed.

Run: blender -b --factory-startup --python scripts/build_palace.py
"""
import bpy, bmesh, math, json, os, random, struct, sys, time
import numpy as np
from mathutils import Vector

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, 'dist', 'assets')
OUTPUT = os.path.join(ROOT, 'output')
os.makedirs(ASSETS, exist_ok=True)
os.makedirs(OUTPUT, exist_ok=True)
random.seed(1420)
START = time.time()
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = 1.0
scene.unit_settings.length_unit = 'METERS'
col = bpy.data.collections.new('ASSET_ForbiddenCity')
scene.collection.children.link(col)
batch = {}
MATS = {}
PARENTS = {}
BUILDINGS = 0


def tex(name, kind, rgb):
    n = 256
    yy, xx = np.mgrid[0:n, 0:n]
    rng = np.random.RandomState(23)
    grain = rng.normal(0, .018, (n,n))
    if kind == 'tile':
        wave = .06*np.cos(xx/256*2*math.pi*12)
        seams = ((yy % 32)<1)*-.12
        grain += wave + seams + .012*np.sin(yy*.41)
    elif kind == 'paving':
        grid = ((xx%64<2) | (yy%32<2))
        grain += grid*-.14 + (np.floor(xx/64)+np.floor(yy/32))%3*.012
    elif kind == 'brick':
        grid = (yy%32<2) | (((xx+(yy//32%2)*32)%64)<2)
        grain += grid*-.08
    else:
        grain += .015*np.sin(xx*.08)*np.sin(yy*.03)
    a = np.ones((n,n,4), dtype=np.float32)
    for i,c in enumerate(rgb):
        a[:,:,i] = np.clip(c + grain, .015, 1)
    im = bpy.data.images.new('T_'+name+'_BC', width=n, height=n)
    im.pixels = a.ravel()
    im.filepath_raw = os.path.join(OUTPUT, 'T_'+name+'_BC.png')
    im.file_format = 'PNG'
    im.save()
    im.pack()
    return im


def mat(name, color, rough=.8, metal=0, texture=None):
    m = bpy.data.materials.new('M_'+name)
    m.use_nodes = True
    p = next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    p.inputs['Base Color'].default_value = (*color,1)
    p.inputs['Roughness'].default_value = rough
    p.inputs['Metallic'].default_value = metal
    if texture:
        t = m.node_tree.nodes.new('ShaderNodeTexImage')
        t.image = tex(name, texture, color)
        m.node_tree.links.new(t.outputs['Color'],p.inputs['Base Color'])
    m.diffuse_color = (*color,1)
    MATS[name]=m


mat('GlazedYellow',(.73,.46,.10),.43,.08,'tile')
mat('RidgeGold',(.79,.57,.21),.43,.16)
mat('Vermilion',(.43,.065,.038),.88,0,'brick')
mat('RedLacquer',(.42,.035,.022),.49,0,'wood')
mat('DarkWood',(.105,.058,.035),.8)
mat('PaintedBlue',(.035,.16,.19),.69)
mat('PaintedGreen',(.055,.23,.15),.71)
mat('Marble',(.68,.68,.60),.8,0,'paving')
mat('Limestone',(.46,.45,.39),.9,0,'paving')
mat('Courtyard',(.43,.42,.36),.97,0,'paving')
mat('WallStone',(.28,.29,.27),.98,0,'brick')
mat('Water',(.09,.27,.25),.24,.18)
mat('Leaf',(.095,.20,.085),.98)
mat('LeafLight',(.20,.27,.105),.98)
mat('Bark',(.19,.12,.067),1)
mat('Earth',(.23,.25,.18),1)
mat('DarkRoof',(.22,.24,.20),.86,0,'tile')
mat('Bronze',(.23,.18,.07),.44,.55)
mat('Ruins',(.48,.48,.42),.95,0,'brick')


def V(x,z,h):
    return (x,-z,h)


def add(group, material, verts, faces, uv=None):
    k = (group,material)
    if k not in batch:
        batch[k]=[[],[],[]]
    vs,fs,us=batch[k]
    off=len(vs)
    vs.extend([V(*v) for v in verts])
    for i,f in enumerate(faces):
        fs.append(tuple(off+j for j in f))
        if uv is not None:
            us.append(uv[i])
        else:
            pts=[verts[j] for j in f]
            # Planar UV, retaining physical scale through batches.
            a,b,c=Vector(pts[0]),Vector(pts[1]),Vector(pts[2])
            n=(b-a).cross(c-a)
            axis=max(range(3), key=lambda j:abs(n[j]))
            axes=[j for j in range(3) if j!=axis]
            scale=8 if material in ('Courtyard','Marble','Limestone','WallStone','Vermilion','Ruins') else 2
            us.append([(p[axes[0]]/scale,p[axes[1]]/scale) for p in pts])


def box(g,x,z,h,w,d,H,m):
    if min(w,d,H)<=0: return
    vs=[(x+sx*w/2,z+sz*d/2,h+sh*H) for sh in (0,1) for sz in (-1,1) for sx in (-1,1)]
    fs=[(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)]
    add(g,m,vs,fs)


def cyl(g,x,z,h,r,H,m,n=8,r2=None):
    r2 = r if r2 is None else r2
    vs=[]
    for hh,rr in ((h,r),(h+H,r2)):
        vs += [(x+rr*math.cos(i*2*math.pi/n),z+rr*math.sin(i*2*math.pi/n),hh) for i in range(n)]
    fs=[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]
    fs += [(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    add(g,m,vs,fs)


def tube(g,pts,r,m,n=5):
    # A small octagonal profile is stable for the almost-horizontal roof ribs.
    vs=[]
    for i,p in enumerate(pts):
        tang = Vector(pts[min(i+1,len(pts)-1)])-Vector(pts[max(0,i-1)])
        tang.normalize()
        ref=Vector((0,0,1))
        if abs(tang.dot(ref))>.95: ref=Vector((1,0,0))
        a=tang.cross(ref).normalized(); b=tang.cross(a).normalized()
        for j in range(n):
            q=Vector(p)+r*(math.cos(j*math.tau/n)*a+math.sin(j*math.tau/n)*b)
            vs.append(tuple(q))
    fs=[]
    for i in range(len(pts)-1):
        for j in range(n): fs.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    fs += [tuple(range(n-1,-1,-1)),tuple((len(pts)-1)*n+j for j in range(n))]
    add(g,m,vs,fs)


def roof(g,x,z,base,w,d,H,kind='hip',detail=1,material='GlazedYellow'):
    """Curved Chinese roof. Hipped, hip-and-gable and four-sided pyramidal."""
    if d>w*1.05:
        starts={k:len(a[0]) for k,a in batch.items()}
        roof(g,0,0,base,d,w,H,kind,detail,material)
        for k,a in batch.items():
            for i in range(starts.get(k,0),len(a[0])):
                vx,vy,vh=a[0][i]
                a[0][i]=(x+vy,-z-vx,vh)
        return
    pyramid=kind=='pyramid'
    rh=0 if pyramid else max(.4,(w-d*.78)/2)
    seg=16 if detail>1 else 8
    ts=7 if detail>1 else 4
    def pos(u,t,s):
        xx=u*(rh+(w/2-rh)*t)
        zz=s*d/2*t
        hh=base+H*(1-t)**1.65+H*.095*t**6*(.35+abs(u)**6)
        return (x+xx,z+zz,hh)
    for s in (-1,1):
        vv=[pos(-1+2*i/seg,t/ts,s) for t in range(ts+1) for i in range(seg+1)]
        ff=[]; uu=[]
        for t in range(ts):
            for i in range(seg):
                a=t*(seg+1)+i
                # At apex collapse yields intentional triangle instead of degenerate quad.
                f=(a,a+1,a+seg+2,a+seg+1)
                if t==0 and pyramid: f=(a,a+seg+2,a+seg+1)
                ff.append(f)
                uu.append([(vv[j][0]/1.8, (vv[j][1]-z)/2.8) for j in f])
        add(g,material,vv,ff,uu)
    for s in (-1,1):
        vv=[]
        for it in range(ts+1):
            t=it/ts
            for j in range(seg//2+1):
                v=-1+2*j/(seg//2)
                hh=base+H*(1-t)**1.65+H*.095*t**6*(.35+abs(v)**6)
                vv.append((x+s*(rh+(w/2-rh)*t),z+v*d/2*t,hh))
        ff=[]; ss=seg//2+1
        for t in range(ts):
            for i in range(ss-1):
                a=t*ss+i
                f=(a,a+1,a+ss+1,a+ss)
                if t==0:f=(a,a+ss+1,a+ss)
                ff.append(f)
        add(g,material,vv,ff)
    # Thick carved eave, hip ridges and upturned corners.
    for s in (-1,1):
        tube(g,[pos(-1+2*j/seg,1,s) for j in range(seg+1)],.16 if detail>1 else .12,'RidgeGold')
    for sx in (-1,1):
        for sz in (-1,1):
            pts=[pos(sx,j/ts,sz) for j in range(ts+1)]
            tube(g,pts,.22 if detail>1 else .15,'RidgeGold')
            if detail>1:
                for t in (.76,.84,.91):
                    p=pos(sx,t,sz)
                    cyl(g,p[0],p[1],p[2],.19,.48,'RidgeGold',6,r2=.12)
    if not pyramid:
        tube(g,[(x-rh,z,base+H+.12),(x+rh,z,base+H+.12)],.32 if detail>1 else .21,'RidgeGold')
        for sx in (-1,1):
            tube(g,[(x+sx*rh,z,base+H),(x+sx*(rh+.2),z,base+H+1.25)],.29,'RidgeGold',6)
    else:
        cyl(g,x,z,base+H,.45,.95,'RidgeGold',10,r2=.2)
    # Clay tile ribs catch light even at a grazing view.
    count=max(8,int(w/(1.5 if detail>1 else 3.7)))
    for s in (-1,1):
        for i in range(1,count):
            u=-.97+1.94*i/count
            pts=[(a,b,c+.035) for a,b,c in [pos(u,j/ts,s) for j in range(ts+1)]]
            tube(g,pts,.065 if detail>1 else .055,material,4)
    if kind=='gable':
        # The vertical gable end distinguishes xieshan from the full hip roof.
        for sx in (-1,1):
            xx=x+sx*(rh+.85)
            add(g,'Vermilion',[(xx,z-d*.22,base+H*.40),(xx,z+d*.22,base+H*.40),(xx,z,base+H*.98)],[(0,1,2)])


def stairs(g,x,z,h,width,total_h,depth,sign=1,steps=None):
    steps=steps or max(4,int(total_h/.28))
    for i in range(steps):
        # All steps sit on ground, with rear edge touching the platform.
        t=(i+1)/steps
        zz=z+sign*(depth/2-depth*t/2)
        box(g,x,zz,h,width,depth*t,total_h*t,'Marble')


def rail(g,x,z,h,w,d,gaps=True):
    for s in (-1,1):
        count=max(3,int(w/2.4))
        for i in range(count+1):
            xx=x-w/2+w*i/count
            if gaps and abs(xx-x)<w*.16:continue
            box(g,xx,z+s*d/2,h,.32,.32,1.4,'Marble')
            cyl(g,xx,z+s*d/2,h+1.4,.24,.23,'Marble',6,r2=.14)
        for sign in (-1,1):
            a=x+sign*w*.16 if gaps else x
            b=x+sign*w/2
            if not gaps and sign==-1:continue
            length=abs(b-a)
            box(g,(a+b)/2,z+s*d/2,h+.45,length,.15,.2,'Marble')
            box(g,(a+b)/2,z+s*d/2,h+1.05,length,.18,.2,'Marble')
    for s in (-1,1):
        count=max(3,int(d/2.4))
        for i in range(count+1):
            zz=z-d/2+d*i/count
            box(g,x+s*w/2,zz,h,.32,.32,1.4,'Marble')
        box(g,x+s*w/2,z,h+.45,.16,d,.2,'Marble')
        box(g,x+s*w/2,z,h+1.05,.18,d,.2,'Marble')


def platform(g,x,z,w,d,h,tiers=1,balustrade=False):
    each=h/tiers
    for i in range(tiers):
        ww=w-3*i; dd=d-3*i
        box(g,x,z,each*i,ww,dd,each,'Marble')
        box(g,x,z,each*(i+1)-.25,ww+.35,dd+.35,.35,'Marble')
        if balustrade:rail(g,x,z,each*(i+1),ww,dd)
    if h>.5:
        for s in (-1,1):
            stairs(g,x,z+s*(d/2+3),0,min(w*.3,22),h,6,s)
        # Dragon-carved central ramp with narrow elevated stone ribs.
        if tiers>1:
            tube(g,[(x,z+d/2+6,.2),(x,z+d/2-.2,h)],.7,'Marble',6)


def hall(g,x,z,w,d,h=8,base=1.1,double=False,kind='hip',detail=1,platform_w=None,platform_d=None):
    global BUILDINGS
    BUILDINGS+=1
    pw=platform_w or w+5;pd=platform_d or d+5
    if base>0:platform(g,x,z,pw,pd,base,1,False)
    # Solid timber partition is set behind open porticoes.
    box(g,x,z,base,w*.83,d*.68,h*.93,'Vermilion')
    box(g,x,z,base,w*.87,d*.73,.7,'DarkWood')
    count=max(3,int(w/5))
    r=.43 if detail>1 else .29
    for s in (-1,1):
        for i in range(count+1):
            xx=x-w/2+w*i/count
            cyl(g,xx,z+s*d*.44,base,r,h,'RedLacquer',8)
            cyl(g,xx,z+s*d*.44,base,.55 if detail>1 else .39,.4,'Marble',8)
            # Door and lattice panels inside each bay.
            if i<count:
                cx=xx+w/count/2
                box(g,cx,z+s*d*.348,base+.6,w/count*.80,.13,h*.66,'DarkWood')
                for k in range(1,5):
                    box(g,cx-w/count*.40+k*w/count*.16,z+s*d*.35,base+.7,.07,.16,h*.62,'RedLacquer')
                for k in (1,2,3):box(g,cx,z+s*d*.35,base+.8+k*h*.14,w/count*.78,.16,.07,'RedLacquer')
        box(g,x,z+s*d*.44,base+h-.95,w+.5,.65,.9,'PaintedBlue')
        box(g,x,z+s*d*.45,base+h-.10,w+.9,.75,.24,'RidgeGold')
        box(g,x,z+s*d*.45,base+h-.77,w+.8,.78,.10,'PaintedGreen')
        if detail>1:
            for i in range(count*2+1):
                xx=x-w/2+w*i/(count*2)
                box(g,xx,z+s*d*.47,base+h-.35,.75,1.8,.30,'PaintedGreen')
                box(g,xx,z+s*d*.49,base+h-.63,1.55,1.0,.28,'PaintedBlue')
    for s in (-1,1):
        for q in (-.25,0,.25):
            cyl(g,x+s*w*.47,z+q*d,base,r,h,'RedLacquer',8)
        box(g,x+s*w*.46,z,base+h-.9,.65,d,.8,'PaintedBlue')
    roof_h=max(3.0,min(w,d)*.24)
    roof(g,x,z,base+h,w+5.3,d+5.3,roof_h,kind,detail)
    if double:
        uh=h*.37
        box(g,x,z,base+h+roof_h*.52,w*.72,d*.64,uh,'Vermilion')
        box(g,x,z,base+h+roof_h*.52+uh-.55,w*.78,d*.68,.65,'PaintedBlue')
        roof(g,x,z,base+h+roof_h*.52+uh,w*.90,d*.89,roof_h*.88,kind,detail)
    # Front hanging plaque: painted blue with raised golden framing.
    if detail>1:
        box(g,x,z+d*.455,base+h-2.2,w*.17,.30,1.5,'RidgeGold')
        box(g,x,z+d*.47,base+h-2.08,w*.155,.33,1.24,'PaintedBlue')


def wall(g,x,z,w,d,h=4):
    box(g,x,z,0,w,d,h,'Vermilion')
    box(g,x,z,0,w+.25,d+.25,.65,'WallStone')
    box(g,x,z,h-.1,w+.45,d+.45,.24,'DarkRoof')


def courtyard(g,x,z,w=72,d=80,hero=False):
    # Northern main hall, southern gate, two side halls and enclosing red walls.
    box(g,x,z,.02,w,d,.10,'Courtyard')
    wall(g,x-w/2,z,1.1,d);wall(g,x+w/2,z,1.1,d)
    wall(g,x,z-d/2,w,1.1);wall(g,x,z+d/2,w,1.1)
    hall(g,x,z-d*.25,w*.62,d*.20,6.6,1,False,'hip',2 if hero else 1)
    hall(g,x,z+d*.40,w*.30,9,4.2,.55,False,'gable',1)
    for s in (-1,1):
        hall(g,x+s*w*.36,z,w*.18,d*.51,4.7,.6,False,'gable',1)
    # Rectangular raised north-south paving route.
    box(g,x,z,.14,4,d*.6,.12,'Limestone')


def tree(g,x,z,size=1,pine=False):
    H=6.5*size
    cyl(g,x,z,0,.55*size,H,'Bark',7,r2=.28*size)
    for sx,sz in ((1,.4),(-.8,.7),(.1,-1)):
        tube(g,[(x,z,H*.45),(x+sx*size*2,z+sz*size*2,H*.92)],.17*size,'Bark',5)
    if pine:
        for k in range(3):
            cyl(g,x,z,H*.5+k*H*.22,3.5*size*(1-k*.18),H*.37,'Leaf',8,r2=.6*size)
    else:
        for dx,dz,hh,rr in ((0,0,1,3.6),(2,1,.8,2.6),(-1.6,1,.87,2.7),(0,-1.5,1.05,2.7)):
            # Tiered rings make an organic lobed low-poly crown.
            cx=x+dx*size;cz=z+dz*size;cy=H*hh
            rings=[(.0,.32),(.23,.82),(.58,1),(.86,.6),(1,.12)]
            vv=[];n=9
            for ht,rf in rings:
                for j in range(n):
                    a=j*math.tau/n
                    vv.append((cx+rr*size*rf*math.cos(a),cz+rr*size*rf*math.sin(a),cy+ht*rr*size*1.6))
            ff=[]
            for k in range(len(rings)-1):
                ff.extend([(k*n+j,k*n+(j+1)%n,(k+1)*n+(j+1)%n,(k+1)*n+j) for j in range(n)])
            ff.extend([tuple(range(n-1,-1,-1)),tuple((len(rings)-1)*n+j for j in range(n))])
            add(g,'Leaf' if int(x+z)%3 else 'LeafLight',vv,ff)


def parent(g,title=None):
    ob=bpy.data.objects.new(g,None)
    col.objects.link(ob)
    ob['landmark']=g
    if title: ob['title']=title
    PARENTS[g]=ob
    return ob


LANDMARKS=[
 {'id':'wumen','name':'午门','position':[0,28,470],'target':[0,17,465],'camera':[150,115,650],'description':'宫城南门，凹字形城台上设中央门楼与四座角亭，形成五凤楼格局。'},
 {'id':'taihemen','name':'太和门','position':[0,23,330],'target':[0,10,330],'camera':[120,90,445],'description':'外朝正门，重檐歇山顶。门前横贯内金水河，五座石桥连接南北。'},
 {'id':'taihedian','name':'太和殿','position':[0,40,165],'target':[0,16,165],'camera':[135,105,315],'description':'外朝核心，重檐庑殿顶。主体面阔约63.96米、进深约37.17米，建于三层汉白玉台基。'},
 {'id':'zhonghedian','name':'中和殿','position':[0,26,95],'target':[0,10,95],'camera':[95,80,170],'description':'三大殿居中，平面近方形，单檐四角攒尖顶，金色宝顶。'},
 {'id':'baohedian','name':'保和殿','position':[0,33,30],'target':[0,12,30],'camera':[125,95,115],'description':'外朝三大殿最北端，重檐歇山顶，后有通往内廷的御路。'},
 {'id':'qianqinggong','name':'乾清宫','position':[0,29,-125],'target':[0,11,-125],'camera':[110,88,-25],'description':'内廷后三宫之首，重檐庑殿顶。东西六宫分布于中轴两侧。'},
 {'id':'jiaotaidian','name':'交泰殿','position':[0,23,-190],'target':[0,10,-190],'camera':[85,70,-105],'description':'位于乾清宫与坤宁宫之间，单檐四角攒尖顶，宫殿轴线上的小尺度节点。'},
 {'id':'kunninggong','name':'坤宁宫','position':[0,27,-240],'target':[0,11,-240],'camera':[95,80,-150],'description':'内廷后三宫北部的重檐庑殿建筑，北接坤宁门与御花园。'},
 {'id':'garden','name':'御花园','position':[0,23,-365],'target':[0,5,-355],'camera':[145,135,-230],'description':'北部园林，围绕秦安殿布置亭阁、古树、石山与铺地，与开敞的外朝庭院形成对照。'},
 {'id':'shenwumen','name':'神武门','position':[0,28,-480],'target':[0,13,-475],'camera':[145,105,-640],'description':'宫城北门，城楼面向景山，护城河环绕宫墙外侧。'}
]
for lm in LANDMARKS:parent(lm['id'],lm['name'])
for g in ('landscape','walls','outer-court','eastern-palaces','western-palaces','east-outer','west-outer'):
    parent(g)

# Ground is limited to the palace precinct, so the viewer can add infinite terrain.
box('landscape',0,0,-2.5,920,1130,1.8,'Earth')
box('landscape',0,0,-.35,744,952,.35,'Courtyard')
# Broad perimeter moat ring, 52 metres wide, with stone embankments.
for x,z,w,d in ((0,515,860,52),(0,-515,860,52),(-411,0,52,978),(411,0,52,978)):
    box('landscape',x,z,-.62,w,d,.13,'Water')
for x,z,w,d in ((0,487,762,3),(0,-487,762,3),(-383,0,3,967),(383,0,3,967),
                (0,543,871,3),(0,-543,871,3),(-439,0,3,1087),(439,0,3,1087)):
    box('landscape',x,z,-1.2,w,d,1.7,'WallStone')
# Outer walls and walkable tops, leaving major gate openings.
for z in (-480.5,480.5):
    for sx in (-1,1):
        box('walls',sx*214,z,0,325,12,9.5,'Vermilion')
        box('walls',sx*214,z,0,325,12,.95,'WallStone')
        box('walls',sx*214,z,9.5,325,12,.5,'Limestone')
        for i in range(41):box('walls',sx*214-162+i*8,z+(5 if z>0 else -5),10,3,1.2,1.3,'Vermilion')
for x in (-376.5,376.5):
    for z,d in ((-268,424),(228,504)):
        box('walls',x,z,0,12,d,9.5,'Vermilion')
        box('walls',x,z,0,12,d,.95,'WallStone')
        box('walls',x,z,9.5,12,d,.5,'Limestone')
        for i in range(int(d/8)):box('walls',x+(5 if x>0 else -5),z-d/2+i*8,10,1.2,3,1.3,'Vermilion')
# Complex corner towers: cruciform footprint, three intersecting roof layers.
for x in (-373,373):
    for z in (-477,477):
        hall('walls',x,z,22,18,5,10,True,'gable',2)
        roof('walls',x,z,17.5,16,27,5,'gable',2)
        roof('walls',x,z,21.7,14,14,4.4,'pyramid',2)

# South gate, with five arches, U-shaped city terrace and five towers.
g='wumen'
for x,w in ((-56,36),(0,52),(56,36)):
    box(g,x,470,0,w,27,13,'Vermilion')
# Arched tunnels, dark recessed openings with stepped brick voussoirs.
for x in (-45,-22,0,22,45):
    box(g,x,483.65,.4,6.0,.35,7.1,'DarkWood')
    for i in range(8):
        a=i*math.pi/7
        xx=x+3.4*math.cos(a);hh=6.6+3.4*math.sin(a)
        box(g,xx,483.8,hh,.7,.7,.7,'WallStone')
hall(g,0,470,61,25,7.6,13,True,'hip',2)
for sx in (-1,1):
    box(g,sx*72,503,0,14,70,12,'Vermilion')
    hall(g,sx*72,477,17,16,5.5,12,False,'pyramid',2)
    hall(g,sx*72,529,17,16,5.5,12,False,'pyramid',2)
    roof(g,sx*72,503,14,13,50,3,'gable',1)
# North gate and east/west gate towers.
hall('shenwumen',0,-478,40,20,6.4,10,True,'hip',2)
for x in (-376,376):
    hall('walls',x,-40,20,32,5.6,10,True,'gable',2)
    box('landscape',x+(-33 if x<0 else 33),-40,-.3,66,17,1.1,'Limestone')

# Inner Golden Water River, a sinuous ribbon and five arched stone bridges.
def river_z(x): return 392+9*math.sin(x/115)+5*math.sin(x/53)
vv=[];ff=[]
for i in range(101):
    x=-330+660*i/100;z=river_z(x)
    vv.extend([(x,z-6,.25),(x,z+6,.25)])
    if i:ff.append((2*i-2,2*i-1,2*i+1,2*i))
add('outer-court','Water',vv,ff)
for s in (-1,1):
    pts=[(-330+660*i/100,river_z(-330+660*i/100)+s*6.7,.3) for i in range(101)]
    tube('outer-court',pts,.63,'Marble',6)
for x in (-40,-20,0,20,40):
    z=river_z(x)
    pts=[]
    for i in range(17):
        t=-1+2*i/16
        pts.append((x,z+t*12,.5+1.8*(1-t*t)))
    for dx in (-3.8,3.8):
        tube('outer-court',[(p[0]+dx,p[1],p[2]+1.2) for p in pts],.21,'Marble',6)
        for i in range(0,17,2):
            p=pts[i];box('outer-court',x+dx,p[1],p[2],.45,.45,1.6,'Marble')
    for i in range(16):
        p=pts[i];q=pts[i+1]
        add('outer-court','Marble',[(x-4,p[1],p[2]),(x+4,p[1],p[2]),(x+4,q[1],q[2]),(x-4,q[1],q[2])],[(0,1,2,3)])
    box('outer-court',x,z,-.6,7,10,1.0,'WallStone')

# Taihe courtyard and enclosing covered galleries.
box('outer-court',0,250,.02,230,180,.12,'Courtyard')
for x in (-120,120):
    for z in (196,252,308): hall('outer-court',x,z,14,52,4.8,.6,False,'gable',1)
for x in (-91,91):hall('outer-court',x,330,56,16,5.4,1,False,'gable',1)
hall('taihemen',0,330,53,24,8,3,True,'gable',2)
for x in (-65,65):
    cyl('taihemen',x,345,0,2,1.2,'Marble',12)
    cyl('taihemen',x,345,1.2,1.3,2.1,'Bronze',8,r2=.6)

# Three Great Halls on a continuous triple marble terrace.
platform('taihedian',0,165,97,66,8.1,3,True)
hall('taihedian',0,165,63.96,37.17,10.1,8.1,True,'hip',2,89,58)
platform('zhonghedian',0,95,48,42,7.5,3,True)
hall('zhonghedian',0,95,22,22,6.1,7.5,False,'pyramid',2,42,36)
platform('baohedian',0,30,76,48,7.2,3,True)
hall('baohedian',0,30,49,25,8.1,7.2,True,'gable',2,69,42)
for z in (118,58):box('outer-court',0,z,0,34,25,7.2,'Marble')
# Ceremonial axial marble path, segmented to avoid overlap with the river.
for z,d in ((438,42),(362,38),(245,98),(-13,40),(-90,32),(-160,28),(-218,20)):
    box('outer-court',0,z,.17,9,d,.12,'Limestone')

# Inner court enclosure and the three palaces.
for x in (-67,67):
    wall('outer-court',x,-178,1.5,244,5)
    for z in (-102,-150,-198,-246):hall('outer-court',x,z,9,43,4.4,.6,False,'gable',1)
hall('outer-court',0,-60,31,13,5.6,1.4,False,'gable',2)
hall('qianqinggong',0,-125,44,23,7.5,2.0,True,'hip',2)
hall('jiaotaidian',0,-190,19,19,6.0,1.8,False,'pyramid',2)
hall('kunninggong',0,-240,37,19,7.1,1.8,True,'hip',2)
hall('outer-court',0,-286,25,10,4.4,.6,False,'gable',1)

# East and west six palaces; each is an actual enclosed courtyard assemblage.
for side,g in ((1,'eastern-palaces'),(-1,'western-palaces')):
    for colidx,x in enumerate((115,202)):
        for row,z in enumerate((-125,-215,-305)):
            xx=side*x
            if side==1 and colidx==1 and row==0:
                # Present-day Yanxi Palace includes the unfinished Lingzhao Xuan ruin.
                wall(g,xx-34,z,1,76);wall(g,xx+34,z,1,76)
                wall(g,xx,z-38,69,1);wall(g,xx,z+38,69,1)
                for a in (-1,0,1):
                    for b in (-1,0,1):
                        box(g,xx+a*11,z+b*12,0,2.3,2.3,8.5,'Ruins')
                for zz in (z-12,z+12):box(g,xx,zz,7.2,25,1.5,1.0,'Ruins')
                for ax in (-12,12):box(g,xx+ax,z,7.2,1.5,26,1.0,'Ruins')
                platform(g,xx,z,30,33,.8)
            else:courtyard(g,xx,z,70,78)
# Yangxin hall southwest of Qianqing Palace.
courtyard('western-palaces',-116,-39,73,66,True)
# Dense east/west lane galleries, service courts and long royal compounds.
for g,sx in (('east-outer',1),('west-outer',-1)):
    for row,z in enumerate((-410,-325,-240,-155,-70,20,110,205,300)):
        if sx==1 and z in (-325,-240,-155):continue
        courtyard(g,sx*294,z,73,75)
    for z in (64,152,244):
        for x in (188,260):
            courtyard(g,sx*x,z,61,74)
    # Palace walls articulate the lanes rather than an undifferentiated roof field.
    for x in (248,337):wall(g,sx*x,-190,1.5,500,4.2)
# Ningshou compound, outer eastern route: longitudinal multi-courtyard sequence.
for z in (-145,-225,-305):courtyard('east-outer',294,z,73,75,z==-225)
# Wenhua and Wuying halls, flanking the outer court at the south.
for sx,g in ((1,'east-outer'),(-1,'west-outer')):
    courtyard(g,sx*230,390,112,115,True)
    for x in (sx*145,sx*315):hall(g,x,412,18,73,4.1,.6,False,'gable',1)

# Imperial garden: low walls, pavilions, Qin'an Hall, evergreen grove and stone hill.
g='garden'
box(g,0,-367,.03,137,140,.15,'Limestone')
for x in (-70,70):wall(g,x,-367,1.2,143,4.1)
wall(g,0,-439,141,1.2,4.1)
hall(g,0,-381,25,18,5.8,1.2,False,'hip',2)
for x,z in ((-38,-330),(38,-330),(-43,-406),(43,-406)):
    platform(g,x,z,15,15,.8)
    for sx in (-4.5,4.5):
        for sz in (-4.5,4.5):cyl(g,x+sx,z+sz,.8,.31,5.3,'RedLacquer',8)
    roof(g,x,z,6.1,13,13,4,'pyramid',2)
    if z==-406:roof(g,x,z,9.5,9,9,3,'pyramid',2)
for i in range(58):
    x=random.uniform(-62,62);z=random.uniform(-430,-305)
    if abs(x)<19 or min(math.hypot(x-a,z-b) for a,b in ((-38,-330),(38,-330),(-43,-406),(43,-406)))<10:continue
    tree(g,x,z,random.uniform(.65,1.15),i%4==0)
for i in range(32):
    x=34+random.uniform(-11,11);z=-368+random.uniform(-11,11)
    cyl(g,x,z,0,random.uniform(1.4,3.8),random.uniform(2,8),'Ruins',6,r2=random.uniform(.5,1.8))
roof(g,34,-368,8,9,9,3.2,'pyramid',2)
# Green tree lines outside the northern and eastern walls.
for i in range(65):
    x=-350+i*11
    if abs(x)>27:tree('landscape',x,-558,random.uniform(.75,1.05),True)
for sx in (-1,1):
    for i in range(48):
        tree('landscape',sx*453,-462+i*20,random.uniform(.65,.95),True)

# Modest street lamps / courtyards' bronze vats, tiny at an overall view but useful close up.
for g,x,z in (('taihedian',-39,190),('taihedian',39,190),('baohedian',-28,49),('baohedian',28,49),('qianqinggong',-28,-110),('qianqinggong',28,-110)):
    cyl(g,x,z,8.2 if g=='taihedian' else (7.3 if g=='baohedian' else 2.1),1.1,1.7,'Bronze',12,r2=1.4)

print('Geometry generated:',len(batch),'batches',BUILDINGS,'buildings',flush=True)

# Material/landmark batches keep the WebGL scene comfortably below 400 draws.
stats={'buildings':BUILDINGS,'objects':0,'materials':len(MATS),'triangles':0,'vertices':0,'errors':[],'warnings':[]}
for (g,m),(vs,fs,uvs) in batch.items():
    if not fs:continue
    mesh=bpy.data.meshes.new('SM_'+g.replace('-','_')+'_'+m)
    mesh.from_pydata(vs,[],fs)
    mesh.update(calc_edges=True)
    # Recalculate shell winding. Batches deliberately contain many separate
    # architectural members; disconnected islands are intentional construction.
    bm=bmesh.new();bm.from_mesh(mesh)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    bm.to_mesh(mesh);bm.free()
    mesh.update()
    uv=mesh.uv_layers.new(name='UVMap')
    # Roof UVs are projection based after recalculation; texture scale is real-world.
    for poly in mesh.polygons:
        n=poly.normal
        axis=max(range(3),key=lambda j:abs(n[j]));axes=[j for j in range(3) if j!=axis]
        scale=8 if m in ('Courtyard','Marble','Limestone','WallStone','Vermilion','Ruins') else (2.5 if m in ('GlazedYellow','DarkRoof') else 3)
        for li in poly.loop_indices:
            co=mesh.vertices[mesh.loops[li].vertex_index].co
            uv.data[li].uv=(co[axes[0]]/scale,co[axes[1]]/scale)
    ob=bpy.data.objects.new(mesh.name,mesh)
    col.objects.link(ob);ob.parent=PARENTS[g]
    mesh.materials.append(MATS[m])
    ob['landmark']=g
    ob['material_role']=m
    # Closed members stay flat; curved roof facets are narrow enough to read well.
    for poly in mesh.polygons:poly.use_smooth=False
    mesh.calc_loop_triangles()
    tris=len(mesh.loop_triangles)
    stats['triangles']+=tris;stats['vertices']+=len(mesh.vertices);stats['objects']+=1
    if not all(math.isfinite(c) for v in mesh.vertices for c in v.co):stats['errors'].append(ob.name+': nonfinite vertex')
    # Degenerate roof apex seam vertices are welded below by geometry export;
    # the explicit geometry uses triangle fans at the pyramid tops.
    deg=sum(1 for p in mesh.polygons if p.area<1e-8)
    if deg:
        bm=bmesh.new();bm.from_mesh(mesh)
        bad=[f for f in bm.faces if f.calc_area()<1e-8]
        bmesh.ops.delete(bm,geom=bad,context='FACES')
        bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.000001)
        bm.to_mesh(mesh);bm.free();mesh.update()

stats['dimensions_m']={'palace_east_west':753,'palace_north_south':961,'wall_height':10,'moat_width':52}
stats['warnings']=['Presentation reconstruction: minor buildings and local coordinates are approximate.',
 'Independent architectural shells and open river/bridge surface meshes are intentional, not watertight print geometry.',
 'Built with installed Blender 2.83.19; the upstream skill targets Blender 5.2+, so APIs were adapted.']
stats['elapsed_seconds']=round(time.time()-START,2)

# Camera and lights are saved for continued work but excluded from glTF.
camd=bpy.data.cameras.new('ReviewCamera');cam=bpy.data.objects.new('ReviewCamera',camd)
col.objects.link(cam);cam.location=(1100,-1300,1200)
direction=Vector((0,0,0))-cam.location;cam.rotation_euler=direction.to_track_quat('-Z','Y').to_euler()
camd.type='ORTHO';camd.ortho_scale=1550;camd.clip_end=6000;scene.camera=cam
sun=bpy.data.lights.new('Sun','SUN');sun.energy=3.0
sunob=bpy.data.objects.new('Sun',sun);col.objects.link(sunob);sunob.rotation_euler=(.4,-.5,-.4)
scene.world.color=(.35,.40,.45)
scene.render.engine='BLENDER_EEVEE'
scene.eevee.use_gtao=True;scene.eevee.gtao_distance=8;scene.eevee.gtao_factor=1.3
scene.render.resolution_x=1600;scene.render.resolution_y=1200;scene.render.resolution_percentage=100
scene.view_settings.view_transform='Standard';scene.view_settings.look='Medium High Contrast'
scene.view_settings.exposure=0;scene.view_settings.gamma=1
scene.render.image_settings.file_format='PNG'
scene.render.filepath=os.path.join(OUTPUT,'palace-review.png')

# Human-readable provenance travels with the editable file.
scene['provenance']='Palace Museum official overall dimensions and principal building sequence; procedurally interpreted minor architecture.'
scene['source_url']='https://www.dpm.org.cn/explore/buildings.html?building_type=990841'
scene['reconstruction_level']='presentation, not surveyed digital twin'
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUTPUT,'forbidden-city.blend'))
glbpath=os.path.join(ASSETS,'forbidden-city.glb')
bpy.ops.export_scene.gltf(filepath=glbpath,export_format='GLB',export_texcoords=True,
                         export_normals=True,export_tangents=False,export_materials=True,export_extras=True,
                         export_cameras=False,export_lights=False,export_yup=True,
                         export_animations=False,export_apply=True,
                         export_draco_mesh_compression_enable=True,
                         export_draco_mesh_compression_level=6,
                         export_draco_position_quantization=14,
                         export_draco_normal_quantization=10,
                         export_draco_texcoord_quantization=12)
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from repair_legacy_draco import repair
repair(glbpath)
with open(glbpath,'rb') as f:
    header=f.read(12);ln,typ=struct.unpack('<II',f.read(8));doc=json.loads(f.read(ln).decode('utf-8'))
stats['glb_bytes']=os.path.getsize(glbpath)
stats['glb_meshes']=len(doc.get('meshes',[]))
stats['glb_materials']=len(doc.get('materials',[]))
stats['glb_images']=len(doc.get('images',[]))
stats['glb_primitives']=sum(len(m['primitives']) for m in doc.get('meshes',[]))
stats['glb_triangles']=sum(doc['accessors'][p['indices']]['count']//3 for m in doc.get('meshes',[]) for p in m['primitives'])
stats['extensions_required']=doc.get('extensionsRequired',[])
stats['budget']={'triangles':1100000,'draw_batches':400}
stats['pass']=not stats['errors'] and stats['glb_triangles']<=stats['budget']['triangles'] and stats['glb_primitives']<400
with open(os.path.join(OUTPUT,'model-statistics.json'),'w',encoding='utf-8') as f:json.dump(stats,f,ensure_ascii=False,indent=2)
with open(os.path.join(ASSETS,'landmarks.json'),'w',encoding='utf-8') as f:json.dump(LANDMARKS,f,ensure_ascii=False,indent=2)
print('@@JSON@@'+json.dumps(stats),flush=True)
if '--render' in sys.argv:
    bpy.ops.render.render(write_still=True)

