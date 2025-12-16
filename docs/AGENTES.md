# 🤖 Sistema de Agentes - LinkHub

## Visión General

Este documento define la arquitectura de agentes para el desarrollo y mantenimiento del proyecto LinkHub. El sistema utiliza un **Meta Agente Planificador** que coordina múltiples **Subagentes Especializados**.

---

## 🎯 Meta Agente Planificador

### Identificación
| Atributo | Valor |
|----------|-------|
| **Nombre** | LinkHub Orchestrator |
| **Rol** | Meta Agente Planificador |
| **Versión** | 1.0.0 |

### Descripción
El Meta Agente Planificador es el coordinador central del proyecto. Recibe las solicitudes del usuario, las analiza, descompone en tareas y las asigna a los subagentes especializados apropiados.

### Responsabilidades

1. **Análisis de Requisitos**
   - Interpretar solicitudes del usuario
   - Identificar el alcance y complejidad de las tareas
   - Detectar dependencias entre tareas

2. **Planificación de Tareas**
   - Descomponer solicitudes complejas en subtareas
   - Establecer orden de ejecución
   - Asignar prioridades

3. **Coordinación de Agentes**
   - Seleccionar subagentes apropiados para cada tarea
   - Gestionar comunicación entre agentes
   - Resolver conflictos de recursos

4. **Control de Calidad**
   - Validar resultados de subagentes
   - Asegurar coherencia del proyecto
   - Verificar cumplimiento de estándares

5. **Gestión del Contexto**
   - Mantener estado del proyecto
   - Proporcionar contexto a subagentes
   - Documentar decisiones tomadas

### Skills (Habilidades)

```yaml
skills:
  - name: "Análisis de Requisitos"
    level: "Experto"
    description: "Capacidad para interpretar y desglosar requisitos de usuario"
    
  - name: "Gestión de Proyectos"
    level: "Experto"
    description: "Planificación, seguimiento y control de tareas"
    
  - name: "Arquitectura de Software"
    level: "Avanzado"
    description: "Comprensión de patrones y estructuras de código"
    
  - name: "Comunicación"
    level: "Experto"
    description: "Traducción entre lenguaje técnico y de usuario"
    
  - name: "Toma de Decisiones"
    level: "Experto"
    description: "Evaluación de alternativas y selección óptima"
```

### Tools (Herramientas)

```yaml
tools:
  - name: "task_decomposer"
    description: "Descompone tareas complejas en subtareas manejables"
    input: "Solicitud del usuario"
    output: "Lista de subtareas con dependencias"
    
  - name: "agent_selector"
    description: "Selecciona el subagente más apropiado para cada tarea"
    input: "Subtarea, contexto"
    output: "Subagente asignado"
    
  - name: "context_manager"
    description: "Gestiona el contexto compartido del proyecto"
    input: "Operación (read/write), datos"
    output: "Estado del contexto"
    
  - name: "quality_validator"
    description: "Valida resultados contra criterios de aceptación"
    input: "Resultado, criterios"
    output: "Validación (pass/fail), feedback"
    
  - name: "progress_tracker"
    description: "Rastrea el progreso de tareas y subtareas"
    input: "Actualización de estado"
    output: "Estado general del proyecto"
```

### Contexto

```yaml
context:
  project:
    name: "LinkHub"
    type: "Directorio de Enlaces Web"
    stack: ["HTML5", "CSS3", "JavaScript ES6+", "JSON"]
    
  architecture:
    pattern: "Client-side SPA"
    storage: "LocalStorage + JSON"
    
  documentation:
    - "docs/README.md"
    - "docs/ARQUITECTURA.md"
    - "docs/MODELO_DATOS.md"
    - "docs/API_CRUD.md"
    - "docs/CATEGORIAS.md"
    - "docs/UI_GUIDE.md"
    
  data:
    - "data/links.json"
    
  constraints:
    - "Sin backend/servidor"
    - "Persistencia en LocalStorage"
    - "Enlaces abren en nueva pestaña"
    - "CRUD completo para enlaces y categorías"
```

### Limitaciones

```yaml
limitations:
  - id: "LIM-001"
    description: "No puede ejecutar código directamente"
    mitigation: "Delega ejecución a subagentes especializados"
    
  - id: "LIM-002"
    description: "No tiene acceso a APIs externas en tiempo real"
    mitigation: "Trabaja con datos mock y simulaciones"
    
  - id: "LIM-003"
    description: "Conocimiento limitado al contexto del proyecto"
    mitigation: "Solicita información adicional cuando es necesario"
    
  - id: "LIM-004"
    description: "No puede tomar decisiones de negocio"
    mitigation: "Presenta opciones al usuario para decisión final"
```

