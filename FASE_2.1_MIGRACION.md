# Fase 2.1 - Migracion de HttpService a Repositories

## Contexto

El proyecto tiene dos capas de acceso a datos coexistiendo:
- **HttpService** (legacy): servicio monolitico en `src/app/services/Http.service.ts` con metodos genericos (`LeerTodo`, `Post`, `Actualizar`, `GenerarActaPDF`, etc.), sin tipado, con typos como `httpClienete`, y respuestas planas `any`.
- **ApiService + Repository pattern** (nuevo): base en `src/app/core/http/api.service.ts` con tipado generico `PaginatedResponse<T>`, repositorios especificos por dominio.

El objetivo es eliminar HttpService por completo, migrando todos sus consumidores al patron Repository.

---

## HttpService: Metodos utilizados y sus consumidores

### Metodo `LeerTodo(cantidad, pagina, busqueda, rutaEspecifica)` — 14 llamadas

| Archivo | Endpoint | Cantidad | Notas |
|---------|----------|----------|-------|
| Prestamos/form.component.ts | `Custodios/LeerTodo` | 50 | Carga lista de custodios |
| Prestamos/form.component.ts | `departamentos/LeerTodo` | 50 | Carga departamentos |
| Prestamos/form.component.ts | `Kits/LeerTodo` | 5 | Carga kits |
| Prestamos/form.component.ts | `Hardware/LeerTodo` | 5 | Carga hardware |
| Prestamos/form.component.ts | `GestionActivos/LeerTodo` | 5 | Carga prestamos activos |
| configurar-admin-dialog | `Personal/LeerTodo` | 100 | Carga lista de personal |
| reportes/index.component.ts | `Hardware/LeerTodo` | 1 | Solo obtiene total (KPI) |
| reportes/index.component.ts | `GestionActivos/LeerTodo` | 1 | Solo obtiene total (KPI) |
| reportes/index.component.ts | `Custodios/LeerTodo` | 1 | Solo obtiene total (KPI) |
| reportes/index.component.ts | `Suministros/LeerTodo` | 1 | Solo obtiene total (KPI) |
| historial/index.component.ts | `departamentos/LeerTodo` | 100 | Carga departamentos |
| custodios/form.component.ts | `Departamentos/LeerTodo` | 50 | Carga departamentos |
| Suministros/form.component.ts | `Hardware/LeerTodo` | 1000 | Carga lista completa de hardware |
| Inventario/form.component.ts | `Hardware/LeerTodo` | 10 | Carga inventario |

### Metodo `Post(objeto, rutaEspecifica)` — 6 llamadas

| Archivo | Endpoint | Payload |
|---------|----------|---------|
| Prestamos/form.component.ts | `GestionActivos/Crear` | `[{IdEquipo, IdCustodio}]` |
| custodios/form.component.ts | `Custodios/Crear` | `{nombre, cargo, cedula, id_departamento}` |
| Suministros/form.component.ts | `Suministros/Crear` | `{id_equipo, id_equipoAsignado, tipo_suministro}` |
| Personal/form.component.ts | `Personal/Crear` | `{cedula, nombre, cargo}` |
| Inventario/form.component.ts | `Hardware/Crear` | `{ubicacion, descripcion, nombre_dispositivo, marca, modelo, codigo_cne, id_equipo, estado, ram, rom, procesador, valor}` |
| Inventario/formkits.component.ts | `Kits/Crear` | `{id, INSUMO, MODELO, MARCA, Serie, ESTADO, CANTIDAD, OBSERVACION}` |

### Metodo `Actualizar(id, objeto, rutaEspecifica)` — 1 llamada

| Archivo | Endpoint | Payload |
|---------|----------|---------|
| configurar-admin-dialog | `personal/AsignarAdmin` | `{}` (body vacio, solo el id importa) |

### Metodo `GenerarActaPDF(ids, rutaEspecifica)` — 1 llamada

