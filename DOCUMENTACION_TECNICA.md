# Documentación Técnica - SIMELA Conversor

## 📋 Tabla de Contenidos

1. [Arquitectura](#arquitectura)
2. [Módulos](#módulos)
3. [API de Funciones](#api-de-funciones)
4. [Estructura de Datos](#estructura-de-datos)
5. [Flujo de Datos](#flujo-de-datos)
6. [LocalStorage](#localstorage)
7. [Validación](#validación)

---

## Arquitectura

### Patrón de Diseño: Módulos con Clases ES6

La aplicación utiliza una arquitectura modular basada en clases ES6, donde cada módulo tiene una responsabilidad específica:

```
┌─────────────────────────────────────────────┐
│              app.js (Orquestador)          │
└────────────────┬────────────────────────────┘
                 │
      ┌──────────┼──────────┬──────────┐
      │          │          │          │
   ┌──▼──┐  ┌───▼──┐  ┌───▼───┐  ┌──▼───┐
   │ UI  │  │Logic │  │Storage │  │Exer  │
   │Mgr  │  │      │  │ Mgr    │  │cises │
   └─────┘  └──────┘  └────────┘  └──────┘
      │          │          │          │
      └──────────┼──────────┼──────────┘
                 │
            ┌────▼──────┐
            │Converter  │
            │Data (JSON)│
            └───────────┘
```

---

## Módulos

### 1. **converter-data.js**

**Responsabilidad:** Almacenar datos de conversión

**Estructura:**

```javascript
const conversionData = {
    category: {
        name: string,
        units: {
            unitKey: { name, symbol, toBase }
        },
        formula: function,
        writingRule: string
    }
}
```

**Ejemplos:**

```javascript
// Acceder a unidades de longitud
conversionData.length.units.km;

// Convertir usando la fórmula
conversionData.length.formula(5, "km", "m");
```

---

### 2. **converter-logic.js**

**Responsabilidad:** Lógica de cálculo y validación

**Métodos principales:**

```javascript
// Convertir valores
converterLogic.convert(valor, categoría, unidadOrigen, unidadDestino);
// Retorna: number

// Obtener unidades de una categoría
converterLogic.getUnitsForCategory(categoría);
// Retorna: { unitKey: { name, symbol, ... } }

// Validar entrada
converterLogic.isValidInput(input);
// Retorna: boolean

// Normalizar entrada
converterLogic.normalizeInput(input);
// Retorna: number (convierte coma a punto)

// Formatear salida
converterLogic.formatOutput(valor, decimales);
// Retorna: string (con coma decimal)

// Obtener fórmula
converterLogic.getConversionFormula(categoría, unitOrigen, unitDest);
// Retorna: { factor, formula, writingRule }
```

---

### 3. **ui-manager.js**

**Responsabilidad:** Gestionar eventos y actualizar interfaz

**Atributos:**

```javascript
-categorySelect - // <select> categorías
  inputValue - // <input> valor a convertir
  fromUnit - // <select> unidad origen
  toUnit - // <select> unidad destino
  convertBtn - // <button> convertir
  resultArea - // <div> área de resultado
  historyList - // <ul> lista de historial
  exercisesList; // <div> lista de ejercicios
```

**Métodos principales:**

```javascript
// Inicializar UI
uiManager.init();

// Manejar cambio de categoría
uiManager.onCategoryChange();

// Realizar conversión
uiManager.onConvertClick();

// Mostrar resultado
uiManager.showResult(valor, unitOrigen, unitDest, resultado);

// Actualizar historial en pantalla
uiManager.updateHistoryDisplay(historial);

// Renderizar ejercicios
uiManager.renderExercises(ejercicios);

// Verificar respuesta de ejercicio
uiManager.verifyExercise(exerciseId);

// Limpiar formulario
uiManager.onClearClick();
```

**Validaciones implementadas:**

- Presencia de categoría seleccionada
- Entrada numérica válida (solo números y coma)
- Selección de ambas unidades
- No puede ser la misma unidad origen y destino

---

### 4. **storage-manager.js**

**Responsabilidad:** Persistencia de datos en localStorage

**Métodos principales:**

```javascript
// Agregar conversión al historial
storageManager.addToHistory(valor, unitOr, unitDest, resultado, categoría);

// Cargar historial
storageManager.loadHistory();
// Retorna: Array

// Guardar historial
storageManager.saveHistory();

// Limpiar historial
storageManager.clearHistory();

// Obtener historial
storageManager.getHistory();
// Retorna: Array de 5 últimas conversiones

// Obtener estadísticas
storageManager.getStatistics();
// Retorna: { totalConversions, categoriesByType }

// Exportar historial
storageManager.exportHistory();
// Retorna: JSON string
```

**Estructura de entrada en historial:**

```javascript
{
    text: "5 km = 5000 m",
    value: 5,
    fromUnit: "km",
    toUnit: "m",
    result: 5000,
    category: "Longitud",
    time: "14:30:45"
}
```

---

### 5. **exercises.js**

**Responsabilidad:** Generar y verificar ejercicios

**Métodos principales:**

```javascript
// Generar 3 ejercicios aleatorios
exercisesManager.generateExercises();

// Generar un ejercicio de una categoría
exercisesManager.generateExercise(categoría);
// Retorna: { category, value, fromUnit, toUnit, answer, statement, solution }

// Generar valor aleatorio
exercisesManager.generateRandomValue(min, max);
// Retorna: number (máximo 2 decimales)

// Verificar respuesta
exercisesManager.verifyAnswer(exerciseId, respuestaUsuario);
// Retorna: { isCorrect, userAnswer, correctAnswer, message, solution }

// Obtener ejercicios
exercisesManager.getExercises();
// Retorna: Array

// Obtener un ejercicio
exercisesManager.getExercise(id);
// Retorna: Object
```

**Estructura de ejercicio:**

```javascript
{
    category: "length",
    value: 5.5,
    fromUnit: "km",
    toUnit: "m",
    answer: 5500,
    statement: "Convertir 5,5 km a m",
    solution: "5,5 km = 5500 m"
}
```

---

### 6. **app.js**

**Responsabilidad:** Inicializar y orquestar la aplicación

**Métodos principales:**

```javascript
// Inicializar aplicación
simelaApp.init();

// Obtener estadísticas
simelaApp.getStatistics();
// Retorna: { conversiones, ejercicios, categorias }

// Limpiar todos los datos
simelaApp.clearAllData();
```

---

## API de Funciones

### Conversión Rápida

```javascript
// Convertir 10 cm a mm
const resultado = converterLogic.convert(10, "length", "cm", "mm");
console.log(resultado); // 100

// Formatear resultado
const formateado = converterLogic.formatOutput(resultado);
console.log(formateado); // "100"
```

### Validación

```javascript
// Validar entrada
if (converterLogic.isValidInput("3,14")) {
  const valor = converterLogic.normalizeInput("3,14");
  console.log(valor); // 3.14
}
```

### Historial

```javascript
// Agregar a historial
storageManager.addToHistory(5, "km", "m", 5000, "Longitud");

// Ver historial
console.log(storageManager.getHistory());

// Obtener estadísticas
console.log(storageManager.getStatistics());
// { totalConversions: 1, categoriesByType: { Longitud: 1 } }
```

### Ejercicios

```javascript
// Generar ejercicios
exercisesManager.generateExercises();

// Ver ejercicios generados
exercisesManager.getExercises().forEach((ex) => {
  console.log(ex.statement);
});

// Verificar respuesta
const resultado = exercisesManager.verifyAnswer(0, "5500");
console.log(resultado);
// {
//   isCorrect: true,
//   userAnswer: 5500,
//   correctAnswer: 5500,
//   message: "¡Correcto!"
// }
```

---

## Estructura de Datos

### Categorías de Conversión

#### 1. **Longitud (length)**

```javascript
{
    'mm': { name: 'Milímetro', symbol: 'mm', toMeter: 0.001 },
    'cm': { name: 'Centímetro', symbol: 'cm', toMeter: 0.01 },
    'm': { name: 'Metro', symbol: 'm', toMeter: 1 },
    'km': { name: 'Kilómetro', symbol: 'km', toMeter: 1000 },
    'vara': { name: 'Vara histórica', symbol: 'vara', toMeter: 0.8359 },
    'legua': { name: 'Legua histórica', symbol: 'legua', toMeter: 5593 }
}
```

#### 2. **Masa (mass)**

```javascript
{
    'mg': { name: 'Miligramo', symbol: 'mg', toKg: 0.000001 },
    'g': { name: 'Gramo', symbol: 'g', toKg: 0.001 },
    'kg': { name: 'Kilogramo', symbol: 'kg', toKg: 1 },
    't': { name: 'Tonelada métrica', symbol: 't', toKg: 1000 },
    'libra': { name: 'Libra histórica', symbol: 'lb', toKg: 0.45359 }
}
```

#### 3. **Temperatura (temperature)**

```javascript
{
    'K': { name: 'Kelvin', symbol: 'K' },
    'C': { name: 'Celsius', symbol: '°C' },
    'F': { name: 'Fahrenheit', symbol: '°F' }
}
```

#### 4. **Superficie (area)**

```javascript
{
    'mm2': { name: 'Milímetro cuadrado', symbol: 'mm²', toM2: 0.000001 },
    'cm2': { name: 'Centímetro cuadrado', symbol: 'cm²', toM2: 0.0001 },
    'm2': { name: 'Metro cuadrado', symbol: 'm²', toM2: 1 },
    'ha': { name: 'Hectárea', symbol: 'ha', toM2: 10000 },
    'km2': { name: 'Kilómetro cuadrado', symbol: 'km²', toM2: 1000000 }
}
```

#### 5. **Volumen (volume)**

```javascript
{
    'mL': { name: 'Mililitro', symbol: 'mL', toM3: 0.000001 },
    'L': { name: 'Litro', symbol: 'L', toM3: 0.001 },
    'cm3': { name: 'Centímetro cúbico', symbol: 'cm³', toM3: 0.000001 },
    'm3': { name: 'Metro cúbico', symbol: 'm³', toM3: 1 },
    'kL': { name: 'Kilolitro', symbol: 'kL', toM3: 1 }
}
```

---

## Flujo de Datos

### 1. Flujo de Conversión

```
Usuario selecciona categoría
        ↓
onCategoryChange() → carga unidades disponibles
        ↓
Usuario ingresa valor
        ↓
validateConversionInputs() → valida entrada
        ↓
Usuario selecciona unidades y presiona Convertir
        ↓
onConvertClick() → normaliza entrada
        ↓
converterLogic.convert() → calcula resultado
        ↓
showResult() → formatea y muestra resultado
        ↓
storageManager.addToHistory() → guarda en localStorage
        ↓
updateHistoryDisplay() → actualiza historial en pantalla
```

### 2. Flujo de Ejercicios

```
Usuario presiona "Generar Nuevos Ejercicios"
        ↓
exercisesManager.generateExercises() → crea 3 aleatorios
        ↓
renderExercises() → dibuja en pantalla
        ↓
Usuario ingresa respuesta y presiona Verificar
        ↓
verifyExercise() → obtiene respuesta
        ↓
ejercicio.answer (±1%) → compara
        ↓
Muestra feedback (correcto/incorrecto)
        ↓
Si es correcto, deshabilita el input
```

---

## LocalStorage

### Estructura

```javascript
localStorage["simela_conversion_history"] = [
  {
    text: "5 km = 5000 m",
    value: 5,
    fromUnit: "km",
    toUnit: "m",
    result: 5000,
    category: "Longitud",
    time: "14:30:45",
  },
  // máximo 5 entradas
];
```

### Operaciones

```javascript
// Guardar
localStorage.setItem("simela_conversion_history", JSON.stringify(array));

// Cargar
const data = JSON.parse(localStorage.getItem("simela_conversion_history"));

// Limpiar
localStorage.removeItem("simela_conversion_history");
```

---

## Validación

### Entrada Numérica

```javascript
// Válido:
- "5"
- "5,14"
- "3,141592"
- "0,001"

// Inválido:
- "abc"
- "5.14" (punto decimal)
- "5,5,5" (múltiples comas)
- "" (vacío)
```

### Tolerancia en Ejercicios

```javascript
// Fórmula: Math.abs(respuestaUsuario - respuestaCorrecta) <= (respuestaCorrecta * 0.01)

// Ejemplo:
respuestaCorrecta = 5000
tolerancia = 50
respuestas válidas: 4950 - 5050
```

---

## Variables CSS Importantes

```css
:root {
  --color-primary: #1e3a8a;
  --color-secondary: #059669;
  --color-success: #10b981;
  --color-error: #ef4444;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    sans-serif;
  --spacing-md: 1rem;
  --transition-normal: 300ms ease-in-out;
}
```

---

## Resolución de Problemas de Desarrollo

### Debugging

```javascript
// Ver estado completo
window.simelaApp.getStatistics();

// Ver historial en localStorage
window.storageManager.getHistory();

// Ver ejercicios actuales
window.exercisesManager.getExercises();

// Probar conversión
window.converterLogic.convert(5, "length", "km", "m");

// Limpiar todo
window.simelaApp.clearAllData();
```

### Errores Comunes

| Error                          | Causa                       | Solución                                   |
| ------------------------------ | --------------------------- | ------------------------------------------ |
| "Cannot read property 'units'" | conversionData no cargado   | Verificar orden de scripts en HTML         |
| NaN en resultado               | Entrada no es número válido | Validar con `isValidInput()` primero       |
| Historial vacío                | localStorage deshabilitado  | Habilitar en navegador o modo incógnito    |
| Ejercicios no se generan       | Falta categoría o datos     | Ejecutar `generateExercises()` manualmente |

---

**Última actualización:** Diciembre 2025  
**Versión:** 1.0.0
