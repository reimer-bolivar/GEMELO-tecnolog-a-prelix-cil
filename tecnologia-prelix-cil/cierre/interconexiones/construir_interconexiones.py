"""Construye la lista de interconexiones PC-IC-001 a partir de:
  1. la topología del caso base B-1 (PBO-500): cadenas de proceso revisadas a mano con las etiquetas
     del gemelo base (fuente/topologia_b1.json),
  2. los enlaces con origen y destino declarados en el gemelo PBO-500 (fuente/pbo_enlaces.json),
  3. las 114 líneas del gemelo CIL (fuente/cil_lineas.json),
y resuelve cada extremo en una unidad PC del registro PC_GD_UNIDADES_R04.

Uso (desde la raíz del repositorio):
  python3 tecnologia-prelix-cil/cierre/interconexiones/construir_interconexiones.py
Escribe PC_INTERCONEXIONES_R00.csv, PC_INTERCONEXIONES_R00.md y gemelo/datos/pc_ic.json.
"""
import csv, json, os, re, collections

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..', '..'))
PC = os.path.join(RAIZ, 'tecnologia-prelix-cil')
F = os.path.join(AQUI, 'fuente')

U = list(csv.DictReader(open(os.path.join(PC, 'PC_GD_UNIDADES_R04.csv'), encoding='utf-8-sig'), delimiter=';'))
UN = {u['Unidad del gemelo']: u for u in U}
POSN = {}
for t, n in re.findall(r'\| (PC-E\d\d-\d\d) \| ([^|]+) \|', open(os.path.join(PC, 'expediente-PC', 'PC_ACT_R00.md'), encoding='utf-8').read()):
    POSN[t] = n.strip()
POSN.update({'PC-E04-06': 'Criba de desbaste y manejo de rechazo (propuesta D-09)',
             'PC-E11-11': 'Aire de proceso, aire comprimido y O₂ (propuesta D-09)',
             'PC-E12-06': 'Refinación química (propuesta D-09)'})

# ---------- diccionarios de TAG ----------
PBO, CIL = {}, {}
for u in U:
    c = u['Unidad del gemelo']
    for t in re.split(r' · |/', u['TAG PBO-500']):
        t = t.strip()
        if re.match(r'^[A-Z0-9][A-Z0-9\-]+$', t):
            PBO.setdefault(t, c)
    for t in u['TAG gemelo CIL'].split(' · '):
        t = t.strip()
        if t:
            CIL.setdefault(t, c)
PBO['FDR-201'] = 'PC-E01-03-U02'          # alimentador; la tolva de finos se cita como U:PC-E01-02-U02
ALIAS = json.load(open(os.path.join(F, 'alias.json'), encoding='utf-8'))
FCPOS = {'FC-E01-002': 'PC-E01-01-U01', 'FC-E01-003': 'F:PC-E01-04', 'FC-E01-004': 'F:PC-E02-06', 'FC-E01-005': 'F:PC-E11-06',
         'FC-E02-001': 'F:PC-E03-03', 'FC-E02-002': 'F:PC-E11-07', 'FC-E02-003': 'PC-E03-05-U01', 'FC-E02-004': 'F:PC-E03-06',
         'FC-E02-005': 'F:PC-E11-05', 'FC-E03-001': 'PC-E04-06-U02', 'FC-E03-002': 'PC-E04-02-U01', 'FC-E03-003': 'F:PC-E04-01',
         'FC-E03-004': 'F:PC-E04-05', 'FC-E03-005': 'PC-E04-02-U02'}
TAGS = {**{k: v for k, v in PBO.items()}, **{k: v for k, v in CIL.items() if k not in PBO}, **ALIAS, **FCPOS}
KEYS = sorted(TAGS, key=len, reverse=True)


