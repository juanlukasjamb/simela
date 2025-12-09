# Guía de Pruebas - SIMELA Conversor

## 🧪 Casos de Prueba

### 1. Pruebas de Conversor

#### 1.1 Conversión de Longitud

```
Categoría: Longitud

Caso 1: km a m
- Entrada: 5
- De: km
- A: m
- Resultado esperado: 5000 m
- Fórmula esperada: 1 km = 1000 m

Caso 2: cm a mm
- Entrada: 10
- De: cm
- A: mm
- Resultado esperado: 100 mm
- Fórmula esperada: 1 cm = 10 mm

Caso 3: m a km
- Entrada: 5000
- De: m
- A: km
- Resultado esperado: 5 km
- Fórmula esperada: 1 m = 0,001 km
```

#### 1.2 Conversión de Masa

```
Categoría: Masa

Caso 1: kg a g
- Entrada: 2
- De: kg
- A: g
- Resultado esperado: 2000 g
- Fórmula esperada: 1 kg = 1000 g

Caso 2: g a mg
- Entrada: 1,5
- De: g
- A: mg
- Resultado esperado: 1500 mg
```

#### 1.3 Conversión de Temperatura

```
Categoría: Temperatura

Caso 1: °C a K
- Entrada: 0
- De: C
- A: K
- Resultado esperado: 273,15 K

Caso 2: °C a °F
- Entrada: 25
- De: C
- A: F
- Resultado esperado: 77 °F

Caso 3: K a °C
- Entrada: 273,15
- De: K
- A: C
- Resultado esperado: 0 °C
```

#### 1.4 Conversión de Superficie

```
Categoría: Superficie

Caso 1: ha a m²
- Entrada: 1
- De: ha
- A: m2
- Resultado esperado: 10000 m²

Caso 2: m² a ha
- Entrada: 100000
- De: m2
- A: ha
- Resultado esperado: 10 ha
```

#### 1.5 Conversión de Volumen

```
Categoría: Volumen

Caso 1: L a mL
- Entrada: 2
- De: L
- A: mL
- Resultado esperado: 2000 mL

Caso 2: mL a cm³
- Entrada: 10
- De: mL
- A: cm3
- Resultado esperado: 10 cm³
```

---

### 2. Pruebas de Validación de Entrada

#### 2.1 Entrada Válida

```
✓ "5" → Válido
✓ "5,14" → Válido
✓ "0,001" → Válido
✓ "1000" → Válido
✓ "3,141592653589" → Válido (se redondea)
```

#### 2.2 Entrada Inválida

```
✗ "" (vacío) → Desabilita convertir
✗ "abc" → Desabilita convertir
✗ "5.14" (punto decimal) → Desabilita convertir
✗ "5,5,5" (múltiples comas) → Desabilita convertir
✗ "km" (texto) → Desabilita convertir
```

#### 2.3 Campos Requeridos

```
Si falta:
- Categoría → Botón deshabilitado
- Valor → Botón deshabilitado
- Unidad origen → Botón deshabilitado
- Unidad destino → Botón deshabilitado
```

---

### 3. Pruebas de Interfaz

#### 3.1 Cambio de Categoría

```
Categoría → Longitud
✓ Se cargan unidades de longitud
✓ Se limpian campos previos
✓ Se deshabilita botón convertir

Categoría → Masa
✓ Se cambian las opciones de unidades
✓ Se mantiene el comportamiento
```

#### 3.2 Botón Limpiar

```
Después de conversión:
- Presiona "Limpiar"
✓ Se vacía el campo de entrada
✓ Se reinicia la categoría
✓ Se oculta el área de resultado
✓ Se deshabilitan selectores de unidades
✓ El foco vuelve al input de valor
```

#### 3.3 Resultado de Conversión

```
Después de convertir 5 km a m:
✓ Se muestra "5 km = 5000 m"
✓ Se muestra fórmula "1 km = 1000 m"
✓ Se muestra nota de escritura correcta
✓ El área de resultado es visible
✓ El contenedor tiene color verde (éxito)
```

---

### 4. Pruebas de Historial

#### 4.1 Agregar al Historial

```
Después de conversión:
✓ Se agrega automáticamente al historial
✓ Se muestra en la lista del historial
✓ Se ve la hora de la conversión
✓ Se muestra el cálculo (5 km = 5000 m)
```

#### 4.2 Límite de Historial

```
Después de 5 conversiones:
- Se agrega la 6ta conversión
✓ Se elimina la más antigua
✓ Solo hay máximo 5 en la lista
```

#### 4.3 Persistencia

```
1. Abre la aplicación
2. Realiza conversiones
3. Cierra el navegador
4. Reabre la aplicación
✓ El historial sigue ahí
✓ Se cargan desde localStorage
```

#### 4.4 Limpiar Historial

```
Con historial cargado:
- Presiona "Limpiar Historial"
✓ Se vacía la lista
✓ Se muestra "No hay conversiones realizadas aún"
✓ Se elimina de localStorage
```

---

### 5. Pruebas de Ejercicios

#### 5.1 Generación de Ejercicios

```
Al cargar la página:
✓ Se generan 3 ejercicios automáticamente
✓ Cada uno tiene un enunciado diferente
✓ Los números son aleatorios (±1 al cambiar)

Presionando "Generar Nuevos Ejercicios":
✓ Se crean 3 nuevos ejercicios
✓ Son diferentes a los anteriores
✓ Se limpian las respuestas previas
```

#### 5.2 Verificación Correcta

```
Ejercicio: "Convertir 5,5 km a m"
- Ingresa: "5500"
- Presiona Verificar
✓ Muestra "✓ ¡Correcto! Excelente trabajo."
✓ Feedback en verde
✓ Input se deshabilita
```

