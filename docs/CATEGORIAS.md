# 🏷️ Sistema de Categorías

## Descripción General

El sistema de categorías permite organizar los enlaces de forma jerárquica y visual. Cada categoría puede tener un icono, color distintivo y opcionalmente subcategorías.

## Estructura de Categorías

### Categorías Predefinidas

El sistema incluye las siguientes categorías por defecto:

| ID | Nombre | Icono | Color | Descripción |
|----|--------|-------|-------|-------------|
| `cat-001` | Desarrollo Web | `fa-code` | `#3498db` | Recursos de programación web |
| `cat-002` | Diseño | `fa-palette` | `#9b59b6` | Herramientas de diseño gráfico |
| `cat-003` | Herramientas | `fa-tools` | `#e67e22` | Utilidades y productividad |
| `cat-004` | Educación | `fa-graduation-cap` | `#27ae60` | Cursos y tutoriales |
| `cat-005` | Noticias | `fa-newspaper` | `#e74c3c` | Portales de noticias |
| `cat-006` | Redes Sociales | `fa-share-alt` | `#1abc9c` | Plataformas sociales |
| `cat-007` | Entretenimiento | `fa-film` | `#f39c12` | Ocio y multimedia |
| `cat-008` | Negocios | `fa-briefcase` | `#34495e` | Recursos empresariales |

## Jerarquía de Categorías

### Estructura Padre-Hijo

```
📁 Desarrollo Web (cat-001)
├── 📂 Frontend (cat-001-01)
│   ├── HTML/CSS
│   ├── JavaScript
│   └── Frameworks
├── 📂 Backend (cat-001-02)
│   ├── Node.js
│   ├── Python
│   └── PHP
└── 📂 DevOps (cat-001-03)
    ├── CI/CD
    └── Cloud

📁 Diseño (cat-002)
├── 📂 UI/UX (cat-002-01)
├── 📂 Gráfico (cat-002-02)
└── 📂 Recursos (cat-002-03)
```

### Implementación de Subcategorías

```javascript
// Obtener categorías con sus hijos
function getCategoryTree() {
    const rootCategories = categories.filter(cat => !cat.parentId);
    
    return rootCategories.map(parent => ({
        ...parent,
        children: categories.filter(cat => cat.parentId === parent.id)
    }));
}

// Obtener ruta de categoría (breadcrumb)
function getCategoryPath(categoryId) {
    const path = [];
    let current = categories.find(c => c.id === categoryId);
    
    while (current) {
        path.unshift(current);
        current = categories.find(c => c.id === current.parentId);
    }
    
    return path;
}
```

## Iconos de Categorías

### Biblioteca de Iconos (FontAwesome)

```html
<!-- Incluir FontAwesome -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
```

### Iconos Disponibles por Categoría

```javascript
const categoryIcons = {
    // Desarrollo
    'fa-code': 'Programación',
    'fa-terminal': 'Terminal/CLI',
    'fa-database': 'Bases de datos',
    'fa-server': 'Servidores',
    'fa-git-alt': 'Control de versiones',
    
    // Diseño
    'fa-palette': 'Diseño general',
    'fa-paint-brush': 'Arte digital',
    'fa-vector-square': 'Vectores',
    'fa-image': 'Imágenes',
    'fa-figma': 'Figma',
    
    // Herramientas
    'fa-tools': 'Herramientas',
    'fa-cog': 'Configuración',
    'fa-wrench': 'Utilidades',
    'fa-plug': 'Extensiones',
    
    // Educación
    'fa-graduation-cap': 'Educación',
    'fa-book': 'Documentación',
    'fa-video': 'Video tutoriales',
    'fa-chalkboard-teacher': 'Cursos',
    
    // Comunicación
    'fa-newspaper': 'Noticias',
    'fa-share-alt': 'Redes sociales',
    'fa-comments': 'Foros',
    'fa-envelope': 'Email',
    
    // Entretenimiento
    'fa-film': 'Videos',
    'fa-music': 'Música',
    'fa-gamepad': 'Juegos',
    'fa-podcast': 'Podcasts',
    
    // Negocios
    'fa-briefcase': 'Negocios',
    'fa-chart-line': 'Analytics',
    'fa-shopping-cart': 'E-commerce',
    'fa-money-bill': 'Finanzas',
    
    // Otros
    'fa-folder': 'General',
    'fa-star': 'Favoritos',
    'fa-bookmark': 'Guardados',
    'fa-globe': 'Web general'
};
```

