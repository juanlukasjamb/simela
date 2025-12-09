# SIMELA - Conversor Educativo del Sistema Métrico Legal Argentino

## 📚 Descripción

Herramienta educativa interactiva desarrollada en **HTML5 puro, CSS3 moderno y JavaScript ES6+** para aprender y practicar conversiones del Sistema Métrico Legal Argentino (SIMELA), adoptado por Argentina mediante la Ley 19.511 de 1975.

## 👨‍🎓 Información del Proyecto

- **Autor:** Juan Lucas Damus Jambrina
- **Materia:** Taller de Programación 1
- **Institución:** Instituto Superior Santa María - 4to año Robótica
- **Año:** 2025

## ✨ Características

### 1. 📖 Sección Informativa
- Explicación detallada del SIMELA (3 párrafos)
- Tabla de las 7 unidades base del SI adoptadas por Argentina
- Unidades derivadas comunes permitidas (litro, hectárea, etc.)
- Reglas de escritura correcta según SIMELA

### 2. 🔄 Conversor Interactivo
- **Categorías de conversión:**
  - Longitud (mm, cm, m, km, vara histórica, legua histórica)
  - Masa (mg, g, kg, t, libra histórica)
  - Temperatura (K, °C, °F)
  - Superficie (mm², cm², m², ha, km²)
  - Volumen (mL, L, cm³, m³, kL)

- **Funcionalidades:**
  - Entrada numérica con validación (solo números y coma decimal)
  - Selección de unidades origen y destino
  - Botones "Convertir" y "Limpiar"
  - Resultado con:
    - Valor convertido formateado
    - Fórmula de conversión utilizada
    - Nota sobre escritura correcta (SIMELA)

### 3. 📝 Historial de Conversiones
- Lista de últimas 5 conversiones realizadas
- Almacenamiento persistente en localStorage
- Opción para limpiar historial
- Visualización con hora y fecha

### 4. 🎯 Ejercicios Prácticos
- 3 ejercicios generados aleatoriamente
- Ejercicios en todas las categorías de conversión
- Verificación automática con retroalimentación
- Tolerancia del 1% para respuestas cercanas
- Botón para generar nuevos ejercicios

### 5. 🎨 Diseño Responsive
- Mobile-first desde 320px
- Funcional en tablets (768px)
- Optimizado para desktop
- Flexbox y Grid CSS moderno
- Interfaz intuitiva y accesible

## 🚀 Características Técnicas

### Tecnologías
- **HTML5 Semántico:** Estructura clara y accesible
- **CSS3 Moderno:** Variables CSS, Flexbox, Grid, Media Queries
- **JavaScript ES6+:** POO con clases, módulos funcionales
- **Sin dependencias externas:** 100% código puro

### Arquitectura
La aplicación está organizada en módulos independientes:

```
js/
├── converter-data.js      # Datos de conversión por categoría
├── converter-logic.js     # Lógica de cálculo y conversión
├── ui-manager.js          # Gestión de interfaz y eventos
├── storage-manager.js     # Persistencia en localStorage
├── exercises.js           # Generación y verificación de ejercicios
└── app.js                 # Inicialización y coordinación general

css/
└── styles.css             # Estilos responsive y variables CSS

assets/
└── logo-placeholder.svg   # Logo de la institución (SVG)
```

## 📋 Requisitos

- Navegador moderno con soporte ES6+ (Chrome, Firefox, Safari, Edge)
- JavaScript habilitado
- LocalStorage disponible (para historial persistente)

## 🎮 Cómo Usar

### 1. Abrir la aplicación
```bash
# Simplemente abrir index.html en el navegador
# o servir con un servidor local (recomendado)
```

### 2. Convertir unidades
1. Selecciona una categoría (Longitud, Masa, Temperatura, Superficie, Volumen)
2. Ingresa el valor a convertir (usa coma como decimal: 3,14)
3. Elige unidad origen y destino
4. Haz clic en "Convertir"
5. Verifica el resultado y la fórmula utilizada

