"""Portable, image-based PBR materials for the Forbidden City reconstruction.

Usage inside Blender 2.83 or newer::

    from palace_materials import create_materials, UV_SCALE_BY_MATERIAL
    MATS = create_materials(OUTPUT)

The returned dictionary uses the existing nineteen material keys and adds
``PaintedFrieze``. Every shader is image -> Principled, with an OpenGL tangent
normal map and an ORM image (R=local cavity AO, G=roughness, B=metallic). AO is
connected to the exporter-compatible ``glTF Settings`` group, never multiplied
into albedo. Separate roughness/AO PNGs are also supplied for other engines.

``PaintedFrieze`` expects local UVs: one horizontal repeat per 2.4 m, V=0..1
across a roughly 0.5 m-high beam. The frieze is an original decorative reading
of gold-line cloud, floral and swirling ornament, NOT an exact reproduction
of protected artwork or a documented restoration pattern.

No Pillow/scipy or network is required in Blender. Numpy and the Python stdlib
generate all maps. To generate maps only with ordinary Python::

    python scripts/palace_materials.py --generate-only output

References consulted:
https://www.dpm.org.cn/Uploads/File/2020/04/15/u5e96a06f37c3b.pdf
https://www.dpm.org.cn/explore/building/236465.html
https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html

All texture pixels and ornament paths are authored by this module. No third-
party photographs, texture downloads, licenses or embedded lighting are used.
AO here describes shallow texture cavities, not baked whole-building occlusion.
"""
import os
import json
import math
import struct
import zlib
import argparse
import numpy as np

VERSION = 'palace-pbr-2026-11-30-v4'

# One planar UV repeat in metres. Texture anatomy below is matched to these
# dimensions: changing scales independently changes real-world detail size.
UV_SCALE_BY_MATERIAL = {
    'GlazedYellow': 2.5, 'RidgeGold': 3.0, 'Vermilion': 8.0,
    'RedLacquer': 3.0, 'DarkWood': 3.0, 'PaintedBlue': 3.0,
    'PaintedGreen': 3.0, 'Marble': 8.0, 'Limestone': 8.0,
    'Courtyard': 8.0, 'WallStone': 8.0, 'Water': 3.0,
    'Leaf': 3.0, 'LeafLight': 3.0, 'Bark': 3.0, 'Earth': 3.0,
    'DarkRoof': 2.5, 'Bronze': 3.0, 'Ruins': 8.0,
    'PaintedFrieze': 2.4,
}

# Colors are display-referred sRGB values; image nodes convert to linear.
SPECS = {
    'GlazedYellow': ((192, 139, 43), .34, 0, 'tile'),
    'RidgeGold': ((183, 132, 39), .39, 0, 'ceramic'),
    'Vermilion': ((135, 43, 31), .86, 0, 'plaster'),
    'RedLacquer': ((126, 28, 22), .40, 0, 'lacquer'),
    'DarkWood': ((57, 36, 24), .68, 0, 'wood'),
    'PaintedBlue': ((28, 71, 91), .66, 0, 'paint'),
    'PaintedGreen': ((36, 92, 68), .68, 0, 'paint'),
    'Marble': ((190, 191, 180), .73, 0, 'marble'),
    'Limestone': ((141, 139, 123), .86, 0, 'stone'),
    'Courtyard': ((120, 120, 112), .92, 0, 'paving'),
    'WallStone': ((92, 97, 91), .94, 0, 'masonry'),
    'Water': ((39, 76, 72), .22, 0, 'water'),
    'Leaf': ((45, 78, 35), .87, 0, 'leaf'),
    'LeafLight': ((78, 99, 41), .87, 0, 'leaf'),
    'Bark': ((80, 56, 35), .95, 0, 'bark'),
    'Earth': ((85, 85, 64), .98, 0, 'soil'),
    'DarkRoof': ((80, 88, 80), .77, 0, 'tile'),
    'Bronze': ((156, 119, 66), .43, 1, 'bronze'),
    'Ruins': ((153, 150, 134), .92, 0, 'masonry'),
    'PaintedFrieze': ((25, 66, 83), .61, 0, 'frieze'),
}


