# Smoke Test - SauceDemo Login

Pruebas automatizadas del login en SauceDemo.

**Autor:** Jhon Jairo Echeverri Tavera

## Instalar

```bash
npm install
```

## Ejecutar

```bash
npx playwright test login.spec.ts
```

O con navegador visible:

```bash
npm run test:headed
```

## Archivos

- `tests/login.spec.ts` - Las 4 pruebas
- `tests/config/datos.ts` - URL, usuarios, selectores
- `tests/utils/helpers.ts` - Función hacerLogin()

## Las 4 pruebas

1. Login exitoso
2. Login fallido (contraseña incorrecta)
3. Usuario vacío
4. Contraseña vacía

## Datos

- Usuario: `standard_user`
- Contraseña: `secret_sauce`