| Archivo | Endpoint |
|---------|----------|
| Prestamos/form.component.ts | `GestionActivos/acta` |

### Metodos especializados — 2 llamadas

| Archivo | Metodo | Endpoint |
|---------|--------|----------|
| reportes/index.component.ts | `obtenerInventarioTotal` | `Reportes/InventarioTotal` |
| reportes/index.component.ts | `obtenerPrestamosPorMes` | `Reportes/PrestamosPorMes` |

---

## Plan de Migracion

### Paso 1: Crear repositorios faltantes

Repositorios ya existentes (ya migrados):
- `InventoryRepository` — Hardware, Kits
- `CustodiansRepository` — Custodios
- `LoansRepository` — GestionActivos (prestamos)
- `StaffRepository` — Personal
- `SuppliesRepository` — Suministros
- `HistoryRepository` — HistorialPrestamos + Custodios (para filtro)

Repositorios a crear:
- **DepartamentosRepository** — `departamentos/LeerTodo`
- **ReportesRepository** — `Reportes/InventarioTotal`, `Reportes/PrestamosPorMes`

Metodo a agregar en repositorios existentes:
- **CustodiansRepository**: agregar `createCustodian()`
- **LoansRepository**: agregar `createLoan()`, `getActaPdfByIds()`
- **StaffRepository**: agregar `createStaff()`, `assignAdmin()`
- **InventoryRepository**: agregar `createHardware()`, `createKit()`
- **SuppliesRepository**: agregar `createSupply()`

### Paso 2: Migrar cada componente

| Componente | Accion |
|------------|--------|
| `Prestamos/form/form.component.ts` | Inyectar `CustodiansRepository`, `LoansRepository`, `InventoryRepository`; reemplazar `HttpService` |
| `configurar-admin-dialog.component.ts` | Inyectar `StaffRepository`; reemplazar `HttpService` |
| `reportes/index/index.component.ts` | Inyectar `ReportesRepository`, repos existentes; reemplazar `HttpService` |
| `historial/index/index.component.ts` | Inyectar `DepartamentosRepository`; reemplazar `HttpService` |
| `custodios/form/form.component.ts` | Inyectar `CustodiansRepository`, `DepartamentosRepository`; reemplazar `HttpService` |
| `Suministros/form/form.component.ts` | Inyectar `InventoryRepository`, `SuppliesRepository`; reemplazar `HttpService` |
| `Personal/form/form.component.ts` | Inyectar `StaffRepository`; reemplazar `HttpService` |
| `Inventario/form/form.component.ts` | Inyectar `InventoryRepository`; reemplazar `HttpService` |
| `Inventario/formkits/formkits.component.ts` | Inyectar `InventoryRepository`; reemplazar `HttpService` |

### Paso 3: Eliminar HttpService

Una vez verificado que ningun archivo importa `HttpService`, eliminar:
- `src/app/services/Http.service.ts`

---

## Cambios realizados y pendientes

- [x] Creados modelos TypeScript en `src/app/core/models/`
- [x] Tipados repositorios y stores existentes
- [x] Corregido acceso a propiedades indexadas en templates
- [x] Eliminada dependencia `"13": "^0.0.0"` del package.json
- [ ] Crear DepartamentosRepository
- [ ] Crear ReportesRepository
- [ ] Agregar metodos `create*()` a repositorios existentes
- [ ] Migrar Prestamos/form.component.ts
- [ ] Migrar configurar-admin-dialog.component.ts
- [ ] Migrar reportes/index.component.ts
- [ ] Migrar historial/index.component.ts
- [ ] Migrar custodios/form.component.ts
- [ ] Migrar Suministros/form.component.ts
- [ ] Migrar Personal/form.component.ts
- [ ] Migrar Inventario/form.component.ts
- [ ] Migrar Inventario/formkits.component.ts
- [ ] Eliminar HttpService