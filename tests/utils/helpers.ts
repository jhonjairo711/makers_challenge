import { Page } from '@playwright/test';
import { URL, SELECTORES } from '../config/datos';

export async function hacerLogin(page: Page, usuario: string, contraseña: string) {
  await page.goto(URL);
  await page.fill(SELECTORES.usuario, usuario);
  await page.fill(SELECTORES.contraseña, contraseña);
  await page.click(SELECTORES.boton);
  await page.waitForLoadState('networkidle');
}
