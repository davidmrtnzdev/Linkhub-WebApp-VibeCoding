# 🏗️ Arquitectura del Sistema

## Visión General

LinkHub utiliza una arquitectura **cliente-side** (del lado del cliente) donde toda la lógica se ejecuta en el navegador del usuario. No requiere servidor backend, lo que simplifica el despliegue y mantenimiento.

## Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────────┐
│                        NAVEGADOR WEB                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐        │
│  │  index.html │    │  styles.css │    │  script.js  │        │
│  │  (Vista)    │    │  (Estilos)  │    │  (Lógica)   │        │
│  └──────┬──────┘    └─────────────┘    └──────┬──────┘        │
│         │                                      │                │
│         └──────────────────┬───────────────────┘                │
│                            │                                    │
│                            ▼                                    │
│              ┌─────────────────────────┐                       │
│              │    Capa de Servicios    │                       │
│              │    (LinkService.js)     │                       │
│              └────────────┬────────────┘                       │
│                           │                                     │
│              ┌────────────┴────────────┐                       │
│              ▼                         ▼                        │
│  ┌─────────────────────┐   ┌─────────────────────┐            │
│  │    LocalStorage     │   │    links.json       │            │
│  │  (Persistencia)     │   │  (Datos iniciales)  │            │
│  └─────────────────────┘   └─────────────────────┘            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Componentes Principales

### 1. Capa de Presentación (Vista)

**Archivo**: `index.html`

Responsabilidades:
- Estructura HTML semántica
- Formulario de registro de enlaces
- Lista de categorías
- Grid de enlaces
- Modales para edición/eliminación

```html
<!-- Estructura principal -->
<header>     <!-- Navegación y búsqueda -->
<main>
  <aside>    <!-- Panel de categorías -->
  <section>  <!-- Grid de enlaces -->
</main>
<footer>     <!-- Información adicional -->
```

### 2. Capa de Estilos

**Archivo**: `styles.css`

Responsabilidades:
- Diseño responsive (Mobile First)
- Sistema de grid para enlaces
- Estilos de componentes
- Animaciones y transiciones
- Temas de colores por categoría

### 3. Capa de Lógica

**Archivo**: `script.js`

Responsabilidades:
- Gestión del estado de la aplicación
- Operaciones CRUD
- Manejo de eventos
- Validación de formularios
- Filtrado y búsqueda

## Flujo de Datos

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Usuario    │────▶│   Evento     │────▶│   Handler    │
│  (Acción)    │     │  (click,     │     │  (función)   │
└──────────────┘     │   submit)    │     └──────┬───────┘
                     └──────────────┘            │
                                                 ▼
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Vista      │◀────│   Estado     │◀────│   Servicio   │
│  (render)    │     │  (links[])   │     │   (CRUD)     │
└──────────────┘     └──────────────┘     └──────┬───────┘
                                                 │
                                                 ▼
                                          ┌──────────────┐
                                          │ LocalStorage │
                                          │    / JSON    │
                                          └──────────────┘
```

## Patrones de Diseño Utilizados

### 1. Módulo Revelador (Revealing Module Pattern)

```javascript
const LinkService = (function() {
    // Variables privadas
    let links = [];
    
    // Métodos privados
    function saveToStorage() { /* ... */ }
    
    // API pública
    return {
        getAll: function() { return [...links]; },
        add: function(link) { /* ... */ },
        update: function(id, data) { /* ... */ },
        delete: function(id) { /* ... */ }
    };
})();
```

### 2. Observer Pattern (para actualizaciones de UI)

```javascript
const EventBus = {
    events: {},
    subscribe(event, callback) { /* ... */ },
    publish(event, data) { /* ... */ }
};
```

### 3. Factory Pattern (para crear enlaces)

```javascript
function createLink(url, title, categoryId) {
    return {
        id: generateId(),
        url,
        title,
        categoryId,
        createdAt: new Date().toISOString(),
        clicks: 0
    };
}
```

## Estrategia de Persistencia

### Carga Inicial
1. Verificar si existe data en LocalStorage
2. Si no existe, cargar desde `links.json` (MOCK)
3. Inicializar el estado de la aplicación

### Guardado
1. Cada operación CRUD actualiza el estado
2. El estado se sincroniza con LocalStorage
3. Los cambios persisten entre sesiones

```javascript
// Flujo de persistencia
function initApp() {
    const stored = localStorage.getItem('linkhub_data');
    if (stored) {
        state = JSON.parse(stored);
    } else {
        state = loadMockData();
        saveToStorage();
    }
    render();
}
```

## Consideraciones de Seguridad

1. **Sanitización de URLs**: Validar formato de URLs antes de guardar
2. **XSS Prevention**: Escapar contenido HTML al renderizar
3. **rel="noopener noreferrer"**: En enlaces externos para seguridad

```javascript
// Ejemplo de sanitización
function sanitizeUrl(url) {
    try {
        const parsed = new URL(url);
        if (!['http:', 'https:'].includes(parsed.protocol)) {
            throw new Error('Protocolo no permitido');
        }
        return parsed.href;
    } catch {
        return null;
    }
}
```

## Escalabilidad

### Actual (MVP)
- LocalStorage (5-10MB límite)
- Adecuado para ~1000-5000 enlaces

### Futuro (si se requiere)
- Migrar a IndexedDB para más capacidad
- Implementar backend con API REST
- Base de datos real (MongoDB, PostgreSQL)