## Colores de Categorías

### Paleta de Colores Predefinida

```javascript
const categoryColors = [
    { name: 'Azul', hex: '#3498db', rgb: 'rgb(52, 152, 219)' },
    { name: 'Púrpura', hex: '#9b59b6', rgb: 'rgb(155, 89, 182)' },
    { name: 'Naranja', hex: '#e67e22', rgb: 'rgb(230, 126, 34)' },
    { name: 'Verde', hex: '#27ae60', rgb: 'rgb(39, 174, 96)' },
    { name: 'Rojo', hex: '#e74c3c', rgb: 'rgb(231, 76, 60)' },
    { name: 'Turquesa', hex: '#1abc9c', rgb: 'rgb(26, 188, 156)' },
    { name: 'Amarillo', hex: '#f39c12', rgb: 'rgb(243, 156, 18)' },
    { name: 'Gris Oscuro', hex: '#34495e', rgb: 'rgb(52, 73, 94)' },
    { name: 'Rosa', hex: '#e91e63', rgb: 'rgb(233, 30, 99)' },
    { name: 'Índigo', hex: '#3f51b5', rgb: 'rgb(63, 81, 181)' },
    { name: 'Cyan', hex: '#00bcd4', rgb: 'rgb(0, 188, 212)' },
    { name: 'Lima', hex: '#8bc34a', rgb: 'rgb(139, 195, 74)' }
];
```

### Aplicación de Colores en CSS

```css
/* Variables CSS para categorías */
:root {
    --cat-desarrollo: #3498db;
    --cat-diseno: #9b59b6;
    --cat-herramientas: #e67e22;
    --cat-educacion: #27ae60;
    --cat-noticias: #e74c3c;
    --cat-social: #1abc9c;
    --cat-entretenimiento: #f39c12;
    --cat-negocios: #34495e;
}

/* Clase dinámica por categoría */
.category-badge {
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 500;
}

/* Generado dinámicamente */
.category-badge[data-category="cat-001"] {
    background-color: rgba(52, 152, 219, 0.2);
    color: #3498db;
    border: 1px solid #3498db;
}
```

## Componente de Selector de Categorías

### HTML del Selector

```html
<div class="category-selector">
    <label for="category">Seleccionar Categoría:</label>
    <select id="category" name="categoryId" required>
        <option value="">-- Selecciona una categoría --</option>
        <!-- Opciones generadas dinámicamente -->
    </select>
</div>

<!-- Alternativa: Lista visual -->
<div class="category-grid">
    <!-- Cards de categorías -->
</div>
```

### JavaScript del Selector

```javascript
/**
 * Renderiza el selector de categorías
 * @param {string} containerId - ID del contenedor
 * @param {string} selectedId - ID de categoría seleccionada
 */
function renderCategorySelector(containerId, selectedId = null) {
    const container = document.getElementById(containerId);
    const categories = getAllCategories();
    
    // Agrupar por padre
    const grouped = groupCategoriesByParent(categories);
    
    let html = '<select id="categorySelect" class="category-select">';
    html += '<option value="">Selecciona una categoría</option>';
    
    grouped.forEach(group => {
        if (group.children.length > 0) {
            html += `<optgroup label="${group.name}">`;
            group.children.forEach(child => {
                const selected = child.id === selectedId ? 'selected' : '';
                html += `<option value="${child.id}" ${selected}>
                    ${child.name}
                </option>`;
            });
            html += '</optgroup>';
        } else {
            const selected = group.id === selectedId ? 'selected' : '';
            html += `<option value="${group.id}" ${selected}>
                ${group.name}
            </option>`;
        }
    });
    
    html += '</select>';
    container.innerHTML = html;
}
```

## Filtrado por Categorías

### Sidebar de Categorías

```html
<aside class="categories-sidebar">
    <h3>Categorías</h3>
    <ul class="category-list">
        <li class="category-item active" data-category="all">
            <i class="fas fa-globe"></i>
            <span>Todas</span>
            <span class="count">125</span>
        </li>
        <!-- Categorías dinámicas -->
    </ul>
</aside>
```

### Lógica de Filtrado

