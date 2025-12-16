/**
 * LinkHub - Directorio de Enlaces
 * Lógica de la aplicación
 */

/* ========================================
   Datos Iniciales (Fallback/Seed)
   ======================================== */
const INITIAL_DATA = {
    "metadata": {
        "version": "1.0.0",
        "lastUpdated": "2025-01-15T10:30:00Z"
    },
    "categories": [
        {
            "id": "cat-001", "name": "Desarrollo Web", "slug": "desarrollo-web", "description": "Recursos y herramientas para desarrolladores web",
            "icon": "fa-code", "color": "#3498db", "parentId": null, "order": 1, "isActive": true, "createdAt": "2025-01-01T00:00:00Z"
        },
        {
            "id": "cat-002", "name": "Diseño", "slug": "diseno", "description": "Herramientas de diseño gráfico y UI/UX",
            "icon": "fa-palette", "color": "#9b59b6", "parentId": null, "order": 2, "isActive": true, "createdAt": "2025-01-01T00:00:00Z"
        },
        {
            "id": "cat-003", "name": "Herramientas", "slug": "herramientas", "description": "Utilidades y herramientas de productividad",
            "icon": "fa-tools", "color": "#e67e22", "parentId": null, "order": 3, "isActive": true, "createdAt": "2025-01-01T00:00:00Z"
        },
        {
            "id": "cat-004", "name": "Educación", "slug": "educacion", "description": "Plataformas de aprendizaje y cursos online",
            "icon": "fa-graduation-cap", "color": "#27ae60", "parentId": null, "order": 4, "isActive": true, "createdAt": "2025-01-01T00:00:00Z"
        },
        {
            "id": "cat-005", "name": "Noticias", "slug": "noticias", "description": "Portales de noticias y actualidad",
            "icon": "fa-newspaper", "color": "#e74c3c", "parentId": null, "order": 5, "isActive": true, "createdAt": "2025-01-01T00:00:00Z"
        },
        {
            "id": "cat-006", "name": "Redes Sociales", "slug": "redes-sociales", "description": "Plataformas de redes sociales",
            "icon": "fa-share-alt", "color": "#1abc9c", "parentId": null, "order": 6, "isActive": true, "createdAt": "2025-01-01T00:00:00Z"
        },
        {
            "id": "cat-007", "name": "Entretenimiento", "slug": "entretenimiento", "description": "Ocio, streaming y multimedia",
            "icon": "fa-film", "color": "#f39c12", "parentId": null, "order": 7, "isActive": true, "createdAt": "2025-01-01T00:00:00Z"
        },
        {
            "id": "cat-008", "name": "Negocios", "slug": "negocios", "description": "Recursos empresariales y finanzas",
            "icon": "fa-briefcase", "color": "#34495e", "parentId": null, "order": 8, "isActive": true, "createdAt": "2025-01-01T00:00:00Z"
        }
    ],
    "links": [
        { "id": "link-001", "url": "https://developer.mozilla.org", "title": "MDN Web Docs", "description": "Documentación completa para desarrolladores web. HTML, CSS, JavaScript y más.", "categoryId": "cat-001", "tags": ["documentación", "javascript", "html", "css"], "favicon": "https://developer.mozilla.org/favicon.ico", "clicks": 245, "isFeatured": true, "createdAt": "2025-01-01T10:00:00Z" },
        { "id": "link-002", "url": "https://github.com", "title": "GitHub", "description": "Plataforma de desarrollo colaborativo y control de versiones con Git.", "categoryId": "cat-001", "tags": ["git", "repositorios", "código"], "favicon": "https://github.com/favicon.ico", "clicks": 520, "isFeatured": true, "createdAt": "2025-01-01T10:05:00Z" },
        { "id": "link-003", "url": "https://stackoverflow.com", "title": "Stack Overflow", "description": "Comunidad de preguntas y respuestas para programadores.", "categoryId": "cat-001", "tags": ["comunidad", "preguntas", "programación"], "favicon": "https://stackoverflow.com/favicon.ico", "clicks": 380, "isFeatured": true, "createdAt": "2025-01-01T10:10:00Z" },
        { "id": "link-004", "url": "https://codepen.io", "title": "CodePen", "description": "Editor de código online para HTML, CSS y JavaScript con vista previa en vivo.", "categoryId": "cat-001", "tags": ["editor", "frontend", "demos"], "favicon": "https://codepen.io/favicon.ico", "clicks": 156, "isFeatured": false, "createdAt": "2025-01-02T08:00:00Z" },
        { "id": "link-005", "url": "https://www.figma.com", "title": "Figma", "description": "Herramienta de diseño colaborativo para interfaces y prototipos.", "categoryId": "cat-002", "tags": ["diseño", "ui", "ux", "prototipos"], "favicon": "https://www.figma.com/favicon.ico", "clicks": 312, "isFeatured": true, "createdAt": "2025-01-01T11:00:00Z" },
        { "id": "link-006", "url": "https://www.canva.com", "title": "Canva", "description": "Plataforma de diseño gráfico fácil de usar para crear contenido visual.", "categoryId": "cat-002", "tags": ["diseño", "gráficos", "plantillas"], "favicon": "https://www.canva.com/favicon.ico", "clicks": 278, "isFeatured": true, "createdAt": "2025-01-01T11:30:00Z" },
        { "id": "link-008", "url": "https://notion.so", "title": "Notion", "description": "Espacio de trabajo todo en uno para notas, documentos y gestión de proyectos.", "categoryId": "cat-003", "tags": ["productividad", "notas", "organización"], "favicon": "https://notion.so/favicon.ico", "clicks": 423, "isFeatured": true, "createdAt": "2025-01-01T12:00:00Z" },
        { "id": "link-010", "url": "https://www.google.com/drive", "title": "Google Drive", "description": "Almacenamiento en la nube y suite de productividad de Google.", "categoryId": "cat-003", "tags": ["almacenamiento", "nube", "documentos"], "favicon": "https://www.google.com/favicon.ico", "clicks": 567, "isFeatured": true, "createdAt": "2025-01-01T12:30:00Z" },
        { "id": "link-011", "url": "https://www.coursera.org", "title": "Coursera", "description": "Plataforma de cursos online de universidades y empresas líderes.", "categoryId": "cat-004", "tags": ["cursos", "certificados", "universidad"], "favicon": "https://www.coursera.org/favicon.ico", "clicks": 234, "isFeatured": true, "createdAt": "2025-01-01T13:00:00Z" },
        { "id": "link-014", "url": "https://www.bbc.com/news", "title": "BBC News", "description": "Noticias internacionales de la BBC.", "categoryId": "cat-005", "tags": ["noticias", "internacional", "actualidad"], "favicon": "https://www.bbc.com/favicon.ico", "clicks": 456, "isFeatured": true, "createdAt": "2025-01-01T14:00:00Z" },
        { "id": "link-017", "url": "https://twitter.com", "title": "X (Twitter)", "description": "Red social de microblogging y noticias en tiempo real.", "categoryId": "cat-006", "tags": ["social", "microblogging", "noticias"], "favicon": "https://twitter.com/favicon.ico", "clicks": 890, "isFeatured": true, "createdAt": "2025-01-01T15:00:00Z" },
        { "id": "link-018", "url": "https://www.linkedin.com", "title": "LinkedIn", "description": "Red profesional para networking y búsqueda de empleo.", "categoryId": "cat-006", "tags": ["profesional", "empleo", "networking"], "favicon": "https://www.linkedin.com/favicon.ico", "clicks": 567, "isFeatured": true, "createdAt": "2025-01-01T15:30:00Z" },
        { "id": "link-020", "url": "https://www.youtube.com", "title": "YouTube", "description": "Plataforma de videos más grande del mundo.", "categoryId": "cat-007", "tags": ["videos", "streaming", "música"], "favicon": "https://www.youtube.com/favicon.ico", "clicks": 1250, "isFeatured": true, "createdAt": "2025-01-01T16:00:00Z" },
        { "id": "link-021", "url": "https://www.netflix.com", "title": "Netflix", "description": "Servicio de streaming de películas y series.", "categoryId": "cat-007", "tags": ["streaming", "películas", "series"], "favicon": "https://www.netflix.com/favicon.ico", "clicks": 678, "isFeatured": true, "createdAt": "2025-01-01T16:30:00Z" }
    ]
};

