const { test, expect } = require("@playwright/test");

test("el operador registra vehículo, punto, pedido general y obtiene una ruta", async ({ page }) => {
  await page.goto("http://127.0.0.1:8765/");
  await page.getByLabel("Correo").fill("operador@ecologistica.test");
  await page.getByLabel("Clave").fill("operador123");
  await page.getByRole("button", { name: "Iniciar sesión" }).click();
  await expect(page.getByText("Operador logístico")).toBeVisible();

  await page.getByLabel("Placa").fill("HYB-204");
  await page.getByLabel("Capacidad (kg)").fill("800");
  await page.getByRole("button", { name: "Registrar vehículo" }).click();
  await expect(page.getByText("Vehículo registrado.")).toBeVisible();

  await page.getByLabel("Nombre").fill("Mercado Modelo");
  await page.getByLabel("Dirección").fill("Jr. Real 100");
  await page.getByRole("button", { name: "Registrar punto" }).click();
  await expect(page.getByText("Punto registrado con geolocalización WGS84.")).toBeVisible();

  await page.getByLabel("Peso (kg)").fill("40");
  await page.getByRole("button", { name: "Registrar pedido" }).click();
  await expect(page.getByText("Pedido registrado en estado PENDIENTE.")).toBeVisible();

  await page.getByRole("button", { name: "Proponer ruta" }).click();
  await expect(page.getByText(/kg CO2/)).toBeVisible();
});

test("un pedido explosivo no entra a la planificación", async ({ page }) => {
  await page.goto("http://127.0.0.1:8765/");
  await page.getByLabel("Correo").fill("operador@ecologistica.test");
  await page.getByLabel("Clave").fill("operador123");
  await page.getByRole("button", { name: "Iniciar sesión" }).click();
  await page.getByLabel("Nombre").fill("Bodega");
  await page.getByLabel("Dirección").fill("Av. Huancavelica 20");
  await page.getByRole("button", { name: "Registrar punto" }).click();
  await page.getByLabel("Tipo de carga").selectOption("explosivo");
  await page.getByLabel("Peso (kg)").fill("5");
  await page.getByRole("button", { name: "Registrar pedido" }).click();
  await expect(page.getByText("RN-016")).toBeVisible();
});
