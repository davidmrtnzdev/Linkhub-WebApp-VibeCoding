# 🔧 API CRUD - Operaciones de Datos

## Visión General

Este documento describe las operaciones CRUD (Create, Read, Update, Delete) para gestionar enlaces y categorías en LinkHub.

## Servicio de Enlaces (LinkService)

### Estructura del Servicio

```javascript
const LinkService = {
    // Estado interno
    _links: [],
    _categories: [],
    
    // Métodos CRUD
    // ... (ver detalles abajo)
};
```

---

## 📗 CREATE - Crear

### Crear Enlace

```javascript
/**
 * Crea un nuevo enlace en el directorio
 * @param {Object} linkData - Datos del enlace
 * @returns {Object} - Enlace creado con ID generado
 */
function createLink(linkData) {
    // Validar datos requeridos
    if (!linkData.url || !linkData.title || !linkData.categoryId) {
        throw new Error('Campos requeridos: url, title, categoryId');
    }
    
    // Validar URL
    if (!isValidUrl(linkData.url)) {
        throw new Error('URL inválida');
    }
    
    // Verificar que la categoría existe
    if (!categoryExists(linkData.categoryId)) {
        throw new Error('Categoría no encontrada');
    }
    
    // Crear nuevo enlace
    const newLink = {
        id: generateId('link'),
        url: sanitizeUrl(linkData.url),
        title: linkData.title.trim(),
        description: linkData.description || '',
        categoryId: linkData.categoryId,
        tags: linkData.tags || [],
        favicon: linkData.favicon || null,
        thumbnail: linkData.thumbnail || null,
        clicks: 0,
        isFeatured: false,
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    // Agregar al array
    links.push(newLink);
    
    // Persistir cambios
    saveToStorage();
    
    // Notificar cambio
    EventBus.publish('link:created', newLink);
    
    return newLink;
}
```

### Crear Categoría

```javascript
/**
 * Crea una nueva categoría
 * @param {Object} categoryData - Datos de la categoría
 * @returns {Object} - Categoría creada
 */
function createCategory(categoryData) {
    // Validar datos requeridos
    if (!categoryData.name) {
        throw new Error('El nombre es requerido');
    }
    
    // Generar slug si no se proporciona
    const slug = categoryData.slug || generateSlug(categoryData.name);
    
    // Verificar slug único
    if (slugExists(slug)) {
        throw new Error('El slug ya existe');
    }
    
    const newCategory = {
        id: generateId('cat'),
        name: categoryData.name.trim(),
        slug: slug,
        description: categoryData.description || '',
        icon: categoryData.icon || 'fa-folder',
        color: categoryData.color || '#6c757d',
        parentId: categoryData.parentId || null,
        order: categoryData.order || getNextOrder(),
        isActive: true,
        createdAt: new Date().toISOString()
    };
    
    categories.push(newCategory);
    saveToStorage();
    EventBus.publish('category:created', newCategory);
    
    return newCategory;
}
```

---

## 📘 READ - Leer

### Obtener Todos los Enlaces

```javascript
/**
 * Obtiene todos los enlaces activos
 * @param {Object} options - Opciones de filtrado
 * @returns {Array} - Lista de enlaces
 */
function getAllLinks(options = {}) {
    let result = [...links];
    
    // Filtrar solo activos por defecto
    if (options.activeOnly !== false) {
        result = result.filter(link => link.isActive);
    }
    
    // Filtrar por categoría
    if (options.categoryId) {
        result = result.filter(link => link.categoryId === options.categoryId);
    }
    
    // Filtrar por búsqueda
    if (options.search) {
        const searchLower = options.search.toLowerCase();
        result = result.filter(link => 
            link.title.toLowerCase().includes(searchLower) ||
            link.description.toLowerCase().includes(searchLower) ||
            link.tags.some(tag => tag.toLowerCase().includes(searchLower))
        );
    }
    
    // Ordenar
    if (options.sortBy) {
        result = sortLinks(result, options.sortBy, options.sortOrder);
    }
    
    // Paginación
    if (options.limit) {
        const start = options.offset || 0;
        result = result.slice(start, start + options.limit);
    }
    
    return result;
}
```

### Obtener Enlace por ID

```javascript
/**
 * Obtiene un enlace específico por su ID
 * @param {string} id - ID del enlace
 * @returns {Object|null} - Enlace encontrado o null
 */
function getLinkById(id) {
    return links.find(link => link.id === id) || null;
}
```

### Obtener Enlaces por Categoría

```javascript
/**
 * Obtiene todos los enlaces de una categoría
 * @param {string} categoryId - ID de la categoría
 * @returns {Array} - Enlaces de la categoría
 */
function getLinksByCategory(categoryId) {
    return links.filter(link => 
        link.categoryId === categoryId && link.isActive
    );
}
```

### Obtener Todas las Categorías

