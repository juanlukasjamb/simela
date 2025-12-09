# Instrucciones para Ejecutar el Proyecto SIMELA

## 🚀 Opción 1: Abrir directamente en el navegador (Más simple)

1. Navega a la carpeta del proyecto: `juan lucas damus\simela\`
2. Haz doble clic en `index.html`
3. La aplicación se abrirá en tu navegador por defecto

**Ventaja:** Sin necesidad de configuración adicional

## 🌐 Opción 2: Usar un servidor local (Recomendado para desarrollo)

### Con Python 3:

```bash
# Navega a la carpeta del proyecto
cd "c:\Users\edu\OneDrive\Escritorio\juan lucas damus\simela"

# Inicia un servidor en el puerto 8000
python -m http.server 8000

# Luego abre en tu navegador: http://localhost:8000
```

### Con Python 2:

```bash
python -m SimpleHTTPServer 8000
```

### Con Node.js (si tienes instalado):

```bash
# Instalar http-server globalmente (una sola vez)
npm install -g http-server

# Luego ejecutar
http-server -p 8000
```

### Con PHP:

```bash
php -S localhost:8000
```

## 💻 Opción 3: Usar VS Code (Recomendado)

1. Abre la carpeta `simela` en Visual Studio Code
2. Instala la extensión "Live Server" (Five Server)
3. Haz clic derecho en `index.html`
4. Selecciona "Open with Live Server"
5. La aplicación se abrirá automáticamente en `http://localhost:5500`

## ✅ Verificación de Funcionamiento

Una vez abierta la aplicación, verifica:

1. ✓ Puedes ver el header con los datos institucionales
2. ✓ Se carga la información sobre SIMELA correctamente
3. ✓ Puedes seleccionar una categoría en el conversor
4. ✓ Se cargan las unidades disponibles
5. ✓ Funciona la conversión (ej: 5 km a m)
6. ✓ El historial se guarda al conversar
7. ✓ Los ejercicios se generan aleatoriamente
8. ✓ Puedes resolver ejercicios y recibir feedback

## 🔧 Solución de Problemas

### "No se carga la página"

- Verifica que la ruta sea correcta
- Prueba con un navegador diferente
- Asegúrate de tener JavaScript habilitado

### "Los estilos no se cargan correctamente"

- Limpia la caché del navegador (Ctrl+Shift+Delete)
- Recarga la página (F5 o Ctrl+R)

### "No se guarda el historial"

- Verifica que localStorage esté habilitado
- No estés en modo incógnito/privado
- Revisa la consola (F12) para mensajes de error

### "Los ejercicios no funcionan"

- Asegúrate de que JavaScript esté habilitado
- Revisa la consola del navegador (F12)
- Intenta con otro navegador

## 📊 Recursos del Sistema

- **Tamaño total:** Aproximadamente 100KB (sin contar servidor)
- **Consumo de memoria:** Mínimo (sin frameworks pesados)
- **Requisitos:** Solo un navegador moderno

## 🌍 Acceso Remoto

Si quieres compartir la aplicación en una red:

```bash
# Con Python 3 (escucha en todas las interfaces)
python -m http.server 8000 --bind 0.0.0.0

# Luego otros usuarios pueden acceder a:
# http://tu-ip-local:8000
```

Para encontrar tu IP local:

```powershell
# En PowerShell
ipconfig
# Busca IPv4 Address (ejemplo: 192.168.1.100)
```

## 🎯 Atajos de Teclado

- **Alt + C:** Ir al conversor
- **Alt + H:** Ir al historial
- **Alt + E:** Ir a ejercicios
- **Enter:** Convertir o verificar ejercicio (cuando está el foco en un campo)

## 📝 Notas Importantes

1. **Sin dependencias externas:** La aplicación es 100% HTML, CSS y JavaScript puro
2. **Sin servidor backend necesario:** Todo funciona en el navegador del cliente
3. **Privacidad:** Los datos de historial se guardan en localStorage del navegador
4. **Compatible:** Funciona en Chrome, Firefox, Safari y Edge (versiones modernas)

## 🔗 Referencias

- HTML5 Semántico: https://developer.mozilla.org/es/docs/Web/HTML
- CSS3 Moderno: https://developer.mozilla.org/es/docs/Web/CSS
- JavaScript ES6+: https://developer.mozilla.org/es/docs/Web/JavaScript
- SIMELA: https://www.inti.gob.ar/

---

¿Tienes problemas? Abre la consola del navegador (F12) y revisa los mensajes de error.
