# 🎨 Guía de Interfaz de Usuario

## Descripción General

Esta guía documenta los componentes de interfaz, estructura de páginas y patrones de diseño para LinkHub.

## Estructura de Páginas

### Layout Principal

```
┌─────────────────────────────────────────────────────────────┐
│                         HEADER                               │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Logo    [Búsqueda...        🔍]    [+ Añadir Enlace]   ││
│  └─────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────┐  ┌──────────────────────────────────────────┐│
│  │          │  │                                          ││
│  │ SIDEBAR  │  │              CONTENIDO                   ││
│  │          │  │                                          ││
│  │ Categorías│  │  ┌────────┐ ┌────────┐ ┌────────┐      ││
│  │          │  │  │ Link 1 │ │ Link 2 │ │ Link 3 │      ││
│  │ • Todas  │  │  └────────┘ └────────┘ └────────┘      ││
│  │ • Dev    │  │                                          ││
│  │ • Diseño │  │  ┌────────┐ ┌────────┐ ┌────────┐      ││
│  │ • Tools  │  │  │ Link 4 │ │ Link 5 │ │ Link 6 │      ││
│  │ • ...    │  │  └────────┘ └────────┘ └────────┘      ││
│  │          │  │                                          ││
│  └──────────┘  └──────────────────────────────────────────┘│
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                         FOOTER                               │
└─────────────────────────────────────────────────────────────┘
```

## Componentes de UI

### 1. Header

```html
<header class="header">
    <div class="header-container">
        <!-- Logo -->
        <a href="/" class="logo">
            <i class="fas fa-link"></i>
            <span>LinkHub</span>
        </a>
        
        <!-- Barra de búsqueda -->
        <div class="search-box">
            <i class="fas fa-search"></i>
            <input type="text" 
                   id="searchInput" 
                   placeholder="Buscar enlaces..."
                   autocomplete="off">
            <button class="clear-search" id="clearSearch">
                <i class="fas fa-times"></i>
            </button>
        </div>
        
        <!-- Acciones -->
        <div class="header-actions">
            <button class="btn btn-primary" id="addLinkBtn">
                <i class="fas fa-plus"></i>
                <span>Añadir Enlace</span>
            </button>
        </div>
    </div>
</header>
```

```css
.header {
    background: #ffffff;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    padding: 1rem 2rem;
    position: sticky;
    top: 0;
    z-index: 100;
}

.header-container {
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    gap: 2rem;
}

.logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.5rem;
    font-weight: 700;
    color: #3498db;
    text-decoration: none;
}

.search-box {
    flex: 1;
    max-width: 500px;
    position: relative;
}

.search-box input {
    width: 100%;
    padding: 0.75rem 1rem 0.75rem 2.5rem;
    border: 2px solid #e0e0e0;
    border-radius: 25px;
    font-size: 1rem;
    transition: border-color 0.3s;
}

.search-box input:focus {
    outline: none;
    border-color: #3498db;
}

.search-box i {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: #999;
}
```

### 2. Sidebar de Categorías

```html
<aside class="sidebar">
    <div class="sidebar-header">
        <h3>Categorías</h3>
    </div>
    
    <ul class="category-list" id="categoryList">
        <!-- Opción "Todas" -->
        <li class="category-item active" data-category="all">
            <i class="fas fa-globe"></i>
            <span class="category-name">Todas</span>
            <span class="category-count">24</span>
        </li>
        
        <!-- Categorías dinámicas -->
        <li class="category-item" data-category="cat-001">
            <i class="fas fa-code" style="color: #3498db"></i>
            <span class="category-name">Desarrollo Web</span>
            <span class="category-count">4</span>
        </li>
        <!-- Más categorías... -->
    </ul>
</aside>
```

```css
.sidebar {
    width: 280px;
    background: #f8f9fa;
    border-right: 1px solid #e0e0e0;
    height: calc(100vh - 70px);
    position: sticky;
    top: 70px;
    overflow-y: auto;
}

.sidebar-header {
    padding: 1.5rem;
    border-bottom: 1px solid #e0e0e0;
}

.sidebar-header h3 {
    margin: 0;
    font-size: 1.1rem;
    color: #333;
}

.category-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.category-item {
    display: flex;
    align-items: center;
    padding: 0.875rem 1.5rem;
    cursor: pointer;
    transition: background 0.2s;
    gap: 0.75rem;
}

.category-item:hover {
    background: #e9ecef;
}

.category-item.active {
    background: #e3f2fd;
    border-left: 3px solid #3498db;
}

.category-item i {
    width: 20px;
    text-align: center;
}

.category-name {
    flex: 1;
    font-size: 0.95rem;
}

.category-count {
    background: #e0e0e0;
    padding: 2px 8px;
    border-radius: 12px;
    font-size: 0.8rem;
    color: #666;
}

.category-item.active .category-count {
    background: #3498db;
    color: white;
}
```

