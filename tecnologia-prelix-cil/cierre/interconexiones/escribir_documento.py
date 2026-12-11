"""Escribe PC_INTERCONEXIONES_R00.md (lista por equipo) desde PC_INTERCONEXIONES_R00.csv.
Uso (desde la raíz del repositorio), después de construir_interconexiones.py:
  python3 tecnologia-prelix-cil/cierre/interconexiones/escribir_documento.py
"""
import csv, json, os, re, collections

AQUI = os.path.dirname(os.path.abspath(__file__))
PC = os.path.abspath(os.path.join(AQUI, '..', '..'))
R = list(csv.DictReader(open(os.path.join(PC, 'PC_INTERCONEXIONES_R00.csv'), encoding='utf-8-sig'), delimiter=';'))
U = list(csv.DictReader(open(os.path.join(PC, 'PC_GD_UNIDADES_R04.csv'), encoding='utf-8-sig'), delimiter=';'))
CAMB = json.load(open(os.path.join(AQUI, 'lineas_cambios.json'), encoding='utf-8'))
RET = json.load(open(os.path.join(AQUI, 'lineas_no_incluidas.json'), encoding='utf-8'))
POSN = {t: n.strip() for t, n in re.findall(r'\| (PC-E\d\d-\d\d) \| ([^|]+) \|', open(os.path.join(PC, 'expediente-PC', 'PC_ACT_R00.md'), encoding='utf-8').read())}
POSN.update({'PC-E04-06': 'Criba de desbaste y manejo de rechazo (propuesta D-09)', 'PC-E11-11': 'Aire de proceso, aire comprimido y O₂ (propuesta D-09)',
             'PC-E12-06': 'Refinación química (propuesta D-09)'})
ETN = dict(re.findall(r'\[PC-(E\d\d) — ([^\]]+)\]', open(os.path.join(PC, 'expediente-PC', 'PC_TECNOLOGIA_R00.md'), encoding='utf-8').read()))
SERV = {'Energía eléctrica', 'Puesta a tierra', 'Control y datos', 'Medición', 'Muestra'}
cod = lambda s: s.split(' · ')[0]
corto = lambda s: s if len(s) <= 70 else s[:68] + '…'
esc = lambda s: s.replace('|', '/')

por = collections.defaultdict(list)
for r in R:
    por[cod(r['Desde (unidad)'])].append(('sale', r))
    por[cod(r['Hacia (unidad)'])].append(('entra', r))

SINIC = {
    'Equivalente': 'Equivalente del gemelo CIL de un equipo que ya está en B-1; sus conexiones son las del equipo base.',
    'Alternativa': 'Alternativa fuera del caso base B-1; no tiene conexiones en B-1.',
}


def motivo(u):
    c = u['Condición en gemelo base']
    for k, v in SINIC.items():
        if c.startswith(k):
            return v
    t = u['TAG PBO-500'] + ' ' + u['TAG gemelo CIL']
    if re.search(r'PK-|RD-08|AIR-901', t):
        return 'Paquete o agrupación: sus conexiones están en las unidades que agrupa.'
    if re.search(r'SK-401|SP-401', t):
        return 'Disposición, soportes y aislamiento: sin corriente propia.'
    return 'Herramienta, edificio o utillaje: sin corriente de proceso.'


def tabla(code):
    filas = sorted(por.get(code, []), key=lambda x: (x[0] != 'entra', x[1]['Medio'] in SERV, x[1]['Medio'], x[1]['ID']))
    out = ['| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |', '|---|---|---|---|---|---|---|']
    for d, r in filas:
        otro = r['Desde (unidad)'] if d == 'entra' else r['Hacia (unidad)']
        out.append(f"| {'⇢ entra' if d == 'entra' else 'sale ⇢'} | {r['Medio']} | {esc(corto(otro))} | {esc(r['Vía'])} | {esc(r['Corriente / línea'])} | {esc(corto(r['Servicio']))} | {r['ID']} |")
    return out