def _noise(shape, cells, rng):
    """Periodic, smoothly interpolated noise without image dependencies."""
    h, w = shape
    gy, gx = (cells, cells) if isinstance(cells, int) else cells
    data = rng.uniform(-1, 1, (gy, gx)).astype(np.float32)
    x = np.arange(w, dtype=np.float32) * gx / w
    y = np.arange(h, dtype=np.float32) * gy / h
    ix, iy = x.astype(np.int32), y.astype(np.int32)
    tx, ty = x - ix, y - iy
    tx = tx * tx * (3 - 2 * tx)
    ty = ty * ty * (3 - 2 * ty)
    a = data[iy[:, None] % gy, ix[None, :] % gx]
    b = data[iy[:, None] % gy, (ix[None, :] + 1) % gx]
    c = data[(iy[:, None] + 1) % gy, ix[None, :] % gx]
    d = data[(iy[:, None] + 1) % gy, (ix[None, :] + 1) % gx]
    return ((a * (1 - tx) + b * tx) * (1 - ty[:, None]) +
            (c * (1 - tx) + d * tx) * ty[:, None]).astype(np.float32)


def _fbm(shape, rng):
    out = np.zeros(shape, dtype=np.float32)
    for cells, weight in ((3, .51), (9, .27), (29, .14), (93, .06), (231, .02)):
        out += _noise(shape, cells, rng) * weight
    return out


def _stroke(mask, points, width, value=1.0):
    """Antialiased vector polyline, using a local distance field per segment."""
    H, W = mask.shape
    radius = width / 2.0
    for (ax, ay), (bx, by) in zip(points[:-1], points[1:]):
        x0 = max(0, int(min(ax, bx) - radius - 2))
        x1 = min(W, int(max(ax, bx) + radius + 3))
        y0 = max(0, int(min(ay, by) - radius - 2))
        y1 = min(H, int(max(ay, by) + radius + 3))
        if x0 >= x1 or y0 >= y1:
            continue
        yy, xx = np.mgrid[y0:y1, x0:x1]
        vx, vy = bx - ax, by - ay
        t = np.clip(((xx - ax) * vx + (yy - ay) * vy) /
                    max(vx * vx + vy * vy, .00001), 0, 1)
        distance = np.sqrt((xx - ax - t * vx) ** 2 + (yy - ay - t * vy) ** 2)
        coverage = np.clip(radius + .65 - distance, 0, 1) * value
        view = mask[y0:y1, x0:x1]
        np.maximum(view, coverage, out=view)


def _curve(mask, controls, width, value=1):
    t = np.linspace(0, 1, 50, dtype=np.float32)
    a, b, c, d = [np.asarray(p, dtype=np.float32) for p in controls]
    pts = ((1-t)[:, None] ** 3 * a + 3 * (1-t)[:, None] ** 2 * t[:, None] * b +
           3 * (1-t)[:, None] * t[:, None] ** 2 * c + t[:, None] ** 3 * d)
    _stroke(mask, pts.tolist(), width, value)


def _fill(mask, points, value=1):
    """Small antialiased ornamental fills; outline strokes finish the edges."""
    H,W=mask.shape
    x0=max(0,int(min(p[0] for p in points))-1)
    x1=min(W,int(max(p[0] for p in points))+2)
    y0=max(0,int(min(p[1] for p in points))-1)
    y1=min(H,int(max(p[1] for p in points))+2)
    if x0>=x1 or y0>=y1:return
    yy,xx=np.mgrid[y0:y1,x0:x1]
    inside=np.zeros(xx.shape,dtype=bool)
    ax,ay=points[-1]
    for bx,by in points:
        if abs(by-ay)>1e-9:
            inside ^= ((ay>yy)!=(by>yy)) & (xx<(bx-ax)*(yy-ay)/(by-ay)+ax)
        ax,ay=bx,by
    view=mask[y0:y1,x0:x1]
    np.maximum(view,inside.astype(np.float32)*value,out=view)