### 3. Card de Enlace

```html
<article class="link-card" data-id="link-001">
    <!-- Indicador de destacado -->
    <div class="featured-badge" title="Destacado">
        <i class="fas fa-star"></i>
    </div>
    
    <!-- Contenido principal -->
    <div class="link-content">
        <!-- Favicon y título -->
        <div class="link-header">
            <img src="https://example.com/favicon.ico" 
                 alt="" 
                 class="link-favicon"
                 onerror="this.src='assets/default-favicon.png'">
            <h3 class="link-title">MDN Web Docs</h3>
        </div>
        
        <!-- Descripción -->
        <p class="link-description">
            Documentación completa para desarrolladores web...
        </p>
        
        <!-- Tags -->
        <div class="link-tags">
            <span class="tag">javascript</span>
            <span class="tag">html</span>
            <span class="tag">css</span>
        </div>
    </div>
    
    <!-- Footer con categoría y acciones -->
    <div class="link-footer">
        <span class="link-category" style="--cat-color: #3498db">
            <i class="fas fa-code"></i>
            Desarrollo Web
        </span>
        
        <div class="link-stats">
            <span class="clicks" title="Visitas">
                <i class="fas fa-eye"></i> 245
            </span>
        </div>
    </div>
    
    <!-- Overlay de acciones -->
    <div class="link-actions">
        <a href="https://developer.mozilla.org" 
           target="_blank" 
           rel="noopener noreferrer"
           class="btn-action btn-visit"
           title="Visitar enlace">
            <i class="fas fa-external-link-alt"></i>
        </a>
        <button class="btn-action btn-edit" title="Editar">
            <i class="fas fa-edit"></i>
        </button>
        <button class="btn-action btn-delete" title="Eliminar">
            <i class="fas fa-trash"></i>
        </button>
    </div>
</article>
```

```css
.link-card {
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    position: relative;
    transition: transform 0.2s, box-shadow 0.2s;
    display: flex;
    flex-direction: column;
}

.link-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.featured-badge {
    position: absolute;
    top: 10px;
    right: 10px;
    color: #f39c12;
    font-size: 1rem;
}

.link-content {
    padding: 1.25rem;
    flex: 1;
}

.link-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.75rem;
}

.link-favicon {
    width: 24px;
    height: 24px;
    border-radius: 4px;
}

.link-title {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 600;
    color: #333;
    line-height: 1.3;
}

.link-description {
    color: #666;
    font-size: 0.9rem;
    line-height: 1.5;
    margin: 0 0 1rem 0;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.link-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.tag {
    background: #f0f0f0;
    padding: 3px 10px;
    border-radius: 15px;
    font-size: 0.75rem;
    color: #666;
}

.link-footer {
    padding: 0.875rem 1.25rem;
    background: #f8f9fa;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #eee;
}

.link-category {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.85rem;
    color: var(--cat-color);
}

.link-stats {
    color: #999;
    font-size: 0.85rem;
}

/* Overlay de acciones */
.link-actions {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    opacity: 0;
    transition: opacity 0.2s;
}

.link-card:hover .link-actions {
    opacity: 1;
}

.btn-action {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    transition: transform 0.2s;
}

.btn-action:hover {
    transform: scale(1.1);
}

.btn-visit {
    background: #3498db;
    color: white;
}

.btn-edit {
    background: #f39c12;
    color: white;
}

.btn-delete {
    background: #e74c3c;
    color: white;
}
```

### 4. Grid de Enlaces

```html
<main class="main-content">
    <!-- Barra de información -->
    <div class="content-header">
        <h2 class="section-title">
            <span id="currentCategory">Todos los enlaces</span>
            <span class="link-count">(24 enlaces)</span>
        </h2>
        
        <div class="view-options">
            <select id="sortSelect" class="sort-select">
                <option value="recent">Más recientes</option>
                <option value="popular">Más populares</option>
                <option value="alpha">Alfabético</option>
            </select>
            
            <div class="view-toggle">
                <button class="view-btn active" data-view="grid">
                    <i class="fas fa-th"></i>
                </button>
                <button class="view-btn" data-view="list">
                    <i class="fas fa-list"></i>
                </button>
            </div>
        </div>
    </div>
    
    <!-- Grid de enlaces -->
    <div class="links-grid" id="linksContainer">
        <!-- Cards de enlaces generadas dinámicamente -->
    </div>
    
    <!-- Estado vacío -->
    <div class="empty-state" id="emptyState" style="display: none;">
        <i class="fas fa-inbox"></i>
        <h3>No hay enlaces</h3>
        <p>No se encontraron enlaces en esta categoría.</p>
        <button class="btn btn-primary" id="addFirstLink">
            <i class="fas fa-plus"></i> Añadir primer enlace
        </button>
    </div>
</main>
```

