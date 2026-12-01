# Sistema de Triaje Automatizado de Urgencias Médicas

**Hospital Isidro Ayora - Loja, Ecuador**  
*Proyecto Integrador - Estructuras de Datos (Grupo 02)*

Prototipo interactivo para la gestión y re-categorización dinámica de pacientes en la sala de urgencias. Implementa un **Max-Heap** `O(log n)` para el ranking de prioridad en tiempo real, **MergeSort estable** `O(n log n)` para el ordenamiento visual de la cola, una **Lista Enlazada Ordenada** para la trazabilidad e historial clínico y un **Web Worker** para telemetría fisiológica en segundo plano sin bloquear el hilo principal.

---

## 👥 Equipo de Trabajo (Grupo 02)

- Darwin Campoverde
- Javier Guarnizo
- Ricardo Ochoa
- Diyer Torres
- Mateo Yanangomez

---

## 🎯 Objetivos del Proyecto

- **Objetivo General:** Desarrollar un prototipo de triaje automatizado para el Hospital Isidro Ayora que organice dinámicamente la atención de pacientes en función de la severidad (Escala ESI) y la variabilidad de sus signos vitales mediante un Max-Heap.
- **Objetivos Específicos:**
  1. Diseñar e implementar una estructura de datos **Max-Heap** en TypeScript con métodos de flotación `heapifyUp` y hundimiento `heapifyDown` de complejidad `O(log n)`.
  2. Implementar una **Lista Enlazada Ordenada** para auditar el historial de pacientes atendidos, garantizando la desvinculación explícita de punteros para prevenir fugas de memoria (*memory leaks*).
  3. Crear una interfaz en React y Tailwind CSS con simulación de telemetría en tiempo real que visualice el tiempo promedio de espera y emita alertas inmediatas ante variaciones térmicas, hemodinámicas o respiratorias.

---
## 🛠️ Arquitectura y Tecnologías

- **Lenguaje:** TypeScript 5+ (Tipado estricto)
- **Frontend Framework:** React 18+ / Vite
- **Estilos:** Tailwind CSS v4
- **Estructuras de Datos y Algoritmos:** `MaxHeap`, `LinkedList` y `MergeSort` (implementación artesanal en TypeScript puro)
- **Concurrencia:** Web Workers (`TelemetryWorker.ts`) para simulación de signos vitales en segundo plano
- **Testing:** Vitest

---

## 📋 Prerrequisitos

- **Node.js:** v18.0.0 o superior
- **npm:** v9.0.0 o superior
- **Git** instalado en el sistema

---

## 🚀 Instrucciones de Ejecución

### 1. Clonar el repositorio
```bash
git clone https://github.com/TU-USUARIO/triaje-hospital-isidro-ayora.git
cd triaje-hospital-isidro-ayora
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Ejecutar en modo desarrollo
```bash
npm run dev
```
Abre el navegador en la URL local que muestre la terminal (generalmente `http://localhost:5173`).

### 4. Ejecutar pruebas unitarias
```bash
npx vitest run
```

### 5. Compilar para producción
```bash
npm run build
```
Para previsualizar la compilación de producción localmente:
```bash
npm run preview
```
---
## 🩺 Glosario de Terminología Médica y Clínica

Para facilitar la comprensión del dominio clínico del sistema y su correspondencia con las variables del código, se detallan los conceptos médicos empleados en el prototipo:

