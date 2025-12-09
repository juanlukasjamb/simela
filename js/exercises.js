/* ===================================
   GESTOR DE EJERCICIOS - exercises.js
   =================================== */

class ExercisesManager {
    constructor() {
        this.exercises = [];
        this.exerciseDefinitions = {
            length: [
                { fromUnit: 'km', toUnit: 'm', minValue: 1, maxValue: 100 },
                { fromUnit: 'm', toUnit: 'cm', minValue: 10, maxValue: 1000 },
                { fromUnit: 'mm', toUnit: 'cm', minValue: 100, maxValue: 5000 },
                { fromUnit: 'km', toUnit: 'cm', minValue: 0.5, maxValue: 10 }
            ],
            mass: [
                { fromUnit: 'kg', toUnit: 'g', minValue: 0.5, maxValue: 100 },
                { fromUnit: 'g', toUnit: 'mg', minValue: 1, maxValue: 500 },
                { fromUnit: 't', toUnit: 'kg', minValue: 0.1, maxValue: 50 },
                { fromUnit: 'kg', toUnit: 'mg', minValue: 0.001, maxValue: 10 }
            ],
            area: [
                { fromUnit: 'ha', toUnit: 'm2', minValue: 0.5, maxValue: 100 },
                { fromUnit: 'm2', toUnit: 'cm2', minValue: 10, maxValue: 10000 },
                { fromUnit: 'km2', toUnit: 'ha', minValue: 0.1, maxValue: 50 }
            ],
            volume: [
                { fromUnit: 'L', toUnit: 'mL', minValue: 0.5, maxValue: 1000 },
                { fromUnit: 'm3', toUnit: 'L', minValue: 0.1, maxValue: 100 },
                { fromUnit: 'mL', toUnit: 'cm3', minValue: 10, maxValue: 5000 }
            ],
            temperature: [
                { fromUnit: 'C', toUnit: 'K', minValue: -273.15, maxValue: 100 },
                { fromUnit: 'C', toUnit: 'F', minValue: -50, maxValue: 50 },
                { fromUnit: 'K', toUnit: 'C', minValue: 273.15, maxValue: 373.15 }
            ]
        };
    }

    /**
     * Genera 3 ejercicios aleatorios
     */
    generateExercises() {
        this.exercises = [];
        const categories = Object.keys(this.exerciseDefinitions);

        // Generar un ejercicio de cada tipo de categoría (o menos si no hay suficientes)
        for (let i = 0; i < 3 && i < categories.length; i++) {
            const category = categories[Math.floor(Math.random() * categories.length)];
            const exercise = this.generateExercise(category);
            this.exercises.push(exercise);
        }

        // Si no tenemos 3 ejercicios, llenar con más aleatorios
        while (this.exercises.length < 3) {
            const category = categories[Math.floor(Math.random() * categories.length)];
            const exercise = this.generateExercise(category);
            this.exercises.push(exercise);
        }
    }

    /**
     * Genera un ejercicio para una categoría específica
     * @param {string} category - Categoría
     * @returns {Object} Ejercicio generado
     */
    generateExercise(category) {
        const definitions = this.exerciseDefinitions[category];
        const definition = definitions[Math.floor(Math.random() * definitions.length)];
        
        const value = this.generateRandomValue(definition.minValue, definition.maxValue);
        const answer = converterLogic.convert(
            value,
            category,
            definition.fromUnit,
            definition.toUnit
        );

        const fromUnitSymbol = conversionData[category].units[definition.fromUnit].symbol;
        const toUnitSymbol = conversionData[category].units[definition.toUnit].symbol;

        return {
            category,
            value,
            fromUnit: definition.fromUnit,
            toUnit: definition.toUnit,
            answer,
            statement: `Convertir ${this.formatNumber(value)} ${fromUnitSymbol} a ${toUnitSymbol}`,
            solution: `${this.formatNumber(value)} ${fromUnitSymbol} = ${this.formatNumber(answer)} ${toUnitSymbol}`
        };
    }

    /**
     * Genera un valor aleatorio entre min y max
     * @param {number} min - Valor mínimo
     * @param {number} max - Valor máximo
     * @returns {number} Valor aleatorio
     */
    generateRandomValue(min, max) {
        // Generar un número decimal aleatorio
        const random = Math.random() * (max - min) + min;
        
        // Redondear a máximo 2 decimales
        return Math.round(random * 100) / 100;
    }

    /**
     * Formatea un número con coma decimal
     * @param {number} value - Valor
     * @returns {string} Número formateado
     */
    formatNumber(value) {
        if (isNaN(value)) return '0';
        const rounded = Math.round(value * 100) / 100;
        return rounded.toString().replace('.', ',');
    }

    /**
     * Verifica la respuesta de un ejercicio
     * @param {number} exerciseId - ID del ejercicio
     * @param {string} userAnswer - Respuesta del usuario
     * @returns {Object} Resultado de la verificación
     */
    verifyAnswer(exerciseId, userAnswer) {
        if (exerciseId < 0 || exerciseId >= this.exercises.length) {
            return { isCorrect: false, message: 'Ejercicio no válido' };
        }

        const exercise = this.exercises[exerciseId];
        const userValue = parseFloat(userAnswer.replace(',', '.'));

        if (isNaN(userValue)) {
            return { isCorrect: false, message: 'Debes ingresar un número válido' };
        }

        // Permitir 1% de tolerancia
        const tolerance = Math.abs(exercise.answer * 0.01);
        const isCorrect = Math.abs(userValue - exercise.answer) <= tolerance;

        return {
            isCorrect,
            userAnswer: userValue,
            correctAnswer: exercise.answer,
            message: isCorrect 
                ? '¡Correcto!' 
                : `Incorrecto. La respuesta es ${this.formatNumber(exercise.answer)} ${conversionData[exercise.category].units[exercise.toUnit].symbol}`,
            solution: exercise.solution
        };
    }

    /**
     * Obtiene todos los ejercicios
     * @returns {Array} Array de ejercicios
     */
    getExercises() {
        return this.exercises;
    }

    /**
     * Obtiene un ejercicio específico
     * @param {number} id - ID del ejercicio
     * @returns {Object} Ejercicio
     */
    getExercise(id) {
        return this.exercises[id] || null;
    }
}

// Instanciar el gestor de ejercicios
const exercisesManager = new ExercisesManager();