med = collections.Counter(r['Medio'] for r in R)
fue = collections.Counter('PBO-500' if 'PBO' in r['Fuente'] and 'CIL' not in r['Fuente'] else ('Gemelo CIL' if 'PBO' not in r['Fuente'] and 'CIL' in r['Fuente'] else ('Diseño PC' if r['Fuente'] == 'Diseño PC' else 'PBO-500 y gemelo CIL')) for r in R)
rep = collections.Counter(r['Representación 3D'] for r in R)
con = [u for u in U if u['Unidad del gemelo'] in por]
sin = [u for u in U if u['Unidad del gemelo'] not in por]
corr = [c for c in CAMB['cambios'] if 'Corregido' in c[1]]

M = []
a = M.append
a('# Lista de interconexiones · tecnología PRELIX + CIL (PC)\n')
a('**Código:** PC-IC-001 · **Revisión:** R00 · 11-12-2026 · Caso base D-01 (PRELIX 4 + CIL 8, PBO B-1), sin espesador de cabeza (D-02).\n')
a('Cada fila dice qué corriente sale de un equipo y a qué equipo llega, por qué vía y con qué TAG de corriente o de línea. La lista completa está en '
  '[PC_INTERCONEXIONES_R00.csv](PC_INTERCONEXIONES_R00.csv). Abajo va el resumen, lo que se corrigió en la revisión y la hoja de cada equipo.\n')
a('## Resumen\n')
a(f'- **{len(R)} interconexiones** entre {len(con)} de las {len(U)} unidades del registro [PC_GD_UNIDADES_R04](PC_GD_UNIDADES_R04.md). '
  f'Las {len(sin)} unidades sin interconexión son equivalencias, alternativas, paquetes o herramientas (tabla al final).')
a('- **Fuentes.** ' + ' · '.join(f'{k}: {v}' for k, v in fue.most_common()) + '. «PBO-500» incluye la topología B-1 revisada a mano con las etiquetas del gemelo base; «gemelo CIL» son sus 114 líneas con TAG.')
a('- **Representación en el gemelo 3D.** ' + ' · '.join(f'{k}: {v}' for k, v in rep.most_common()) + '. «Modelo de etapa del PBO-500» quiere decir que el gemelo base la modela, pero no se revisó tramo por tramo en 3D.')
a('- **Por medio:** ' + ' · '.join(f'{k} {v}' for k, v in med.most_common()) + '.\n')
a('Sentido de la lectura: **⇢ entra** es una corriente que llega al equipo; **sale ⇢** es una que sale de él. «Límite de batería» es lo que entra o sale de la planta (mina, pozos, atmósfera).\n')

a('## Ejemplo: PC-E01-02 · tolva\n')
a('La posición tiene dos tolvas. La de recepción ROM recibe el mineral de los camiones y alimenta la trituración. La de finos recibe el producto triturado y alimenta la molienda.\n')
for c in ('PC-E01-02-U01', 'PC-E01-02-U02'):
    u = next(x for x in U if x['Unidad del gemelo'] == c)
    a(f"**{c} · {u['Unidad (nombre en gemelo base)']}** · {u['TAG PBO-500']}{' (≡ ' + u['TAG gemelo CIL'] + ' del gemelo CIL)' if u['TAG gemelo CIL'] else ''}\n")
    M.extend(tabla(c))
    a('')

