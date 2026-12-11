"""Pasarela OT simulada de SOLO LECTURA para el piloto del gemelo PC (actividad A-46).

Imita la pasarela de la DMZ (OPC UA / ADS → WebSocket): envía cada segundo un
mensaje JSON {"<unidad o TAG>.<señal>": valor} y NO acepta comandos. Cualquier
trama de datos que llegue del navegador se cuenta como violación de la prueba
T-10 y se descarta. Solo usa la biblioteca estándar de Python.

Uso:  python3 pasarela_simulada.py [puerto]      (por defecto 8765)
En el gemelo: pestaña «Conexión OT» → ws://localhost:8765/pc
"""
import asyncio, base64, hashlib, json, math, struct, sys, time

SENALES = {  # valores de ejemplo; no son datos de planta
    "PC-E05-01-U01.Nivel": (84.0, 2.0), "PC-E05-01-U02.Nivel": (83.0, 2.0),
    "PC-E03-01-U01.Potencia": (236.0, 8.0), "PC-E02-01-U01.Corriente": (52.0, 4.0),
    "PC-E04-01-U01.Nivel": (86.0, 1.5), "PC-E10-03-U01.Caudal": (33.0, 2.0),
}
VIOLACIONES = 0

def trama(texto: str) -> bytes:
    d = texto.encode()
    n = len(d)
    cab = bytes([0x81]) + (bytes([n]) if n < 126 else bytes([126]) + struct.pack(">H", n))
    return cab + d

async def leer_trama(r):
    b1, b2 = await r.readexactly(2)
    op, n = b1 & 0x0F, b2 & 0x7F
    if n == 126: n = struct.unpack(">H", await r.readexactly(2))[0]
    elif n == 127: n = struct.unpack(">Q", await r.readexactly(8))[0]
    mask = await r.readexactly(4) if b2 & 0x80 else b""
    await r.readexactly(n)
    return op

async def cliente(r, w):
    global VIOLACIONES
    req = (await r.readuntil(b"\r\n\r\n")).decode(errors="ignore")
    key = [l.split(":", 1)[1].strip() for l in req.split("\r\n") if l.lower().startswith("sec-websocket-key")][0]
    acc = base64.b64encode(hashlib.sha1((key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").encode()).digest()).decode()
    w.write(f"HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: {acc}\r\n\r\n".encode())
    await w.drain()
    async def escuchar():
        global VIOLACIONES
        while True:
            op = await leer_trama(r)
            if op == 8: return
            if op in (1, 2):
                VIOLACIONES += 1
                print("T-10 VIOLACIÓN: el cliente envió datos; se descartan", flush=True)
    tarea = asyncio.create_task(escuchar())
    t0 = time.time()
    try:
        while not tarea.done():
            t = time.time() - t0
            msg = {k: round(v + s * math.sin(t / 5 + i), 2) for i, (k, (v, s)) in enumerate(SENALES.items())}
            w.write(trama(json.dumps(msg))); await w.drain()
            await asyncio.sleep(1)
    except (ConnectionError, asyncio.IncompleteReadError):
        pass
    finally:
        print(f"cliente desconectado · tramas recibidas del cliente: {VIOLACIONES}", flush=True)
        w.close()

async def main(puerto):
    srv = await asyncio.start_server(cliente, "127.0.0.1", puerto)
    print(f"pasarela simulada de solo lectura en ws://127.0.0.1:{puerto}/pc", flush=True)
    async with srv: await srv.serve_forever()

if __name__ == "__main__":
    asyncio.run(main(int(sys.argv[1]) if len(sys.argv) > 1 else 8765))
