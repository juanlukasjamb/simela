/* ===================================
   DATOS DE CONVERSIÓN - converter-data.js
   =================================== */

const conversionData = {
    length: {
        name: 'Longitud',
        units: {
            'mm': { name: 'Milímetro', symbol: 'mm', toMeter: 0.001 },
            'cm': { name: 'Centímetro', symbol: 'cm', toMeter: 0.01 },
            'm': { name: 'Metro', symbol: 'm', toMeter: 1 },
            'km': { name: 'Kilómetro', symbol: 'km', toMeter: 1000 },
            'vara': { name: 'Vara (histórica)', symbol: 'vara', toMeter: 0.8359 },
            'legua': { name: 'Legua (histórica)', symbol: 'legua', toMeter: 5593 }
        },
        formula: (value, fromUnit, toUnit) => {
            const meters = value * conversionData.length.units[fromUnit].toMeter;
            return meters / conversionData.length.units[toUnit].toMeter;
        },
        writingRule: 'Los símbolos de longitud se escriben sin punto ni plural: 5 m (no 5 m. ni 5 ms)'
    },
    
    mass: {
        name: 'Masa',
        units: {
            'mg': { name: 'Miligramo', symbol: 'mg', toKg: 0.000001 },
            'g': { name: 'Gramo', symbol: 'g', toKg: 0.001 },
            'kg': { name: 'Kilogramo', symbol: 'kg', toKg: 1 },
            't': { name: 'Tonelada métrica', symbol: 't', toKg: 1000 },
            'libra': { name: 'Libra (histórica)', symbol: 'lb', toKg: 0.45359 }
        },
        formula: (value, fromUnit, toUnit) => {
            const kg = value * conversionData.mass.units[fromUnit].toKg;
            return kg / conversionData.mass.units[toUnit].toKg;
        },
        writingRule: 'La unidad de masa "kilogramo" (kg) es la única unidad base que contiene prefijo'
    },
    
    temperature: {
        name: 'Temperatura',
        units: {
            'K': { name: 'Kelvin', symbol: 'K' },
            'C': { name: 'Celsius', symbol: '°C' },
            'F': { name: 'Fahrenheit', symbol: '°F' }
        },
        formula: (value, fromUnit, toUnit) => {
            let kelvin;
            
            if (fromUnit === 'K') kelvin = value;
            else if (fromUnit === 'C') kelvin = value + 273.15;
            else if (fromUnit === 'F') kelvin = (value - 32) * 5/9 + 273.15;
            
            if (toUnit === 'K') return kelvin;
            else if (toUnit === 'C') return kelvin - 273.15;
            else if (toUnit === 'F') return (kelvin - 273.15) * 9/5 + 32;
        },
        writingRule: 'La temperatura termodinámica se expresa en Kelvin (K). La temperatura Celsius usa °C'
    },
    
    area: {
        name: 'Superficie',
        units: {
            'mm2': { name: 'Milímetro cuadrado', symbol: 'mm²', toM2: 0.000001 },
            'cm2': { name: 'Centímetro cuadrado', symbol: 'cm²', toM2: 0.0001 },
            'm2': { name: 'Metro cuadrado', symbol: 'm²', toM2: 1 },
            'ha': { name: 'Hectárea', symbol: 'ha', toM2: 10000 },
            'km2': { name: 'Kilómetro cuadrado', symbol: 'km²', toM2: 1000000 }
        },
        formula: (value, fromUnit, toUnit) => {
            const m2 = value * conversionData.area.units[fromUnit].toM2;
            return m2 / conversionData.area.units[toUnit].toM2;
        },
        writingRule: 'Las unidades de área se escriben sin superíndice opcional: 5 m2 o 5 m² son válidas'
    },
    
    volume: {
        name: 'Volumen',
        units: {
            'mL': { name: 'Mililitro', symbol: 'mL', toM3: 0.000001 },
            'L': { name: 'Litro', symbol: 'L', toM3: 0.001 },
            'cm3': { name: 'Centímetro cúbico', symbol: 'cm³', toM3: 0.000001 },
            'm3': { name: 'Metro cúbico', symbol: 'm³', toM3: 1 },
            'kL': { name: 'Kilolitro', symbol: 'kL', toM3: 1 }
        },
        formula: (value, fromUnit, toUnit) => {
            const m3 = value * conversionData.volume.units[fromUnit].toM3;
            return m3 / conversionData.volume.units[toUnit].toM3;
        },
        writingRule: 'El litro (L) es una unidad aceptada para volumen, equivalente a 1 dm³'
    }
};
