# Plan de Mejoras - AdminCNE

## 1. Seguridad (Prioridad: CRÍTICA)

| # | Problema | Archivo | Mejora |
|---|----------|---------|--------|
| 1.1 | `console.log` expone info del token en producción | `auth.service.ts:46` | Eliminar o condicionar con `isDevMode()` |
| 1.2 | Token en `localStorage` vulnerable a XSS | `storage.service.ts` | Considerar migrar a `sessionStorage` |
| 1.3 | Error 403 redirige a login sin mensaje | `error.interceptor.ts:19` | Mostrar toastr de "Acceso denegado" antes de redirigir |

## 2. Arquitectura / Codigo (Prioridad: ALTA)

| # | Problema | Mejora |
|---|----------|--------|
| 2.1 | Arquitectura dual: `HttpService` (legacy) + `ApiService`/Repository (nuevo) | Migrar todos los módulos al patrón Repository y eliminar `HttpService` |
| 2.2 | Tipado `any` en stores, repositorios y servicios | Crear interfaces TypeScript para cada entidad |
| 2.3 | Nomenclatura inconsistente de carpetas (PascalCase vs lowercase) | Estandarizar a kebab-case |
| 2.4 | Componentes standalone mezclados con módulos | Migrar `MenuGlobalComponent` a standalone |
| 2.5 | Dependencia sospechosa `"13": "^0.0.0"` en package.json | Eliminar |
| 2.6 | `HttpService` tiene typo `httpClienete` y métodos sin tipar | Eliminar tras migración |

## 3. Rendimiento / Bundle (Prioridad: MEDIA)

| # | Problema | Mejora |
|---|----------|--------|
| 3.1 | Bootstrap JS + ngx-bootstrap + Angular Material se solapan | Evaluar eliminar Bootstrap JS |
| 3.2 | Tailwind CSS v4 instalado pero se usa SCSS con tokens | Unificar enfoque de estilos |
| 3.3 | `ChangeDetectionStrategy.OnPush` solo en IndexComponent | Aplicar OnPush a todos los componentes |
| 3.4 | No hay `trackBy` en tablas `mat-table` | Agregar trackBy para evitar re-render |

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