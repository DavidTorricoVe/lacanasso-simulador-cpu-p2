# Hardware Criogénico y Arquitectura Híbrida Cuántico-Clásica

**Proyecto:** Simulador CPU 8 Bits & Módulo Cuántico — Equipo Lacanasso  
**Materia:** Arquitectura de Computadores — UCB San Pablo  
**Relación con el repositorio:** Marco teórico del módulo `quantum/bell_state_simulator.py` (Estado de Bell $|\Phi^+\rangle$).

---

## 1. Fundamentos del Hardware Criogénico

Los procesadores cuánticos basados en **qubits superconductores** (como las arquitecturas Transmon empleadas por IBM y Google) operan con frecuencias de transición en el rango de microondas (~4 a 6 GHz). A temperatura ambiente (~300 K), la energía térmica ambiental $k_B T$ supera ampliamente la brecha energética $\hbar \omega$ entre los estados $|0\rangle$ y $|1\rangle$, provocando excitaciones espontáneas que destruyen la información cuántica en nanosegundos.

Para preservar la **coherencia cuántica**, la QPU (Quantum Processing Unit) debe enfriarse en un **refrigerador de dilución de $^3\text{He}/^4\text{He}$** hasta aproximadamente **10–15 milikelvin (mK)**, más frío que el espacio interestelar (~2.7 K).

### 1.1 Etapas Térmicas del Refrigerador de Dilución
El enfriamiento se realiza de forma escalonada en una estructura tipo "candelabro" aislada al vacío:

| Etapa Térmica | Temperatura Típica | Función Arquitectónica |
| :--- | :--- | :--- |
| **Etapa 50 K** | ~50 K | Primer escudo contra radiación infrarroja; atenuación inicial de líneas coaxiales. |
| **Etapa 4 K** | ~4 K | Enfriamiento por tubo de pulso; aloja amplificadores criogénicos (HEMT) de bajo ruido para la lectura. |
| **Still (Destilador)** | ~800 mK | Evaporación de $^3\text{He}$ para impulsar el ciclo de dilución; aislamiento térmico intermedio. |
| **Cold Plate** | ~100 mK | Atenuadores térmicos adicionales que reducen el ruido de fotones térmicos en los cables de control. |
| **Mixing Chamber (Cámara de Mezcla)** | **10–15 mK** | Aloja el chip cuántico (QPU) dentro de blindajes magnéticos (Cryoperm/Mu-metal) para bloquear campos externos. |

### 1.2 Decoherencia y Métricas de Estabilidad
Incluso a 15 mK, el aislamiento nunca es perfecto. La estabilidad de un qubit físico se caracteriza mediante dos tiempos críticos:
* **$T_1$ (Tiempo de relajación térmica):** Tiempo promedio que tarda un qubit excitado en $|1\rangle$ en decaer espontáneamente a $|0\rangle$ cediendo energía al entorno.
* **$T_2$ (Tiempo de desfasaje o coherencia):** Tiempo durante el cual se mantiene la relación de fase relativa en una superposición (por ejemplo, entre $|00\rangle$ y $|11\rangle$ en $|\Phi^+\rangle$).

---

## 2. Arquitectura Híbrida Cuántico-Clásica

Un computador cuántico **no reemplaza** a un procesador clásico; funciona como un **coprocesador especializado (QPU)** gobernado estrechamente por una arquitectura clásica (CPU, FPGA y memoria convencional).

### 2.1 Capas de la Pila Híbrida
1. **Plano de Aplicación y Compilación Clásica (Host CPU):**  
   El algoritmo se define en software clásico (ej. Python + Qiskit). Un compilador (*transpiler*) traduce las compuertas lógicas ($H$, $CNOT$) al conjunto nativo del hardware físico, optimizando la profundidad del circuito para terminar antes de $T_1/T_2$.
2. **Plano de Control en Tiempo Real (FPGA / Cryo-CMOS):**  
   Convierte las instrucciones compiladas en **pulsos de microondas** de nanosegundos enviados por cables coaxiales atenuados hacia la QPU. También recibe las señales reflejadas de los resonadores de lectura y las demodula en bits clásicos (`0` o `1`).
3. **Plano Cuántico (QPU a ~15 mK):**  
   Ejecuta las operaciones unitarias, genera superposición y entrelazamiento, y colapsa el estado al momento de la medición.
4. **Bucle Híbrido Iterativo:**  
   En algoritmos variacionales (VQE, QAOA) y mitigación de errores, la QPU ejecuta miles de *shots* y devuelve estadísticas a la CPU clásica, que ajusta los parámetros del siguiente ciclo.

---

## 3. Puente con el Proyecto Lacanasso (Clásico vs. Cuántico)

Nuestro proyecto integra ambos paradigmas para contrastar sus principios arquitectónicos:

| Dimensión | Simulador Clásico Lacanasso (Google Sheets / GAS) | Módulo Cuántico Lacanasso (`quantum/bell_state_simulator.py`) |
| :--- | :--- | :--- |
| **Unidad de Información** | Bit clásico (`0` o `1`) agrupado en registros de 8 bits (`AX–DX`). | Qubit en superposición $\alpha|0\rangle + \beta|1\rangle$ (2 qubits en `AerSimulator`). |
| **Control y Ejecución** | Ciclo determinista *Fetch–Decode–Execute–Store* con 18 señales tri-estado (`High-Z`). | Circuito unitario ($H$ en $q_0$ + $CNOT_{0,1}$) ejecutado en 1024 *shots* probabilísticos. |
| **Correlación de Datos** | Transferencia explícita por buses (Interno, Direcciones, Datos, Control). | Entrelazamiento cuántico $|\Phi^+\rangle = \frac{|00\rangle + |11\rangle}{\sqrt{2}}$: medir $q_0$ fija instantáneamente $q_1$. |
| **Jerarquía / Entorno** | Caché Harvard L1I/L1D, L2 Unificada, MMU paginada y Swap (512B). | Simulación ideal en CPU clásica (`AerSimulator`) que modela el comportamiento sin ruido térmico de una QPU a ~15 mK. |