```css
.main-content {
    flex: 1;
    padding: 2rem;
    max-width: 1200px;
}

.content-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
}

.section-title {
    margin: 0;
    font-size: 1.5rem;
    color: #333;
}

.link-count {
    font-weight: normal;
    color: #999;
    font-size: 1rem;
}

.view-options {
    display: flex;
    gap: 1rem;
    align-items: center;
}

.sort-select {
    padding: 0.5rem 1rem;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 0.9rem;
}

.view-toggle {
    display: flex;
    border: 1px solid #ddd;
    border-radius: 6px;
    overflow: hidden;
}

.view-btn {
    padding: 0.5rem 0.75rem;
    border: none;
    background: white;
    cursor: pointer;
}

.view-btn.active {
    background: #3498db;
    color: white;
}

/* Grid de enlaces */
.links-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
}

/* Vista lista */
.links-grid.list-view {
    grid-template-columns: 1fr;
}

.links-grid.list-view .link-card {
    flex-direction: row;
}

/* Estado vacío */
.empty-state {
    text-align: center;
    padding: 4rem 2rem;
    color: #999;
}

.empty-state i {
    font-size: 4rem;
    margin-bottom: 1rem;
}

.empty-state h3 {
    color: #666;
    margin-bottom: 0.5rem;
}
```

### 5. Modal de Formulario

```html
<div class="modal-overlay" id="linkModal">
    <div class="modal">
        <div class="modal-header">
            <h2 id="modalTitle">Añadir Nuevo Enlace</h2>
            <button class="modal-close" id="closeModal">
                <i class="fas fa-times"></i>
            </button>
        </div>
        
        <form id="linkForm" class="modal-body">
            <!-- URL -->
            <div class="form-group">
                <label for="linkUrl">URL *</label>
                <input type="url" 
                       id="linkUrl" 
                       name="url" 
                       required
                       placeholder="https://ejemplo.com">
                <span class="form-hint">Incluye http:// o https://</span>
            </div>
            
            <!-- Título -->
            <div class="form-group">
                <label for="linkTitle">Título *</label>
                <input type="text" 
                       id="linkTitle" 
                       name="title" 
                       required
                       maxlength="100"
                       placeholder="Nombre del sitio">
            </div>
            
            <!-- Descripción -->
            <div class="form-group">
                <label for="linkDescription">Descripción</label>
                <textarea id="linkDescription" 
                          name="description" 
                          rows="3"
                          maxlength="500"
                          placeholder="Breve descripción del enlace..."></textarea>
                <span class="char-count">0/500</span>
            </div>
            
            <!-- Categoría -->
            <div class="form-group">
                <label for="linkCategory">Categoría *</label>
                <select id="linkCategory" name="categoryId" required>
                    <option value="">Selecciona una categoría</option>
                    <!-- Opciones dinámicas -->
                </select>
            </div>
            
            <!-- Tags -->
            <div class="form-group">
                <label for="linkTags">Etiquetas</label>
                <input type="text" 
                       id="linkTags" 
                       name="tags"
                       placeholder="javascript, tutorial, gratis">
                <span class="form-hint">Separadas por comas</span>
            </div>
        </form>
        
        <div class="modal-footer">
            <button type="button" class="btn btn-secondary" id="cancelBtn">
                Cancelar
            </button>
            <button type="submit" form="linkForm" class="btn btn-primary">
                <i class="fas fa-save"></i> Guardar
            </button>
        </div>
    </div>
</div>
```