```javascript
/**
 * Filtra enlaces por categoría
 * @param {string} categoryId - ID de categoría (null para todas)
 */
function filterByCategory(categoryId) {
    // Actualizar UI del sidebar
    document.querySelectorAll('.category-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.category === (categoryId || 'all')) {
            item.classList.add('active');
        }
    });
    
    // Obtener enlaces filtrados
    const links = categoryId 
        ? getLinksByCategory(categoryId)
        : getAllLinks();
    
    // Renderizar enlaces
    renderLinks(links);
    
    // Actualizar URL (opcional)
    const url = new URL(window.location);
    if (categoryId) {
        url.searchParams.set('category', categoryId);
    } else {
        url.searchParams.delete('category');
    }
    history.pushState({}, '', url);
}

// Event listener
document.querySelector('.category-list').addEventListener('click', (e) => {
    const item = e.target.closest('.category-item');
    if (item) {
        const categoryId = item.dataset.category === 'all' 
            ? null 
            : item.dataset.category;
        filterByCategory(categoryId);
    }
});
```

## Estadísticas por Categoría

```javascript
/**
 * Obtiene estadísticas de una categoría
 * @param {string} categoryId - ID de la categoría
 * @returns {Object} - Estadísticas
 */
function getCategoryStats(categoryId) {
    const categoryLinks = links.filter(l => 
        l.categoryId === categoryId && l.isActive
    );
    
    return {
        totalLinks: categoryLinks.length,
        totalClicks: categoryLinks.reduce((sum, l) => sum + l.clicks, 0),
        avgClicks: categoryLinks.length > 0 
            ? Math.round(categoryLinks.reduce((sum, l) => sum + l.clicks, 0) / categoryLinks.length)
            : 0,
        featuredCount: categoryLinks.filter(l => l.isFeatured).length,
        recentLinks: categoryLinks
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5),
        popularLinks: categoryLinks
            .sort((a, b) => b.clicks - a.clicks)
            .slice(0, 5)
    };
}
```

## Gestión de Categorías (Admin)

### Formulario de Categoría

```html
<form id="categoryForm" class="category-form">
    <div class="form-group">
        <label for="catName">Nombre *</label>
        <input type="text" id="catName" name="name" required 
               maxlength="50" placeholder="Nombre de la categoría">
    </div>
    
    <div class="form-group">
        <label for="catSlug">Slug</label>
        <input type="text" id="catSlug" name="slug" 
               maxlength="50" placeholder="nombre-de-categoria">
        <small>Se genera automáticamente si se deja vacío</small>
    </div>
    
    <div class="form-group">
        <label for="catDescription">Descripción</label>
        <textarea id="catDescription" name="description" 
                  maxlength="200" rows="2"></textarea>
    </div>
    
    <div class="form-row">
        <div class="form-group">
            <label for="catIcon">Icono</label>
            <select id="catIcon" name="icon">
                <option value="fa-folder">📁 Carpeta</option>
                <option value="fa-code">💻 Código</option>
                <option value="fa-palette">🎨 Diseño</option>
                <!-- Más opciones -->
            </select>
        </div>
        
        <div class="form-group">
            <label for="catColor">Color</label>
            <input type="color" id="catColor" name="color" value="#6c757d">
        </div>
    </div>
    
    <div class="form-group">
        <label for="catParent">Categoría Padre</label>
        <select id="catParent" name="parentId">
            <option value="">Ninguna (categoría principal)</option>
            <!-- Categorías existentes -->
        </select>
    </div>
    
    <div class="form-actions">
        <button type="submit" class="btn btn-primary">Guardar</button>
        <button type="button" class="btn btn-secondary" onclick="resetForm()">
            Cancelar
        </button>
    </div>
</form>
```

## Migración de Categorías

```javascript
/**
 * Mueve todos los enlaces de una categoría a otra
 * @param {string} fromId - Categoría origen
 * @param {string} toId - Categoría destino
 */
function migrateCategory(fromId, toId) {
    const linksToMove = links.filter(l => l.categoryId === fromId);
    
    linksToMove.forEach(link => {
        link.categoryId = toId;
        link.updatedAt = new Date().toISOString();
    });
    
    saveToStorage();
    
    return {
        moved: linksToMove.length,
        from: fromId,
        to: toId
    };
}
```
