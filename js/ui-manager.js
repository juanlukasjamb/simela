/* ===================================
   GESTOR DE INTERFAZ - ui-manager.js
   =================================== */

class UIManager {
    constructor() {
        this.categorySelect = document.getElementById('category-select');
        this.inputValue = document.getElementById('input-value');
        this.fromUnit = document.getElementById('from-unit');
        this.toUnit = document.getElementById('to-unit');
        this.convertBtn = document.getElementById('convert-btn');
        this.clearBtn = document.getElementById('clear-btn');
        this.resultArea = document.getElementById('result-area');
        this.resultValue = document.getElementById('result-value');
        this.resultFormula = document.getElementById('result-formula');
        this.resultNote = document.getElementById('result-note');
        this.clearHistoryBtn = document.getElementById('clear-history-btn');
        this.historyList = document.getElementById('history-list');
        this.exercisesList = document.getElementById('exercises-list');
        this.newExercisesBtn = document.getElementById('new-exercises-btn');
        this.currentYear = document.getElementById('current-year');
    }

    init() {
        this.setupEventListeners();
        this.setCurrentYear();
    }

    setupEventListeners() {
        this.categorySelect.addEventListener('change', () => this.onCategoryChange());
        this.fromUnit.addEventListener('change', () => this.validateConversionInputs());
        this.toUnit.addEventListener('change', () => this.validateConversionInputs());
        this.inputValue.addEventListener('input', () => this.validateConversionInputs());
        this.inputValue.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !this.convertBtn.disabled) {
                this.convertBtn.click();
            }
        });
        this.convertBtn.addEventListener('click', () => this.onConvertClick());
        this.clearBtn.addEventListener('click', () => this.onClearClick());
        this.clearHistoryBtn.addEventListener('click', () => this.onClearHistoryClick());
        this.newExercisesBtn.addEventListener('click', () => this.onNewExercisesClick());
    }

    onCategoryChange() {
        const category = this.categorySelect.value;
        
        if (!category) {
            this.fromUnit.disabled = true;
            this.toUnit.disabled = true;
            this.convertBtn.disabled = true;
            this.fromUnit.innerHTML = '<option value="">Selecciona unidad origen</option>';
            this.toUnit.innerHTML = '<option value="">Selecciona unidad destino</option>';
            this.resultArea.classList.add('hidden');
            return;
        }

        const units = conversionData[category].units;
        let optionsHtml = '<option value="">Selecciona unidad</option>';
        
        for (const [key, unit] of Object.entries(units)) {
            optionsHtml += `<option value="${key}">${unit.name} (${unit.symbol})</option>`;
        }

        this.fromUnit.innerHTML = optionsHtml;
        this.toUnit.innerHTML = optionsHtml;
        this.fromUnit.disabled = false;
        this.toUnit.disabled = false;
        this.inputValue.value = '';
        this.resultArea.classList.add('hidden');
        this.validateConversionInputs();
    }

    validateConversionInputs() {
        const hasCategory = this.categorySelect.value !== '';
        const hasValue = this.inputValue.value.trim() !== '';
        const hasFromUnit = this.fromUnit.value !== '';
        const hasToUnit = this.toUnit.value !== '';
        const isValidNumber = this.isValidNumber(this.inputValue.value);

        this.convertBtn.disabled = !(hasCategory && hasValue && hasFromUnit && hasToUnit && isValidNumber);
    }

    isValidNumber(value) {
        if (value === '') return false;
        const normalizedValue = value.replace(',', '.');
        return !isNaN(normalizedValue) && isFinite(normalizedValue) && normalizedValue !== '';
    }

    onConvertClick() {
        const category = this.categorySelect.value;
        const rawValue = this.inputValue.value;
        const value = parseFloat(rawValue.replace(',', '.'));
        const fromUnit = this.fromUnit.value;
        const toUnit = this.toUnit.value;

        if (fromUnit === toUnit) {
            this.showResult(value, fromValue, fromUnit, toUnit, 1);
            return;
        }

        if (category === 'temperature') {
            this.performTemperatureConversion(value, fromUnit, toUnit);
        } else {
            this.performStandardConversion(category, value, fromUnit, toUnit);
        }
    }

    performStandardConversion(category, value, fromUnit, toUnit) {
        const result = conversionData[category].formula(value, fromUnit, toUnit);
        this.showResult(value, fromUnit, toUnit, result);
        
        // Guardar en historial
        if (window.storageManager) {
            window.storageManager.addToHistory(
                value,
                fromUnit,
                toUnit,
                result,
                conversionData[category].name
            );
        }
    }

    performTemperatureConversion(value, fromUnit, toUnit) {
        const result = conversionData.temperature.formula(value, fromUnit, toUnit);
        this.showResult(value, fromUnit, toUnit, result);
        
        if (window.storageManager) {
            window.storageManager.addToHistory(
                value,
                fromUnit,
                toUnit,
                result,
                'Temperatura'
            );
        }
    }

    showResult(value, fromUnit, toUnit, result) {
        const category = this.categorySelect.value;
        const categoryData = conversionData[category];
        const fromUnitName = categoryData.units[fromUnit].symbol;
        const toUnitName = categoryData.units[toUnit].symbol;
        
        const formattedValue = this.formatNumber(value);
        const formattedResult = this.formatNumber(result);

        this.resultValue.textContent = `${formattedValue} ${fromUnitName} = ${formattedResult} ${toUnitName}`;
        
        if (fromUnit !== toUnit) {
            const conversionFactor = category === 'temperature' 
                ? this.getTemperatureFormula(fromUnit, toUnit)
                : this.getConversionFormula(category, fromUnit, toUnit);
            this.resultFormula.textContent = `Fórmula: ${conversionFactor}`;
        } else {
            this.resultFormula.textContent = '';
        }

        this.resultNote.textContent = `✓ ${categoryData.writingRule}`;
        this.resultArea.classList.remove('hidden');
    }

    getConversionFormula(category, fromUnit, toUnit) {
        const fromUnitData = conversionData[category].units[fromUnit];
        const toUnitData = conversionData[category].units[toUnit];
        const factor = toUnitData.name.includes('Kelvin') 
            ? (toUnitData.toM3 || toUnitData.toM2 || toUnitData.toKg || toUnitData.toMeter) / (fromUnitData.toM3 || fromUnitData.toM2 || fromUnitData.toKg || fromUnitData.toMeter)
            : (toUnitData.toM3 || toUnitData.toM2 || toUnitData.toKg || toUnitData.toMeter) / (fromUnitData.toM3 || fromUnitData.toM2 || fromUnitData.toKg || fromUnitData.toMeter);
        const roundedFactor = this.formatNumber(factor);
        return `1 ${fromUnitData.symbol} = ${roundedFactor} ${toUnitData.symbol}`;
    }

    getTemperatureFormula(fromUnit, toUnit) {
        const formulas = {
            'K|C': 'T(°C) = T(K) - 273,15',
            'K|F': 'T(°F) = (T(K) - 273,15) × 9/5 + 32',
            'C|K': 'T(K) = T(°C) + 273,15',
            'C|F': 'T(°F) = T(°C) × 9/5 + 32',
            'F|K': 'T(K) = (T(°F) - 32) × 5/9 + 273,15',
            'F|C': 'T(°C) = (T(°F) - 32) × 5/9'
        };
        return formulas[`${fromUnit}|${toUnit}`] || '';
    }

    formatNumber(value) {
        if (isNaN(value)) return '0';
        const rounded = Math.round(value * 1000000) / 1000000;
        return rounded.toString().replace('.', ',');
    }

    onClearClick() {
        this.categorySelect.value = '';
        this.inputValue.value = '';
        this.fromUnit.value = '';
        this.toUnit.value = '';
        this.resultArea.classList.add('hidden');
        this.fromUnit.disabled = true;
        this.toUnit.disabled = true;
        this.convertBtn.disabled = true;
        this.inputValue.focus();
    }

    onClearHistoryClick() {
        if (window.storageManager) {
            window.storageManager.clearHistory();
            this.updateHistoryDisplay([]);
        }
    }

    updateHistoryDisplay(history) {
        if (history.length === 0) {
            this.historyList.innerHTML = '<li class="history-empty">No hay conversiones realizadas aún</li>';
            return;
        }

        this.historyList.innerHTML = history.map((item, index) => `
            <li class="history-item">
                <div class="history-item-text">${item.text}</div>
                <div class="history-item-time">${item.time}</div>
            </li>
        `).reverse().join('');
    }

    onNewExercisesClick() {
        if (window.exercisesManager) {
            window.exercisesManager.generateExercises();
            this.renderExercises(window.exercisesManager.exercises);
        }
    }

    renderExercises(exercises) {
        this.exercisesList.innerHTML = exercises.map((exercise, index) => `
            <div class="exercise-card">
                <div class="exercise-number">${index + 1}</div>
                <div class="exercise-statement">${exercise.statement}</div>
                <div class="exercise-input-group">
                    <input 
                        type="text" 
                        class="exercise-input" 
                        placeholder="Tu respuesta (usa coma como decimal)"
                        data-exercise-id="${index}"
                    >
                    <button class="exercise-btn" data-exercise-id="${index}">Verificar</button>
                </div>
                <div class="exercise-feedback" data-exercise-id="${index}"></div>
            </div>
        `).join('');

        // Agregar event listeners a los botones de verificación
        document.querySelectorAll('.exercise-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const exerciseId = parseInt(e.target.dataset.exerciseId);
                this.verifyExercise(exerciseId);
            });
        });

        // Agregar event listener para Enter en inputs
        document.querySelectorAll('.exercise-input').forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const exerciseId = parseInt(e.target.dataset.exerciseId);
                    this.verifyExercise(exerciseId);
                }
            });
        });
    }

    verifyExercise(exerciseId) {
        const exercise = window.exercisesManager.exercises[exerciseId];
        const input = document.querySelector(`[data-exercise-id="${exerciseId}"].exercise-input`);
        const feedbackDiv = document.querySelector(`[data-exercise-id="${exerciseId}"].exercise-feedback`);
        
        const userAnswer = parseFloat(input.value.replace(',', '.'));
        const tolerance = Math.abs(exercise.answer * 0.01); // 1% de tolerancia
        
        const isCorrect = Math.abs(userAnswer - exercise.answer) <= tolerance;
        
        feedbackDiv.classList.add('show');
        feedbackDiv.classList.toggle('correct', isCorrect);
        feedbackDiv.classList.toggle('incorrect', !isCorrect);
        
        if (isCorrect) {
            feedbackDiv.textContent = '✓ ¡Correcto! Excelente trabajo.';
            input.disabled = true;
        } else {
            const correctAnswer = this.formatNumber(exercise.answer);
            feedbackDiv.textContent = `✗ Incorrecto. La respuesta correcta es ${correctAnswer} ${exercise.toUnit}`;
        }
    }

    setCurrentYear() {
        this.currentYear.textContent = new Date().getFullYear();
    }
}

// Instanciar el gestor al cargar
const uiManager = new UIManager();
