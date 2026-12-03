const { test, expect } = require("@playwright/test");

test("el operador recorre pedidos y obtiene la ruta del equipo", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Ver una operación de muestra" }).click();
  await expect(page.getByRole("heading", { name: "Inicio" })).toBeVisible();

  await page.getByRole("button", { name: "Pedidos" }).click();
  await expect(page.getByText("12 por página")).toBeVisible();
  await page.getByRole("button", { name: "Nuevo pedido" }).click();
  await page.getByLabel("Producto o carga").fill("Carga de prueba");
  await page.getByLabel("Dirección").fill("Jr. Real 450");
  await page.getByLabel("Distrito").selectOption("Huancayo");
  await page.getByLabel("Latitud").fill("-12.07");
  await page.getByLabel("Longitud").fill("-75.21");
  await page.getByLabel("Peso (kg)").fill("4");
  await page.getByLabel("Tipo de carga").selectOption("explosivo");
  await page.getByRole("button", { name: "Guardar pedido" }).click();
  await expect(page.getByText("RN-016")).toBeVisible();

  await page.getByLabel("Tipo de carga").selectOption("GENERAL");
  await page.getByRole("button", { name: "Guardar pedido" }).click();
  await expect(page.getByText("Pedido registrado en estado PENDIENTE.")).toBeVisible();

  await page.getByRole("button", { name: "Rutas" }).click();
  await expect(page.getByText(/kg CO₂/)).toBeVisible();
  await page.getByRole("button", { name: "Planificar ruta" }).click();
  await page.getByRole("checkbox").first().check();
  await page.getByRole("button", { name: "Guardar ruta" }).click();
  await expect(page.getByText("Ruta planificada.")).toBeVisible();
});