a('## Lo que se corrigió en la revisión\n')
a('| # | Hallazgo | Corrección |')
a('|---|---|---|')
H = [
    ('La unidad de la tolva PC-E01-02 apuntaba a TF-001, la tolva de finos del gemelo CIL. En B-1 esa tolva forma parte de FDR-201 y el gemelo la dibujaba dos veces, una junto a la otra. La tolva de recepción ROM (FC-E01-001) no era unidad.',
     'PC-E01-02-U01 es ahora la tolva de recepción ROM FC-E01-001 (con parrilla de 300 mm y rompedor). PC-E01-02-U02 es la tolva de finos (≡ TF-001), dibujada dentro de FDR-201.'),
    ('Tres equipos del gemelo CIL duplicaban equipos de B-1 en 3D: la faja 110 (≡ CV-01-107) aislada en E −146, la faja 202 (≡ correa B500 de FDR-201) dibujada encima de esa correa y el contenedor SK-301 a 15 m de la criba.',
     'Dejan de dibujarse y quedan como equivalencias. PC-E04-06-U02 pasa a ser el contenedor de rechazo FC-E03-001, junto a la criba de desbaste.'),
    ('Las fajas 205 y 206 (rechazo del trómel) y el colector DC-102 son de la ruta CIL y no tienen conexión en B-1.',
     'Pasan a «Alternativa (ruta CIL)». **Queda abierto:** el PBO-500 no define cómo se maneja el rechazo del trómel de ML-02-204; lo debe resolver ingeniería.'),
    ('El lazo de 8 tanques CIL estaba incompleto: el registro AU500 llega a AGT-CIL-06, SCR-CIL-05 y TR-CIL-05. En 3D, CIL-07 y CIL-08 no tenían agitador.',
     'Se agregan 7 unidades: AGT-CIL-07/08, SCR-CIL-06/07 y TR-CIL-06/07/08, con el diseño 3D del gemelo base y la posición del patrón de los tanques 4 a 6.'),
    ('El aire de transferencia de los air-lift sale en el PBO-500 de BLW-401A/B, que su propio registro asigna al escenario CIL directo 6, no a B-1.',
     'En la lista sale de los sopladores de proceso (PC-E11-11) por el panel PA-301, como en el gemelo CIL (300-AL-003). **Por confirmar con ingeniería.**'),
    ('El pesómetro WIT-02-203 tenía como modelo el del tanque GBJ-3500, por un error del registro del PBO-500.',
     'Corregido a Siemens Milltronics MSI + BW500, el fabricante que el mismo PBO-500 declara para ese TAG.'),
    (f'Registro de líneas INF-PL-PC-TUB R00: {len(corr)} extremos apuntaban a una unidad equivocada (por ejemplo, la bomba de clasificación como origen del retorno del dique, o la caseta de aire como salida de la columna de lavado ácido).',
     f'[INF-PL-PC-TUB_R01](cierre/INF-PL-PC-TUB_R01.csv) corrige esos {len(corr)} y precisa {len(CAMB["cambios"]) - len(corr)} extremos más que terminaban en un cabezal o en un grupo.'),
    ('Las líneas del gemelo CIL que llegaban a su último tanque (tanque 5) no correspondían a B-1, que tiene 8.',
     'Salida de colas y retorno de carbón regenerado reasignados a CIL-08; retorno de derrames a CIL-01, como en el PBO-500 (PMP-404 ≡ 227B).'),
    ('Seis líneas retiradas por D-02 no cubrían todo lo que iba al espesador de cabeza.',
     f'Son {len(RET)} retiradas: se agregan el bypass de la criba al pozo, el agua escurrida del contenedor de astillas y la dilución secundaria del floculante. En B-1, esa agua va al sumidero de PRE → BX-301.'),
    ('El lavado ácido tiene dos diseños: el del PBO-500 (WS-05-501 + TK-AW-101) y el del gemelo CIL (columna C-002 + 400-TK-002/003). El registro los equipara (C-002 ≡ TK-AW-101).',
     'La lista muestra las corrientes de los dos, cada una con su fuente. **Queda abierto:** ingeniería debe elegir uno al cerrar el PFD de la etapa E06.'),
]
for i, (h, c) in enumerate(H, 1):
    a(f'| {i} | {h} | {c} |')
a('')
a('Extremos corregidos en el registro de líneas: ' + ', '.join(f'`{t}`' for t, _ in corr) + '.\n')

a('## Hojas por equipo\n')
etapas = collections.OrderedDict()
for u in U:
    etapas.setdefault(u['Posición PC'][3:6], collections.OrderedDict()).setdefault(u['Posición PC'], []).append(u)
for e, poss in etapas.items():
    a(f'### PC-{e} · {ETN.get(e, "")}\n')
    for p, us in poss.items():
        a(f'#### {p} · {POSN.get(p, "")}\n')
        for u in us:
            c = u['Unidad del gemelo']
            t = u['TAG PBO-500'] or ''
            if u['TAG gemelo CIL']:
                t += (' · ' if t else '') + 'CIL ' + u['TAG gemelo CIL']
            a(f"**{c} · {u['Unidad (nombre en gemelo base)']}** {('· ' + t) if t else ''}\n")
            if c in por:
                M.extend(tabla(c))
                a('')
            else:
                a(f'Sin interconexión propia. {motivo(u)}\n')
        f = 'F:' + p
        if f in por:
            a(f'*Registro funcional de la posición {p}:*\n')
            M.extend(tabla(f))
            a('')

