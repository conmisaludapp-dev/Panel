## Ejecutar localmente (rápido)

Pasos mínimos para levantar las dos partes en local (desarrollo):

1) Panel web (`docspanel`)

- Copia/usa el archivo `.env.local` incluido. Ajusta si usas otro puerto o credenciales.
- Instala dependencias e inicializa la base de datos (usa SQLite por defecto):

```bash
cd docspanel
npm install
npx prisma migrate dev --name init --preview-feature
npm run dev
```

Nota: si no quieres correr la base de datos ahora, puedes dejar `USE_AUTH=false` (en `.env.local`) para omitir autenticación en endpoints importantes.

2) App web (`patientapp`)

- Apunta la API a `http://localhost:3000/` (ya actualizado en `.env`).
- Inicia la app en modo web con Expo:

```bash
cd patientapp
npm install
npm run start
# en el dashboard de Expo, elige "Run web" o usa `expo start --web`
```

Cambios realizados por este repositorio para facilitar el proceso:

- `patientapp/utils/storage.js`: wrapper que usa `expo-secure-store` en móvil y `localStorage` en web.
- Reemplazadas importaciones directas a `expo-secure-store` por el wrapper en archivos clave (`app/index.js`, `app/login`, `app/signup`, `app/(tabs)/home.js`, `app/(tabs)/morbid.js`, `app/(tabs)/settings/index.js` y otros).
- `patientapp/(tabs)/scanQR.js` ahora muestra una UI alternativa en web para pegar el contenido del QR (cámaras y permisos web pueden variar entre navegadores).
- `patientapp/.env` apunta ahora a `http://localhost:3000/` para desarrollo local.
- `docspanel/.env.local` con valores de desarrollo (incluye `USE_AUTH=false` y `DATABASE_URL` por defecto para SQLite).

Limitaciones y siguientes pasos recomendados:

- Verifica los modelos de Prisma y corre `prisma generate` si haces cambios en `schema.prisma`.
- La funcionalidad de escaneo QR en web se proporciona como fallback de pegado manual; para soporte de cámara en navegadores se puede integrar una librería JS (por ejemplo `html5-qrcode` o `jsQR`).
- Revisa las rutas que dependen de `global.user` si planeas migrar a `UserProvider`.