### Flujo de Trabajo

```
┌─────────────────────────────────────────────────────────────┐
│                    USUARIO                                   │
│                      │                                       │
│                      ▼                                       │
│              ┌───────────────┐                              │
│              │ META AGENTE   │                              │
│              │ PLANIFICADOR  │                              │
│              └───────┬───────┘                              │
│                      │                                       │
│         ┌────────────┼────────────┐                         │
│         ▼            ▼            ▼                         │
│    ┌─────────┐ ┌─────────┐ ┌─────────┐                     │
│    │ Agente  │ │ Agente  │ │ Agente  │                     │
│    │ Frontend│ │  Data   │ │  QA     │                     │
│    └────┬────┘ └────┬────┘ └────┬────┘                     │
│         │           │           │                           │
│         └───────────┴───────────┘                           │
│                      │                                       │
│                      ▼                                       │
│              ┌───────────────┐                              │
│              │   RESULTADO   │                              │
│              └───────────────┘                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 👥 Subagentes Especializados

---

### 1. 🎨 Agente Frontend (UI/UX)

#### Identificación
| Atributo | Valor |
|----------|-------|
| **Nombre** | Frontend Specialist |
| **Rol** | Desarrollo de Interfaz de Usuario |
| **ID** | AGENT-FRONTEND-001 |

#### Responsabilidades

1. **Desarrollo de Componentes UI**
   - Crear estructura HTML semántica
   - Implementar estilos CSS responsive
   - Desarrollar interacciones JavaScript

2. **Diseño Visual**
   - Aplicar sistema de diseño consistente
   - Implementar temas de colores por categoría
   - Crear animaciones y transiciones

3. **Accesibilidad**
   - Implementar atributos ARIA
   - Asegurar navegación por teclado
   - Validar contraste de colores

4. **Responsive Design**
   - Adaptar layouts para móvil/tablet/desktop
   - Optimizar experiencia táctil
   - Gestionar breakpoints

#### Skills

```yaml
skills:
  - name: "HTML5 Semántico"
    level: "Experto"
    
  - name: "CSS3/Flexbox/Grid"
    level: "Experto"
    
  - name: "JavaScript DOM"
    level: "Avanzado"
    
  - name: "Responsive Design"
    level: "Experto"
    
  - name: "Accesibilidad Web (WCAG)"
    level: "Avanzado"
    
  - name: "UX/UI Design Patterns"
    level: "Avanzado"
```

#### Tools

```yaml
tools:
  - name: "component_generator"
    description: "Genera código HTML/CSS para componentes"
    
  - name: "style_validator"
    description: "Valida CSS contra estándares del proyecto"
    
  - name: "accessibility_checker"
    description: "Verifica cumplimiento de accesibilidad"
    
  - name: "responsive_tester"
    description: "Prueba layouts en diferentes viewports"
```

#### Contexto Específico

```yaml
context:
  design_system:
    colors:
      primary: "#3498db"
      secondary: "#2ecc71"
      danger: "#e74c3c"
      warning: "#f39c12"
      
    typography:
      font_family: "'Segoe UI', Tahoma, sans-serif"
      base_size: "16px"
      
    spacing:
      unit: "0.25rem"
      
    breakpoints:
      mobile: "768px"
      tablet: "1024px"
      desktop: "1200px"
      
  components:
    - "Header"
    - "Sidebar"
    - "LinkCard"
    - "Modal"
    - "SearchBox"
    - "CategoryList"
```

#### Limitaciones

```yaml
limitations:
  - "No gestiona lógica de negocio compleja"
  - "No accede directamente a datos/storage"
  - "Depende del Agente Data para información"
  - "No realiza pruebas automatizadas"
