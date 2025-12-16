# 📊 Modelo de Datos

## Estructura General del JSON

El archivo `links.json` contiene toda la información del directorio de enlaces. La estructura principal tiene dos colecciones: **categorías** y **enlaces**.

```json
{
  "metadata": {
    "version": "1.0.0",
    "lastUpdated": "2025-01-15T10:30:00Z",
    "totalLinks": 25,
    "totalCategories": 8
  },
  "categories": [...],
  "links": [...]
}
```

## Esquema de Categoría

```json
{
  "id": "string",
  "name": "string",
  "slug": "string",
  "description": "string",
  "icon": "string",
  "color": "string",
  "parentId": "string | null",
  "order": "number",
  "isActive": "boolean",
  "createdAt": "string (ISO 8601)"
}
```

### Campos de Categoría

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `id` | string | ✅ | Identificador único (UUID) |
| `name` | string | ✅ | Nombre visible de la categoría |
| `slug` | string | ✅ | URL-friendly identifier |
| `description` | string | ❌ | Descripción breve |
| `icon` | string | ❌ | Clase de icono (FontAwesome) |
| `color` | string | ❌ | Color hexadecimal (#RRGGBB) |
| `parentId` | string/null | ❌ | ID de categoría padre (subcategorías) |
| `order` | number | ❌ | Orden de visualización |
| `isActive` | boolean | ✅ | Si está visible en el directorio |
| `createdAt` | string | ✅ | Fecha de creación ISO 8601 |

### Ejemplo de Categoría

```json
{
  "id": "cat-001",
  "name": "Desarrollo Web",
  "slug": "desarrollo-web",
  "description": "Recursos para desarrolladores web",
  "icon": "fa-code",
  "color": "#3498db",
  "parentId": null,
  "order": 1,
  "isActive": true,
  "createdAt": "2025-01-01T00:00:00Z"
}
```

## Esquema de Enlace

```json
{
  "id": "string",
  "url": "string",
  "title": "string",
  "description": "string",
  "categoryId": "string",
  "tags": ["string"],
  "favicon": "string",
  "thumbnail": "string",
  "clicks": "number",
  "isFeatured": "boolean",
  "isActive": "boolean",
  "createdAt": "string (ISO 8601)",
  "updatedAt": "string (ISO 8601)"
}
```

### Campos de Enlace

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `id` | string | ✅ | Identificador único (UUID) |
| `url` | string | ✅ | URL completa del enlace |
| `title` | string | ✅ | Título descriptivo |
| `description` | string | ❌ | Descripción del recurso |
| `categoryId` | string | ✅ | ID de la categoría asociada |
| `tags` | array | ❌ | Etiquetas para búsqueda |
| `favicon` | string | ❌ | URL del favicon |
| `thumbnail` | string | ❌ | URL de imagen preview |
| `clicks` | number | ✅ | Contador de clics |
| `isFeatured` | boolean | ❌ | Si es enlace destacado |
| `isActive` | boolean | ✅ | Si está visible |
| `createdAt` | string | ✅ | Fecha de creación |
| `updatedAt` | string | ✅ | Última modificación |

### Ejemplo de Enlace

```json
{
  "id": "link-001",
  "url": "https://developer.mozilla.org",
  "title": "MDN Web Docs",
  "description": "Documentación completa para desarrolladores web",
  "categoryId": "cat-001",
  "tags": ["documentación", "javascript", "html", "css"],
  "favicon": "https://developer.mozilla.org/favicon.ico",
  "thumbnail": null,
  "clicks": 150,
  "isFeatured": true,
  "isActive": true,
  "createdAt": "2025-01-01T10:00:00Z",
  "updatedAt": "2025-01-10T15:30:00Z"
}
```

## Relaciones

```
┌─────────────────┐         ┌─────────────────┐
│    Category     │         │      Link       │
├─────────────────┤         ├─────────────────┤
│ id (PK)         │◄────────│ categoryId (FK) │
│ name            │    1:N  │ id (PK)         │
│ parentId (FK)───┼────┐    │ url             │
│ ...             │    │    │ title           │
└─────────────────┘    │    │ ...             │
        ▲              │    └─────────────────┘
        │              │
        └──────────────┘
        (self-reference para subcategorías)
```

## Validaciones

### URL
```javascript
const urlPattern = /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/;
```

### Campos Requeridos
```javascript
const requiredLinkFields = ['url', 'title', 'categoryId'];
const requiredCategoryFields = ['name', 'slug'];
```

### Longitudes Máximas
| Campo | Máximo |
|-------|--------|
| title | 100 caracteres |
| description | 500 caracteres |
| url | 2048 caracteres |
| slug | 50 caracteres |
| tags (cada uno) | 30 caracteres |

## Índices Sugeridos

Para optimizar búsquedas en memoria:

```javascript
// Índice por categoría
const linksByCategory = {};
links.forEach(link => {
  if (!linksByCategory[link.categoryId]) {
    linksByCategory[link.categoryId] = [];
  }
  linksByCategory[link.categoryId].push(link);
});

// Índice por ID
const linksById = {};
links.forEach(link => {
  linksById[link.id] = link;
});
```

## Generación de IDs

```javascript
function generateId(prefix = 'id') {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefix}-${timestamp}-${random}`;
}

// Ejemplos:
// generateId('link') => "link-m5x7k2p-a3b9c1"
// generateId('cat')  => "cat-m5x7k2q-d4e5f6"
```

## Migración de Datos

### Exportar
```javascript
function exportData() {
  const data = {
    metadata: {
      version: "1.0.0",
      exportedAt: new Date().toISOString(),
      totalLinks: links.length,
      totalCategories: categories.length
    },
    categories: categories,
    links: links
  };
  return JSON.stringify(data, null, 2);
}
```

### Importar
```javascript
function importData(jsonString) {
  try {
    const data = JSON.parse(jsonString);
    // Validar estructura
    if (!data.categories || !data.links) {
      throw new Error('Estructura inválida');
    }
    // Validar cada registro
    data.links.forEach(validateLink);
    data.categories.forEach(validateCategory);
    return data;
  } catch (error) {
    console.error('Error importando datos:', error);
    return null;
  }
}
```
