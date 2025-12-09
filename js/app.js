/* ===================================
   APLICACIÓN PRINCIPAL - app.js
   =================================== */

/**
 * Aplicación SIMELA - Conversor educativo del Sistema Métrico Legal Argentino
 * 
 * Esta aplicación proporciona una herramienta interactiva para aprender
 * y practicar conversiones del SIMELA.
 */

class SIMELAApp {
    constructor() {
        this.initialized = false;
    }

    /**
     * Inicializa la aplicación
     */
    init() {
        if (this.initialized) return;

        try {
            // Inicializar UI Manager
            uiManager.init();
            
            // Inicializar Storage Manager
            window.storageManager = storageManager;
            
            // Inicializar Exercises Manager
            window.exercisesManager = exercisesManager;
            
            // Hacer disponibles los gestores globalmente
            window.converterLogic = converterLogic;
            window.uiManager = uiManager;
            
            // Generar ejercicios iniciales
            exercisesManager.generateExercises();
            uiManager.renderExercises(exercisesManager.exercises);
            
            // Cargar historial en la UI
            uiManager.updateHistoryDisplay(storageManager.history);
            
            this.initialized = true;
            console.log('✓ SIMELA App inicializada correctamente');
            
            // Log de información
            this.logAppInfo();
        } catch (error) {
            console.error('Error inicializando SIMELA App:', error);
            this.handleInitializationError(error);
        }
    }

    /**
     * Registra información de la aplicación en la consola
     */
    logAppInfo() {
        console.group('SIMELA App - Información');
        console.log('Versión: 1.0.0');
        console.log('Autor: Juan Lucas Damus Jambrina');
        console.log('Institución: Instituto Superior Santa María - 4to año Robótica');
        console.log('Materia: Taller de Programación 1');
        console.log('Categorías disponibles:', converterLogic.getCategories());
        console.log('Historial guardado:', storageManager.history.length, 'conversiones');
        console.log('Ejercicios cargados:', exercisesManager.exercises.length);
        console.groupEnd();
    }

    /**
     * Maneja errores de inicialización
     * @param {Error} error - Error ocurrido
     */
    handleInitializationError(error) {
        console.error('SIMELA App - Error durante la inicialización:', error);
        // En una aplicación real, mostrar un mensaje de error al usuario
        const errorMsg = document.createElement('div');
        errorMsg.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #ef4444; color: white; padding: 1rem; border-radius: 0.5rem; z-index: 9999;';
        errorMsg.textContent = 'Error al inicializar la aplicación. Por favor, recarga la página.';
        document.body.appendChild(errorMsg);
    }

    /**
     * Obtiene estadísticas de uso
     * @returns {Object} Estadísticas
     */
    getStatistics() {
        return {
            conversiones: storageManager.getStatistics(),
            ejercicios: exercisesManager.exercises.length,
            categorias: converterLogic.getCategories().length
        };
    }

    /**
     * Limpia todos los datos (para testing)
     */
    clearAllData() {
        storageManager.clearHistory();
        uiManager.onClearClick();
        console.log('Todos los datos han sido limpiados');
    }
}

/**
 * Espera a que el DOM esté completamente cargado
 * y luego inicializa la aplicación
 */
document.addEventListener('DOMContentLoaded', () => {
    const app = new SIMELAApp();
    app.init();
    
    // Hacer la app disponible globalmente para debugging
    window.simelaApp = app;
});

/**
 * Event listeners globales para mejora de UX
 */

// Prevenir comportamientos por defecto indeseados
document.addEventListener('drop', (e) => {
    if (e.target.matches('input')) {
        e.preventDefault();
    }
});

// Mejorar accesibilidad
document.addEventListener('keydown', (e) => {
    // Alt + C: Enfocar convertidor
    if (e.altKey && e.key === 'c') {
        e.preventDefault();
        if (window.uiManager) {
            window.uiManager.categorySelect.focus();
        }
    }
    
    // Alt + H: Enfocar historial (scroll a historial)
    if (e.altKey && e.key === 'h') {
        e.preventDefault();
        const historySection = document.getElementById('history');
        if (historySection) {
            historySection.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    // Alt + E: Enfocar ejercicios (scroll a ejercicios)
    if (e.altKey && e.key === 'e') {
        e.preventDefault();
        const exercisesSection = document.getElementById('exercises');
        if (exercisesSection) {
            exercisesSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

/**
 * Log de información para developers
 */
console.log('%c SIMELA - Sistema Métrico Legal Argentino', 'font-size: 18px; font-weight: bold; color: #1e3a8a;');
console.log('%c Herramienta educativa interactiva', 'font-size: 14px; color: #059669;');
console.log('%c Accesos rápidos:', 'font-weight: bold;');
console.log('  Alt + C: Ir al convertidor');
console.log('  Alt + H: Ir al historial');
console.log('  Alt + E: Ir a ejercicios');
console.log('%c Función: window.simelaApp', 'color: #3b82f6;');