def unidad(x):
    """Devuelve el código PC de un extremo, o None."""
    if not x:
        return None
    x = x.strip()
    if x.startswith('U:'):
        return x[2:]
    if x.startswith('F:') or x.startswith('X:'):
        return x
    if x in TAGS:
        return TAGS[x]
    for k in KEYS:
        if re.search(r'(?<![\w-])' + re.escape(k) + r'(?![\w-])', x):
            return TAGS[k]
    return None


def etiqueta(c):
    if c.startswith('X:'):
        return c[2:]
    if c.startswith('F:'):
        p = c[2:]
        return f'{p} · {POSN.get(p, "")} (registro funcional)'
    u = UN[c]
    t = u['TAG PBO-500'] or u['TAG gemelo CIL']
    return f"{c} · {u['Unidad (nombre en gemelo base)']}" + (f' [{t}]' if t else '')


def pos_de(c):
    if c.startswith('X:'):
        return 'Límite de batería'
    if c.startswith('F:'):
        return c[2:]
    return UN[c]['Posición PC']


# ---------- medios ----------
MEDIO_SVC = {'agua': 'Agua de proceso', 'aire': 'Aire de proceso', 'carbón': 'Carbón', 'gases': 'Gases y venteos', 'muestra': 'Muestra',
             'reactivo': 'Reactivo', 'fuerza': 'Energía eléctrica', 'BT': 'Energía eléctrica', 'MT': 'Energía eléctrica', 'CC': 'Energía eléctrica',
             'fuerza y fibra': 'Energía eléctrica', 'tierra': 'Puesta a tierra', 'ácido': 'Ácido', 'datos': 'Control y datos', 'control': 'Control y datos',
             'drenaje': 'Drenajes y derrames', 'efluente': 'Efluente', 'sanitario': 'Efluente', 'agua de servicio': 'Agua de servicio', 'potable': 'Agua potable',
             'aire de instrumentos': 'Aire comprimido / instrumentos', 'aire comprimido': 'Aire comprimido / instrumentos', 'condensado': 'Condensado y purga', 'purga': 'Condensado y purga',
             'incendio': 'Agua contra incendio', 'filtrado': 'Filtrado', 'lodo': 'Lodo de oro', 'custodia': 'Custodia (traslado manual)', 'diésel': 'Combustible',
             'torta': 'Torta', 'pulpa': 'Pulpa', 'O₂ 93 %': 'O₂', 'pulpa ácida': 'Ácido', 'gas': 'Gas', 'cátodos': 'Cátodos (traslado manual)',
             'finos': 'Carbón fino', 'alivio': 'Alivio de presión', 'retorno': 'Agua de proceso'}
MEDIO_CIL = {'pulp': 'Pulpa', 'water': 'Agua de proceso', 'fresh': 'Agua fresca', 'air': 'Aire de proceso', 'carbon': 'Carbón', 'sol': 'Solución de elución',
             'reag': 'Reactivo', 'lime': 'Cal (lechada)', 'acid': 'Ácido', 'sludge': 'Lodo de oro', 'gas': 'Gases y venteos', 'steam': 'Vapor'}


def medio_por_texto(t):
    t = t.lower()
    t = ' ' + t.replace('aguas arriba', '').replace('aguas abajo', '') + ' '
    for k, m in [('torta', 'Torta'), ('floc', 'Reactivo'), ('nacn', 'Reactivo'), ('smbs', 'Reactivo'), ('cal ', 'Cal (lechada)'), ('cal)', 'Cal (lechada)'),
                 ('naoh', 'Reactivo'), ('hcl', 'Ácido'), ('antiincrust', 'Reactivo'), ('solución', 'Solución de elución'), ('eluato', 'Solución de elución'),
                 ('pu-05-505', 'Solución de elución'), ('tk-pr', 'Solución de elución'), ('so2', 'Reactivo'), ('so₂', 'Reactivo'), ('ew-05-506', 'Solución de elución'), ('carbón', 'Carbón'), (' agua', 'Agua de proceso'), ('agua ', 'Agua de proceso'),
                 ('filtrado', 'Filtrado'), ('aire', 'Aire de proceso'), ('fuerza', 'Energía eléctrica'), ('lodo', 'Lodo de oro')]:
        if k in t:
            return m
    return None


