"""Casos de uso en memoria para el incremento del Sprint 2."""

import hashlib
import secrets
from datetime import datetime

from ecologistica.reglas import (
    carga_prohibida,
    coordenada_valida,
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
        self._sec = 0
        if demo:
            self._cargar_demo()

    def _id(self) -> int:
        self._sec += 1
        return self._sec

    def _cargar_demo(self) -> None:
        self.usuarios["operador@ecologistica.test"] = {
            "email": "operador@ecologistica.test",
            "nombre": "Operador logístico",
            "rol": "Operador",
            "password_hash": _hash("operador123"),
            "intentos_fallidos": 0,
            "bloqueado_hasta": None,
            "estado": "ACTIVO",
        }
        self.crear_vehiculo("HYB-101", 800)
        self.crear_vehiculo("HYB-220", 1500)
        puntos = [
            self.crear_punto("Mercado Modelo", "Jr. Real 450", -12.0685, -75.2048, "Huancayo"),
            self.crear_punto("Plaza Constitución", "Jr. Lima 100", -12.0698, -75.2086, "Huancayo"),
            self.crear_punto("Colegio El Tambo", "Av. Mariscal Castilla 210", -12.0552, -75.2348, "El Tambo"),
            self.crear_punto("Parque Industrial", "Av. Huancavelica 880", -12.0854, -75.1946, "Chilca"),
        ]
        cargas = [
            (12, "5 cajas de víveres"),
            (23, "4 cajas de abarrotes"),
            (18, "Fardos de tela"),
            (30, "Insumos de botica"),
            (8, "Sobres documentarios"),
            (15, "Repuestos menores"),
            (22, "Bidones de agua"),
            (11, "Paquetes de farmacia"),
            (19, "Cajas de fruta"),
            (27, "Herramientas"),
            (14, "Ropa de temporada"),
            (16, "Útiles escolares"),
            (9, "Muestras de laboratorio"),
            (21, "Carga de almacén"),
        ]
        for indice, (peso, texto) in enumerate(cargas):
            self.crear_pedido(puntos[indice % len(puntos)]["punto_id"], peso, "GENERAL", texto)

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

    def crear_vehiculo(self, placa: str, capacidad_kg: float) -> dict:
        placa = placa.strip().upper()
        if not placa:
            raise ValueError("La placa es obligatoria.")
        if capacidad_kg <= 0:
            raise ValueError("La capacidad debe ser mayor que cero.")
        if any(v["placa"] == placa for v in self.vehiculos):
            raise ValueError("La placa ya está registrada.")
        vehiculo = {
            "vehiculo_id": self._id(),
            "placa": placa,
            "capacidad_kg": capacidad_kg,
            "estado": "DISPONIBLE",
        }
        self.vehiculos.append(vehiculo)
        return vehiculo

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
        }
        self.puntos.append(punto)
        return punto

    def crear_pedido(self, punto_id: int, peso_kg: float, tipo_carga: str, descripcion: str = "Carga general") -> dict:
        if carga_prohibida(tipo_carga):
            raise ValueError(
                "RN-016: no se planifica el transporte de productos peligrosos o prohibidos."
            )
        if peso_kg <= 0:
            raise ValueError("El peso debe ser mayor que cero.")
        punto = next((p for p in self.puntos if p["punto_id"] == punto_id), None)
        if punto is None:
            raise ValueError("El punto de entrega no existe.")
        pedido = {
            "pedido_id": self._id(),
            "punto_id": punto_id,
            "distrito": punto["distrito"],
            "peso_kg": peso_kg,
            "descripcion": descripcion.strip() or "Carga general",
            "tipo_carga": "GENERAL",
            "estado": "PENDIENTE",
        }
        self.pedidos.append(pedido)
        return pedido

    def proponer_ruta(self, vehiculo_id: int) -> dict:
        vehiculo = next((v for v in self.vehiculos if v["vehiculo_id"] == vehiculo_id), None)
        if vehiculo is None:
            raise ValueError("El vehículo no existe.")
        paradas = []
        for pedido in self.pedidos:
            if pedido["estado"] != "PENDIENTE" or pedido["tipo_carga"] != "GENERAL":
                continue
            punto = next((p for p in self.puntos if p["punto_id"] == pedido["punto_id"]), None)
            if punto is None:
                continue
            paradas.append(
                {
                    "pedido_id": pedido["pedido_id"],
                    "nombre": punto["nombre"],
                    "distrito": punto["distrito"],
                    "latitud": punto["latitud"],
                    "longitud": punto["longitud"],
                    "peso_kg": pedido["peso_kg"],
                }
            )
        propuesta = proponer_paradas(paradas, vehiculo["capacidad_kg"])
        propuesta["vehiculo_id"] = vehiculo_id
        propuesta["placa"] = vehiculo["placa"]
        return propuesta
