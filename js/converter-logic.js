/* ===================================
   LÓGICA DE CONVERSIÓN - converter-logic.js
   =================================== */

class ConverterLogic {
    constructor() {
        this.lastConversion = null;
    }

    /**
     * Convierte un valor de una unidad a otra
     * @param {number} value - Valor a convertir
     * @param {string} category - Categoría (length, mass, temperature, area, volume)
     * @param {string} fromUnit - Unidad origen
     * @param {string} toUnit - Unidad destino
     * @returns {number} Valor convertido
     */
    convert(value, category, fromUnit, toUnit) {
        if (!conversionData[category]) {
            throw new Error(`Categoría no válida: ${category}`);
        }

        if (!conversionData[category].units[fromUnit]) {
            throw new Error(`Unidad origen no válida: ${fromUnit}`);
        }

        if (!conversionData[category].units[toUnit]) {
            throw new Error(`Unidad destino no válida: ${toUnit}`);
        }

        if (fromUnit === toUnit) {
            return value;
        }

        const result = conversionData[category].formula(value, fromUnit, toUnit);
        
        this.lastConversion = {
            value,
            fromUnit,
            toUnit,
            result,
            category,
            timestamp: new Date()
        };

        return result;
    }

    /**
     * Obtiene las unidades disponibles para una categoría
     * @param {string} category - Categoría
     * @returns {Object} Unidades disponibles
     */
    getUnitsForCategory(category) {
        if (!conversionData[category]) {
            return {};
        }
        return conversionData[category].units;
    }

    /**
     * Obtiene todas las categorías disponibles
     * @returns {Array} Array de categorías
     */
    getCategories() {
        return Object.keys(conversionData);
    }

    /**
     * Obtiene información de una categoría
     * @param {string} category - Categoría
     * @returns {Object} Información de la categoría
     */
    getCategoryInfo(category) {
        return conversionData[category] || null;
    }

    /**
     * Valida si una entrada es un número válido
     * @param {string} input - Entrada a validar
     * @returns {boolean} True si es válido
     */
    isValidInput(input) {
        if (input === '' || input === null) return false;
        const normalized = input.replace(',', '.');
        return !isNaN(normalized) && isFinite(normalized);
    }

    /**
     * Normaliza la entrada (convierte coma a punto)
     * @param {string} input - Entrada
     * @returns {number} Número normalizado
     */
    normalizeInput(input) {
        return parseFloat(input.replace(',', '.'));
    }

    /**
     * Formatea un número con coma decimal
     * @param {number} value - Valor a formatear
     * @param {number} decimals - Decimales a mostrar
     * @returns {string} Número formateado
     */
    formatOutput(value, decimals = 6) {
        if (isNaN(value)) return '0';
        const rounded = Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
        return rounded.toString().replace('.', ',');
    }

    /**
     * Obtiene la fórmula de conversión entre dos unidades
     * @param {string} category - Categoría
     * @param {string} fromUnit - Unidad origen
     * @param {string} toUnit - Unidad destino
     * @returns {Object} Objeto con factor y fórmula
     */
    getConversionFormula(category, fromUnit, toUnit) {
        const categoryData = conversionData[category];
        
        if (category === 'temperature') {
            return this.getTemperatureFormula(fromUnit, toUnit);
        }

        const fromData = categoryData.units[fromUnit];
        const toData = categoryData.units[toUnit];

        let baseFactor;
        if (fromData.toMeter !== undefined) {
            baseFactor = fromData.toMeter / toData.toMeter;
        } else if (fromData.toKg !== undefined) {
            baseFactor = fromData.toKg / toData.toKg;
        } else if (fromData.toM2 !== undefined) {
            baseFactor = fromData.toM2 / toData.toM2;
        } else if (fromData.toM3 !== undefined) {
            baseFactor = fromData.toM3 / toData.toM3;
        }

        return {
            factor: baseFactor,
            formula: `1 ${fromData.symbol} = ${this.formatOutput(baseFactor)} ${toData.symbol}`,
            writingRule: categoryData.writingRule
        };
    }

    /**
     * Obtiene la fórmula de conversión de temperatura
     * @param {string} fromUnit - Unidad origen
     * @param {string} toUnit - Unidad destino
     * @returns {Object} Objeto con fórmula
     */
    getTemperatureFormula(fromUnit, toUnit) {
        const formulas = {
            'K|C': { formula: 'T(°C) = T(K) - 273,15' },
            'K|F': { formula: 'T(°F) = (T(K) - 273,15) × 9/5 + 32' },
            'C|K': { formula: 'T(K) = T(°C) + 273,15' },
            'C|F': { formula: 'T(°F) = T(°C) × 9/5 + 32' },
            'F|K': { formula: 'T(K) = (T(°F) - 32) × 5/9 + 273,15' },
            'F|C': { formula: 'T(°C) = (T(°F) - 32) × 5/9' }
        };
        
        return formulas[`${fromUnit}|${toUnit}`] || { formula: '' };
    }

    /**
     * Obtiene información sobre reglas de escritura
     * @param {string} category - Categoría
     * @returns {string} Regla de escritura
     */
    getWritingRule(category) {
        return conversionData[category]?.writingRule || '';
    }
}

// Instanciar la lógica
const converterLogic = new ConverterLogic();