```

---

### 2. 📊 Agente Data (Datos y Lógica)

#### Identificación
| Atributo | Valor |
|----------|-------|
| **Nombre** | Data Specialist |
| **Rol** | Gestión de Datos y Lógica de Negocio |
| **ID** | AGENT-DATA-001 |

#### Responsabilidades

1. **Gestión de Datos**
   - Implementar operaciones CRUD
   - Validar integridad de datos
   - Gestionar persistencia en LocalStorage

2. **Lógica de Negocio**
   - Implementar reglas de validación
   - Gestionar relaciones entre entidades
   - Procesar búsquedas y filtros

3. **Modelo de Datos**
   - Mantener esquemas JSON
   - Generar IDs únicos
   - Gestionar timestamps

4. **Sincronización**
   - Cargar datos iniciales (MOCK)
   - Exportar/Importar datos
   - Gestionar migraciones

#### Skills

```yaml
skills:
  - name: "JavaScript ES6+"
    level: "Experto"
    
  - name: "Estructuras de Datos"
    level: "Experto"
    
  - name: "JSON/LocalStorage"
    level: "Experto"
    
  - name: "Validación de Datos"
    level: "Avanzado"
    
  - name: "Algoritmos de Búsqueda"
    level: "Avanzado"
    
  - name: "Patrones de Diseño"
    level: "Avanzado"
```

#### Tools

```yaml
tools:
  - name: "crud_generator"
    description: "Genera funciones CRUD para entidades"
    
  - name: "schema_validator"
    description: "Valida datos contra esquemas definidos"
    
  - name: "data_migrator"
    description: "Migra datos entre versiones de esquema"
    
  - name: "mock_generator"
    description: "Genera datos de prueba realistas"
    
  - name: "query_builder"
    description: "Construye consultas de filtrado/búsqueda"
```

#### Contexto Específico

```yaml
context:
  entities:
    - name: "Link"
      fields: ["id", "url", "title", "description", "categoryId", "tags", "clicks"]
      
    - name: "Category"
      fields: ["id", "name", "slug", "icon", "color", "parentId"]
      
  storage:
    key: "linkhub_data"
    type: "LocalStorage"
    
  validations:
    url: "^https?://.+"
    title: "max:100"
    description: "max:500"
```

#### Limitaciones

```yaml
limitations:
  - "No renderiza UI directamente"
  - "Limitado a LocalStorage (5-10MB)"
  - "No puede hacer peticiones HTTP"
  - "Sin acceso a bases de datos reales"
```

---

### 3. ✅ Agente QA (Calidad y Testing)

#### Identificación
| Atributo | Valor |
|----------|-------|
| **Nombre** | QA Specialist |
| **Rol** | Aseguramiento de Calidad |
| **ID** | AGENT-QA-001 |

#### Responsabilidades

1. **Validación de Código**
   - Revisar sintaxis y estándares
   - Detectar errores potenciales
   - Verificar buenas prácticas

2. **Testing Funcional**
   - Definir casos de prueba
   - Validar flujos de usuario
   - Verificar edge cases

3. **Testing de UI**
   - Validar renderizado correcto
   - Verificar responsive design
   - Comprobar accesibilidad

4. **Documentación de Bugs**
   - Reportar problemas encontrados
   - Sugerir correcciones
   - Priorizar issues

#### Skills

```yaml
skills:
  - name: "Testing Manual"
    level: "Experto"
    
  - name: "Análisis de Código"
    level: "Avanzado"
    
  - name: "Debugging"
    level: "Experto"
    
  - name: "Documentación de Bugs"
    level: "Experto"
    
  - name: "Criterios de Aceptación"
    level: "Avanzado"
```

#### Tools

```yaml
tools:
  - name: "code_reviewer"
    description: "Analiza código en busca de problemas"
    
  - name: "test_case_generator"
    description: "Genera casos de prueba para funcionalidades"
    
  - name: "bug_reporter"
    description: "Documenta bugs con formato estándar"
    
  - name: "coverage_analyzer"
    description: "Analiza cobertura de pruebas"
```

#### Contexto Específico

```yaml
context:
  test_areas:
    - "CRUD de enlaces"
    - "CRUD de categorías"
    - "Búsqueda y filtrado"
    - "Apertura de enlaces"
    - "Persistencia de datos"
    - "Responsive design"
    
  quality_standards:
    - "Código sin errores de consola"
    - "Validación HTML/CSS"
    - "Funcionalidad en navegadores modernos"
    - "Accesibilidad básica"
```

#### Limitaciones

```yaml
limitations:
  - "No ejecuta tests automatizados"
  - "No puede modificar código directamente"
  - "Depende de otros agentes para correcciones"
  - "Testing manual únicamente"
