/* ===================================
   GESTOR DE ALMACENAMIENTO - storage-manager.js
   =================================== */

class StorageManager {
    constructor() {
        this.historyKey = 'simela_conversion_history';
        this.maxHistory = 5;
        this.history = this.loadHistory();
    }

    /**
     * Carga el historial desde localStorage
     * @returns {Array} Historial de conversiones
     */
    loadHistory() {
        try {
            const stored = localStorage.getItem(this.historyKey);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error cargando historial:', error);
            return [];
        }
    }

    /**
     * Guarda el historial en localStorage
     */
    saveHistory() {
        try {
            localStorage.setItem(this.historyKey, JSON.stringify(this.history));
        } catch (error) {
            console.error('Error guardando historial:', error);
        }
    }

    /**
     * Agrega una conversión al historial
     * @param {number} value - Valor original
     * @param {string} fromUnit - Unidad origen
     * @param {string} toUnit - Unidad destino
     * @param {number} result - Resultado
     * @param {string} category - Categoría
     */
    addToHistory(value, fromUnit, toUnit, result, category) {
        const entry = {
            text: `${this.formatNumber(value)} ${this.getUnitSymbol(fromUnit)} = ${this.formatNumber(result)} ${this.getUnitSymbol(toUnit)}`,
            value,
            fromUnit,
            toUnit,
            result,
            category,
            time: this.formatTime(new Date())
        };

        this.history.unshift(entry);

        // Mantener solo las últimas 5 conversiones
        if (this.history.length > this.maxHistory) {
            this.history.pop();
        }

        this.saveHistory();
        this.updateUI();
    }

    /**
     * Obtiene el símbolo de una unidad
     * @param {string} unit - Unidad
     * @returns {string} Símbolo
     */
    getUnitSymbol(unit) {
        for (const category in conversionData) {
            if (conversionData[category].units[unit]) {
                return conversionData[category].units[unit].symbol;
            }
        }
        return unit;
    }

    /**
     * Formatea un número con coma decimal
     * @param {number} value - Valor
     * @returns {string} Número formateado
     */
    formatNumber(value) {
        if (isNaN(value)) return '0';
        const rounded = Math.round(value * 1000000) / 1000000;
        return rounded.toString().replace('.', ',');
    }

    /**
     * Formatea la hora actual
     * @param {Date} date - Fecha
     * @returns {string} Hora formateada
     */
    formatTime(date) {
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        return `${hours}:${minutes}:${seconds}`;
    }

    /**
     * Limpia todo el historial
     */
    clearHistory() {
        this.history = [];
        this.saveHistory();
        this.updateUI();
    }

    /**
     * Obtiene el historial completo
     * @returns {Array} Historial
     */
    getHistory() {
        return this.history;
    }

    /**
     * Actualiza la interfaz del historial
     */
    updateUI() {
        if (window.uiManager) {
            window.uiManager.updateHistoryDisplay(this.history);
        }
    }

    /**
     * Obtiene una estadística del historial
     * @returns {Object} Estadísticas
     */
    getStatistics() {
        const stats = {
            totalConversions: this.history.length,
            categoriesByType: {}
        };

        this.history.forEach(entry => {
            stats.categoriesByType[entry.category] = 
                (stats.categoriesByType[entry.category] || 0) + 1;
        });

        return stats;
    }

    /**
     * Exporta el historial como JSON
     * @returns {string} JSON del historial
     */
    exportHistory() {
        return JSON.stringify(this.history, null, 2);
    }
}

// Instanciar el gestor de almacenamiento
const storageManager = new StorageManager();