AIRE_C = re.compile(r'900-(AC|DR|AF|AR|AH)-001|CA-101|CA-801')


def medio_pbo(svc, txt, A, B):
    m = MEDIO_SVC.get(svc)
    t = txt.lower()
    if not m and re.search(r'profinet|4–20 ma|vcc|fibra|señal|e/s remotas|poe|lims', t):
        return 'Control y datos'
    if not m and re.search(r'\(fuerza\)|480 v', t):
        return 'Energía eléctrica'
    if svc in ('reactivo', '') and re.search(r'\bcal\b|lm-00|lp-001', t):
        return 'Cal (lechada)'
    if m == 'Aire de proceso' and AIRE_C.search(txt):
        return 'Aire comprimido / instrumentos'
    if m == 'Lodo de oro' and 'filtrado' in t:
        return 'Filtrado'
    if not m:
        m = medio_por_texto(txt)
    if not m:
        ea, eb = A[3:6] if A[:3] == 'PC-' else '', B[3:6] if B[:3] == 'PC-' else ''
        m = {'E10': 'Pulpa', 'E04': 'Pulpa', 'E05': 'Pulpa', 'E07': 'Solución de elución', 'E08': 'Solución de elución'}.get(ea if ea == eb else '', None)
        if ea == 'E11' and eb in ('E10', 'E11') and ('800-' in txt or 'DB-' in txt):
            m = 'Reactivo'
    if m and m not in ('Drenajes y derrames', 'Energía eléctrica', 'Control y datos') and B in UN and 'Sumidero' in UN[B]['Unidad (nombre en gemelo base)'] and m in ('Carbón', 'Agua de proceso'):
        m = 'Drenajes y derrames'
    return m or 'Proceso'


# ---------- 1. topología B-1 revisada ----------
REG = []


def agrega(de, a, medio, via, corr, serv, fuente, rep, ref=''):
    REG.append(dict(de=de, a=a, medio=medio, via=via, corr=corr, serv=serv, fuente=fuente, rep=rep, ref=ref))


SINRES = []
for r in json.load(open(os.path.join(F, 'topologia_b1.json'), encoding='utf-8')):
    A, B = unidad(r['de']), unidad(r['a'])
    if not A or not B or (not A.startswith(('X:', 'F:')) and A not in UN) or (not B.startswith(('X:', 'F:')) and B not in UN):
        SINRES.append((r['de'], r['a']))
        continue
    agrega(A, B, r['medio'], r['via'], r.get('corr', '—'), r['serv'], r.get('fuente', 'PBO-500 B-1'), r.get('rep', 'Modelo de etapa del PBO-500'), r.get('ref', ''))

# ---------- 2. enlaces declarados en el PBO-500 ----------
SITIO = {'S-203', 'S-411', 'S-412', 'S-503', 'S-701', 'S-702', 'S-704', 'M-201/M-202', 'A-301', 'NaCN/cal', 'SO₂ detox', 'Aire de proceso', 'Aire detox', 'CV-01-106', 'CV-01-108', 'FDR-201', 'CV-717-P'}
PB = json.load(open(os.path.join(F, 'pbo_enlaces.json'), encoding='utf-8'))
OMITE_PBO = re.compile(r'^(BLW-401|DIF-CIL|SP-CIL|THK-301)')


def hermano(t):
    for a, b in [(r'B$', 'A'), (r'002$', '001'), (r'-2$', '-1'), (r'B\b', 'A')]:
        if re.search(a, t):
            return re.sub(a, b, t, count=1)
    return None


idx_a = collections.defaultdict(list)
idx_b = collections.defaultdict(list)
for r in PB:
    idx_a[r['a']].append(r)
    idx_b[r['b']].append(r)
