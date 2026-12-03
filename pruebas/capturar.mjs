import { chromium } from "@playwright/test";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const salida = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "evidencias", "panel");
fs.mkdirSync(salida, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://127.0.0.1:8765/?captura=1");
  await page.getByRole("heading", { name: /Menos kilómetros/ }).waitFor();
  await page.screenshot({ path: path.join(salida, "01-ingreso.png") });
  await page.getByRole("button", { name: "Ver una operación de muestra" }).click();
  await page.getByRole("heading", { name: "Centro de operaciones" }).waitFor();
  await page.screenshot({ path: path.join(salida, "02-inicio.png") });
  await page.getByRole("button", { name: "Pedidos" }).click();
  await page.getByRole("columnheader", { name: "Registrado" }).waitFor();
  await page.screenshot({ path: path.join(salida, "03-pedidos.png") });
  await page.getByRole("button", { name: "Vehículos" }).click();
  await page.getByText("HYB-101").waitFor();
  await page.screenshot({ path: path.join(salida, "04-vehiculos.png") });
  await page.getByRole("button", { name: "Conductores" }).click();
  await page.getByText("Josemaria Piero Cajamalqui Dávila").waitFor();
  await page.screenshot({ path: path.join(salida, "05-conductores.png") });
  await page.getByRole("button", { name: "Rutas" }).click();
  await page.locator(".mapa").waitFor();
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(salida, "06-rutas.png") });
  await page.getByRole("button", { name: "Indicadores" }).click();
  await page.getByRole("heading", { name: "Altas por día" }).waitFor();
  await page.screenshot({ path: path.join(salida, "07-indicadores.png") });
  await browser.close();
  console.log("capturas del panel listas");
})();
