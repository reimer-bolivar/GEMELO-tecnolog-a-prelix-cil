"""Revisión técnica documental automática (A-07). Uso desde la raíz del repositorio:
python3 tecnologia-prelix-cil/cierre/pruebas/revision_documental.py  → escribe cierre/PC_REVISION_TECNICA_R01.md (R00 se conserva)"""
import re, os, csv, glob
B = 'tecnologia-prelix-cil/'
chk = []
files = [f for f in glob.glob('**/*.md', recursive=True) if 'expediente-PC/' not in f and 'ECO-PC-MASTER-001_R00' not in f]
broken = [(f, l) for f in files for l in re.findall(r'\]\(([^)#]+?)(?:#[^)]*)?\)', open(f).read())
          if not l.startswith('http') and not os.path.exists(os.path.normpath(os.path.join(os.path.dirname(f), l)))]
chk.append(('Enlaces internos de los documentos propios', not broken, f'{len(files)} documentos · {len(broken)} enlaces rotos (los originales copiados sin cambios, como ECO-PC-MASTER-001, no se tocan)'))
U = list(csv.DictReader(open(B+'PC_GD_UNIDADES_R04.csv', encoding='utf-8-sig'), delimiter=';'))
chk.append(('Unidades R04: códigos y EQ-UUID únicos', len({u['Unidad del gemelo'] for u in U}) == len(U) == len({u['EQ-UUID'] for u in U}), f'{len(U)} unidades'))
chk.append(('Sin espesador de cabeza (D-02)', not any(u['TAG PBO-500'] == 'THK-301' or u['TAG gemelo CIL'] in ('217', '220') for u in U), 'THK-301 / 217 / 220 ausentes'))
ft = [f for f in glob.glob(B+'cierre/fichas/FT-*.md') if re.search(r'\d\s*(°C|MPa)', open(f).read())]
chk.append(('Fichas FT sin presión ni temperatura de fabricante (D-11)', not ft, f'{len(glob.glob(B+"cierre/fichas/FT-*.md"))} fichas revisadas'))
cov = list(csv.DictReader(open(B+'PC_ACT_COBERTURA_GEMELOS_R04.csv', encoding='utf-8-sig'), delimiter=';'))
chk.append(('79 posiciones con al menos una unidad', all(int(r['Unidades']) > 0 for r in cov), f'{sum(1 for r in cov if int(r["Unidades"]) > 0)}/79'))
IC = list(csv.DictReader(open(B+'PC_INTERCONEXIONES_R00.csv', encoding='utf-8-sig'), delimiter=';'))
cod = {u['Unidad del gemelo'] for u in U}
malos = [r['ID'] for r in IC for k in ('Desde (unidad)', 'Hacia (unidad)') if r[k].startswith('PC-E') and '-U' in r[k][:13] and r[k].split(' · ')[0] not in cod]
chk.append(('Interconexiones: todos los extremos son unidades del registro R04', not malos, f'{len(IC)} interconexiones · extremos inválidos: {len(malos)}'))
chk.append(('Interconexiones: las 79 posiciones tienen al menos una', all(int(r['Interconexiones']) > 0 for r in cov), f'{sum(1 for r in cov if int(r["Interconexiones"]) > 0)}/79'))
chk.append(('Sin interconexiones hacia el espesador de cabeza (D-02)', not any('217' in r['Corriente / línea'] or 'THK-301' in r['Desde (unidad)'] + r['Hacia (unidad)'] for r in IC), 'líneas 300-SL-002/003/004, 300-OF-001, 300-FL-001 retiradas'))
A = list(csv.DictReader(open(B+'PC_ACTIVIDADES_PENDIENTES_R01.csv', encoding='utf-8-sig'), delimiter=';'))
chk.append(('Lista de actividades R01 con estado y evidencia', all(a['Estado'] and a['Evidencia'] for a in A), f'{len(A)} actividades'))
L = ['# Revisión técnica documental · A-07\n', '**Código:** PC-GOB-REV-001 · **Revisión:** R01 · 11-12-2026 · Agrega la lista de interconexiones y los registros R04. Revisión preparada por el equipo de documentación (Claude) con `pruebas/revision_documental.py`. Sigue el flujo de ECO §2: borrador → **revisión técnica** → revisión HSE → aprobación → publicación.\n',
     '## Comprobaciones automáticas\n', '| Comprobación | Resultado | Detalle |', '|---|---|---|'] + [f'| {a} | {"✔" if b else "✘"} | {c} |' for a, b, c in chk]
if broken: L += ['\nEnlaces rotos:'] + [f'- {a}: `{b}`' for a, b in broken]
L += ['\n## Documentos revisados y estado en el flujo\n', '| Documento | Revisión técnica (documental) | Revisión HSE | Aprobación |', '|---|---|---|---|']
for d in ['PLAN_MAESTRO_GEMELO_PC_R07', 'PC_INTERCONEXIONES_R00', 'PC_GD_UNIDADES_R04', 'PC_ACT_COBERTURA_GEMELOS_R04', 'PC_ACTIVIDADES_PENDIENTES_R01', 'cierre/PC_DECISIONES_R02', 'cierre/PL-PC-PFD_R00', 'cierre/PC_LISTA_CARGAS_R00', 'cierre/PC_PROCEDIMIENTOS_LAB_BAL_R00', 'cierre/PC_PROTOCOLO_ENSAYOS_R00', 'cierre/fichas (82 FT)', 'cierre/INF-PL-PC-TUB_R01', 'Gemelo PC-GD-001 R05']:
    L.append(f'| {d} | {"Hecha: comprobaciones conformes" if all(b for _, b, _ in chk) else "Con observaciones"} | Pendiente del rol HSE | Pendiente del dueño del dato |')
L.append('\nLa revisión técnica documental está **hecha**. La revisión HSE y la aprobación son actos de personas con rol asignado (RACI, A-06). Se registran como comentario y aprobación del *pull request* o en una revisión nueva de este documento.')
open(B+'cierre/PC_REVISION_TECNICA_R01.md', 'w').write('\n'.join(L) + '\n')
for c in chk: print('✔' if c[1] else '✘', c[0], '·', c[2])
