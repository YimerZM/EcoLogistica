"""Reglas de negocio puras. El Sprint 2 cubre el registro; la propuesta de ruta es propia del equipo."""

import math
from datetime import datetime, timedelta

BLOQUEO_MINUTOS = 15
MAX_INTENTOS = 3
DISTRITOS = ("El Tambo", "Huancayo", "Chilca")
# Caja aproximada de la provincia de Huancayo donde están los tres distritos.
LAT_MIN, LAT_MAX = -12.20, -11.90
LON_MIN, LON_MAX = -75.40, -75.00


def carga_prohibida(tipo_carga: str) -> bool:
    """RN-016: solo se acepta carga general."""
    return tipo_carga.strip().lower() != "general"


def preparar_contador(usuario: dict, ahora: datetime) -> str:
    """Se ejecuta al iniciar el inicio de sesión, antes de validar la credencial.

    Si el bloqueo ya venció, el contador vuelve a cero en este momento.
    """
    hasta = usuario.get("bloqueado_hasta")
    if hasta is not None and hasta <= ahora:
        usuario["intentos_fallidos"] = 0
        usuario["bloqueado_hasta"] = None
    hasta = usuario.get("bloqueado_hasta")
    if hasta is not None and hasta > ahora:
        return "bloqueado"
    return "continuar"


def registrar_fallo(usuario: dict, ahora: datetime) -> None:
    usuario["intentos_fallidos"] = int(usuario.get("intentos_fallidos", 0)) + 1
    if usuario["intentos_fallidos"] >= MAX_INTENTOS:
        usuario["bloqueado_hasta"] = ahora + timedelta(minutes=BLOQUEO_MINUTOS)


# Depósito del equipo en el centro de Huancayo. No es un servicio de mapas de terceros.
DEPOSITO = (-12.0689, -75.2103)
# Factor propio: furgón liviano, 0.18 kg de CO2 por kilómetro. Es un supuesto del equipo.
KG_CO2_POR_KM = 0.18
LIMITE_PAGINA = 12


def distancia_km(origen: tuple[float, float], destino: tuple[float, float]) -> float:
    """Distancia en línea recta. Sirve para ordenar paradas, no para simular la calle."""
    lat1, lon1 = origen
    lat2, lon2 = destino
    radio = 6371.0
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    d_phi = math.radians(lat2 - lat1)
    d_lon = math.radians(lon2 - lon1)
    h = math.sin(d_phi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(d_lon / 2) ** 2
    return 2 * radio * math.asin(math.sqrt(h))


def proponer_paradas(paradas: list[dict], capacidad_kg: float) -> dict:
    """Vecino más cercano desde el depósito, respetando la capacidad del vehículo."""
    pendientes = list(paradas)
    actual = DEPOSITO
    orden = []
    carga = 0.0
    while pendientes:
        pendientes.sort(key=lambda p: distancia_km(actual, (p["latitud"], p["longitud"])))
        elegido = next((p for p in pendientes if carga + p["peso_kg"] <= capacidad_kg), None)
        if elegido is None:
            break
        orden.append(elegido)
        carga += elegido["peso_kg"]
        actual = (elegido["latitud"], elegido["longitud"])
        pendientes.remove(elegido)
    kilometros = 0.0
    previo = DEPOSITO
    for parada in orden:
        kilometros += distancia_km(previo, (parada["latitud"], parada["longitud"]))
        previo = (parada["latitud"], parada["longitud"])
    if orden:
        kilometros += distancia_km(previo, DEPOSITO)
    return {
        "paradas": orden,
        "fuera_de_capacidad": pendientes,
        "kilometros": round(kilometros, 2),
        "kg_co2": round(kilometros * KG_CO2_POR_KM, 3),
        "carga_kg": round(carga, 2),
    }


def kilometros_secuencia(paradas: list[dict]) -> float:
    """Kilómetros de ida y vuelta al depósito en el orden recibido."""
    kilometros = 0.0
    previo = DEPOSITO
    for parada in paradas:
        kilometros += distancia_km(previo, (parada["latitud"], parada["longitud"]))
        previo = (parada["latitud"], parada["longitud"])
    if paradas:
        kilometros += distancia_km(previo, DEPOSITO)
    return kilometros


def minutos_llegada(paradas: list[dict], inicio: str = "08:00", velocidad_km_h: float = 25) -> list[int]:
    """Minutos desde medianoche. 25 km/h es un supuesto urbano, no tráfico en vivo."""
    horas, minutos = (int(parte) for parte in (inicio or "08:00").split(":"))
    reloj = horas * 60 + minutos
    actual = DEPOSITO
    llegadas = []
    velocidad = velocidad_km_h if velocidad_km_h > 0 else 25
    for parada in paradas:
        tramo = distancia_km(actual, (parada["latitud"], parada["longitud"]))
        reloj += tramo / velocidad * 60
        llegadas.append(int(round(reloj)))
        actual = (parada["latitud"], parada["longitud"])
    return llegadas


def paginar(items: list, pagina: int, limite: int = LIMITE_PAGINA) -> dict:
    limite = LIMITE_PAGINA if limite > LIMITE_PAGINA or limite < 1 else limite
    pagina = 1 if pagina < 1 else pagina
    inicio = (pagina - 1) * limite
    return {
        "pagina": pagina,
        "limite": limite,
        "total": len(items),
        "items": items[inicio : inicio + limite],
    }


def coordenada_valida(latitud: float, longitud: float, distrito: str) -> str | None:
    if distrito not in DISTRITOS:
        return "El distrito debe ser El Tambo, Huancayo o Chilca."
    if not (LAT_MIN <= latitud <= LAT_MAX and LON_MIN <= longitud <= LON_MAX):
        return "La coordenada WGS84 queda fuera de El Tambo, Huancayo y Chilca."
    return None