### 3. Consultar historial
- El historial se guarda automáticamente en localStorage
- Muestra las últimas 5 conversiones realizadas
- Puedes limpiar el historial en cualquier momento

### 4. Practicar con ejercicios
1. Ve a la sección "Ejercicios Prácticos"
2. Ingresa tu respuesta en el campo de texto
3. Haz clic en "Verificar" (o presiona Enter)
4. Recibe retroalimentación inmediata
5. Genera nuevos ejercicios con el botón "Generar Nuevos Ejercicios"

## ⌨️ Atajos de Teclado

- **Alt + C:** Ir al conversor
- **Alt + H:** Ir al historial
- **Alt + E:** Ir a ejercicios
- **Enter:** Convertir o verificar ejercicio (cuando está el foco en un campo)

## 📊 Información sobre SIMELA

### Las 7 Unidades Base del SI
1. **Metro (m)** - Longitud
2. **Kilogramo (kg)** - Masa
3. **Segundo (s)** - Tiempo
4. **Ampere (A)** - Corriente eléctrica
5. **Kelvin (K)** - Temperatura termodinámica
6. **Mol (mol)** - Cantidad de sustancia
7. **Candela (cd)** - Intensidad luminosa

### Reglas de Escritura (SIMELA)
- ✓ Sin punto final: "5 m" (no "5 m.")
- ✓ Sin plural: "5 m" (no "5 ms")
- ✓ Coma decimal: "3,14" (no "3.14")
- ✓ Espacio entre número y símbolo: "5 kg" (no "5kg")
- ✓ Símbolos en minúscula (excepto derivados de nombres propios: K, A, Pa)

## 🔗 Referencias

- **Ley 19.511/1994:** Sistema Métrico Legal Argentino
- **INTI:** Instituto Nacional de Tecnología Industrial
- **SI (Sistema Internacional):** Sistema de Unidades estándar

## 💡 Ejemplos de Conversión

```
5 km = 5000 m
15 hectáreas = 150000 m²
2,5 kg = 2500 g
100°C = 373,15 K
1 litro = 1000 mL
```

## 🛠️ Desarrollo

### Estructura de archivos
```
simela/
├── index.html              # Página principal
├── css/
│   └── styles.css         # Estilos CSS
├── js/
│   ├── converter-data.js  # Datos
│   ├── converter-logic.js # Lógica
│   ├── ui-manager.js      # Interfaz
│   ├── storage-manager.js # Almacenamiento
│   ├── exercises.js       # Ejercicios
│   └── app.js             # Aplicación principal
├── assets/
│   └── logo-placeholder.svg # Logo
└── README.md              # Este archivo
```

### Variables CSS principales
```css
--color-primary: #1e3a8a
--color-secondary: #059669
--color-success: #10b981
--color-error: #ef4444
--font-size-base: 1rem
--spacing-md: 1rem
```

## 🐛 Debugging

En la consola del navegador tienes acceso a:
- `window.simelaApp` - Instancia de la aplicación
- `window.converterLogic` - Lógica de conversión
- `window.uiManager` - Gestor de interfaz
- `window.storageManager` - Gestor de almacenamiento
- `window.exercisesManager` - Gestor de ejercicios

Ejemplo:
```javascript
// Ver estadísticas
console.log(window.simelaApp.getStatistics());

// Limpiar datos
window.simelaApp.clearAllData();
```

## 📱 Compatibilidad

| Navegador | Versión | Soporte |
|-----------|---------|---------|
| Chrome    | 60+     | ✓ Total |
| Firefox   | 55+     | ✓ Total |
| Safari    | 12+     | ✓ Total |
| Edge      | 79+     | ✓ Total |
| IE        | 11      | ✗ No    |

## 📄 Licencia

Este proyecto fue creado con fines educativos para el Instituto Superior Santa María.

## 👥 Contribuciones

Para reportar errores o sugerir mejoras, contacta al autor del proyecto.

---

**Última actualización:** Diciembre 2025  
**Versión:** 1.0.0