/* ========================================
   Utilidades
   ======================================== */
const Utils = {
    generateId: () => 'link_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 5),

    sanitizeUrl: (url) => {
        try {
            if (!url.match(/^https?:\/\//)) {
                url = 'https://' + url;
            }
            return new URL(url).href;
        } catch (e) {
            return null;
        }
    },

    getFavicon: (url) => {
        try {
            const urlObj = new URL(url);
            return `${urlObj.origin}/favicon.ico`;
        } catch {
            return 'assets/icons/default-favicon.png'; // Fallback
        }
    },

    formatDate: (dateString) => {
        return new Date(dateString).toLocaleDateString();
    },

    escapeHtml: (str) => {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    },

    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

/* ========================================
   Servicio de Datos (LinkService)
   ======================================== */
const LinkService = (function () {
    const STORAGE_KEY = 'linkhub_data';
    let state = {
        categories: [],
        links: []
    };

    function load() {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                state.categories = parsed.categories || [];
                state.links = parsed.links || [];
            } catch (e) {
                console.error("Error loading data", e);
                initializeWithDefaults();
            }
        } else {
            initializeWithDefaults();
        }
    }

    function initializeWithDefaults() {
        state.categories = INITIAL_DATA.categories;
        state.links = INITIAL_DATA.links;
        save();
    }

    function save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    return {
        init: () => load(),

        getAllLinks: () => [...state.links],

        getCategories: () => [...state.categories],

        getCategory: (id) => state.categories.find(c => c.id === id),

        getLink: (id) => state.links.find(l => l.id === id),

        addLink: (linkData) => {
            const newLink = {
                id: Utils.generateId(),
                createdAt: new Date().toISOString(),
                clicks: 0,
                isFeatured: false,
                isActive: true,
                ...linkData,
                favicon: Utils.getFavicon(linkData.url)
            };
            state.links.unshift(newLink);
            save();
            return newLink;
        },

        updateLink: (id, updates) => {
            const index = state.links.findIndex(l => l.id === id);
            if (index !== -1) {
                state.links[index] = {
                    ...state.links[index],
                    ...updates,
                    updatedAt: new Date().toISOString(),
                    favicon: updates.url ? Utils.getFavicon(updates.url) : state.links[index].favicon
                };
                save();
                return state.links[index];
            }
            return null;
        },

        deleteLink: (id) => {
            state.links = state.links.filter(l => l.id !== id);
            save();
        },

        incrementClick: (id) => {
            const link = state.links.find(l => l.id === id);
            if (link) {
                link.clicks = (link.clicks || 0) + 1;
                save();
            }
        }
    };
})();