for r in PB:
    a, b = r['a'], r['b']
    if OMITE_PBO.match(a) or OMITE_PBO.match(b):
        continue
    A, B = unidad(a), unidad(b)
    if b.lower().startswith('colector') and A:          # bomba de reserva → mismo destino que la de servicio
        h = hermano(a)
        for s in idx_a.get(h, []):
            if unidad(s['b']) and not s['b'].lower().startswith('colector'):
                B = unidad(s['b'])
    if a.lower().startswith('colector') and B:
        h = hermano(b)
        for s in idx_b.get(h, []):
            if unidad(s['a']) and not s['a'].lower().startswith('colector'):
                A = unidad(s['a'])
    if not A or not B or A == B:
        continue
    lab = r['lab'] if ('${' not in r['lab'] and (a in r['lab'] and (b in r['lab'] or not re.search(r'\d', b))) and not re.search(r'[\]\)],|\(\[|=>', r['lab'])) else ''
    if (a, b) in (('800-FL-001', '800-FL-002'), ('800-LM-001', '800-LM-002')):
        continue
    m = medio_pbo(r['svc'], lab + ' ' + a + ' ' + b, A, B)
    via = 'Faja' if r['kind'] == 'conveyor' else ('Cable / bandeja' if m in ('Energía eléctrica', 'Control y datos', 'Puesta a tierra') else 'Tubería')
    agrega(A, B, m, via, '—', lab or f'{a} → {b}', 'PBO-500', 'Modelo de etapa del PBO-500')

# ---------- 2b. etiquetas «A → B → C» del PBO-500 ----------
TOK = re.compile(r'[A-Z0-9]{1,5}-[A-Z0-9]{1,4}(?:-[A-Z0-9]{1,4})*')
PARES = {(r['de'], r['a']) for r in REG}
EXCL = re.compile(r'Q403|\(\+\)|Tramo fresco|Retorno F-102|Producto S-201|CR-01-|CV-01-|SC-01-|MG-01-|FE-01-|WIT-01-|ANO-101|Excel:')
for lab in json.load(open(os.path.join(F, 'pbo_etiquetas.json'), encoding='utf-8')):
    if OMITE_PBO.search(lab) or 'DN' in lab[:4] or EXCL.search(lab):
        continue
    seg = [s.strip() for s in lab.split('→')]
    res = []
    for s in seg:
        c = unidad(s) if TOK.search(s) else None
        if c and (not res or res[-1] != c):
            res.append(c)
    for A, B in zip(res, res[1:]):
        if (A, B) in PARES or (B, A) in PARES:
            continue
        PARES.add((A, B))
        agrega(A, B, medio_pbo('', lab, A, B), 'Tubería', '—', lab, 'PBO-500', 'Modelo de etapa del PBO-500')

# ---------- 3. líneas del gemelo CIL ----------
CL = json.load(open(os.path.join(F, 'cil_lineas.json'), encoding='utf-8'))
OV = json.load(open(os.path.join(F, 'cil_extremos.json'), encoding='utf-8'))
GEN = {c['tag'] for c in json.load(open(os.path.join(RAIZ, 'gemelo', 'datos', 'pc_geo.json'), encoding='utf-8')).get('conn', [])}
LN = {l['tag']: l for l in CL}
RET = []
LIN = []


def ext_cil(l, lado):
    t = l['fr'] if lado == 'fr' else l['to']
    k = l['tag'] + ('|de' if lado == 'fr' else '|a')
    if k in OV:
        return OV[k]
    for tg, ln in LN.items():                                       # extremo = otra línea → su origen
        if ln is not l and re.match(r'^' + re.escape(tg.split('-')[0]) + r'-' , t) and tg.split('"-')[-1][:10] in t:
            return ext_cil(ln, 'fr')
    m = re.findall(r'\b\d{3}-[A-Z]{2}-\d{3}\b', t)
    if m:
        for tg, ln in LN.items():
            if m[0] in tg and ln is not l:
                return ext_cil(ln, 'fr')
    head = t.split(' · ')[0]
    return unidad(head) or unidad(t)