a('## Unidades sin interconexión propia\n')
a('| Unidad | Equipo | Motivo |')
a('|---|---|---|')
for u in sin:
    a(f"| {u['Unidad del gemelo']} | {esc(u['Unidad (nombre en gemelo base)'])} | {motivo(u)} |")
a('')
a('## Líneas del gemelo CIL que no entran en la lista\n')
a('| Línea | Motivo |')
a('|---|---|')
for r in RET:
    a(f"| `{r['linea']}` | {r['motivo']} |")
a('')
a('## Cómo se regenera\n')
a('```\npython3 tecnologia-prelix-cil/cierre/interconexiones/construir_interconexiones.py\npython3 tecnologia-prelix-cil/cierre/interconexiones/escribir_documento.py\n```\n')
a('Las fuentes están en [`cierre/interconexiones/fuente/`](cierre/interconexiones/fuente/): la topología B-1 revisada (`topologia_b1.json`), los enlaces y etiquetas del PBO-500, las líneas del gemelo CIL, los alias de componentes y los extremos fijados a mano (`cil_extremos.json`). Una corrección se hace en esas fuentes, no en el CSV.\n')
open(os.path.join(PC, 'PC_INTERCONEXIONES_R00.md'), 'w', encoding='utf-8').write('\n'.join(M) + '\n')
print('PC_INTERCONEXIONES_R00.md:', len(M), 'líneas')

# ---------- registro de líneas INF-PL-PC-TUB R01 ----------
T = list(csv.DictReader(open(os.path.join(PC, 'cierre', 'INF-PL-PC-TUB_R01.csv'), encoding='utf-8-sig'), delimiter=';'))
c = collections.Counter(r['Estado R01'] for r in T)
cor = sum(1 for r in T if 'Corregido' in r['Cambio respecto de R00'])
pre = sum(1 for r in T if 'Precisado' in r['Cambio respecto de R00'] and 'Corregido' not in r['Cambio respecto de R00'])
L = ['# Registro de líneas de proceso · INF-PL-PC-TUB\n', '**Código:** INF-PL-PC-TUB-001 · **Revisión:** R01 · 11-12-2026 · Sustituye a R00, que se conserva.\n',
     f'Reúne las **{len(T)} líneas** del gemelo CIL y resuelve cada extremo en una unidad PC del registro R04. R01 sale de la revisión de interconexiones '
     f'([PC_INTERCONEXIONES_R00](../PC_INTERCONEXIONES_R00.md)): **{cor} líneas tenían un extremo en la unidad equivocada** y se corrigen; en otras {pre} se precisa el extremo, '
     f'que en R00 terminaba en un cabezal o en un grupo de posiciones. Las líneas retiradas por D-02 pasan de 6 a {c["Retirada"]}.\n',
     'Estados: ' + ' · '.join(f'{k} {v}' for k, v in c.most_common()) + '. «Interna del equipo» es una línea cuyos dos extremos quedan dentro de la misma unidad PC (por ejemplo, la succión de una bomba del mismo paquete).\n',
     'CSV: [INF-PL-PC-TUB_R01.csv](INF-PL-PC-TUB_R01.csv). La columna «IC» da el ID de la fila de PC-IC-001 donde aparece la línea.\n',
     '| Línea | Fluido | DN | Desde | Hacia | Estado | IC | Cambio respecto de R00 |', '|---|---|---|---|---|---|---|---|']
for r in T:
    L.append(f"| `{r['Línea']}` | {r['Fluido']} | {r['DN']} | {esc(r['Desde (unidad PC)'][:60]) or '—'} | {esc(r['Hacia (unidad PC)'][:60]) or '—'} | {r['Estado R01']} | {r['Interconexión'] or '—'} | {esc(r['Cambio respecto de R00']) or '—'} |")
open(os.path.join(PC, 'cierre', 'INF-PL-PC-TUB_R01.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print('INF-PL-PC-TUB_R01.md:', len(T), 'líneas')
