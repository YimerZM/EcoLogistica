const { test, expect } = require("@playwright/test");

test("el operador recorre pedidos y obtiene la ruta del equipo", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Entrar con la cuenta de demostración" }).click();
  await expect(page.getByRole("heading", { name: "Resumen" })).toBeVisible();

  await page.getByRole("button", { name: "Pedidos" }).click();
  await expect(page.getByText("12 por página")).toBeVisible();

  await page.getByLabel("Carga").fill("Carga de prueba");
  await page.getByLabel("Peso (kg)").fill("4");
  await page.getByLabel("Tipo").selectOption("explosivo");
  await page.getByRole("button", { name: "Registrar pedido" }).click();
  await expect(page.getByText("RN-016")).toBeVisible();

  await page.getByLabel("Tipo").selectOption("GENERAL");
  await page.getByRole("button", { name: "Registrar pedido" }).click();
  await expect(page.getByText("Pedido registrado en estado PENDIENTE.")).toBeVisible();

  await page.getByRole("button", { name: "Ruta" }).click();
  await page.getByRole("button", { name: "Proponer ruta" }).click();
  await expect(page.getByText(/kg CO2/)).toBeVisible();
});