### 1. Conceptos de Gestión de Urgencias
- **Triaje (Triage):** Proceso de valoración clínica preliminar que clasifica a los pacientes según su grado de urgencia y riesgo vital antes de la atención médica definitiva, garantizando que los casos más críticos sean atendidos primero.
- **Escala ESI (*Emergency Severity Index*):** Algoritmo estándar de triaje hospitalario de cinco niveles (del **1** al **5**) que estratifica a los pacientes combinando la agudeza clínica (riesgo vital inmediato) con la cantidad estimada de recursos diagnósticos o terapéuticos que requerirá durante su estancia.
- **Re-categorización Dinámica (Retriaje):** Reevaluación continua de la prioridad de un paciente en sala de espera cuando sus signos vitales sufren alteraciones significativas, elevando automáticamente su posición en la cola de atención.
- **Telemetría Clínica:** Monitoreo continuo y automatizado de parámetros fisiológicos en tiempo real para detectar descompensaciones de forma temprana.
- **Deterioro Clínico / Crisis Aguda:** Descompensación súbita de uno o más signos vitales (por ejemplo, caída abrupta de la saturación de oxígeno o taquicardia severa) que exige intervención inmediata.

### 2. Clasificación por Niveles ESI (`esiLevel`)

| Nivel | Categoría Clínica | Criterio de Gravedad | Tiempo Objetivo de Atención |
| :---: | :--- | :--- | :--- |
| **ESI 1** | **Resucitación** | Riesgo vital inmediato; requiere intervención salvadora urgente (paro cardiorrespiratorio, shock, hipoxia grave). | Inmediato (`0 min`) |
| **ESI 2** | **Emergencia** | Alto riesgo de deterioro rápido, dolor severo o alteración aguda del estado mental; no debe esperar. | ≤ 10–15 min |
| **ESI 3** | **Urgencia** | Paciente hemodinámicamente estable que requiere múltiples recursos diagnósticos o terapéuticos (laboratorio, imagenología, medicación IV). | ≤ 30–60 min |
| **ESI 4** | **Menos Urgente** | Condición estable que requiere un solo recurso clínico (ej. sutura simple, radiografía aislada). | ≤ 1–2 horas |
| **ESI 5** | **No Urgente** | Problema clínico menor o crónico estable que no requiere recursos hospitalarios complejos. | ≤ 2–4 horas |

### 3. Signos Vitales y Parámetros Fisiológicos (`VitalSigns`)
- **Frecuencia Cardíaca (`heartRate` — FC):** Número de latidos del corazón por minuto (**lpm**). El rango normal en reposo para adultos es de **60 a 100 lpm**. Valores superiores indican **taquicardia** y valores inferiores indican **bradicardia**.
- **Saturación Periférica de Oxígeno (`saturation` — SpO₂):** Porcentaje de hemoglobina arterial saturada con oxígeno, medido por pulsioximetría (**%**). El rango normal es de **95% a 100%**; valores inferiores a **90%** (y especialmente ≤ 88%) indican **hipoxemia** y compromiso respiratorio agudo.
- **Presión Arterial Sistólica (`systolicBP` — PAS):** Presión máxima ejercida por la sangre contra las paredes arteriales durante la contracción ventricular (**mmHg**). El valor de referencia normal ronda los **90–120 mmHg**.
- **Presión Arterial Diastólica (`diastolicBP` — PAD):** Presión mínima en las arterias durante la fase de relajación del corazón entre latidos (**mmHg**). El valor de referencia normal ronda los **60–80 mmHg**.
- **Temperatura Corporal (`temperature`):** Medida del grado de calor interno del organismo en grados Celsius (**°C**). El rango normotérmico es de **36.5 °C a 37.5 °C**; valores ≥ 38.0 °C indican **fiebre (pirexia)** y valores < 35.0 °C indican **hipotermia**.
- **Frecuencia Respiratoria (`respiratoryRate` — FR):** Número de ciclos respiratorios (inhalación y exhalación) por minuto (**rpm**). El rango normal en adultos es de **12 a 20 rpm**; valores elevados indican **taquipnea** (signo temprano de dificultad respiratoria o acidosis) y valores bajos indican **bradipnea**.
- **Variación Hemodinámica:** Alteración en los parámetros relacionados con la circulación sanguínea y la perfusión de órganos (frecuencia cardíaca y presión arterial sistólica/diastólica).
