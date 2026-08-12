# Guía de Deploy - Ecommerce Mark

## Requisitos

- Node.js 24.x (ver `.nvmrc` en la raíz)
- pnpm 11 (gestor de paquetes)
- Vercel CLI instalado: `pnpm add -g vercel`
- Sesión iniciada en Vercel: `vercel login`

## Desplegar cambios

```bash
# Desde la raíz del monorepo
vercel deploy --cwd "Ecommerce Mark/apps/frontend" --yes --prod
```

### Despliegue de prueba (Preview)

```bash
vercel deploy --cwd "Ecommerce Mark/apps/frontend" --yes
```

Esto genera una URL de preview sin afectar producción.

## Estructura del monorepo

```
Ecommerce Mark/
├── apps/
│   └── frontend/        → Next.js (desplegado en Vercel)
├── docs/                 → Documentación
├── package.json          → Scripts del monorepo
├── pnpm-workspace.yaml   → Workspaces de pnpm
└── vercel.json           → Config global de Vercel
```

## Agregar un nuevo proyecto al monorepo

1. Crear la app en `apps/<nombre>`
2. Desplegar como proyecto separado en Vercel:
   ```bash
   vercel deploy --cwd "Ecommerce Mark/apps/<nombre>" --yes --prod
   ```

## Notas

- El build corre en la infraestructura de Vercel (no localmente)
- Node 24.x está configurado en `engines` del `package.json` raíz
- Vercel detecta automáticamente Next.js y usa Turbopack para el build
- Los cambios se despliegan directamente desde el CLI, sin necesidad de GitHub
