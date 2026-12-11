"""Genera gemelo/index.html a partir de los registros del repositorio.
Uso (desde la raíz del repositorio):  python3 gemelo/fuente/build.py
Lee: tecnologia-prelix-cil/expediente-PC/*, PC_GD_UNIDADES_R04.csv, PC_ACT_COBERTURA_GEMELOS_R04.csv y gemelo/datos/pc_ic.json (lista de interconexiones).
No editar los datos dentro del HTML: se regeneran desde los registros (gobernanza PC-GD-PM-001)."""
import re,csv,json,os
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
R=os.path.join(ROOT,'tecnologia-prelix-cil')+'/';E=R+'expediente-PC/';G=os.path.join(ROOT,'gemelo')+'/'
rd=lambda p:open(p,encoding='utf-8').read()
tec=rd(E+'PC_TECNOLOGIA_R00.md');stages=[]
for sid,name in re.findall(r'\[PC-(E\d\d) — ([^\]]+)\]',tec):
    eb=rd(E+f'ebook_PC-{sid}.md')
    def sec(h):
        m=re.search(r'## '+h+r'\n(.+?)\n\n',eb,re.S);return m.group(1).strip() if m else ''
    m=re.search(r'Entrada: (.+?)\. Salida: (.+?)\.',sec('Interfaces'))
    def lst(h):
        m=re.search(r'### '+h+r'\n(.+?)(?:\n\n|\n###|\Z)',eb,re.S)
        return [l[2:].strip() for l in (m.group(1).splitlines() if m else []) if l.startswith('- ')]
    stages.append(dict(id=sid,name=name,purpose=sec('Propósito y principio'),inp=m.group(1) if m else '',out=m.group(2) if m else '',research=sec('Investigación y criterios de aceptación'),
        lab=sec('Muestreo y laboratorio'),bal=sec('Balance y control'),hse=sec('Mantenimiento y seguridad'),INF=lst('INF'),PL=lst('PL'),BAL=lst('BAL'),LABS=lst('LAB')))
cov={r['TAG']:r for r in csv.DictReader(open(R+'PC_ACT_COBERTURA_GEMELOS_R04.csv',encoding='utf-8-sig'),delimiter=';')}
positions=[dict(tag=t,name=n.strip(),orig=o.strip(),ft=f'FT-{t}',cov=cov[t]['Desarrollado'],obs=cov[t]['Observaciones'],reg=cov[t]['Registros funcionales / contraste'])
    for t,n,o in re.findall(r'\| (PC-E\d\d-\d\d) \| ([^|]+) \| ([^|]+) \|',rd(E+'PC_ACT_R00.md'))]
units=[dict(u=r['Unidad del gemelo'],pos=r['Posición PC'],link=r['Vínculo'],name=r['Unidad (nombre en gemelo base)'],model=r['Modelo / referencia'],qty=r['Cantidad'],kw=r['kW'],
    cond=r['Condición en gemelo base'],pbo=r['TAG PBO-500'],uid=r['UID AU500-ACT'],cil=r['TAG gemelo CIL'],cst=r['Estado en gemelo CIL'],usd=r['USD EXW'],note=r['Notas'],eq=r['EQ-UUID'])
    for r in csv.DictReader(open(R+'PC_GD_UNIDADES_R04.csv',encoding='utf-8-sig'),delimiter=';')]
assert len(stages)==12 and len(positions)==79, 'El expediente no tiene 12 etapas y 79 posiciones'
ic=json.loads(rd(G+'datos/pc_ic.json'))
data=json.dumps(dict(meta=dict(code='PC-GD-001',rev='R06'),stages=stages,positions=positions,units=units,ic=ic),ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
src=rd(G+'fuente/index_src.html').replace('__NIC__',str(len(ic['rows'])));three=rd(G+'vendor/three_r160_bundle.js').replace('</script','<\\/script')
geo=rd(G+'datos/pc_geo.json').replace('</','<\\/')
gj=json.loads(rd(G+'datos/pc_geo.json'));miss=[u['u'] for u in units if u['u'] not in gj['u'] and u['u'] not in gj.get('param',{}) and u['u'] not in gj.get('inc',{})]
open(G+'index.html','w',encoding='utf-8').write(src.replace('/*__THREE__*/',three,1).replace('/*__DATA__*/',data,1).replace('/*__GEO__*/',geo,1))
print('unidades con diseño de los gemelos base:',len(units)-len(miss),'· sin diseño:',', '.join(miss))
print('gemelo/index.html generado:',len(stages),'etapas,',len(positions),'posiciones,',len(units),'unidades')
