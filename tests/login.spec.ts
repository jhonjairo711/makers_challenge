import { test, expect } from '@playwright/test';
import { URL_PRINCIPAL, URL_INVENTARIO, USUARIOS, SELECTORES } from './config/datos';

test('Login exitoso', async ({ page }) => {
  await page.goto(URL_PRINCIPAL);
  await page.fill(SELECTORES.usuario, USUARIOS.valido.usuario);
  await page.fill(SELECTORES.contraseña, USUARIOS.valido.contraseña);
  await page.click(SELECTORES.boton);
  await page.waitForLoadState('networkidle');
  
  await expect(page).toHaveURL(URL_INVENTARIO);
  await expect(page.locator(SELECTORES.titulo)).toContainText('Products');
});

test('Login fallido con contraseña incorrecta', async ({ page }) => {
  await page.goto(URL_PRINCIPAL);
  await page.fill(SELECTORES.usuario, USUARIOS.invalido.usuario);
  await page.fill(SELECTORES.contraseña, USUARIOS.invalido.contraseña);
  await page.click(SELECTORES.boton);
  
  const error = page.locator(SELECTORES.error);
  await error.waitFor({ state: 'visible' });
  await expect(error).toContainText('Username and password do not match');
});

test('Usuario vacío muestra error', async ({ page }) => {
  await page.goto(URL_PRINCIPAL);
  await page.fill(SELECTORES.contraseña, 'secret_sauce');
  await page.click(SELECTORES.boton);
  
  const error = page.locator(SELECTORES.error);
  await error.waitFor({ state: 'visible' });
  await expect(error).toContainText('Username is required');
});

test('Contraseña vacía muestra error', async ({ page }) => {
  await page.goto(URL_PRINCIPAL);
  await page.fill(SELECTORES.usuario, 'standard_user');
  await page.click(SELECTORES.boton);
  
  const error = page.locator(SELECTORES.error);
  await error.waitFor({ state: 'visible' });
  await expect(error).toContainText('Password is required');
});