def _cracks(shape, rng, count=7, width=.65):
    h, w = shape
    mask = np.zeros(shape, dtype=np.float32)
    for i in range(count):
        x, y = rng.uniform(0, w), rng.uniform(0, h)
        angle = rng.uniform(-math.pi, math.pi)
        points = [(x, y)]
        for j in range(rng.randint(6, 16)):
            angle += rng.normal(0, .28)
            length = rng.uniform(w * .004, w * .015)
            x += math.cos(angle) * length
            y += math.sin(angle) * length
            points.append((x, y))
        _stroke(mask, points, width)
        if len(points) > 8:
            x, y = points[len(points)//2]
            _stroke(mask, [(x, y), (x+w*.018, y-h*.01), (x+w*.028, y-h*.026)], width*.65)
    return mask


def _masonry(shape, rng, kind):
    """Large, staggered, variable-width stones; never a fine checkerboard."""
    h, w = shape
    height = np.zeros(shape, dtype=np.float32)
    variation = np.zeros(shape, dtype=np.float32)
    seam = np.zeros(shape, dtype=np.float32)
    rows = {'stone': 7, 'paving': 10, 'masonry': 12}[kind]
    sizes = rng.uniform(.78,1.22,rows).astype(np.float32)
    boundaries = np.concatenate(([0],np.cumsum(sizes)/sizes.sum()*h))
    # Shared slightly wandering courses, with irregular stone lengths.
    for row in range(rows):
        y0, y1 = int(boundaries[row]), int(boundaries[row+1])
        x = -rng.uniform(.04, .20) * w
        while x < w:
            size = rng.uniform(.09, .24) * w
            xa, xb = int(max(0, x)), int(min(w, x + size))
            if xa < xb:
                variation[y0:y1, xa:xb] = rng.uniform(-.038, .038)
                height[y0:y1, xa:xb] = rng.uniform(-.0006, .0006)
                # Slight edge erosion, wider than the actual dark mortar joint.
                yy, xx = np.mgrid[y0:y1, xa:xb]
                edge = np.minimum.reduce([xx-x, x+size-xx, yy-y0, y1-yy]).astype(np.float32)
                bevel = np.clip(1 - edge / (w * .0035), 0, 1)
                height[y0:y1, xa:xb] -= bevel * .0032
                seam[y0:y1, xa:xb] = np.clip(1 - edge / (w * .0009), 0, 1)
            x += size
    return height, variation, seam


def _frieze(shape, rng, broad, fine):
    h, w = shape
    y, x = np.mgrid[0:h, 0:w]
    base = np.empty((h, w, 3), np.float32)
    base[:] = np.array((26, 66, 84), np.float32) / 255
    # The center panel and two green end panels echo the three-part beam layout.
    ends = (x < w*.28) | (x > w*.72)
    base[ends] = np.array((30, 82, 61), np.float32) / 255
    rim = (y < h*.09) | (y > h*.91)
    base[rim] = np.array((88, 31, 25), np.float32) / 255
    line = np.zeros(shape, np.float32)
    pale = np.zeros(shape, np.float32)
    # Double gilded frame, smaller green/ivory fillets, vertical cuff bands.
    for v in (.035, .085, .145, .855, .915, .965):
        _stroke(line, [(0, h*v), (w, h*v)], 3.0 if v in (.085, .915) else 1.7)
    for u in (.025, .065, .265, .285, .715, .735, .935, .975):
        _stroke(line, [(w*u, h*.09), (w*u, h*.91)], 2.5)
    for v in (.12, .88):
        _stroke(pale, [(0, h*v), (w, h*v)], 2)

    def circle(mask,cx,cy,radius,width,value=1):
        _stroke(mask,[(cx+radius*math.cos(t),cy+radius*math.sin(t))
                      for t in np.linspace(0,2*math.pi,64)],width,value)

    def petal(cx,cy,angle,length,width,fill=.0):
        # Pointed lotus lobes with two nested outlines and a fine center vein.
        ex,ey=math.cos(angle),math.sin(angle)
        nx,ny=-ey,ex
        pts=[]
        for sign in (-1,1):
            ts=np.linspace(0,1,34) if sign==-1 else np.linspace(1,0,34)
            for t in ts:
                advance=length*(.12+.88*t)
                offset=sign*width*math.sin(t*math.pi)**.78
                pts.append((cx+advance*ex+offset*nx,cy+advance*ey+offset*ny))
        if fill:_fill(pale,pts,fill)
        _stroke(line,pts+[pts[0]],2.1)
        inner=[]
        for sign in (-1,1):
            ts=np.linspace(0,1,30) if sign==-1 else np.linspace(1,0,30)
            for t in ts:
                advance=length*(.25+.60*t)
                offset=sign*width*.53*math.sin(t*math.pi)**.8
                inner.append((cx+advance*ex+offset*nx,cy+advance*ey+offset*ny))
        _stroke(line,inner+[inner[0]],1.0,.9)
        _stroke(line,[(cx+length*.30*ex,cy+length*.30*ey),
                      (cx+length*.75*ex,cy+length*.75*ey)],1.0,.8)

    def flower(cx, cy, radius, petals=8):
        # Overlapping petal rings replace the sparse single-outline daisy.
        for ring,rotation,length,petalwidth,fill in ((0,0,1,.17,.25),
                (1,math.pi/petals,.68,.125,.36),(2,0,.39,.075,.5)):
            for a in np.linspace(0,2*math.pi,petals,endpoint=False):
                petal(cx,cy,a+rotation,radius*length,radius*petalwidth,fill)
        circle(line,cx,cy,radius*.15,2.6)
        circle(line,cx,cy,radius*.105,1.3)
        circle(line,cx,cy,radius*.050,2.0)
        for a in np.linspace(0,2*math.pi,12,endpoint=False):
            circle(line,cx+radius*.21*math.cos(a),cy+radius*.21*math.sin(a),1.6,1.7)

    # Swirling rosettes in each end panel, with four leaf flourishes.
    for cx in (w*.17, w*.83):
        flower(cx,h*.5,h*.245,8)
        # Tight scrolls, paired outline petals and seed dots make the linework
        # read as architectural ornament rather than an isolated flower icon.
        for a in np.linspace(0,2*math.pi,8,endpoint=False):
            _stroke(line,[(cx+h*.075*math.cos(a),h*.5+h*.075*math.sin(a)),
                          (cx+h*.185*math.cos(a+.065),h*.5+h*.185*math.sin(a+.065))],1.3)
        for sign in (-1,1):
            for sy in (-1,1):
                _curve(line, [(cx+sign*h*.10,h*.5+sy*h*.10),
                              (cx+sign*h*.46,h*.5+sy*h*.12),
                              (cx+sign*h*.42,h*.5+sy*h*.35),
                              (cx+sign*h*.25,h*.5+sy*h*.27)],2.6)
                _curve(line, [(cx+sign*h*.25,h*.5+sy*h*.27),
                              (cx+sign*h*.11,h*.5+sy*h*.25),
                              (cx+sign*h*.17,h*.5+sy*h*.14),
                              (cx+sign*h*.24,h*.5+sy*h*.20)],2)
                spiral=[]
                for t in np.linspace(0,math.pi*3.4,105):
                    rr=h*(.080-.0068*t)
                    spiral.append((cx+sign*h*.385+rr*math.cos(t),
                                   h*.5+sy*h*.26+rr*math.sin(t)))
                _stroke(line,spiral,1.9)
    # Central lotus / cloud medallion, framed by paired scrolling cloud bands.
    flower(w*.5,h*.5,h*.235,10)
    for sign in (-1,1):
        cx=w*.5+sign*h*.38
        for sy in (-1,1):
            _curve(line, [(cx,h*.5),(cx+sign*h*.12,h*.5+sy*h*.28),
                          (cx+sign*h*.47,h*.5+sy*h*.29),(cx+sign*h*.56,h*.5+sy*h*.09)],3)
            _curve(line, [(cx+sign*h*.56,h*.5+sy*h*.09),
                          (cx+sign*h*.59,h*.5-sy*h*.05),
                          (cx+sign*h*.36,h*.5-sy*h*.08),
                          (cx+sign*h*.39,h*.5+sy*h*.04)],2.4)
            # Parallel curling fillets follow the cloud band, with filled leaf
            # tips and nested spirals in the otherwise-empty central panel.
            _curve(line,[(cx,h*.5+sy*h*.025),(cx+sign*h*.13,h*.5+sy*h*.22),
                         (cx+sign*h*.43,h*.5+sy*h*.23),
                         (cx+sign*h*.49,h*.5+sy*h*.08)],1.2,.9)
            for step in (0,.18,.36):
                ccx=cx+sign*h*(.12+step)
                ccy=h*.5+sy*h*(.16+.035*math.sin(step*10))
                spiral=[]
                for t in np.linspace(0,math.pi*4.5,140):
                    rr=h*max(.006,.065-.0043*t)
                    spiral.append((ccx+rr*math.cos(t),ccy+rr*math.sin(t)))
                _stroke(line,spiral,1.6)
            petal(cx+sign*h*.32,h*.5-sy*h*.018,
                  (.0 if sign>0 else math.pi)+sy*.75,h*.11,h*.03,.27)

    # Concentric, scalloped medallion frames and small hanging lotus caps.
    for cx,radius in ((w*.17,h*.34),(w*.5,h*.30),(w*.83,h*.34)):
        for inset in (0,.026):
            pts=[]
            for t in np.linspace(0,2*math.pi,230):
                r=radius*(1+.055*math.cos(t*12))-h*inset
                pts.append((cx+r*math.cos(t),h*.5+r*math.sin(t)))
            _stroke(line,pts,1.5)
        for a in np.linspace(0,2*math.pi,24,endpoint=False):
            circle(line,cx+radius*1.09*math.cos(a),h*.5+radius*1.09*math.sin(a),1.4,1.3,.75)

    # Diamond fretwork fills the green band between the double red borders.
    for cy in (h*.115,h*.885):
        for i in range(42):
            cx=(i+.5)*w/42
            dx=w/84;dy=h*.022
            diamond=[(cx-dx,cy),(cx,cy-dy),(cx+dx,cy),(cx,cy+dy),(cx-dx,cy)]
            _stroke(line,diamond,1.25,.90)
            circle(line,cx,cy,1.45,1.0,.9)

    # Dense small ivy/swirling leaves sit inside the vertical cuff panels.
    for cx in (w*.045,w*.275,w*.725,w*.955):
        for i in range(6):
            cy=h*(.205+i*.118)
            _stroke(line,[(cx,cy-h*.045),(cx,cy+h*.045)],1.3)
            for sign in (-1,1):
                petal(cx,cy,(-math.pi/2)+sign*.62,h*.055,h*.015,.38)
    # Geometric cloud meander in the red narrow borders.
    for i in range(18):
        cx=(i+.5)*w/18
        for cy in (h*.055,h*.945):
            _stroke(line,[(cx-w*.019,cy),(cx-w*.019,cy-h*.014),
                          (cx+w*.017,cy-h*.014),(cx+w*.017,cy+h*.014),
                          (cx-w*.008,cy+h*.014)],1.6)
    wear=np.clip((broad-.28)*2.3,0,.20)
    line *= 1-wear
    gold=np.array((199,161,76),np.float32)/255
    ivory=np.array((147,173,153),np.float32)/255
    base=base*(1-line[:,:,None])+gold*line[:,:,None]
    # Pale pigment remains under the gilded outline rather than covering it.
    pale *= 1-line
    base=base*(1-pale[:,:,None])+ivory*pale[:,:,None]
    base += broad[:,:,None]*.025+fine[:,:,None]*.003
    cracks=_cracks(shape,rng,count=14,width=.50)
    base -= cracks[:,:,None]*.022
    height = line*.00020-cracks*.00008+fine*.00002
    rough = .65+fine*.025+broad*.045-line*.17
    # Gilding remains metallic; worn pigment and painted substrate do not.
    metal=np.where(line>.60, .92, 0).astype(np.float32)
    ao=1-cracks*.06
    return base,height,rough,metal,ao


def _make_maps(name):
    color, roughness, metallic, kind = SPECS[name]
    shape=(512,2048) if kind=='frieze' else (1024,1024)
    rng=np.random.RandomState(1420+list(SPECS).index(name)*97)
    broad=_fbm(shape,rng)
    fine=_noise(shape,173,rng)
    yy,xx=np.mgrid[0:shape[0],0:shape[1]]
    x=xx.astype(np.float32)/shape[1]
    y=yy.astype(np.float32)/shape[0]
    base=np.array(color,np.float32)[None,None,:]/255+np.zeros((*shape,3),np.float32)
    height=np.zeros(shape,np.float32)
    rough=np.full(shape,roughness,np.float32)
    metal=np.full(shape,metallic,np.float32)
    ao=np.ones(shape,np.float32)
    if kind=='frieze':
        return _frieze(shape,rng,broad,fine)
    if kind in ('tile','ceramic'):
        # 12 cylindrical runs and 6 staggered tile laps across a 2.5 m repeat.
        u=x*12
        v=y*6
        run=np.floor(u).astype(int)%12
        course=np.floor(v).astype(int)%6
        palette_amount=.016 if kind=='tile' else .045
        palette=rng.uniform(-palette_amount,palette_amount,(6,12))[course,run]
        profile=(.5+.5*np.cos((u%1-.5)*2*math.pi))
        seam=np.exp(-((v%1)/.031)**2)
        vertical=np.exp(-np.minimum(u%1,1-u%1)**2/.0025)
        profile_height=.0012 if kind=='tile' else .0043
        height=profile*profile_height-seam*.0019-vertical*.0007+fine*.000035
        broad_color=.012 if kind=='tile' else .021
        base += palette[:,:,None]+broad[:,:,None]*broad_color+fine[:,:,None]*.0025
        base -= seam[:,:,None]*np.array((.034,.025,.008))
        rough += broad*.09+fine*.022+seam*.22+vertical*.05
        ao -= seam*.13+vertical*.045
        if name=='DarkRoof':
            rough += .05
            height *= .75
        if kind=='ceramic':
            height=height*.15
            base=np.array(color,np.float32)/255+broad[:,:,None]*.035+fine[:,:,None]*.004
            rough=.38+broad*.06+fine*.03
    elif kind in ('lacquer','wood','bark'):
        warp=_noise(shape,(7,3),rng)*.025
        phase=(x+warp)*95
        grain=np.sin(phase*2*math.pi+np.sin(y*18)*.8)
        grain2=np.sin((x+warp)*2*math.pi*233+y*7)
        knot=np.zeros(shape,np.float32)
        for cx,cy in ((.28,.39),(.75,.81)):
            radius=np.sqrt(((x-cx)*1.8)**2+((y-cy)*.35)**2)
            knot+=np.sin(radius*350)*np.exp(-radius*24)
        grain=(grain*.58+grain2*.19+knot*.6)
        amount=.008 if kind=='lacquer' else (.032 if kind=='wood' else .055)
        base+=broad[:,:,None]*amount+grain[:,:,None]*amount*.45+fine[:,:,None]*.002
        height=grain*(.000025 if kind=='lacquer' else .00014)+fine*.000008
        rough+=broad*.13+grain*.025
        if kind=='lacquer':
            scratch=_cracks(shape,rng,5,.55)
            base+=scratch[:,:,None]*np.array((.018,.006,.003))
            height-=scratch*.00006
            rough+=scratch*.16
        elif kind=='bark':
            fissure=np.clip((-grain-.31)*2,0,1)
            height-=fissure*.002
            ao-=fissure*.18
    elif kind=='plaster':
        # Soft chalking and pigment variation, no artificial masonry grid.
        chalk=np.clip((broad-.12)*2.0,0,.50)
        base+=broad[:,:,None]*np.array((.055,.018,.012))+chalk[:,:,None]*np.array((.07,.055,.043))
        base+=fine[:,:,None]*.003
        height=fine*.00016+_noise(shape,51,rng)*.00012
        rough+=chalk*.10+fine*.045+broad*.07
        cracks=_cracks(shape,rng,9,.7)
        height-=cracks*.00045
        base-=cracks[:,:,None]*np.array((.028,.011,.007))
        ao-=cracks*.08
    elif kind in ('stone','paving','masonry'):
        height,blocks,seam=_masonry(shape,rng,kind)
        pores=np.clip((fine-.35)*3,0,1)
        cracks=_cracks(shape,rng,8 if kind=='paving' else 5,.6)
        base+=blocks[:,:,None]+broad[:,:,None]*.027+fine[:,:,None]*.004
        # Mortar has its own albedo; cavity shading remains in AO only.
        mortar=np.array((.29,.285,.26),np.float32)
        base=base*(1-seam[:,:,None]*.52)+mortar*seam[:,:,None]*.52
        height+=fine*.00015-pores*.00025-cracks*.00035
        rough+=broad*.08+pores*.07+seam*.04
        ao-=seam*.18+pores*.035+cracks*.10
    elif kind=='marble':
        # Continuous limestone-marble, suitable for railings and column bases.
        veinphase=x*9+y*5+_noise(shape,5,rng)*1.7
        veins=np.exp(-np.sin(veinphase*math.pi)**2/.004)
        base+=broad[:,:,None]*.032+fine[:,:,None]*.002
        base-=veins[:,:,None]*np.array((.021,.021,.018))
        pores=np.clip((fine-.36)*2.3,0,1)
        height=fine*.000055-pores*.00012
        rough+=broad*.08+pores*.05
        ao-=pores*.025
    elif kind=='paint':
        base+=broad[:,:,None]*.025+fine[:,:,None]*.002
        height=fine*.00003
        rough+=broad*.075+fine*.015
        cracks=_cracks(shape,rng,6,.45)
        height-=cracks*.00005
        rough+=cracks*.10
    elif kind=='bronze':
        patina=np.clip((broad+.055)*3.6,0,1)
        verdigris=np.array((.18,.30,.24),np.float32)
        base=base*(1-patina[:,:,None])+verdigris*patina[:,:,None]
        base+=fine[:,:,None]*.006
        metal=np.where(patina>.50,0,1).astype(np.float32)
        rough=.40+patina*.35+fine*.05
        height=patina*.0001+fine*.0001
        ao-=np.clip(fine-.4,0,1)*.06
    elif kind=='water':
        ripple=np.sin(x*2*math.pi*11+y*2*math.pi*5)*.6+np.sin(x*2*math.pi*23-y*2*math.pi*9)*.3
        height=ripple*.0009
        base+=broad[:,:,None]*.009
        rough+=broad*.04
    elif kind=='leaf':
        base+=broad[:,:,None]*.024+fine[:,:,None]*.004
        rough+=broad*.06
        height=fine*.00002
    elif kind=='soil':
        base+=broad[:,:,None]*.040+fine[:,:,None]*.006
        height=fine*.0006+broad*.0007
        rough+=broad*.03
    return base,height,rough,metal,ao


def _png(path, image):
    """Write a portable RGB/grayscale PNG with no color-transfer metadata."""
    a=np.ascontiguousarray(image,dtype=np.uint8)
    if a.ndim==2:
        color_type=0
    elif a.ndim==3 and a.shape[2]==3:
        color_type=2
    else:
        raise ValueError('Expected grayscale or RGB image')
    h,w=a.shape[:2]
    # Sub filter makes analytic, smooth normal maps smaller without loss.
    channels=1 if a.ndim==2 else a.shape[2]
    rows=a.reshape(h,-1)
    sub=rows.copy()
    sub[:,channels:]=(rows[:,channels:].astype(np.int16)-rows[:,:-channels].astype(np.int16))%256
    raw=b''.join(b'\x01'+row.tobytes() for row in sub)
    def chunk(kind,data):
        return struct.pack('>I',len(data))+kind+data+struct.pack('>I',zlib.crc32(kind+data)&0xffffffff)
    data=b'\x89PNG\r\n\x1a\n'
    data+=chunk(b'IHDR',struct.pack('>IIBBBBB',w,h,8,color_type,0,0,0))
    data+=chunk(b'IDAT',zlib.compress(raw,6))+chunk(b'IEND',b'')
    with open(path,'wb') as f:
        f.write(data)


def _bytes(a):
    return np.rint(np.clip(a,0,1)*255).astype(np.uint8)


def _data_bytes(a):
    # Two code-value steps retain <0.004 scalar error while removing invisible
    # one-bit noise entropy. Resolution and readable normal-map anatomy remain.
    b=_bytes(a).astype(np.uint16)
    return np.minimum(((b+1)//2)*2,255).astype(np.uint8)


def _normal(height, physical_width, physical_height):
    h,w=height.shape
    # Image rows point down. Tangent-space +V points UP: green sign is positive
    # for the row derivative. This is the OpenGL +Y convention required by glTF.
    dx=(np.roll(height,-1,axis=1)-np.roll(height,1,axis=1))/(2*physical_width/w)
    dy=(np.roll(height,-1,axis=0)-np.roll(height,1,axis=0))/(2*physical_height/h)
    normal=np.stack((-dx,dy,np.ones_like(dx)),axis=-1)
    normal/=np.linalg.norm(normal,axis=-1)[:,:,None]
    return _data_bytes(normal*.5+.5)


def generate_textures(output_directory):
    """Generate/cache maps only; also usable outside Blender for inspection."""
    directory=os.path.join(os.path.abspath(output_directory),'pbr-textures')
    os.makedirs(directory,exist_ok=True)
    marker=os.path.join(directory,'texture-manifest.json')
    if os.path.isfile(marker):
        with open(marker,'r',encoding='utf-8') as f:
            cached=json.load(f)
        if cached.get('version')==VERSION and all(
                os.path.isfile(os.path.join(directory,file))
                for item in cached['materials'].values() for file in item['maps'].values()):
            return cached
    manifest={'version':VERSION,'license':'Original procedural textures; no third-party image assets.',
              'normalConvention':'OpenGL +Y tangent space','packing':'R=AO, G=Roughness, B=Metallic',
              'ornament':'Interpretive original gold-line ornament; not exact conservation documentation.',
              'materials':{}}
    for name in SPECS:
        base,height,rough,metal,ao=_make_maps(name)
        h,w=height.shape
        physical_w=UV_SCALE_BY_MATERIAL[name]
        physical_h=.5 if name=='PaintedFrieze' else physical_w
        maps={}
        arrays={'BC':_bytes(base),'N':_normal(height,physical_w,physical_h),
                'ORM':_data_bytes(np.stack((ao,rough,metal),axis=-1)),
                'Roughness':_data_bytes(rough),'AO':_data_bytes(ao)}
        for suffix,array in arrays.items():
            filename='T_'+name+'_'+suffix+'.png'
            _png(os.path.join(directory,filename),array)
            maps[suffix]=filename
        manifest['materials'][name]={'resolution':[w,h],'physicalTileMetres':[physical_w,physical_h],
                                     'maps':maps,'roughnessMean':float(np.clip(rough,0,1).mean()),
                                     'normalHeightRangeMetres':[float(height.min()),float(height.max())]}
        print('PBR textures:',name,str(w)+'x'+str(h),flush=True)
    with open(marker,'w',encoding='utf-8') as f:
        json.dump(manifest,f,ensure_ascii=False,indent=2)
    return manifest


def _linear(v):
    return v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4


def _ao_group(bpy):
    group=bpy.data.node_groups.get('glTF Settings')
    if group is None:
        group=bpy.data.node_groups.new('glTF Settings','ShaderNodeTree')
        if hasattr(group,'interface'):
            group.interface.new_socket(name='Occlusion',in_out='INPUT',socket_type='NodeSocketFloat')
        else:
            group.inputs.new('NodeSocketFloat','Occlusion')
        group.nodes.new('NodeGroupInput')
    return group


def create_materials(output_directory):
    """Return the 20 keyed bpy materials, ready for Blender and GLB export."""
    import bpy
    manifest=generate_textures(output_directory)
    directory=os.path.join(os.path.abspath(output_directory),'pbr-textures')
    materials={}
    for name,spec in SPECS.items():
        rgb,rough,metal,kind=spec
        material=bpy.data.materials.new('M_'+name)
        material.use_nodes=True
        material.diffuse_color=tuple(_linear(c/255) for c in rgb)+(1,)
        material['texture_authoring']=VERSION
        material['uv_tile_metres']=UV_SCALE_BY_MATERIAL[name]
        if name=='PaintedFrieze':
            material['interpretive_ornament']=True
        nodes=material.node_tree.nodes
        links=material.node_tree.links
        principled=next(n for n in nodes if n.type=='BSDF_PRINCIPLED')
        principled.inputs['Base Color'].default_value=(1,1,1,1)
        principled.inputs['Roughness'].default_value=1
        principled.inputs['Metallic'].default_value=1
        if 'Specular' in principled.inputs:
            principled.inputs['Specular'].default_value=.5
        if kind in ('tile','ceramic','lacquer'):
            if 'Clearcoat' in principled.inputs:
                # Core metal/roughness remains complete if old glTF ignores coat.
                principled.inputs['Clearcoat'].default_value=.12 if kind=='lacquer' else .08
                principled.inputs['Clearcoat Roughness'].default_value=.28
        image_nodes={}
        for suffix in ('BC','N','ORM'):
            path=os.path.join(directory,manifest['materials'][name]['maps'][suffix])
            image=bpy.data.images.load(path,check_existing=True)
            image.name='T_'+name+'_'+suffix
            image.colorspace_settings.name='sRGB' if suffix=='BC' else 'Non-Color'
            image.pack()
            node=nodes.new('ShaderNodeTexImage')
            node.image=image
            node.interpolation='Linear'
            node.extension='REPEAT'
            node.label={'BC':'Albedo / sRGB','N':'OpenGL tangent normal','ORM':'R: AO | G: roughness | B: metal'}[suffix]
            node.location=(-700,300-250*len(image_nodes))
            image_nodes[suffix]=node
        links.new(image_nodes['BC'].outputs['Color'],principled.inputs['Base Color'])
        separate=nodes.new('ShaderNodeSeparateRGB')
        separate.location=(-350,-180)
        links.new(image_nodes['ORM'].outputs['Color'],separate.inputs['Image'])
        links.new(separate.outputs['G'],principled.inputs['Roughness'])
        links.new(separate.outputs['B'],principled.inputs['Metallic'])
        normal=nodes.new('ShaderNodeNormalMap')
        normal.space='TANGENT'
        normal.inputs['Strength'].default_value=1
        normal.location=(-340,30)
        links.new(image_nodes['N'].outputs['Color'],normal.inputs['Color'])
        links.new(normal.outputs['Normal'],principled.inputs['Normal'])
        ao=nodes.new('ShaderNodeGroup')
        ao.node_tree=_ao_group(bpy)
        ao.location=(-20,-340)
        links.new(separate.outputs['R'],ao.inputs['Occlusion'])
        materials[name]=material
    return materials


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--generate-only',metavar='OUTPUT_DIRECTORY',required=True)
    args=parser.parse_args()
    result=generate_textures(args.generate_only)
    print(json.dumps({'version':result['version'],'materials':len(result['materials'])}))
