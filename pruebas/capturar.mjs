import { chromium } from "@playwright/test";
import path from "path";
import { fileURLToPath } from "url";

const salida = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "evidencias");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://127.0.0.1:8765/");
  await page.screenshot({ path: path.join(salida, "01-antes-formulario.png") });
  await page.goto("http://localhost:5173/");
  await page.getByRole("heading", { name: /Planifica el reparto/ }).waitFor();
  await page.screenshot({ path: path.join(salida, "02-login.png") });
  await page.getByRole("button", { name: "Entrar con la cuenta de demostración" }).click();
  await page.getByRole("heading", { name: "Resumen" }).waitFor();
  await page.screenshot({ path: path.join(salida, "03-resumen.png") });
  await page.getByRole("button", { name: "Pedidos" }).click();
  await page.getByText(/por página/).waitFor();
  await page.screenshot({ path: path.join(salida, "04-pedidos.png") });
  await page.getByRole("button", { name: "Puntos" }).click();
  await page.locator(".mapa").waitFor();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(salida, "05-puntos.png") });
  await page.getByRole("button", { name: "Ruta" }).click();
  await page.getByRole("button", { name: "Proponer ruta" }).click();
  await page.getByText(/kg CO2/).waitFor();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(salida, "06-ruta.png") });
  await browser.close();
  console.log("capturas listas");
})();
