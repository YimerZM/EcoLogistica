"""Casos de uso en memoria para el incremento del Sprint 2."""

import hashlib
import re
import secrets
from datetime import date, datetime, timedelta

from ecologistica.reglas import (
    KG_CO2_POR_KM,
    carga_prohibida,
    coordenada_valida,
    kilometros_secuencia,
    minutos_llegada,
    preparar_contador,
    proponer_paradas,
    registrar_fallo,
)


def _hash(clave: str) -> str:
    return hashlib.sha256(clave.encode("utf-8")).hexdigest()


class Servicio:
    def __init__(self, ahora=None, demo=True):
        self._ahora = ahora or datetime.now
        self.usuarios = {}
        self.sesiones = {}
        self.vehiculos = []
        self.puntos = []
        self.pedidos = []
        self.conductores = []
        self.rutas = []
        self._sec = 0
        if demo:
            self._cargar_demo()

    def _id(self) -> int:
        self._sec += 1
        return self._sec

    def _cargar_demo(self) -> None:
        self.usuarios["yimer.zevallos@gmail.com"] = {
            "email": "yimer.zevallos@gmail.com",
            "nombre": "Yimer Edyson Zevallos Melendres",
            "rol": "Operador",
            "password_hash": _hash("operador123"),
            "intentos_fallidos": 0,
            "bloqueado_hasta": None,
            "estado": "ACTIVO",
        }
        self.crear_vehiculo("HYB-101", 800, 0.11)
        self.crear_vehiculo("HYB-220", 1500, 0.16)
        puntos = [
            self.crear_punto("Mercado Modelo", "Jr. Real 450", -12.0685, -75.2048, "Huancayo"),
            self.crear_punto("Plaza Constitución", "Jr. Lima 100", -12.0698, -75.2086, "Huancayo"),
            self.crear_punto("Colegio El Tambo", "Av. Mariscal Castilla 210", -12.0552, -75.2348, "El Tambo"),
            self.crear_punto("Parque Industrial", "Av. Huancavelica 880", -12.0854, -75.1946, "Chilca"),
        ]
        cargas = [
            (12, "5 cajas de víveres", "08:00", "10:00", "Normal"),
            (23, "4 cajas de abarrotes", "08:00", "10:00", "Alta"),
            (18, "Fardos de tela", "09:00", "11:00", "Normal"),
            (30, "Insumos de botica", "08:30", "10:30", "Alta"),
            (8, "Sobres documentarios", "10:00", "12:00", "Normal"),
            (15, "Repuestos menores", "10:00", "12:00", "Normal"),
            (22, "Bidones de agua", "11:00", "13:00", "Alta"),
            (11, "Paquetes de farmacia", "14:00", "16:00", "Normal"),
            (19, "Cajas de fruta", "14:00", "16:00", "Normal"),
            (27, "Herramientas", "15:00", "17:00", "Alta"),
            (14, "Ropa de temporada", "08:00", "12:00", "Normal"),
            (16, "Útiles escolares", "09:00", "12:00", "Normal"),
            (9, "Muestras de laboratorio", "08:00", "09:30", "Alta"),
            (21, "Carga de almacén", "13:00", "16:00", "Normal"),
        ]
        for indice, (peso, texto, inicio, fin, prioridad) in enumerate(cargas):
            self.crear_pedido(
                puntos[indice % len(puntos)]["punto_id"],
                peso,
                "GENERAL",
                texto,
                prioridad,
                inicio,
                fin,
            )
        self.crear_conductor("Josemaria Piero Cajamalqui Dávila", "josemaria.cajamalqui@gmail.com")
        self.crear_conductor("Bryan Antony Pomachagua Yapias", "bryan.pomachagua@gmail.com")
        self.guardar_ruta(
            self.vehiculos[0]["vehiculo_id"],
            self.conductores[0]["conductor_id"],
            [pedido["pedido_id"] for pedido in self.pedidos[:4]],
            "08:00",
            "12:00",
        )
        self._fechar_demo()

    def _sello(self) -> str:
        return self._ahora().strftime("%Y-%m-%d %H:%M")

    def _fechar_demo(self) -> None:
        """La muestra no nace toda el mismo minuto: cada alta tiene su fecha."""
        for indice, vehiculo in enumerate(self.vehiculos):
            vehiculo["registrado"] = (datetime(2026, 11, 20, 9, 10) + timedelta(days=indice)).strftime("%Y-%m-%d %H:%M")
        for indice, punto in enumerate(self.puntos):
            punto["registrado"] = (datetime(2026, 11, 21, 10, 0) + timedelta(hours=indice * 3)).strftime("%Y-%m-%d %H:%M")
        for indice, conductor in enumerate(self.conductores):
            conductor["registrado"] = (datetime(2026, 11, 22, 8, 30) + timedelta(days=indice)).strftime("%Y-%m-%d %H:%M")
        for indice, pedido in enumerate(self.pedidos):
            pedido["registrado"] = (datetime(2026, 11, 20, 9, 20) + timedelta(days=indice)).strftime("%Y-%m-%d %H:%M")
        for ruta in self.rutas:
            ruta["registrado"] = "2026-12-02 07:40"
            ruta["fecha"] = "2026-12-02"

    def iniciar_sesion(self, email: str, password: str) -> dict:
        ahora = self._ahora()
        usuario = self.usuarios.get(email.strip().lower())
        if usuario is None or usuario["estado"] != "ACTIVO":
            return {"ok": False, "mensaje": "Credenciales no válidas."}

        # El contador se evalúa al comenzar, no después de conceder el acceso.
        estado = preparar_contador(usuario, ahora)
        if estado == "bloqueado":
            return {
                "ok": False,
                "mensaje": "Usuario bloqueado. El contador se restablece al iniciar una sesión cuando venzan los 15 minutos.",
            }

        if usuario["password_hash"] != _hash(password):
            registrar_fallo(usuario, ahora)
            return {"ok": False, "mensaje": "Credenciales no válidas."}

        token = secrets.token_hex(16)
        self.sesiones[token] = usuario["email"]
        return {
            "ok": True,
            "token": token,
            "nombre": usuario["nombre"],
            "rol": usuario["rol"],
            "intentos_fallidos": usuario["intentos_fallidos"],
        }

    def usuario_de(self, token: str) -> dict | None:
        email = self.sesiones.get(token or "")
        if not email:
            return None
        return self.usuarios.get(email)

    def crear_vehiculo(self, placa: str, capacidad_kg: float, consumo_l_km: float = 0.11) -> dict:
        placa = placa.strip().upper()
        if not placa:
            raise ValueError("La placa es obligatoria.")
        if capacidad_kg <= 0:
            raise ValueError("La capacidad debe ser mayor que cero.")
        if not 0 < float(consumo_l_km) <= 1.5:
            raise ValueError("El consumo debe estar entre 0 y 1,5 litros por kilómetro.")
        if any(v["placa"] == placa for v in self.vehiculos):
            raise ValueError("La placa ya está registrada.")
        vehiculo = {
            "vehiculo_id": self._id(),
            "placa": placa,
            "capacidad_kg": capacidad_kg,
            "consumo_l_km": round(float(consumo_l_km), 3),
            "estado": "DISPONIBLE",
            "registrado": self._sello(),
        }
        self.vehiculos.append(vehiculo)
        return vehiculo

    def crear_conductor(self, nombre: str, correo: str) -> dict:
        nombre = nombre.strip()
        correo = correo.strip().lower()
        if not nombre or "@" not in correo:
            raise ValueError("Nombre y correo del conductor son obligatorios.")
        if any(c["correo"] == correo for c in self.conductores):
            raise ValueError("Ese correo ya está en la flota.")
        conductor = {
            "conductor_id": self._id(),
            "nombre": nombre,
            "correo": correo,
            "estado": "DISPONIBLE",
            "registrado": self._sello(),
        }
        self.conductores.append(conductor)
        return conductor

    def crear_punto(self, nombre: str, direccion: str, latitud: float, longitud: float, distrito: str) -> dict:
        if not nombre.strip() or not direccion.strip():
            raise ValueError("Nombre y dirección son obligatorios.")
        error = coordenada_valida(latitud, longitud, distrito)
        if error:
            raise ValueError(error)
        punto = {
            "punto_id": self._id(),
            "nombre": nombre.strip(),
            "direccion": direccion.strip(),
            "latitud": latitud,
            "longitud": longitud,
            "distrito": distrito,
            "metodo_geolocalizacion": "WGS84",
            "registrado": self._sello(),
        }
        self.puntos.append(punto)
        return punto

    def _hora(self, valor: str, defecto: str) -> str:
        texto = (valor or defecto).strip()
        if not re.fullmatch(r"\d{2}:\d{2}", texto):
            raise ValueError("La hora usa el formato HH:MM.")
        horas, minutos = (int(parte) for parte in texto.split(":"))
        if horas > 23 or minutos > 59:
            raise ValueError("La hora no es válida.")
        return texto

    def presentar_pedido(self, pedido: dict) -> dict:
        punto = next((p for p in self.puntos if p["punto_id"] == pedido["punto_id"]), {})
        return {
            **pedido,
            "direccion": punto.get("direccion", ""),
            "latitud": punto.get("latitud"),
            "longitud": punto.get("longitud"),
            "lugar": punto.get("nombre", ""),
        }

    def listar_pedidos(self, pagina: int, texto: str = "", estado: str = "") -> dict:
        from ecologistica.reglas import paginar

        filtro = texto.strip().lower()
        items = []
        for pedido in self.pedidos:
            visible = self.presentar_pedido(pedido)
            if estado and visible["estado"] != estado:
                continue
            blob = f"{visible['descripcion']} {visible['direccion']} {visible['distrito']} {visible['lugar']}".lower()
            if filtro and filtro not in blob:
                continue
            items.append(visible)
        return paginar(items, pagina)

    def crear_pedido(
        self,
        punto_id: int,
        peso_kg: float,
        tipo_carga: str,
        descripcion: str = "Carga general",
        prioridad: str = "Normal",
        ventana_inicio: str = "08:00",
        ventana_fin: str = "12:00",
    ) -> dict:
        if carga_prohibida(tipo_carga):
            raise ValueError(
                "RN-016: no se planifica el transporte de productos peligrosos o prohibidos."
            )
        if peso_kg <= 0:
            raise ValueError("El peso debe ser mayor que cero.")
        punto = next((p for p in self.puntos if p["punto_id"] == punto_id), None)
        if punto is None:
            raise ValueError("El punto de entrega no existe.")
        if prioridad not in ("Normal", "Alta"):
            prioridad = "Normal"
        inicio = self._hora(ventana_inicio, "08:00")
        fin = self._hora(ventana_fin, "12:00")
        if fin <= inicio:
            raise ValueError("La ventana termina después de la hora de inicio.")
        pedido = {
            "pedido_id": self._id(),
            "punto_id": punto_id,
            "distrito": punto["distrito"],
            "peso_kg": peso_kg,
            "descripcion": descripcion.strip() or "Carga general",
            "tipo_carga": "GENERAL",
            "estado": "PENDIENTE",
            "prioridad": prioridad,
            "ventana_inicio": inicio,
            "ventana_fin": fin,
            "registrado": self._sello(),
        }
        self.pedidos.append(pedido)
        return self.presentar_pedido(pedido)

    def actualizar_pedido(
        self,
        pedido_id: int,
        descripcion: str,
        peso_kg: float,
        tipo_carga: str,
        prioridad: str,
        ventana_inicio: str,
        ventana_fin: str,
    ) -> dict:
        pedido = next((p for p in self.pedidos if p["pedido_id"] == pedido_id), None)
        if pedido is None:
            raise ValueError("El pedido no existe.")
        if pedido["estado"] != "PENDIENTE":
            raise ValueError("Solo se edita un pedido pendiente.")
        if carga_prohibida(tipo_carga):
            raise ValueError(
                "RN-016: no se planifica el transporte de productos peligrosos o prohibidos."
            )
        if peso_kg <= 0:
            raise ValueError("El peso debe ser mayor que cero.")
        inicio = self._hora(ventana_inicio, "08:00")
        fin = self._hora(ventana_fin, "12:00")
        if fin <= inicio:
            raise ValueError("La ventana termina después de la hora de inicio.")
        pedido["descripcion"] = descripcion.strip() or "Carga general"
        pedido["peso_kg"] = peso_kg
        pedido["prioridad"] = prioridad if prioridad in ("Normal", "Alta") else "Normal"
        pedido["ventana_inicio"] = inicio
        pedido["ventana_fin"] = fin
        return self.presentar_pedido(pedido)

    def eliminar_pedido(self, pedido_id: int) -> None:
        pedido = next((p for p in self.pedidos if p["pedido_id"] == pedido_id), None)
        if pedido is None:
            raise ValueError("El pedido no existe.")
        if pedido["estado"] != "PENDIENTE":
            raise ValueError("Solo se quita un pedido pendiente.")
        self.pedidos.remove(pedido)

    def _parada(self, pedido: dict) -> dict | None:
        punto = next((p for p in self.puntos if p["punto_id"] == pedido["punto_id"]), None)
        if punto is None:
            return None
        return {
            "pedido_id": pedido["pedido_id"],
            "nombre": punto["nombre"],
            "descripcion": pedido["descripcion"],
            "direccion": punto["direccion"],
            "distrito": punto["distrito"],
            "latitud": punto["latitud"],
            "longitud": punto["longitud"],
            "peso_kg": pedido["peso_kg"],
            "prioridad": pedido.get("prioridad", "Normal"),
            "ventana_inicio": pedido.get("ventana_inicio", "08:00"),
            "ventana_fin": pedido.get("ventana_fin", "12:00"),
        }

    def _con_llegadas(self, propuesta: dict, vehiculo: dict, inicio: str) -> dict:
        paradas = propuesta["paradas"]
        for parada, minuto in zip(paradas, minutos_llegada(paradas, inicio)):
            horas, minutos = divmod(minuto, 60)
            parada["llegada"] = f"{horas:02d}:{minutos:02d}"
            fin_h, fin_m = (int(parte) for parte in parada.get("ventana_fin", "23:59").split(":"))
            parada["en_ventana"] = minuto <= fin_h * 60 + fin_m
        manual = sorted(paradas, key=lambda p: p["pedido_id"])
        km_manual = round(kilometros_secuencia(manual), 2)
        propuesta["kilometros_manual"] = km_manual
        propuesta["ahorro_km"] = round(km_manual - propuesta["kilometros"], 2)
        propuesta["litros"] = round(propuesta["kilometros"] * vehiculo.get("consumo_l_km", 0.11), 2)
        propuesta["en_ventana"] = sum(1 for p in paradas if p.get("en_ventana"))
        propuesta["kg_co2"] = round(propuesta["kilometros"] * KG_CO2_POR_KM, 3)
        return propuesta

    def proponer_ruta(self, vehiculo_id: int, pedido_ids: list[int] | None = None, inicio: str = "08:00") -> dict:
        vehiculo = next((v for v in self.vehiculos if v["vehiculo_id"] == vehiculo_id), None)
        if vehiculo is None:
            raise ValueError("El vehículo no existe.")
        permitidos = None if pedido_ids is None else set(pedido_ids)
        paradas = []
        for pedido in self.pedidos:
            if permitidos is not None and pedido["pedido_id"] not in permitidos:
                continue
            if pedido["estado"] != "PENDIENTE" or pedido["tipo_carga"] != "GENERAL":
                continue
            parada = self._parada(pedido)
            if parada is not None:
                paradas.append(parada)
        propuesta = self._con_llegadas(proponer_paradas(paradas, vehiculo["capacidad_kg"]), vehiculo, inicio)
        propuesta["vehiculo_id"] = vehiculo_id
        propuesta["placa"] = vehiculo["placa"]
        propuesta["consumo_l_km"] = vehiculo.get("consumo_l_km", 0.11)
        return propuesta

    def guardar_ruta(self, vehiculo_id: int, conductor_id: int, pedido_ids: list[int], inicio: str, fin: str) -> dict:
        conductor = next((c for c in self.conductores if c["conductor_id"] == conductor_id), None)
        if conductor is None:
            raise ValueError("Elige un conductor de la flota.")
        if not pedido_ids:
            raise ValueError("Selecciona al menos un pedido pendiente.")
        inicio = self._hora(inicio, "08:00")
        fin = self._hora(fin, "12:00")
        if fin <= inicio:
            raise ValueError("La jornada termina después de la hora de inicio.")
        propuesta = self.proponer_ruta(vehiculo_id, pedido_ids, inicio)
        if not propuesta["paradas"]:
            raise ValueError("Ningún pedido entra en la capacidad del vehículo.")
        incluidos = {parada["pedido_id"] for parada in propuesta["paradas"]}
        for pedido in self.pedidos:
            if pedido["pedido_id"] in incluidos:
                pedido["estado"] = "PLANIFICADO"
        ruta = {
            "ruta_id": self._id(),
            "fecha": date.today().isoformat(),
            "registrado": self._sello(),
            "vehiculo_id": vehiculo_id,
            "placa": propuesta["placa"],
            "conductor_id": conductor_id,
            "conductor": conductor["nombre"],
            "inicio": inicio,
            "fin": fin,
            "estado": "PLANIFICADA",
            "paradas": propuesta["paradas"],
            "fuera_de_capacidad": propuesta["fuera_de_capacidad"],
            "kilometros": propuesta["kilometros"],
            "kilometros_manual": propuesta["kilometros_manual"],
            "ahorro_km": propuesta["ahorro_km"],
            "kg_co2": propuesta["kg_co2"],
            "litros": propuesta["litros"],
            "carga_kg": propuesta["carga_kg"],
            "en_ventana": propuesta["en_ventana"],
        }
        self.rutas.append(ruta)
        return ruta

    def completar_ruta(self, ruta_id: int) -> dict:
        ruta = next((r for r in self.rutas if r["ruta_id"] == ruta_id), None)
        if ruta is None:
            raise ValueError("La ruta no existe.")
        ruta["estado"] = "COMPLETADA"
        ruta["cerrado"] = self._sello()
        incluidos = {parada["pedido_id"] for parada in ruta["paradas"]}
        for pedido in self.pedidos:
            if pedido["pedido_id"] in incluidos:
                pedido["estado"] = "ENTREGADO"
        return ruta

    def resumen(self) -> dict:
        def contar(estado: str) -> int:
            return sum(1 for pedido in self.pedidos if pedido["estado"] == estado)

        total = len(self.pedidos) or 1
        recientes = [self.presentar_pedido(pedido) for pedido in self.pedidos[-6:]]
        recientes.reverse()
        por_dia = {}
        for pedido in self.pedidos:
            dia = str(pedido.get("registrado", ""))[:10]
            casilla = por_dia.setdefault(dia, {"fecha": dia, "pedidos": 0, "kg": 0.0})
            casilla["pedidos"] += 1
            casilla["kg"] = round(casilla["kg"] + pedido["peso_kg"], 1)
        por_distrito = {}
        for pedido in self.pedidos:
            visible = self.presentar_pedido(pedido)
            casilla = por_distrito.setdefault(visible["distrito"], {"distrito": visible["distrito"], "pedidos": 0, "kg": 0.0, "ultimo": visible.get("registrado", "")})
            casilla["pedidos"] += 1
            casilla["kg"] = round(casilla["kg"] + pedido["peso_kg"], 1)
            if visible.get("registrado", "") > casilla["ultimo"]:
                casilla["ultimo"] = visible["registrado"]
        rutas = [
            {
                "ruta_id": ruta["ruta_id"],
                "fecha": ruta["fecha"],
                "registrado": ruta.get("registrado", ruta["fecha"]),
                "cerrado": ruta.get("cerrado", ""),
                "placa": ruta["placa"],
                "conductor": ruta["conductor"],
                "estado": ruta["estado"],
                "kilometros": ruta["kilometros"],
                "kg_co2": ruta["kg_co2"],
                "litros": ruta["litros"],
                "paradas": len(ruta["paradas"]),
                "inicio": ruta["inicio"],
                "fin": ruta["fin"],
            }
            for ruta in self.rutas
        ]
        return {
            "pedidos": len(self.pedidos),
            "pendientes": contar("PENDIENTE"),
            "planificados": contar("PLANIFICADO"),
            "entregados": contar("ENTREGADO"),
            "prioridad_alta": sum(1 for pedido in self.pedidos if pedido.get("prioridad") == "Alta" and pedido["estado"] == "PENDIENTE"),
            "vehiculos": len(self.vehiculos),
            "vehiculos_disponibles": sum(1 for v in self.vehiculos if v["estado"] == "DISPONIBLE"),
            "capacidad_kg": sum(v["capacidad_kg"] for v in self.vehiculos),
            "conductores": len(self.conductores),
            "conductores_disponibles": sum(1 for c in self.conductores if c["estado"] == "DISPONIBLE"),
            "rutas": len(self.rutas),
            "rutas_planificadas": sum(1 for r in self.rutas if r["estado"] == "PLANIFICADA"),
            "rutas_completadas": sum(1 for r in self.rutas if r["estado"] == "COMPLETADA"),
            "kilometros": round(sum(r["kilometros"] for r in self.rutas), 2),
            "kilometros_manual": round(sum(r["kilometros_manual"] for r in self.rutas), 2),
            "ahorro_km": round(sum(r["ahorro_km"] for r in self.rutas), 2),
            "kg_co2": round(sum(r["kg_co2"] for r in self.rutas), 3),
            "litros": round(sum(r["litros"] for r in self.rutas), 2),
            "en_ventana": sum(r["en_ventana"] for r in self.rutas),
            "paradas": sum(len(r["paradas"]) for r in self.rutas),
            "recientes": recientes,
            "por_dia": sorted(por_dia.values(), key=lambda item: item["fecha"]),
            "por_distrito": [por_distrito[nombre] for nombre in ("El Tambo", "Huancayo", "Chilca") if nombre in por_distrito],
            "detalle_rutas": rutas,
            "partes": {
                "pendientes": round(contar("PENDIENTE") / total, 3),
                "planificados": round(contar("PLANIFICADO") / total, 3),
                "entregados": round(contar("ENTREGADO") / total, 3),
            },
        }
