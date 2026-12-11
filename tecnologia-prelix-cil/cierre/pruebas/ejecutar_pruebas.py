"""Pruebas ECO-PC ejecutables sobre el repositorio y el gemelo (A-55).
Uso (desde la raíz del repositorio): python3 tecnologia-prelix-cil/cierre/pruebas/ejecutar_pruebas.py
T-01 importación (conteos y códigos exactos), T-03 inmutabilidad de R00 (historial git),
T-10 sin ruta de comando hacia OT (análisis estático del gemelo). T-07 y T-08 se ejecutan dentro
del gemelo (pestaña Auditoría) y se verifican aquí por presencia del código de prueba."""
import re, subprocess, sys, csv, os
R = 'tecnologia-prelix-cil/expediente-PC/'
res = []
def t(cod, ok, det): res.append((cod, ok, det)); print(('✔' if ok else '✘'), cod, det)
# T-01
act = re.findall(r'\| (PC-E\d\d-\d\d) \|', open(R+'PC_ACT_R00.md').read())
inf = re.findall(r'^- (INF-(?:A-)?PC-E\d\d-\d\d) ', open(R+'PC_INF_R00.md').read(), re.M)
pl = re.findall(r'^- (PL-PC-E\d\d-[\w-]+) ', open(R+'PC_PL_R00.md').read(), re.M)
bal = re.findall(r'^- (BAL-PC-E\d\d-\d\d) ', open(R+'PC_BAL_R00.md').read(), re.M)
lab = re.findall(r'^- (LAB-PC-E\d\d-\d\d) ', open(R+'PC_LAB_R00.md').read(), re.M)
cnt = dict(ACT=len(act), INF=len(inf), PL=len(pl), BAL=len(bal), LAB=len(lab))
dup = {k: len(v) - len(set(v)) for k, v in dict(ACT=act, INF=inf, PL=pl, BAL=bal, LAB=lab).items()}
t('T-01', cnt == dict(ACT=79, INF=139, PL=266, BAL=60, LAB=18) and not any(dup.values()), f'conteos {cnt} · duplicados {dup}')
U = list(csv.DictReader(open('tecnologia-prelix-cil/PC_GD_UNIDADES_R04.csv', encoding='utf-8-sig'), delimiter=';'))
huer = [u['Unidad del gemelo'] for u in U if u['Posición PC'] not in act and u['Vínculo'] != 'Propuesta D-09']
t('T-01b', not huer and len({u['EQ-UUID'] for u in U}) == len(U), f'{len(U)} unidades · sin posición válida: {len(huer)} · EQ-UUID únicos')
IC = list(csv.DictReader(open('tecnologia-prelix-cil/PC_INTERCONEXIONES_R00.csv', encoding='utf-8-sig'), delimiter=';'))
cods = {u['Unidad del gemelo'] for u in U}
inval = [r['ID'] for r in IC for k in ('Desde (unidad)', 'Hacia (unidad)') if re.match(r'PC-E\d\d-\d\d-U\d\d', r[k]) and r[k].split(' · ')[0] not in cods]
t('T-01c', not inval and len({r['ID'] for r in IC}) == len(IC), f'{len(IC)} interconexiones · IDs únicos · extremos fuera del registro: {len(inval)}')
# T-03
r00 = [l for l in subprocess.run(['git', 'ls-files'], capture_output=True, text=True).stdout.split('\n') if re.search(r'_R00\.(md|csv)$', l)]
mod = []
for f in r00:
    n = subprocess.run(['git', 'log', '--format=%H', '--', f], capture_output=True, text=True).stdout.split()
    if len(n) > 1: mod.append(f)
t('T-03', not mod, f'{len(r00)} archivos R00 · modificados después de su primera versión: {mod or "ninguno"}')
# T-07, T-08, T-10
src = open('gemelo/fuente/index_src.html').read()
t('T-07', 'T-07a' in src and 'T-07b' in src, 'prueba de balance sintético y de error de unidades presente en el gemelo (resultado en Auditoría)')
t('T-08', 'T-08 ·' in src, 'prueba QA/QC sintética presente en el gemelo (resultado en Auditoría)')
ot = src[src.index('function bindOT'):src.index('/* ---------- KPI')]
t('T-10', '.send(' not in ot and '.send(' not in open('gemelo/pasarela/pasarela_simulada.py').read().replace('#', ''), 'el conector OT del gemelo no envía datos; la pasarela simulada no acepta comandos')
sys.exit(0 if all(ok for _, ok, _ in res) else 1)