```javascript
/**
 * Obtiene todas las categorías
 * @param {boolean} includeEmpty - Incluir categorías sin enlaces
 * @returns {Array} - Lista de categorías con conteo
 */
function getAllCategories(includeEmpty = true) {
    let result = categories.filter(cat => cat.isActive);
    
    // Agregar conteo de enlaces
    result = result.map(cat => ({
        ...cat,
        linkCount: links.filter(l => l.categoryId === cat.id && l.isActive).length
    }));
    
    // Filtrar vacías si se requiere
    if (!includeEmpty) {
        result = result.filter(cat => cat.linkCount > 0);
    }
    
    // Ordenar por orden definido
    return result.sort((a, b) => a.order - b.order);
}
```

### Obtener Enlaces Destacados

```javascript
/**
 * Obtiene los enlaces marcados como destacados
 * @param {number} limit - Cantidad máxima
 * @returns {Array} - Enlaces destacados
 */
function getFeaturedLinks(limit = 10) {
    return links
        .filter(link => link.isFeatured && link.isActive)
        .sort((a, b) => b.clicks - a.clicks)
        .slice(0, limit);
}
```

### Buscar Enlaces

```javascript
/**
 * Búsqueda avanzada de enlaces
 * @param {string} query - Término de búsqueda
 * @returns {Array} - Resultados ordenados por relevancia
 */
function searchLinks(query) {
    if (!query || query.length < 2) return [];
    
    const queryLower = query.toLowerCase();
    
    return links
        .filter(link => link.isActive)
        .map(link => {
            let score = 0;
            
            // Coincidencia en título (mayor peso)
            if (link.title.toLowerCase().includes(queryLower)) {
                score += 10;
            }
            
            // Coincidencia en descripción
            if (link.description.toLowerCase().includes(queryLower)) {
                score += 5;
            }
            
            // Coincidencia en tags
            if (link.tags.some(tag => tag.toLowerCase().includes(queryLower))) {
                score += 3;
            }
            
            // Coincidencia en URL
            if (link.url.toLowerCase().includes(queryLower)) {
                score += 2;
            }
            
            return { ...link, _score: score };
        })
        .filter(link => link._score > 0)
        .sort((a, b) => b._score - a._score);
}
```

---

## 📙 UPDATE - Actualizar

### Actualizar Enlace

```javascript
/**
 * Actualiza un enlace existente
 * @param {string} id - ID del enlace
 * @param {Object} updates - Campos a actualizar
 * @returns {Object} - Enlace actualizado
 */
function updateLink(id, updates) {
    const index = links.findIndex(link => link.id === id);
    
    if (index === -1) {
        throw new Error('Enlace no encontrado');
    }
    
    // Campos que no se pueden modificar
    const protectedFields = ['id', 'createdAt'];
    protectedFields.forEach(field => delete updates[field]);
    
    // Validar URL si se actualiza
    if (updates.url && !isValidUrl(updates.url)) {
        throw new Error('URL inválida');
    }
    
    // Validar categoría si se actualiza
    if (updates.categoryId && !categoryExists(updates.categoryId)) {
        throw new Error('Categoría no encontrada');
    }
    
    // Aplicar actualizaciones
    links[index] = {
        ...links[index],
        ...updates,
        updatedAt: new Date().toISOString()
    };
    
    saveToStorage();
    EventBus.publish('link:updated', links[index]);
    
    return links[index];
}
```

### Incrementar Clics

```javascript
/**
 * Incrementa el contador de clics de un enlace
 * @param {string} id - ID del enlace
 * @returns {number} - Nuevo total de clics
 */
function incrementClicks(id) {
    const link = links.find(l => l.id === id);
    
    if (link) {
        link.clicks += 1;
        link.updatedAt = new Date().toISOString();
        saveToStorage();
        return link.clicks;
    }
    
    return 0;
}
```

### Actualizar Categoría

```javascript
/**
 * Actualiza una categoría existente
 * @param {string} id - ID de la categoría
 * @param {Object} updates - Campos a actualizar
 * @returns {Object} - Categoría actualizada
 */
function updateCategory(id, updates) {
    const index = categories.findIndex(cat => cat.id === id);
    
    if (index === -1) {
        throw new Error('Categoría no encontrada');
    }
    
    // Validar slug único si se actualiza
    if (updates.slug && updates.slug !== categories[index].slug) {
        if (slugExists(updates.slug)) {
            throw new Error('El slug ya existe');
        }
    }
    
    categories[index] = {
        ...categories[index],
        ...updates
    };
    
    saveToStorage();
    EventBus.publish('category:updated', categories[index]);
    
    return categories[index];
}
```

---

## 📕 DELETE - Eliminar

### Eliminar Enlace

