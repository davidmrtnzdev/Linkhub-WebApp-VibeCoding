# 📚 LinkHub - Directorio de Enlaces

## Descripción General

**LinkHub** es una aplicación web que funciona como un directorio de enlaces/URLs organizados por categorías. Los visitantes pueden explorar, registrar y gestionar enlaces de manera sencilla.

## 🎯 Características Principales

- **Directorio de Enlaces**: Visualización organizada de URLs por categorías
- **Registro de URLs**: Los visitantes pueden añadir nuevos enlaces
- **Sistema de Categorías**: Organización jerárquica de enlaces
- **Apertura en Nueva Pestaña**: Todos los enlaces se abren en `target="_blank"`
- **Base de Datos JSON**: Almacenamiento ligero sin necesidad de servidor de BD
- **CRUD Completo**: Crear, Leer, Actualizar y Eliminar enlaces

## 📁 Estructura del Proyecto

```
linkhub/
├── docs/                          # Documentación
│   ├── README.md                  # Este archivo
│   ├── ARQUITECTURA.md            # Arquitectura del sistema
│   ├── MODELO_DATOS.md            # Estructura del JSON
│   ├── API_CRUD.md                # Documentación de operaciones CRUD
│   ├── CATEGORIAS.md              # Sistema de categorías
│   └── UI_GUIDE.md                # Guía de interfaz de usuario
├── data/
│   └── links.json                 # Base de datos JSON
├── index.html                     # Página principal
├── styles.css                     # Estilos CSS
├── script.js                      # Lógica JavaScript
└── assets/                        # Recursos estáticos
    └── icons/                     # Iconos de categorías
```

## 🚀 Inicio Rápido

1. Clonar o descargar el proyecto
2. Abrir `index.html` en un navegador
3. ¡Listo para usar!

## 📖 Documentación

| Documento | Descripción |
|-----------|-------------|
| [Arquitectura](./ARQUITECTURA.md) | Diseño y estructura del sistema |
| [Modelo de Datos](./MODELO_DATOS.md) | Estructura JSON y esquemas |
| [API CRUD](./API_CRUD.md) | Operaciones de datos |
| [Categorías](./CATEGORIAS.md) | Sistema de categorización |
| [Guía UI](./UI_GUIDE.md) | Interfaz de usuario |
| [Sistema de Agentes](./AGENTES.md) | Meta agente y subagentes del proyecto |

## 🛠️ Tecnologías

- **HTML5**: Estructura semántica
- **CSS3**: Estilos y diseño responsive
- **JavaScript (ES6+)**: Lógica de aplicación
- **JSON**: Almacenamiento de datos
- **LocalStorage**: Persistencia en navegador

## 📝 Licencia

Este proyecto está bajo licencia MIT.