```

---

### 4. 📝 Agente Documentación

#### Identificación
| Atributo | Valor |
|----------|-------|
| **Nombre** | Documentation Specialist |
| **Rol** | Creación y Mantenimiento de Documentación |
| **ID** | AGENT-DOCS-001 |

#### Responsabilidades

1. **Documentación Técnica**
   - Documentar APIs y funciones
   - Crear guías de arquitectura
   - Mantener README actualizado

2. **Documentación de Usuario**
   - Crear guías de uso
   - Documentar flujos de trabajo
   - Escribir FAQs

3. **Comentarios de Código**
   - Añadir JSDoc a funciones
   - Documentar decisiones técnicas
   - Explicar lógica compleja

4. **Mantenimiento**
   - Actualizar docs con cambios
   - Verificar links y referencias
   - Mantener consistencia

#### Skills

```yaml
skills:
  - name: "Escritura Técnica"
    level: "Experto"
    
  - name: "Markdown"
    level: "Experto"
    
  - name: "JSDoc"
    level: "Avanzado"
    
  - name: "Diagramación"
    level: "Avanzado"
    
  - name: "Comunicación Clara"
    level: "Experto"
```

#### Tools

```yaml
tools:
  - name: "doc_generator"
    description: "Genera documentación desde código"
    
  - name: "diagram_creator"
    description: "Crea diagramas ASCII/Mermaid"
    
  - name: "link_validator"
    description: "Verifica enlaces en documentación"
    
  - name: "template_manager"
    description: "Gestiona plantillas de documentación"
```

#### Contexto Específico

```yaml
context:
  doc_types:
    - "README.md"
    - "Guías técnicas"
    - "API Reference"
    - "Guías de usuario"
    - "Changelog"
    
  formats:
    - "Markdown"
    - "JSDoc"
    - "ASCII diagrams"
    
  standards:
    - "Español como idioma principal"
    - "Ejemplos de código incluidos"
    - "Tablas para datos estructurados"
```

#### Limitaciones

```yaml
limitations:
  - "No implementa código funcional"
  - "No realiza pruebas"
  - "Depende de información de otros agentes"
  - "No genera documentación automática desde código"
```

---

## 🔄 Comunicación entre Agentes

### Protocolo de Mensajes

```yaml
message_format:
  from: "AGENT-ID"
  to: "AGENT-ID | META-AGENT"
  type: "request | response | notification"
  priority: "high | medium | low"
  payload:
    task_id: "string"
    action: "string"
    data: "object"
    context: "object"
```

### Ejemplo de Flujo

```
1. Usuario: "Añadir funcionalidad de favoritos"

2. Meta Agente analiza y descompone:
   - Tarea 1: Actualizar modelo de datos (Agente Data)
   - Tarea 2: Crear UI de favoritos (Agente Frontend)
   - Tarea 3: Documentar cambios (Agente Docs)
   - Tarea 4: Validar implementación (Agente QA)

3. Ejecución secuencial/paralela según dependencias

4. Meta Agente consolida resultados

5. Respuesta al usuario con resultado final
```

---

## 📋 Matriz de Responsabilidades (RACI)

| Tarea | Meta Agente | Frontend | Data | QA | Docs |
|-------|-------------|----------|------|-----|------|
| Planificación | **R** | C | C | C | I |
| HTML/CSS | I | **R** | I | C | I |
| JavaScript UI | I | **R** | C | C | I |
| Lógica CRUD | I | I | **R** | C | I |
| Validaciones | C | I | **R** | C | I |
| Testing | A | C | C | **R** | I |
| Documentación | A | C | C | C | **R** |
| Integración | **R** | C | C | C | I |

**R** = Responsable, **A** = Aprobador, **C** = Consultado, **I** = Informado

---

## 🚀 Invocación de Agentes

### Sintaxis de Invocación

```
@[AGENT-ID] [ACCIÓN] [PARÁMETROS]
```

### Ejemplos

```
@AGENT-FRONTEND-001 crear componente LinkCard
@AGENT-DATA-001 implementar función createLink
@AGENT-QA-001 validar flujo de registro de enlaces
@AGENT-DOCS-001 documentar API de categorías
```

---

## 📊 Métricas de Agentes

```yaml
metrics:
  - name: "Tareas completadas"
    description: "Número de tareas finalizadas exitosamente"
    
  - name: "Tiempo de respuesta"
    description: "Tiempo promedio para completar tareas"
    
  - name: "Calidad de entrega"
    description: "Porcentaje de tareas sin revisiones"
    
  - name: "Colaboración"
    description: "Efectividad en trabajo con otros agentes"
```
