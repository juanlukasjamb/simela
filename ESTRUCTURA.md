# Estructura del Proyecto SIMELA

```
simela/
│
├── 📄 index.html                      # Página HTML principal (semántica)
├── 📄 README.md                       # Documentación general del proyecto
├── 📄 INSTRUCCIONES.md                # Cómo ejecutar la aplicación
├── 📄 DOCUMENTACION_TECNICA.md        # Documentación técnica y API
├── 📄 .gitignore                      # Archivos ignorados por Git
├── 📄 ESTRUCTURA.md                   # Este archivo
│
├── 📁 css/
│   └── 📄 styles.css                  # Estilos CSS3 (responsive, variables)
│       ├── Reset y estilos base
│       ├── Variables CSS (colores, espacios, tipografía)
│       ├── Componentes (header, botones, formularios)
│       ├── Secciones (info, converter, historial, ejercicios)
│       └── Media queries (768px, 480px, 320px)
│
├── 📁 js/
│   ├── 📄 converter-data.js           # Datos de conversión (JSON)
│   │   ├── Categorías: length, mass, temperature, area, volume
│   │   ├── Unidades y factores de conversión
│   │   ├── Fórmulas de cálculo
│   │   └── Reglas de escritura SIMELA
│   │
│   ├── 📄 converter-logic.js          # Lógica de conversión
│   │   ├── Clase: ConverterLogic
│   │   ├── Métodos: convert(), getUnitsForCategory()
│   │   ├── Validación: isValidInput(), normalizeInput()
│   │   └── Formateo: formatOutput(), getConversionFormula()
│   │
│   ├── 📄 ui-manager.js               # Gestor de interfaz
│   │   ├── Clase: UIManager
│   │   ├── Selectores DOM y referencias
│   │   ├── Event listeners para todos los elementos
│   │   ├── Actualización dinámica de opciones
│   │   ├── Mostrar/ocultar resultados
│   │   ├── Renderizar historial y ejercicios
│   │   └── Manejo de validaciones en tiempo real
│   │
│   ├── 📄 storage-manager.js          # Gestor de localStorage
│   │   ├── Clase: StorageManager
│   │   ├── Persistencia de historial
│   │   ├── Máximo 5 conversiones guardadas
│   │   ├── Métodos: addToHistory(), loadHistory(), clearHistory()
│   │   └── Estadísticas y exportación
│   │
│   ├── 📄 exercises.js                # Gestor de ejercicios
│   │   ├── Clase: ExercisesManager
│   │   ├── Generación aleatoria de ejercicios
│   │   ├── Definiciones de ejercicios por categoría
│   │   ├── Verificación con tolerancia (±1%)
│   │   ├── Retroalimentación inmediata
│   │   └── Métodos: generateExercises(), verifyAnswer()
│   │
│   └── 📄 app.js                      # Aplicación principal
│       ├── Clase: SIMELAApp
│       ├── Inicialización general
│       ├── Orquestación de módulos
│       ├── Event listeners globales
│       ├── Atajos de teclado (Alt+C, Alt+H, Alt+E)
│       ├── Estadísticas y debugging
│       └── Manejo de errores
│
├── 📁 assets/
│   └── 📄 logo-placeholder.svg        # Logo de la institución (SVG)
│       ├── Diseño responsivo
│       ├── Símbolo de metro
│       └── Escalable (no pierde calidad)
│
└── 📁 .vscode/
    ├── 📄 settings.json               # Configuración del editor
    │   ├── Formato automático (Prettier)
    │   ├── Indentación (4 espacios)
    │   └── Validación HTML/CSS/JS
    │
    └── 📄 tasks.json                  # Tareas de VS Code
        └── Abrir servidor local

```

## 📊 Estadísticas del Proyecto

### Archivos

- **Total:** 12 archivos
- **HTML:** 1 archivo
- **CSS:** 1 archivo
- **JavaScript:** 6 archivos
- **Documentación:** 3 archivos
- **Configuración:** 2 archivos
- **Activos:** 1 archivo SVG

### Líneas de Código (aprox)

