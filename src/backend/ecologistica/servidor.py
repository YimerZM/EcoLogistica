"""API y estáticos del panel. Solo biblioteca estándar."""

import gzip
import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from ecologistica.reglas import paginar
from ecologistica.servicio import Servicio

RAIZ = Path(__file__).resolve().parents[3]
DIST = RAIZ / "frontend" / "dist"
RESPALDO = RAIZ / "src" / "frontend"
RAIZ_FRONTEND = DIST if (DIST / "index.html").is_file() else RESPALDO
SERVICIO = Servicio()


class Manejador(BaseHTTPRequestHandler):
    def log_message(self, formato, *args):
        return

    def _json(self, codigo: int, cuerpo: dict) -> None:
        datos = json.dumps(cuerpo, ensure_ascii=False).encode("utf-8")
        comprimido = "gzip" in self.headers.get("Accept-Encoding", "")
        if comprimido and len(datos) > 180:
            datos = gzip.compress(datos)
        self.send_response(codigo)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "no-store")
        if comprimido and datos[:2] == b"\x1f\x8b":
            self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(len(datos)))
        self.end_headers()
        self.wfile.write(datos)

    def _leer(self) -> dict:
        longitud = int(self.headers.get("Content-Length", "0"))
        if longitud == 0:
            return {}
        return json.loads(self.rfile.read(longitud).decode("utf-8"))

    def _token(self) -> str:
        encabezado = self.headers.get("Authorization", "")
        if encabezado.startswith("Bearer "):
            return encabezado[7:]
        return ""

    def _exigir_sesion(self) -> bool:
        if SERVICIO.usuario_de(self._token()) is None:
            self._json(401, {"ok": False, "mensaje": "Debe iniciar sesión."})
            return False
        return True

    def _pagina(self) -> int:
        consulta = parse_qs(urlparse(self.path).query)
        try:
            return int(consulta.get("pagina", ["1"])[0])
        except ValueError:
            return 1

    def do_GET(self):
        ruta = urlparse(self.path).path
        if ruta == "/api/vehiculos":
            if self._exigir_sesion():
                pagina = paginar(SERVICIO.vehiculos, self._pagina())
                self._json(200, {"ok": True, "vehiculos": pagina["items"], "paginacion": pagina})
            return
        if ruta == "/api/puntos":
            if self._exigir_sesion():
                pagina = paginar(SERVICIO.puntos, self._pagina())
                self._json(200, {"ok": True, "puntos": pagina["items"], "paginacion": pagina})
            return
        if ruta == "/api/pedidos":
            if self._exigir_sesion():
                consulta = parse_qs(urlparse(self.path).query)
                pagina = SERVICIO.listar_pedidos(
                    self._pagina(),
                    consulta.get("q", [""])[0],
                    consulta.get("estado", [""])[0],
                )
                self._json(200, {"ok": True, "pedidos": pagina["items"], "paginacion": pagina})
            return
        if ruta == "/api/conductores":
            if self._exigir_sesion():
                self._json(200, {"ok": True, "conductores": SERVICIO.conductores})
            return
        if ruta == "/api/rutas":
            if self._exigir_sesion():
                self._json(200, {"ok": True, "rutas": SERVICIO.rutas})
            return
        if ruta == "/api/resumen":
            if self._exigir_sesion():
                self._json(200, {"ok": True, "resumen": SERVICIO.resumen()})
            return
        self._estatico(ruta)

    def do_POST(self):
        ruta = urlparse(self.path).path
        try:
            cuerpo = self._leer()
        except json.JSONDecodeError:
            self._json(400, {"ok": False, "mensaje": "El cuerpo no es JSON válido."})
            return
        try:
            if ruta == "/api/sesion":
                self._json(200, SERVICIO.iniciar_sesion(cuerpo.get("email", ""), cuerpo.get("password", "")))
                return
            if not self._exigir_sesion():
                return
            if ruta == "/api/vehiculos":
                creado = SERVICIO.crear_vehiculo(
                    cuerpo.get("placa", ""),
                    float(cuerpo.get("capacidad_kg", 0)),
                    float(cuerpo.get("consumo_l_km", 0.11)),
                )
                self._json(201, {"ok": True, "vehiculo": creado})
                return
            if ruta == "/api/conductores":
                creado = SERVICIO.crear_conductor(cuerpo.get("nombre", ""), cuerpo.get("correo", ""))
                self._json(201, {"ok": True, "conductor": creado, "mensaje": "Conductor habilitado para asignación."})
                return
            if ruta == "/api/puntos":
                creado = SERVICIO.crear_punto(
                    cuerpo.get("nombre", ""),
                    cuerpo.get("direccion", ""),
                    float(cuerpo.get("latitud", 0)),
                    float(cuerpo.get("longitud", 0)),
                    cuerpo.get("distrito", ""),
                )
                self._json(201, {"ok": True, "punto": creado})
                return
            if ruta == "/api/pedidos":
                accion = cuerpo.get("accion")
                if accion == "eliminar":
                    SERVICIO.eliminar_pedido(int(cuerpo.get("pedido_id", 0)))
                    self._json(200, {"ok": True, "mensaje": "Pedido quitado de la cola."})
                    return
                if accion == "editar":
                    editado = SERVICIO.actualizar_pedido(
                        int(cuerpo.get("pedido_id", 0)),
                        cuerpo.get("descripcion", ""),
                        float(cuerpo.get("peso_kg", 0)),
                        cuerpo.get("tipo_carga", ""),
                        cuerpo.get("prioridad", "Normal"),
                        cuerpo.get("ventana_inicio", "08:00"),
                        cuerpo.get("ventana_fin", "12:00"),
                    )
                    self._json(200, {"ok": True, "pedido": editado, "mensaje": "Pedido actualizado."})
                    return
                punto_id = int(cuerpo.get("punto_id") or 0)
                if not punto_id:
                    punto = SERVICIO.crear_punto(
                        cuerpo.get("descripcion") or cuerpo.get("direccion") or "Entrega",
                        cuerpo.get("direccion", ""),
                        float(cuerpo.get("latitud", 0)),
                        float(cuerpo.get("longitud", 0)),
                        cuerpo.get("distrito", ""),
                    )
                    punto_id = punto["punto_id"]
                creado = SERVICIO.crear_pedido(
                    punto_id,
                    float(cuerpo.get("peso_kg", 0)),
                    cuerpo.get("tipo_carga", ""),
                    cuerpo.get("descripcion", "Carga general"),
                    cuerpo.get("prioridad", "Normal"),
                    cuerpo.get("ventana_inicio", "08:00"),
                    cuerpo.get("ventana_fin", "12:00"),
                )
                self._json(201, {"ok": True, "pedido": creado, "mensaje": "Pedido registrado en estado PENDIENTE."})
                return
            if ruta == "/api/rutas":
                if cuerpo.get("accion") == "completar":
                    cerrada = SERVICIO.completar_ruta(int(cuerpo.get("ruta_id", 0)))
                    self._json(200, {"ok": True, "ruta": cerrada, "mensaje": "Ruta marcada como entregada."})
                    return
                ids = cuerpo.get("pedido_ids")
                pedido_ids = None if ids is None else [int(valor) for valor in ids]
                if cuerpo.get("guardar"):
                    guardada = SERVICIO.guardar_ruta(
                        int(cuerpo.get("vehiculo_id", 0)),
                        int(cuerpo.get("conductor_id", 0)),
                        pedido_ids or [],
                        cuerpo.get("inicio", "08:00"),
                        cuerpo.get("fin", "12:00"),
                    )
                    aviso = "Ruta planificada."
                    if guardada["fuera_de_capacidad"]:
                        aviso += " Parte de la carga quedó fuera por capacidad."
                    self._json(201, {"ok": True, "ruta": guardada, "mensaje": aviso})
                    return
                propuesta = SERVICIO.proponer_ruta(
                    int(cuerpo.get("vehiculo_id", 0)),
                    pedido_ids,
                    cuerpo.get("inicio", "08:00"),
                )
                self._json(200, {"ok": True, "propuesta": propuesta})
                return
        except (TypeError, ValueError) as exc:
            self._json(400, {"ok": False, "mensaje": str(exc)})
            return
        self._json(404, {"ok": False, "mensaje": "Ruta no encontrada."})

    def _estatico(self, ruta: str) -> None:
        relativo = "index.html" if ruta in ("", "/") else ruta.lstrip("/")
        archivo = (RAIZ_FRONTEND / relativo).resolve()
        if not str(archivo).startswith(str(RAIZ_FRONTEND.resolve())) or not archivo.is_file():
            self._json(404, {"ok": False, "mensaje": "No encontrado."})
            return
        tipos = {
            ".html": "text/html; charset=utf-8",
            ".css": "text/css; charset=utf-8",
            ".js": "text/javascript; charset=utf-8",
            ".svg": "image/svg+xml",
            ".png": "image/png",
            ".webp": "image/webp",
        }
        datos = archivo.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", tipos.get(archivo.suffix, "application/octet-stream"))
        self.send_header("X-Content-Type-Options", "nosniff")
        cache = "no-cache" if archivo.suffix in (".html", ".svg") else "public, max-age=3600"
        self.send_header("Cache-Control", cache)
        self.send_header("Content-Length", str(len(datos)))
        self.end_headers()
        self.wfile.write(datos)


def main() -> None:
    servidor = ThreadingHTTPServer(("127.0.0.1", 8765), Manejador)
    print("EcoLogística en http://127.0.0.1:8765")
    servidor.serve_forever()


if __name__ == "__main__":
    main()