for l in CL:
    if l['tag'] in OV.get('_retiradas', {}):
        RET.append((l, OV['_retiradas'][l['tag']]))
        continue
    A, B = ext_cil(l, 'fr'), ext_cil(l, 'to')
    if A is None or B is None:
        RET.append((l, f'Extremo sin resolver: {l["fr"] if A is None else l["to"]}'))
        continue
    LIN.append((l, A, B))
    if A == B:
        continue
    rep = 'Tramo generado en el gemelo' if l['tag'] in GEN else 'Del modelo de los equipos (sin tramo propio en el gemelo)'
    agrega(A, B, MEDIO_CIL[l['f']], 'Tubería', l['tag'], l['srv'], 'Gemelo CIL', rep, f"DN {l['dn']}")

# ---------- 4. consolidación ----------
NORM = {'Cal (lechada)': 'Cal (lechada)'}
G = collections.OrderedDict()
for r in REG:
    k = (r['de'], r['a'], r['medio'])
    if k in G:
        g = G[k]
        for c in ('fuente', 'corr', 'ref'):
            if r[c] and r[c] != '—' and r[c] not in g[c].split(' + '):
                g[c] = (g[c] + ' + ' + r[c]) if g[c] and g[c] != '—' else r[c]
        if r['serv'] not in g['serv'] and len(g['serv']) < 260:
            g['serv'] += ' · ' + ('Gemelo CIL: ' if r['fuente'] == 'Gemelo CIL' else '') + r['serv']
        if r['rep'].startswith('Tramo') or r['rep'].startswith('Corriente'):
            g['rep'] = r['rep']
    else:
        G[k] = dict(r)
for k in [k for k in G if k[2] == 'Proceso']:
    otros = [j for j in G if j[:2] == k[:2] and j[2] != 'Proceso']
    if otros:
        g = G[otros[0]]
        g['fuente'] = g['fuente'] if 'PBO-500' in g['fuente'] else g['fuente'] + ' + PBO-500'
        del G[k]
for g in G.values():
    if any(t in SITIO for t in re.split(r' \+ ', g['corr'])):
        g['rep'] = 'Corriente de sitio del PBO-500 (dibujada)'

ETAPA = lambda c: pos_de(c)[3:6] if pos_de(c).startswith('PC-') else 'LB'
ORDEN_M = ['Mineral', 'Pulpa', 'Rechazo de desbaste', 'Carbón', 'Carbón fino', 'Solución de elución', 'Lodo de oro', 'Metal / doré', 'Torta', 'Filtrado',
           'Agua de proceso', 'Agua fresca', 'Agua de servicio', 'Agua potable', 'Agua de sellos', 'Agua de enfriamiento', 'Agua contra incendio',
           'Reactivo', 'Cal (lechada)', 'Ácido', 'Aire de proceso', 'O₂', 'Aire de instrumentos', 'Vapor', 'Gases y venteos', 'Aire con polvo',
           'Drenajes y derrames', 'Efluente', 'Condensado y purga', 'Muestra', 'Medición', 'Bolas de molienda', 'Chatarra', 'Combustible', 'Gas',
           'Alivio de presión', 'Aire comprimido / instrumentos', 'Agitación', 'Residuos', 'Agua cruda', 'Custodia (traslado manual)', 'Cátodos (traslado manual)', 'Energía eléctrica', 'Puesta a tierra', 'Control y datos', 'Proceso']
filas = sorted(G.values(), key=lambda g: (ETAPA(g['de']), pos_de(g['de']), g['de'], ORDEN_M.index(g['medio']) if g['medio'] in ORDEN_M else 99, g['a']))
for i, g in enumerate(filas, 1):
    g['id'] = f'IC-{i:03d}'