#### 5.3 Verificación con Tolerancia

```
Ejercicio respuesta exacta: 5500
- Ingresa: "5545" (1% de tolerancia)
✓ Se acepta como correcto
- Ingresa: "5600" (más de 1%)
✗ Se rechaza como incorrecto
```

#### 5.4 Verificación Incorrecta

```
Ejercicio: "Convertir 5,5 km a m"
- Ingresa: "5"
- Presiona Verificar
✓ Muestra "✗ Incorrecto. La respuesta es 5500 m"
✓ Feedback en rojo
✓ Se muestra la solución
✓ Input permanece habilitado para reintentar
```

#### 5.5 Entrada Inválida en Ejercicio

```
- Ingresa: "abc"
- Presiona Verificar
✓ Se marca como incorrecto
✓ Se muestra la respuesta correcta
```

---

### 6. Pruebas de Formato

#### 6.1 Números con Coma Decimal

```
Conversión:
- Entrada: "3,14"
✓ Se acepta como 3.14
✓ Resultado: "9,42" (con coma)
✓ En historial: "3,14 m = 9,42 m" (con coma)
```

#### 6.2 Redondeo

```
Resultado con muchos decimales:
- Conversión que genera: 3.141592653...
✓ Se redondea a 6 decimales: 3,141592
✓ En cálculos se usa valor exacto
```

#### 6.3 Escritura Correcta

```
Después de conversión:
✓ Se muestra nota SIMELA
✓ Ejemplo: "Los símbolos de longitud se escriben sin punto ni plural"
✓ Nota diferente según la categoría
```

---

### 7. Pruebas de Responsividad

#### 7.1 Desktop (>1200px)

```
✓ Layout de 2 columnas donde aplique
✓ Fuentes tamaño normal
✓ Espaciado amplio
✓ Tabla completa visible
✓ Todos los elementos alineados
```

#### 7.2 Tablet (768px - 1200px)

```
✓ Grid se ajusta a 1-2 columnas
✓ Botones con ancho adaptado
✓ Tabla sigue visible
✓ Fuentes un poco más pequeñas
```

#### 7.3 Móvil (480px - 768px)

```
✓ Layout de 1 columna
✓ Botones full-width
✓ Fuentes redimensionadas
✓ Tabla con scroll horizontal
✓ Espacio reducido pero usable
```

#### 7.4 Ultra móvil (<320px)

```
✓ Sigue siendo funcional
✓ No hay overflow horizontal
✓ Texto legible
✓ Botones tocables
```

---

### 8. Pruebas de Accesibilidad

#### 8.1 Navegación por Teclado

```
Tab: Navega por todos los elementos
✓ Input → Selects → Botones → Elementos interactivos

Alt + C: Va al conversor
✓ Scroll a la sección

Alt + H: Va al historial
✓ Scroll a la sección

Alt + E: Va a ejercicios
✓ Scroll a la sección

Enter en input: Convierte
✓ Inicia conversión sin presionar botón

Enter en ejercicio: Verifica
✓ Verifica respuesta sin presionar botón
```

#### 8.2 Etiquetas y Descripciones

```
✓ Todos los inputs tienen labels
✓ Aria-labels donde corresponde
✓ Textos descriptivos claros
```

---

### 9. Pruebas de Navegador

#### 9.1 Chrome

```
✓ Se carga correctamente
✓ CSS se aplica
✓ JavaScript funciona
✓ LocalStorage guarda datos
```

#### 9.2 Firefox

```
✓ Se carga correctamente
✓ CSS se aplica
✓ JavaScript funciona
✓ LocalStorage guarda datos
```

#### 9.3 Safari (macOS)

```
✓ Se carga correctamente
✓ CSS se aplica
✓ JavaScript funciona
✓ LocalStorage guarda datos
```

#### 9.4 Edge

```
✓ Se carga correctamente
✓ CSS se aplica
✓ JavaScript funciona
✓ LocalStorage guarda datos
```

---

### 10. Pruebas de Rendimiento

#### 10.1 Velocidad de Carga

```
✓ Página carga en < 1 segundo
✓ Interactividad inmediata
✓ Sin lag en conversiones
```

#### 10.2 Memoria

```
✓ Uso mínimo de RAM
✓ No hay memory leaks
✓ Sin freezing al generar ejercicios
```

#### 10.3 LocalStorage

```
✓ Historial se guarda rápido
✓ Se carga rápido al iniciar
✓ No afecta rendimiento
```

---

## 📋 Checklist de Pruebas

Antes de liberar el proyecto:

```
[ ] Todas las conversiones calculan correctamente
[ ] La validación de entrada funciona
[ ] El historial se guarda y carga
[ ] Los ejercicios se generan aleatoriamente
[ ] La verificación de ejercicios es correcta
[ ] El diseño es responsive en todos los tamaños
[ ] Los atajos de teclado funcionan
[ ] No hay errores en consola
[ ] Funciona en Chrome
[ ] Funciona en Firefox
[ ] Funciona en Safari
[ ] Funciona en Edge
[ ] El footer muestra año dinámico
[ ] Los símbolos se muestran correctamente
[ ] La tabla de unidades se ve bien
[ ] Los colores del tema son consistentes
```

---

## 🐛 Reporte de Bugs

Si encuentras un problema:

1. Anota los pasos para reproducirlo
2. Nota el navegador y versión
3. Toma screenshot si es posible
4. Abre la consola (F12) y nota errores
5. Reporta:
   - Comportamiento esperado
   - Comportamiento actual
   - Pasos para reproducir
   - Información del navegador

---

**Última actualización:** Diciembre 2025