```css
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s, visibility 0.3s;
}

.modal-overlay.active {
    opacity: 1;
    visibility: visible;
}

.modal {
    background: white;
    border-radius: 12px;
    width: 100%;
    max-width: 500px;
    max-height: 90vh;
    overflow: hidden;
    transform: translateY(-20px);
    transition: transform 0.3s;
}

.modal-overlay.active .modal {
    transform: translateY(0);
}

.modal-header {
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid #eee;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.modal-header h2 {
    margin: 0;
    font-size: 1.25rem;
}

.modal-close {
    background: none;
    border: none;
    font-size: 1.25rem;
    cursor: pointer;
    color: #999;
    padding: 0.5rem;
}

.modal-close:hover {
    color: #333;
}

.modal-body {
    padding: 1.5rem;
    overflow-y: auto;
    max-height: calc(90vh - 140px);
}

.form-group {
    margin-bottom: 1.25rem;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #333;
}

.form-group input,
.form-group textarea,
.form-group select {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 1rem;
    transition: border-color 0.2s;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
    outline: none;
    border-color: #3498db;
}

.form-hint {
    display: block;
    margin-top: 0.25rem;
    font-size: 0.8rem;
    color: #999;
}

.char-count {
    display: block;
    text-align: right;
    font-size: 0.8rem;
    color: #999;
    margin-top: 0.25rem;
}

.modal-footer {
    padding: 1rem 1.5rem;
    border-top: 1px solid #eee;
    display: flex;
    justify-content: flex-end;
    gap: 0.75rem;
}
```

### 6. Botones

```css
.btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.2s, transform 0.1s;
}

.btn:active {
    transform: scale(0.98);
}

.btn-primary {
    background: #3498db;
    color: white;
}

.btn-primary:hover {
    background: #2980b9;
}

.btn-secondary {
    background: #e0e0e0;
    color: #333;
}

.btn-secondary:hover {
    background: #d0d0d0;
}

.btn-danger {
    background: #e74c3c;
    color: white;
}

.btn-danger:hover {
    background: #c0392b;
}

.btn-sm {
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
}

.btn-lg {
    padding: 1rem 2rem;
    font-size: 1.125rem;
}
```

## Responsive Design

```css
/* Tablet */
@media (max-width: 1024px) {
    .sidebar {
        width: 240px;
    }
    
    .links-grid {
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    }
}

/* Mobile */
@media (max-width: 768px) {
    .header-container {
        flex-wrap: wrap;
    }
    
    .search-box {
        order: 3;
        max-width: 100%;
        width: 100%;
        margin-top: 1rem;
    }
    
    .sidebar {
        position: fixed;
        left: -280px;
        width: 280px;
        height: 100vh;
        top: 0;
        z-index: 200;
        transition: left 0.3s;
    }
    
    .sidebar.open {
        left: 0;
    }
    
    .main-content {
        padding: 1rem;
    }
    
    .links-grid {
        grid-template-columns: 1fr;
    }
    
    .content-header {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
    }
    
    .modal {
        margin: 1rem;
        max-height: calc(100vh - 2rem);
    }
}
```

## Animaciones

```css
/* Fade in para cards */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.link-card {
    animation: fadeInUp 0.3s ease-out;
}

/* Stagger animation */
.link-card:nth-child(1) { animation-delay: 0.05s; }
.link-card:nth-child(2) { animation-delay: 0.1s; }
.link-card:nth-child(3) { animation-delay: 0.15s; }
/* ... */

/* Loading spinner */
.loading {
    display: flex;
    justify-content: center;
    padding: 2rem;
}

.spinner {
    width: 40px;
    height: 40px;
    border: 3px solid #f0f0f0;
    border-top-color: #3498db;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}
```

## Apertura de Enlaces en Nueva Pestaña

```javascript
/**
 * Maneja el clic en un enlace
 * - Abre en nueva pestaña con seguridad
 * - Incrementa contador de clics
 */
function handleLinkClick(linkId, url) {
    // Incrementar contador
    incrementClicks(linkId);
    
    // Abrir en nueva pestaña de forma segura
    const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
    
    // Fallback si el popup está bloqueado
    if (!newWindow) {
        // Crear enlace temporal
        const a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.click();
    }
}

// Event delegation para clicks en enlaces
document.getElementById('linksContainer').addEventListener('click', (e) => {
    const visitBtn = e.target.closest('.btn-visit');
    if (visitBtn) {
        e.preventDefault();
        const card = visitBtn.closest('.link-card');
        const linkId = card.dataset.id;
        const url = visitBtn.href;
        handleLinkClick(linkId, url);
    }
});
```

## Accesibilidad

```html
<!-- Atributos ARIA -->
<nav aria-label="Categorías">
    <ul role="listbox" aria-label="Lista de categorías">
        <li role="option" aria-selected="true">...</li>
    </ul>
</nav>

<!-- Skip link -->
<a href="#main-content" class="skip-link">
    Saltar al contenido principal
</a>

<!-- Focus visible -->
<style>
    :focus-visible {
        outline: 2px solid #3498db;
        outline-offset: 2px;
    }
</style>
```