/* ========================================
   Controlador de UI
   ======================================== */
const UI = (function () {
    // Estado de la UI
    let uiState = {
        currentCategory: 'all',
        searchTerm: '',
        sortBy: 'recent',
        viewMode: 'grid',
        linkToDelete: null
    };

    // DOM Elements
    const elements = {
        // Layout
        sidebar: document.getElementById('sidebar'),
        sidebarOverlay: document.getElementById('sidebarOverlay'),
        mobileMenuBtn: document.getElementById('mobileMenuBtn'),
        loading: document.getElementById('loading'),

        // Lists/Containers
        categoryList: document.getElementById('categoryList'),
        linksContainer: document.getElementById('linksContainer'),
        emptyState: document.getElementById('emptyState'),

        // Header Controls
        searchInput: document.getElementById('searchInput'),
        clearSearchBtn: document.getElementById('clearSearch'),
        addLinkBtn: document.getElementById('addLinkBtn'),
        addFirstLinkBtn: document.getElementById('addFirstLink'),

        // View Controls
        sortSelect: document.getElementById('sortSelect'),
        currentCategoryTitle: document.getElementById('currentCategory'),
        linkCount: document.getElementById('linkCount'),
        viewBtns: document.querySelectorAll('.view-btn'),

        // Modals
        linkModal: document.getElementById('linkModal'),
        linkForm: document.getElementById('linkForm'),
        modalTitle: document.getElementById('modalTitle'),
        closeModalBtn: document.getElementById('closeModal'),
        cancelBtn: document.getElementById('cancelBtn'),
        categorySelect: document.getElementById('linkCategory'),

        deleteModal: document.getElementById('deleteModal'),
        closeDeleteBtn: document.getElementById('closeDeleteModal'),
        cancelDeleteBtn: document.getElementById('cancelDeleteBtn'),
        confirmDeleteBtn: document.getElementById('confirmDeleteBtn'),
        deleteLinkTitle: document.getElementById('deleteLinkTitle'),

        // Toasts
        toastContainer: document.getElementById('toastContainer')
    };

    // --- Funciones de Renderizado ---

    function renderCategories() {
        const categories = LinkService.getCategories();
        const allLinks = LinkService.getAllLinks();

        let html = `
            <li class="category-item ${uiState.currentCategory === 'all' ? 'active' : ''}" data-id="all">
                <i class="fas fa-th-large"></i>
                <span class="category-name">Todos</span>
                <span class="category-count">${allLinks.length}</span>
            </li>
        `;

        categories.sort((a, b) => a.order - b.order).forEach(cat => {
            const count = allLinks.filter(l => l.categoryId === cat.id).length;
            html += `
                <li class="category-item ${uiState.currentCategory === cat.id ? 'active' : ''}" data-id="${cat.id}">
                    <i class="fas ${cat.icon}" style="color: ${cat.color}"></i>
                    <span class="category-name">${Utils.escapeHtml(cat.name)}</span>
                    <span class="category-count">${count}</span>
                </li>
            `;

            // Populate select in modal
            // Only if not already present to avoid duplication if rerendering
        });

        elements.categoryList.innerHTML = html;

        // Update Modal Select
        const options = categories.map(c => `<option value="${c.id}">${Utils.escapeHtml(c.name)}</option>`).join('');
        elements.categorySelect.innerHTML = '<option value="">Selecciona una categoría</option>' + options;
    }

    function renderLinks() {
        let links = LinkService.getAllLinks();

        // Filter by Category
        if (uiState.currentCategory !== 'all') {
            links = links.filter(l => l.categoryId === uiState.currentCategory);
        }

        // Filter by Search
        if (uiState.searchTerm) {
            const term = uiState.searchTerm.toLowerCase();
            links = links.filter(l =>
                l.title.toLowerCase().includes(term) ||
                l.description.toLowerCase().includes(term) ||
                (l.tags && l.tags.some(t => t.toLowerCase().includes(term)))
            );
        }

        // Sort
        links.sort((a, b) => {
            switch (uiState.sortBy) {
                case 'popular': return (b.clicks || 0) - (a.clicks || 0);
                case 'alpha': return a.title.localeCompare(b.title);
                case 'recent': default: return new Date(b.createdAt) - new Date(a.createdAt);
            }
        });

        // Update Header Stats
        const catName = uiState.currentCategory === 'all' ? 'Todos los enlaces' : LinkService.getCategory(uiState.currentCategory)?.name;
        elements.currentCategoryTitle.textContent = uiState.searchTerm ? `Resultados para "${Utils.escapeHtml(uiState.searchTerm)}"` : (catName || 'Categoría');
        elements.linkCount.textContent = `(${links.length} enlaces)`;

        // Show/Hide Empty State
        if (links.length === 0) {
            elements.linksContainer.style.display = 'none';
            elements.emptyState.style.display = 'block';
        } else {
            elements.linksContainer.style.display = 'grid'; // will respect list view class
            elements.emptyState.style.display = 'none';

            elements.linksContainer.innerHTML = links.map(link => {
                const category = LinkService.getCategory(link.categoryId);
                const tagsHtml = link.tags?.map(tag => `<span class="tag">#${Utils.escapeHtml(tag.trim())}</span>`).join('') || '';
                const safeTitle = Utils.escapeHtml(link.title);
                const safeDesc = Utils.escapeHtml(link.description || 'Sin descripción');
                const safeUrl = Utils.escapeHtml(link.url);
                const safeCategoryName = Utils.escapeHtml(category?.name || 'General');

                return `
                <article class="link-card" data-id="${link.id}">
                    ${link.isFeatured ? '<div class="featured-badge"><i class="fas fa-star"></i></div>' : ''}
                    <div class="link-content">
                        <div class="link-header">
                            <img src="${link.favicon}" alt="" class="link-favicon" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iI2NjYyIgZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyczQuNDggMTAgMTAgMTAgMTAtNC40OCAxMC0xMFMxNy41MiAyIDEyIDJ6bTEgMTdoLTJ2LTJoMnYyem0yLjA3LTcuNzVsLS45LjkYMmMtLjUuNTEtLjg2IDEuMjktLjg2IDIuMzNoLTJjMC0xLjU0LjUtMi4yNSAxLjQ2LTMuMDFsMS40Mi0xLjQzYy4yMy0uMjMuMzctLjU1LjM3LS45MSAwLS44My0uNjctMS41LTEuNS0x.5S05IDYuNWgtMmMwLTUuMTggNC44Mi0yLjUgNS41LTMuMjMgMi41LS43MiAyLjUtMi41IDB6Ii8+PC9zdmc+'">
                            <h3 class="link-title" title="${safeTitle}">${safeTitle}</h3>
                        </div>
                        <p class="link-description" title="${safeDesc}">${safeDesc}</p>
                        <div class="link-tags">
                            ${tagsHtml}
                        </div>
                    </div>
                    <div class="link-footer">
                        <div class="link-category">
                            <i class="fas ${category?.icon || 'fa-link'}" style="color: ${category?.color || '#999'}"></i>
                            <span>${safeCategoryName}</span>
                        </div>
                        <div class="link-stats">
                            <i class="fas fa-eye"></i>
                            <span>${link.clicks || 0}</span>
                        </div>
                    </div>
                    <div class="link-actions">
                        <button class="btn-action btn-visit" onclick="UI.handleVisit('${link.id}', '${safeUrl}')" title="Visitar sitio">
                            <i class="fas fa-external-link-alt"></i>
                        </button>
                        <button class="btn-action btn-edit" onclick="UI.openEditModal('${link.id}')" title="Editar">
                            <i class="fas fa-pen"></i>
                        </button>
                        <button class="btn-action btn-delete" onclick="UI.openDeleteModal('${link.id}')" title="Eliminar">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </article>
                `;
            }).join('');
        }
    }

    // --- Gestión de Eventos ---

    function setupEventListeners() {
        // Sidebar Navigation
        elements.categoryList.addEventListener('click', (e) => {
            const item = e.target.closest('.category-item');
            if (item) {
                uiState.currentCategory = item.dataset.id;
                renderCategories(); // To update active state and counts
                renderLinks();

                // Close mobile sidebar if open
                elements.sidebar.classList.remove('active');
                elements.sidebarOverlay.classList.remove('active');
            }
        });

        // Search
        elements.searchInput.addEventListener('input', Utils.debounce((e) => {
            uiState.searchTerm = e.target.value.trim();
            elements.clearSearchBtn.style.display = uiState.searchTerm ? 'block' : 'none';
            renderLinks();
        }, 300));

        elements.clearSearchBtn.addEventListener('click', () => {
            elements.searchInput.value = '';
            uiState.searchTerm = '';
            elements.clearSearchBtn.style.display = 'none';
            renderLinks();
        });

        // View Toggles & Sort
        elements.sortSelect.addEventListener('change', (e) => {
            uiState.sortBy = e.target.value;
            renderLinks();
        });

        elements.viewBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const view = btn.dataset.view;
                uiState.viewMode = view;

                elements.viewBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                if (view === 'list') {
                    elements.linksContainer.classList.add('list-view');
                } else {
                    elements.linksContainer.classList.remove('list-view');
                }
            });
        });

        // Mobile Menu
        elements.mobileMenuBtn.addEventListener('click', () => {
            elements.sidebar.classList.add('open');
            elements.sidebarOverlay.classList.add('active');
        });

        elements.sidebarOverlay.addEventListener('click', () => {
            elements.sidebar.classList.remove('open');
            elements.sidebarOverlay.classList.remove('active');
        });

        // Modals
        elements.addLinkBtn.addEventListener('click', () => openModal());
        elements.addFirstLinkBtn.addEventListener('click', () => openModal());

        elements.closeModalBtn.addEventListener('click', closeModal);
        elements.cancelBtn.addEventListener('click', closeModal);
        elements.linkModal.addEventListener('click', (e) => {
            if (e.target === elements.linkModal) closeModal();
        });

        elements.closeDeleteBtn.addEventListener('click', closeDeleteModal);
        elements.cancelDeleteBtn.addEventListener('click', closeDeleteModal);
        elements.deleteModal.addEventListener('click', (e) => {
            if (e.target === elements.deleteModal) closeDeleteModal();
        });

        // Form Submit
        elements.linkForm.addEventListener('submit', handleFormSubmit);

        // Delete Confirm
        elements.confirmDeleteBtn.addEventListener('click', handleConfirmDelete);

        // Esc close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeModal();
                closeDeleteModal();
            }
        });
    }

    // --- Handlers ---

    function handleVisit(id, url) {
        LinkService.incrementClick(id);
        renderLinks(); // Refresh stats
        window.open(url, '_blank');
    }

    function openModal(linkId = null) {
        elements.linkForm.reset();
        document.querySelectorAll('.form-error').forEach(el => el.textContent = '');

        if (linkId) {
            const link = LinkService.getLink(linkId);
            if (!link) return;

            elements.modalTitle.textContent = 'Editar Enlace';
            document.getElementById('linkId').value = link.id;
            document.getElementById('linkUrl').value = link.url;
            document.getElementById('linkTitle').value = link.title;
            document.getElementById('linkDescription').value = link.description;
            document.getElementById('linkCategory').value = link.categoryId;
            document.getElementById('linkTags').value = link.tags ? link.tags.join(', ') : '';
        } else {
            elements.modalTitle.textContent = 'Añadir Nuevo Enlace';
            document.getElementById('linkId').value = '';
            // Auto-select current category if inside one
            if (uiState.currentCategory !== 'all') {
                document.getElementById('linkCategory').value = uiState.currentCategory;
            }
        }

        elements.linkModal.classList.add('active');
    }

    function closeModal() {
        elements.linkModal.classList.remove('active');
    }

    function handleFormSubmit(e) {
        e.preventDefault();

        const formData = new FormData(elements.linkForm);
        const id = formData.get('id');

        const data = {
            url: formData.get('url'),
            title: formData.get('title'),
            description: formData.get('description'),
            categoryId: formData.get('categoryId'),
            tags: formData.get('tags').split(',').map(t => t.trim()).filter(t => t)
        };

        // Simple validation
        if (!data.url || !data.title || !data.categoryId) {
            showToast('Por favor completa los campos requeridos', 'error');
            return;
        }

        try {
            if (id) {
                LinkService.updateLink(id, data);
                showToast('Enlace actualizado correctamente', 'success');
            } else {
                LinkService.addLink(data);
                showToast('Enlace añadido correctamente', 'success');
            }

            closeModal();
            renderLinks();
            renderCategories(); // Update counts
        } catch (error) {
            showToast('Error al guardar el enlace', 'error');
            console.error(error);
        }
    }

    function openDeleteModal(id) {
        const link = LinkService.getLink(id);
        if (!link) return;

        uiState.linkToDelete = id;
        elements.deleteLinkTitle.textContent = link.title;
        elements.deleteModal.classList.add('active');
    }

    function closeDeleteModal() {
        elements.deleteModal.classList.remove('active');
        uiState.linkToDelete = null;
    }

    function handleConfirmDelete() {
        if (uiState.linkToDelete) {
            LinkService.deleteLink(uiState.linkToDelete);
            showToast('Enlace eliminado', 'success');
            renderLinks();
            renderCategories();
            closeDeleteModal();
        }
    }

    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const iconMap = {
            'success': 'check-circle',
            'error': 'exclamation-circle',
            'warning': 'exclamation-triangle',
            'info': 'info-circle'
        };
        const icon = iconMap[type] || 'info-circle';

        toast.innerHTML = `<i class="fas fa-${icon}"></i> <span class="toast-message">${message}</span>`;

        elements.toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.transition = 'all 0.3s ease';
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Expose needed methods globally for onclick handlers in HTML
    return {
        init: () => {
            renderCategories();
            renderLinks();
            setupEventListeners();
            elements.loading.style.display = 'none';
        },
        handleVisit,
        openEditModal: (id) => openModal(id),
        openDeleteModal: (id) => openDeleteModal(id)
    };
})();

/* ========================================
   Inicialización Global
   ======================================== */
document.addEventListener('DOMContentLoaded', () => {
    LinkService.init();
    UI.init(); // UI Init handles removing loading screen
});

// Make UI global for inline click handlers
window.UI = UI;
