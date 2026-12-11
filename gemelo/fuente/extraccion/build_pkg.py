import json,csv,hashlib,math
gp=json.load(open('geo_pbo.json'))['out'];gc=json.load(open('geo_cil.json'))['out']
pp=json.load(open('pos_pbo.json'))['out'];pc=json.load(open('pos_cil.json'))['out']
site=json.load(open('geo_site.json'))['out']
U=list(csv.DictReader(open('/home/claude/gemelo-tecnolog-a-prelix-cil/tecnologia-prelix-cil/PC_GD_UNIDADES_R02.csv',encoding='utf-8-sig'),delimiter=';'))
GEO={};umap={};src={};place={};how={}
def gid(g):
    h=hashlib.sha1(json.dumps(g,sort_keys=True).encode()).hexdigest()[:10];GEO.setdefault(h,g);return h
anch=[(c,u['TAG PBO-500']) for u in U for c in u['TAG gemelo CIL'].split(' · ') if c and u['TAG PBO-500'] in pp and c in pc]
cil2unit={}
for u in U:
    k=u['Unidad del gemelo'];p=u['TAG PBO-500'];cs=[t for t in u['TAG gemelo CIL'].split(' · ') if t]
    for c in cs: cil2unit.setdefault(c,k)
    if p and p in gp:
        umap[k]=[gid(gp[p])];src[k]='PBO-500 · '+p;x,y,z=pp[p][:3];place[k]=[[umap[k][0],round(x,2),round(y,2),round(z,2)]];how[k]='PBO-500'
    else:
        ci=[c for c in cs if c in gc and c in pc]
        if not ci: continue
        out=[]
        for c in ci:
            q=pc[c];best=min(anch,key=lambda a:(pc[a[0]][0]-q[0])**2+(pc[a[0]][2]-q[2])**2);ac,ap=pc[best[0]],pp[best[1]]
            out.append([gid(gc[c]),round(ap[0]+q[0]-ac[0],2),round(ap[1]+q[1]-ac[1],2),round(ap[2]+q[2]-ac[2],2)]);how[k]=f'gemelo CIL, referida a {best[1]} (≡ {best[0]})'
        umap[k]=[o[0] for o in out];place[k]=out;src[k]='Gemelo CIL · '+' · '.join(ci)
# evitar choques: los equipos del gemelo CIL se desplazan al hueco libre más cercano (espiral, paso 1,5 m)
def box(gidv,x,z,m=0.8):
    w,_,d=GEO[gidv]['sz'];return (x-w/2-m,x+w/2+m,z-d/2-m,z+d/2+m)
occ=[box(p[0],p[1],p[3],0) for k,v in place.items() if how.get(k)=='PBO-500' for p in v]
gfc=json.load(open('geo_fc.json'))['out'];pfc=json.load(open('pos_fc.json'))['out']
for t,q in pfc.items():
    if t in gfc: w,_,d=gfc[t]['sz'];occ.append((q[0]-w/2,q[0]+w/2,q[2]-d/2,q[2]+d/2))
ov=lambda a,b:a[0]<b[1] and b[0]<a[1] and a[2]<b[3] and b[2]<a[3]
moved=0
for k,v in place.items():
    if how.get(k)=='PBO-500': continue
    for p in v:
        x0,z0=p[1],p[3];ok=False
        for r in [0]+[1.5*i for i in range(1,40)]:
            for a in ([0] if r==0 else [j*math.pi/8 for j in range(16)]):
                x,z=x0+r*math.cos(a),z0+r*math.sin(a);b=box(p[0],x,z)
                if not any(ov(b,o) for o in occ): ok=True;break
            if ok: break
        if (x,z)!=(x0,z0): moved+=1
        p[1],p[3]=round(x,2),round(z,2);occ.append(box(p[0],x,z,0))
print('equipos del gemelo CIL desplazados para evitar choques:',moved)
# conexiones generadas para líneas del gemelo CIL que tocan equipos solo-CIL
L=json.load(open('cil_lines.json'));cilonly={k for k,v in src.items() if v.startswith('Gemelo CIL')}
def upos(k):
    if k not in place: return None
    pts=place[k];x=sum(p[1] for p in pts)/len(pts);z=sum(p[3] for p in pts)/len(pts)
    g=GEO[pts[0][0]];y=pts[0][2]+g['sz'][1]*0.5
    return [x,y,z,pts[0][2]+g['sz'][1]]
conn=[]
for l in L:
    if not l['a'] or not l['b'] or 'PA-301' in (l['a'],l['b']) and l['f']!='air': continue
    ua,ub=cil2unit.get(l['a']),cil2unit.get(l['b'])
    if not ua or not ub or ua==ub or not (ua in cilonly or ub in cilonly): continue
    A,B=upos(ua),upos(ub)
    if not A or not B: continue
    hr=max(A[3],B[3])+1.5
    pts=[[A[0],A[1],A[2]],[A[0],hr,A[2]],[B[0],hr,A[2]],[B[0],hr,B[2]],[B[0],B[1],B[2]]]
    conn.append(dict(tag=l['tag'],f=l['f'],dn=l['dn'],srv=l['srv'],a=ua,b=ub,p=[[round(v,2) for v in q] for q in pts]))
gf=json.load(open('geo_fc.json'))['out'];pf=json.load(open('pos_fc.json'))['out']
mp=json.load(open('/home/claude/base_gemelos/pc_mapped_r1.json'))
fc=[]
for r in mp['func']:
    t=r['pbo']
    if t in gf and t in pf: x,y,z=pf[t][:3];fc.append(dict(tag=t,uid=r['uid'],name=r['name'],pos=r['pc'],g=gid(gf[t]),p=[round(x,2),round(y,2),round(z,2)]))
pkg=dict(geo=GEO,u=umap,src=src,pl=place,how=how,site=site,conn=conn,fc=fc)
for m in pkg['site']['SITE-4']['m']:
    if m['c']=='ffffff': m['c']='875e3c';m['r']=1.0;m['mt']=0.0
s=json.dumps(pkg,separators=(',',':'));open('pc_geo_r2.json','w').write(s)
print('unidades con diseño',len(umap),'de',len(U),'· geometrías',len(GEO),'· sitio',len(site),'· conexiones',len(conn),'· MB',round(len(s)/1e6,1))
for c in conn: print('  ',c['tag'],c['a'],'→',c['b'])
