"""Calibración del modelo cinético del gemelo PC (actividad A-32).

Ajusta las constantes de primer orden k_pre (PRELIX) y k_cil (CIL) y la extracción
máxima E_inf a curvas de ensayo de botella (extracción acumulada frente a tiempo).
Modelo por ensayo:  E(t) = E_inf · (1 − exp(−k · t)),  k = k_pre o k_cil según la etapa.
En el gemelo, cada tanque agitado de tiempo de residencia τ aporta 1/(1 + k·τ).

Uso:  python3 calibrar_cinetica.py ensayos.csv            → imprime los parámetros y escribe parametros.json
      python3 calibrar_cinetica.py --prueba               → ajusta datos sintéticos y verifica que recupera los parámetros
CSV (separador ;): ensayo;ruta;etapa;dominio;t_h;extraccion_pct   (ruta: CIL o PRELIX; etapa: PRE o CIL)
Solo usa la biblioteca estándar. No fija consignas químicas: solo estima parámetros a partir de datos.
"""
import csv, json, math, random, sys

def ajustar(ts, es):
    """Mínimos cuadrados de E_inf y k por búsqueda en malla logarítmica sobre k y solución cerrada de E_inf."""
    mejor = None
    for i in range(400):
        k = 10 ** (-3 + i * 4 / 399)                      # 0,001 … 10 h⁻¹
        f = [1 - math.exp(-k * t) for t in ts]
        den = sum(x * x for x in f)
        if den == 0: continue
        einf = sum(x * e for x, e in zip(f, es)) / den
        sse = sum((einf * x - e) ** 2 for x, e in zip(f, es))
        if mejor is None or sse < mejor[0]: mejor = (sse, k, einf)
    sse, k, einf = mejor
    # refinamiento local
    for paso in (0.05, 0.01, 0.002):
        for kk in (k * (1 + paso * j) for j in range(-20, 21)):
            if kk <= 0: continue
            f = [1 - math.exp(-kk * t) for t in ts]; den = sum(x * x for x in f)
            if den == 0: continue
            ee = sum(x * e for x, e in zip(f, es)) / den
            s = sum((ee * x - e) ** 2 for x, e in zip(f, es))
            if s < sse: sse, k, einf = s, kk, ee
    n = len(ts); rmse = math.sqrt(sse / max(1, n - 2))
    return dict(k=k, E_inf=einf, rmse=rmse, n=n)

def bootstrap(ts, es, B=200, semilla=1):
    rnd = random.Random(semilla); ks = []
    for _ in range(B):
        idx = [rnd.randrange(len(ts)) for _ in ts]
        if len({ts[i] for i in idx}) < 3: continue
        ks.append(ajustar([ts[i] for i in idx], [es[i] for i in idx])["k"])
    ks.sort(); return (ks[int(0.05 * len(ks))], ks[int(0.95 * len(ks))]) if ks else (None, None)

def calibrar(filas):
    grupos = {}
    for r in filas:
        grupos.setdefault((r["etapa"].upper(), r["dominio"]), ([], []))
        grupos[(r["etapa"].upper(), r["dominio"])][0].append(float(r["t_h"].replace(",", ".")))
        grupos[(r["etapa"].upper(), r["dominio"])][1].append(float(r["extraccion_pct"].replace(",", ".")) / 100)
    out = {}
    for (etapa, dom), (ts, es) in grupos.items():
        a = ajustar(ts, es); lo, hi = bootstrap(ts, es)
        out[f"{etapa}|{dom}"] = dict(etapa=etapa, dominio=dom, k_h=a["k"], k_p05=lo, k_p95=hi, E_inf=a["E_inf"], rmse=a["rmse"], n=a["n"])
    return out

def prueba():
    rnd = random.Random(7); filas = []
    verdad = {"PRE": (0.0456, 0.95), "CIL": (0.077, 0.97)}
    for etapa, (k, einf) in verdad.items():
        for rep in range(3):
            for t in (1, 2, 4, 8, 12, 24, 36, 48):
                e = einf * (1 - math.exp(-k * t)) + rnd.gauss(0, 0.008)
                filas.append(dict(ensayo=f"S{rep}", ruta="PRELIX", etapa=etapa, dominio="sintético", t_h=str(t), extraccion_pct=str(e * 100)))
    res = calibrar(filas); ok = True
    for etapa, (k, einf) in verdad.items():
        r = res[f"{etapa}|sintético"]; err = abs(r["k_h"] - k) / k
        print(f"{etapa}: k verdadero {k:.4f} · ajustado {r['k_h']:.4f} (IC90 {r['k_p05']:.4f}–{r['k_p95']:.4f}) · E_inf {r['E_inf']:.3f} · error {err*100:.1f} %")
        ok &= err < 0.10 and r["k_p05"] < r["k_p95"]   # el IC90 no garantiza cubrir el valor verdadero en cada sorteo
    print("PRUEBA", "SUPERADA" if ok else "FALLIDA"); return ok

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--prueba":
        sys.exit(0 if prueba() else 1)
    filas = list(csv.DictReader(open(sys.argv[1], encoding="utf-8-sig"), delimiter=";"))
    res = calibrar(filas); json.dump(res, open("parametros.json", "w"), indent=1, ensure_ascii=False)
    for k, v in res.items(): print(k, v)
