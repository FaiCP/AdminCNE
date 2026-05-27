# Plan de Mejoras - AdminCNE

## 1. Seguridad (Prioridad: CRÍTICA) - COMPLETADA

| # | Problema | Archivo | Mejora | Estado |
|---|----------|---------|--------|--------|
| 1.1 | `console.log` expone info del token | `auth.service.ts:46` | Eliminado | HECHO |
| 1.2 | Token en `localStorage` vulnerable a XSS | `storage.service.ts` | Migrado a `sessionStorage` | HECHO |
| 1.3 | Error 403 sin mensaje al usuario | `error.interceptor.ts` | Agregado toastr para 401/403/500 | HECHO |

## 2. Arquitectura / Codigo (Prioridad: ALTA) - EN PROGRESO

| # | Problema | Mejora | Estado |
|---|----------|--------|--------|
| 2.1 | Arquitectura dual HttpService/Repository | Migrar a Repository y eliminar HttpService | HECHO |
| 2.2 | Tipado `any` en stores y repositorios | Interfaces TypeScript creadas, stores tipados | HECHO |
| 2.3 | Nomenclatura inconsistente de carpetas | **OMITIDO** - Ver nota abajo | OMITIDO |
| 2.4 | Componentes standalone mezclados | MenuGlobalComponent, ConfigurarAdminDialog, IndexComponent migrados a standalone | HECHO |
| 2.5 | Dependencia `"13": "^0.0.0"` | Eliminada del package.json | HECHO |
| 2.6 | HttpService con typos y sin tipar | Eliminado completamente | HECHO |

> **NOTA 2.3**: Renombrar carpetas (Inventario/ → inventario/, etc.) se omite porque: (a) es cosmético sin impacto funcional, (b) en Windows git no maneja bien cambios de case en carpetas, (c) requiere actualizar todos los imports con riesgo de romper la app. Si se decide hacer en futuro, usar un branch dedicado con script automatizado.

## 3. Rendimiento / Bundle (Prioridad: MEDIA) - COMPLETADA

| # | Problema | Mejora | Estado |
|---|----------|--------|--------|
| 3.1 | Bootstrap JS + ngx-bootstrap + Angular Material se solapan | Eliminados CarouselModule, bs-datepicker, Bootstrap JS del bundle | HECHO |
| 3.2 | Tailwind CSS v4 instalado pero no usado | Eliminado tailwind.css del build (se mantiene SCSS con tokens) | HECHO |
| 3.3 | OnPush solo en IndexComponent | Agregado OnPush a 9 componentes adicionales | HECHO |
| 3.4 | No hay trackBy en tablas mat-table | Agregado trackById a 8 tablas | HECHO |

## 4. UX / Accesibilidad (Prioridad: MEDIA)

| # | Problema | Mejora |
|---|----------|--------|
| 4.1 | Faltan mensajes de error amigables al usuario | Mostrar toastr en errorInterceptor para 500/502/503 |
| 4.2 | No hay "skip navigation" link | Agregar skip-link para accesibilidad |
| 4.3 | Breadcrumb estático sin contexto de ruta | Hacer breadcrumb dinámico |
| 4.4 | Confirmación de eliminación con `confirm()` nativo | Reemplazar con dialog de Material |
| 4.5 | No hay aviso antes del logout por inactividad | Mostrar advertencia antes del logout automático |

## 5. Testing (Prioridad: MEDIA)

| # | Problema | Mejora |
|---|----------|--------|
| 5.1 | Solo existen .spec.ts vacíos | Escribir tests unitarios |
| 5.2 | No hay tests e2e | Agregar Playwright o Cypress |

## 6. Diseño Visual (Prioridad: BAJA)

| # | Problema | Mejora |
|---|----------|--------|
| 6.1 | No hay soporte de dark mode | Agregar dark mode con tokens existentes |
| 6.2 | Design tokens poco aplicados en HTML inline | Migrar estilos inline a clases SCSS |
| 6.3 | Tablas muy anchas en mobile | Agregar vista responsive para mobile |