```javascript
/**
 * Elimina un enlace (soft delete)
 * @param {string} id - ID del enlace
 * @param {boolean} hardDelete - Eliminar permanentemente
 * @returns {boolean} - Éxito de la operación
 */
function deleteLink(id, hardDelete = false) {
    const index = links.findIndex(link => link.id === id);
    
    if (index === -1) {
        throw new Error('Enlace no encontrado');
    }
    
    if (hardDelete) {
        // Eliminación permanente
        const deleted = links.splice(index, 1)[0];
        EventBus.publish('link:deleted', deleted);
    } else {
        // Soft delete - marcar como inactivo
        links[index].isActive = false;
        links[index].updatedAt = new Date().toISOString();
        EventBus.publish('link:deactivated', links[index]);
    }
    
    saveToStorage();
    return true;
}
```

### Eliminar Categoría

```javascript
/**
 * Elimina una categoría
 * @param {string} id - ID de la categoría
 * @param {string} moveLinksTo - ID de categoría destino para enlaces
 * @returns {boolean} - Éxito de la operación
 */
function deleteCategory(id, moveLinksTo = null) {
    const index = categories.findIndex(cat => cat.id === id);
    
    if (index === -1) {
        throw new Error('Categoría no encontrada');
    }
    
    // Verificar enlaces asociados
    const associatedLinks = links.filter(l => l.categoryId === id);
    
    if (associatedLinks.length > 0) {
        if (moveLinksTo) {
            // Mover enlaces a otra categoría
            associatedLinks.forEach(link => {
                link.categoryId = moveLinksTo;
                link.updatedAt = new Date().toISOString();
            });
        } else {
            throw new Error(
                `La categoría tiene ${associatedLinks.length} enlaces. ` +
                'Proporciona una categoría destino o elimina los enlaces primero.'
            );
        }
    }
    
    // Manejar subcategorías
    const subcategories = categories.filter(c => c.parentId === id);
    subcategories.forEach(sub => {
        sub.parentId = categories[index].parentId; // Mover al padre
    });
    
    // Eliminar categoría
    const deleted = categories.splice(index, 1)[0];
    
    saveToStorage();
    EventBus.publish('category:deleted', deleted);
    
    return true;
}
```

---

## 🔄 Funciones Auxiliares

```javascript
// Validar URL
function isValidUrl(url) {
    try {
        const parsed = new URL(url);
        return ['http:', 'https:'].includes(parsed.protocol);
    } catch {
        return false;
    }
}

// Sanitizar URL
function sanitizeUrl(url) {
    const parsed = new URL(url);
    return parsed.href;
}

// Generar slug
function generateSlug(text) {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
}

// Verificar si categoría existe
function categoryExists(id) {
    return categories.some(cat => cat.id === id);
}

// Verificar si slug existe
function slugExists(slug) {
    return categories.some(cat => cat.slug === slug);
}

// Obtener siguiente orden
function getNextOrder() {
    if (categories.length === 0) return 1;
    return Math.max(...categories.map(c => c.order)) + 1;
}

// Guardar en storage
function saveToStorage() {
    const data = {
        metadata: {
            version: '1.0.0',
            lastUpdated: new Date().toISOString(),
            totalLinks: links.length,
            totalCategories: categories.length
        },
        categories,
        links
    };
    localStorage.setItem('linkhub_data', JSON.stringify(data));
}

// Ordenar enlaces
function sortLinks(links, sortBy, order = 'asc') {
    const sorted = [...links].sort((a, b) => {
        if (sortBy === 'title') {
            return a.title.localeCompare(b.title);
        }
        if (sortBy === 'clicks') {
            return b.clicks - a.clicks;
        }
        if (sortBy === 'createdAt') {
            return new Date(b.createdAt) - new Date(a.createdAt);
        }
        return 0;
    });
    
    return order === 'desc' ? sorted.reverse() : sorted;
}
```

---

## 📊 Resumen de Operaciones

| Operación | Función | Descripción |
|-----------|---------|-------------|
| **CREATE** | `createLink()` | Crear nuevo enlace |
| **CREATE** | `createCategory()` | Crear nueva categoría |
| **READ** | `getAllLinks()` | Obtener todos los enlaces |
| **READ** | `getLinkById()` | Obtener enlace por ID |
| **READ** | `getLinksByCategory()` | Obtener enlaces por categoría |
| **READ** | `getAllCategories()` | Obtener todas las categorías |
| **READ** | `getFeaturedLinks()` | Obtener enlaces destacados |
| **READ** | `searchLinks()` | Buscar enlaces |
| **UPDATE** | `updateLink()` | Actualizar enlace |
| **UPDATE** | `updateCategory()` | Actualizar categoría |
| **UPDATE** | `incrementClicks()` | Incrementar contador de clics |
| **DELETE** | `deleteLink()` | Eliminar enlace |
| **DELETE** | `deleteCategory()` | Eliminar categoría |