- **index.html:** ~250 líneas
- **styles.css:** ~800 líneas
- **converter-data.js:** ~100 líneas
- **converter-logic.js:** ~250 líneas
- **ui-manager.js:** ~400 líneas
- **storage-manager.js:** ~200 líneas
- **exercises.js:** ~250 líneas
- **app.js:** ~150 líneas

**Total:** ~2,400 líneas de código funcional

### Tamaño

- **HTML:** ~15 KB
- **CSS:** ~35 KB
- **JavaScript (total):** ~40 KB
- **Otros:** ~3 KB
- **Total:** ~93 KB (sin comprimir)

## 🎯 Funcionalidades por Sección

### 1. Header (Cabecera)

```
├── Logo institucional
├── Título principal
├── Subtítulo descriptivo
└── Datos institucionales
    ├── Autor: Juan Lucas Damus Jambrina
    ├── Materia: Taller de Programación 1
    └── Institución: Instituto Superior Santa María
```

### 2. Información SIMELA

```
├── Explicación textual (3 párrafos)
├── Tabla de 7 unidades base del SI
├── Unidades derivadas (4 categorías)
└── Reglas de escritura (6 reglas)
```

### 3. Conversor Interactivo

```
├── Selector de categoría
├── Entrada numérica con validación
├── Selección de unidades origen
├── Selección de unidades destino
├── Botones de acción
│   ├── Convertir
│   └── Limpiar
└── Área de resultado
    ├── Valor convertido
    ├── Fórmula utilizada
    └── Nota sobre escritura correcta
```

### 4. Historial de Conversiones

```
├── Lista de últimas 5 conversiones
└── Botón para limpiar historial
```

### 5. Ejercicios Prácticos

```
├── 3 ejercicios generados aleatoriamente
│   ├── Enunciado del ejercicio
│   ├── Campo de entrada para respuesta
│   ├── Botón de verificación
│   └── Área de retroalimentación
└── Botón para generar nuevos ejercicios
```

### 6. Footer (Pie de página)

```
├── Referencias legales
├── Año dinámico actual
└── Información institucional
```

## 🔄 Flujos de Trabajo

### Conversión Simple

```
Usuario selecciona → Ingresa valor → Elige unidades →
Presiona convertir → Ve resultado → Se guarda historial
```

### Práctica con Ejercicios

```
Sistema genera → Usuario resuelve → Sistema verifica →
Muestra retroalimentación → Puede generar nuevos
```

## 🛠️ Dependencias

### Externas

- **Ninguna** - 100% código puro

### Internas (módulos)

1. converter-data.js → datos de referencia
2. converter-logic.js → cálculos
3. ui-manager.js → eventos + DOM
4. storage-manager.js → persistencia
5. exercises.js → generación de ejercicios
6. app.js → orquestación

## 📱 Responsive Design

### Breakpoints

- **Desktop:** > 1200px (ancho completo)
- **Tablet:** 768px - 1200px
- **Móvil:** 480px - 768px
- **Ultra móvil:** < 320px

### Características responsive

- Grid/Flexbox adaptativos
- Tamaños de fuente escalables
- Espaciado relativo
- Botones touch-friendly
- Columnas dinámicas

## 🔐 Seguridad

- ✓ Sin datos sensibles
- ✓ LocalStorage (cliente, no servidor)
- ✓ Sin conexión externa
- ✓ Validación en cliente
- ✓ Sanitización de entrada

## ⚡ Optimización

- ✓ Sin frameworks pesados
- ✓ CSS variables para mantenimiento
- ✓ Carga asíncrona de scripts
- ✓ Lazy evaluation de datos
- ✓ Minimal DOM manipulation

## 📚 Recursos de Aprendizaje

Este proyecto demuestra:

- HTML5 semántico
- CSS3 moderno (Flexbox, Grid, Variables)
- JavaScript ES6+ (clases, modules, arrow functions)
- Programación orientada a objetos
- Patrón de modularidad
- Persistencia con localStorage
- Manejo de eventos
- Validación de formularios
- Responsive design mobile-first

---

**Proyecto educativo SIMELA v1.0.0**  
Instituto Superior Santa María - 4to año Robótica  
Taller de Programación 1