# ---------- 5. salida ----------
cols = ['ID', 'Etapa', 'Medio', 'Vía', 'Corriente / línea', 'Desde (unidad)', 'Desde (posición)', 'Hacia (unidad)', 'Hacia (posición)', 'Servicio', 'Fuente', 'Representación 3D', 'Referencia']
with open(os.path.join(PC, 'PC_INTERCONEXIONES_R00.csv'), 'w', newline='', encoding='utf-8-sig') as fo:
    w = csv.writer(fo, delimiter=';')
    w.writerow(cols)
    for g in filas:
        w.writerow([g['id'], 'PC-' + ETAPA(g['de']), g['medio'], g['via'], g['corr'], etiqueta(g['de']), pos_de(g['de']), etiqueta(g['a']), pos_de(g['a']),
                    g['serv'], g['fuente'], g['rep'], g['ref']])

# registro de líneas del gemelo CIL (INF-PL-PC-TUB R01)
R0 = {r[0]: {'Extremo PC (desde)': r[6], 'Extremo PC (hacia)': r[9]} for r in list(csv.reader(open(os.path.join(PC, 'cierre', 'INF-PL-PC-TUB_R00.csv'), encoding='utf-8-sig'), delimiter=';'))[1:]}
icid = {}
for g in filas:
    for t in g['corr'].split(' + '):
        icid.setdefault((t, g['de'], g['a']), g['id'])
with open(os.path.join(PC, 'cierre', 'INF-PL-PC-TUB_R01.csv'), 'w', newline='', encoding='utf-8-sig') as fo:
    w = csv.writer(fo, delimiter=';')
    w.writerow(['Línea', 'Fluido', 'DN', 'Servicio', 'Desde (unidad PC)', 'Hacia (unidad PC)', 'Estado R01', 'Interconexión', 'Cambio respecto de R00'])
    CAMB = []
    for l, A, B in LIN:
        r0 = R0.get(l['tag'], {})
        e0 = (r0.get('Extremo PC (desde)', ''), r0.get('Extremo PC (hacia)', ''))
        est = 'Interna del equipo' if A == B else 'Resuelta'
        cam = ''
        for v0, v1 in ((e0[0], A), (e0[1], B)):
            v1s = v1[2:] if v1.startswith(('X:', 'F:')) else v1
            if v0.startswith(v1s) or v1s.startswith(v0) and v0:
                continue
            tipo = 'Corregido' if re.match(r'^PC-E\d\d-\d\d-U\d\d$', v0) else 'Precisado'
            cam += f'{tipo}: {v0 or "—"} → {v1s}. '
        if cam:
            CAMB.append((l['tag'], cam.strip()))
        w.writerow([l['tag'], MEDIO_CIL[l['f']], l['dn'], l['srv'], etiqueta(A), etiqueta(B), est, icid.get((l['tag'], A, B), ''), cam])
    for l, m in RET:
        w.writerow([l['tag'], MEDIO_CIL[l['f']], l['dn'], l['srv'], '', '', 'Retirada', '', m])
json.dump(dict(cambios=CAMB, retiradas=[l['tag'] for l, m in RET]), open(os.path.join(AQUI, 'lineas_cambios.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# índice por unidad para el gemelo
IC = {'rows': [[g['id'], g['medio'], g['via'], g['corr'], g['de'], g['a'], g['serv'], g['fuente'], g['rep']] for g in filas],
      'nombres': {c: etiqueta(c) for g in filas for c in (g['de'], g['a'])}}
json.dump(IC, open(os.path.join(RAIZ, 'gemelo', 'datos', 'pc_ic.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
json.dump([dict(linea=l['tag'], motivo=m) for l, m in RET], open(os.path.join(AQUI, 'lineas_no_incluidas.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('topología sin resolver:', SINRES)
print(len(filas), 'interconexiones ·', len(RET), 'líneas CIL no incluidas')
print(collections.Counter(g['medio'] for g in filas).most_common())
