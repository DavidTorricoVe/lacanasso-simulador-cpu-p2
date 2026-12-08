<div align="center">

<img src="docs/logo.jpg" alt="Equipo Lacanazzo" width="110" />

# Simulador CPU de 8 Bits, Editor CRUD & Módulo Cuántico — Equipo Lacanazzo

**Universidad Católica Boliviana "San Pablo" — Sede Santa Cruz**  
**Carrera:** Ingeniería de Software · **Materia:** Arquitectura de Computadores (SIS-131)  
**Docente:** Ing. Paulo César Loayza Carrasco

[![Portal Web](https://img.shields.io/badge/🌐_Portal_Web_Interactivo-GitHub_Pages-0F766E?style=for-the-badge)](https://davidtorricove.github.io/lacanasso-simulador-cpu-p2/)
[![Simulador CPU](https://img.shields.io/badge/📊_Simulador_CPU-Google_Sheets-16A34A?style=for-the-badge)](https://docs.google.com/spreadsheets/d/1GSkjrYjDr-xYP_vY09SOu5YP6mDYAkPklD_ZkgIGQ4E/edit?usp=sharing)
[![Playlist YouTube](https://img.shields.io/badge/📺_16_Cápsulas_de_Video-Playlist_YouTube-DC2626?style=for-the-badge)](https://youtube.com/playlist?list=PLPkbobnyJ0U0&si=nutW8Xklcb0vhmim)
[![Tablero Kanban](https://img.shields.io/badge/📋_Tablero_Kanban-GitHub_Projects-0F172A?style=for-the-badge)](https://github.com/DavidTorricoVe/lacanasso-simulador-cpu-p2/projects)

![Arquitectura](https://img.shields.io/badge/CPU-Von_Neumann_8--Bits-0E7490?style=flat-square)
![Buses](https://img.shields.io/badge/Micro--Palabra-19_Señales_%7C_High--Z-14B8A6?style=flat-square)
![ISA](https://img.shields.io/badge/ISA-13_Opcodes_%7C_Ensamblador_2--Pasadas-C2410C?style=flat-square)
![Memoria](https://img.shields.io/badge/Memoria-L1%2FL2_%2B_256B_RAM_%2B_512B_Swap-2563EB?style=flat-square)
![Qiskit](https://img.shields.io/badge/Qiskit-Estado_Bell_1024_Shots_%7C_15_mK-7E22CE?style=flat-square)

[**📖 Read in English (`README_EN.md`)**](./README_EN.md)

</div>

---

## 1. Visión General del Proyecto

Plataforma educativa abierta desarrollada como proyecto integrador del Examen Final de **Arquitectura de Computadores (SIS-131)**. Consolida un **procesador Von Neumann de 8 bits** diseñado en **Google Sheets + Google Apps Script (GAS)** con depuración visual en vivo a través de 4 buses tri-estado (`High-Z`), una jerarquía de caché multinivel (**L1I / L1D / L2**), **memoria virtual paginada con Swap**, periféricos mapeados en memoria (**Teclado FIFO + LCD 8×1**), un **Editor de Programas CRUD persistente con ensamblador de 2 pasadas**, y un **módulo de Computación Cuántica en Python con Qiskit (`AerSimulator`)** acompañado de investigación técnica sobre hardware criogénico.

---

## 2. Equipo de Ingeniería — Equipo Lacanazzo

<table>
  <tr>
    <td align="center" width="50%">
      <a href="https://github.com/DavidTorricoVe">
        <img src="https://github.com/DavidTorricoVe.png" width="115" alt="David Rodrigo Torrico Vera" /><br />
        <h3>David Rodrigo Torrico Vera</h3>
      </a>
      <a href="https://github.com/DavidTorricoVe">
        <img src="https://img.shields.io/badge/GitHub-@DavidTorricoVe-0F766E?style=flat-square&logo=github" />
      </a>
      <br />
      <sub><b>Ingeniería de Software (UCB San Pablo) · Ingeniero Comercial</b></sub>
      <p align="left">
        <br />
        🔹 <b>Microarquitectura CPU &amp; Buses Tri-Estado:</b> Interconexión de los 4 buses, aislamiento eléctrico estricto <code>[High-Z]</code> y micro-palabra de 19 señales de control.<br />
        🔹 <b>ISA, Ensamblador 2 Pasadas &amp; IDE CRUD:</b> Repertorio de 13 opcodes, resolución de etiquetas y gestión persistente CRUD en <code>Catalogo_Programas</code>.<br />
        🔹 <b>Periféricos Memory-Mapped I/O:</b> Cola circular FIFO de Teclado Virtual (<code>0xF0–0xF7</code>) y VRAM de Pantalla LCD 8×1 (<code>0xF8–0xFF</code>).<br />
        🔹 <b>Portal Web &amp; Investigación Criogénica:</b> Portal bilingüe en GitHub Pages, estudio de refrigeración a 15 mK y <b>Cápsulas Pares 1, 2, 5 y 6</b>.
      </p>
    </td>
    <td align="center" width="50%">
      <a href="https://github.com/jorgeagch">
        <img src="https://github.com/jorgeagch.png" width="115" alt="Jorge Aguirre" /><br />
        <h3>Jorge Aguirre</h3>
      </a>
      <a href="https://github.com/jorgeagch">
        <img src="https://img.shields.io/badge/GitHub-@jorgeagch-C2410C?style=flat-square&logo=github" />
      </a>
      <br />
      <sub><b>Ingeniería de Software (UCB San Pablo)</b></sub>
      <p align="left">
        <br />
        🔸 <b>Jerarquía de Caché Multinivel:</b> Caché Harvard dividida en <b>L1I (8B) / L1D (8B)</b>, caché <b>L2 unificada (32B)</b>, análisis de localidad y telemetría de Hit/Miss Rate.<br />
        🔸 <b>Memoria Virtual Paginada &amp; MMU:</b> Espacio virtual de 512B (16 páginas) sobre 256B de RAM física (8 marcos), Tabla de Marcos (<code>P</code>, <code>Dirty</code>), Fallos de Página, Write-Back y Swap.<br />
        🔸 <b>Estabilidad GAS &amp; QA:</b> Validación de límites de memoria, pruebas de estrés virtual (Programa 3) y optimización de velocidad en Modo Turbo.<br />
        🔸 <b>Computación Cuántica &amp; Gestión Ágil:</b> Simulación en Python con <b>IBM Qiskit / AerSimulator</b> (<code>bell_state_simulator.py</code>, 1024 shots), flujo Kanban/Gitflow y <b>Cápsulas Pares 3, 4, 7 y 8</b>.
      </p>
    </td>
  </tr>
</table>

---

## 3. Diagrama de Microarquitectura (Mermaid)

```mermaid
flowchart TB
    subgraph CPU["CPU Mononúcleo de 8 Bits (Arquitectura Von Neumann)"]
        direction LR
        REGS["Registros de Propósito General<br/>AX · BX · CX · DX (8 bits)"]
        CTRL["Control y Direccionamiento<br/>PC · IR · MAR · MDR"]
        ALU["ALU de 8 Bits<br/>FLAGS: ZF · CF · SF"]
        CU["Unidad de Control<br/>Micro-Palabra de Control (19 señales)"]
        IBUS[("Bus Interno CPU<br/>(Buffers Tri-Estado / High-Z)")]

        REGS <--> IBUS
        CTRL <--> IBUS
        ALU <--> IBUS
        CU -.->|Señales Enable/Load| REGS
        CU -.->|Señales Enable/Load| CTRL
        CU -.->|Operaciones ALU| ALU
    end

    ABUS[("Bus de Direcciones<br/>Unidireccional (9b Virt / 8b Fís)")]
    DBUS[("Bus de Datos<br/>Bidireccional (8 bits)")]
    CBUS[("Bus de Control<br/>Mem_R · Mem_W · Clock · Reset · I/O")]

    CTRL --> ABUS
    CTRL <--> DBUS
    CU --> CBUS

    subgraph MEM["Jerarquía de Memoria y MMU"]
        direction TB
        L1I["Caché L1I (8 Bytes)<br/>1 línea de instrucciones"]
        L1D["Caché L1D (8 Bytes)<br/>1 línea de datos"]
        L2["Caché L2 Unificada (32 Bytes)<br/>4 líneas de 8 Bytes"]
        MMU["MMU + Tabla de Marcos<br/>16 entradas (VPN, P, PFN, Dirty, Ref)"]
        RAM["RAM Física (256 Bytes · 00h–FFh)<br/>8 Marcos de 32 Bytes"]
        SWAP["Memoria Virtual / Swap (512 Bytes · 000h–1FFh)<br/>16 Páginas de 32 Bytes"]

        L1I <--> L2
        L1D <--> L2
        L2 <--> MMU
        MMU <--> RAM
        RAM <-->|Page Fault / Write-Back| SWAP
    end

    subgraph IO["Periféricos Mapeados en Memoria (RAM)"]
        KBD["Teclado Virtual FIFO<br/>0xF0 – 0xF7 (8 Bytes) · En_KBD"]
        LCD["Pantalla LCD 8x1 VRAM<br/>0xF8 – 0xFF (8 Bytes) · Ld_LCD"]
    end

    ABUS --> MEM
    DBUS <--> MEM
    CBUS --> MEM
    RAM <--> IO
```

---

## 4. Banco de Registros y Ciclo de Instrucción Canónico

### 4.1 Registros del Sistema
| Registro | Ancho | Rol Arquitectónico |
| :--- | :---: | :--- |
| **`AX`** | 8 bits | Acumulador principal para operaciones aritméticas y lógicas. |
| **`BX`** | 8 bits | Registro base para operandos y direccionamiento indirecto `[BX]`. |
| **`CX`** | 8 bits | Registro contador para bucles decrecientes (`DEC CX`, `JNZ`). |
| **`DX`** | 8 bits | Registro auxiliar de datos para cálculo general y E/S (`IN`/`OUT`). |
| **`PC`** | 8/9 bits | *Program Counter*: almacena la dirección de la próxima instrucción a buscar. |
| **`IR`** | 8 bits | *Instruction Register*: retiene el opcode y operandos recuperados. |
| **`MAR`** | 8/9 bits | *Memory Address Register*: conduce direcciones hacia el Bus de Direcciones externo. |
| **`MDR`** | 8 bits | *Memory Data Register*: interfaz bidireccional con el Bus de Datos. |
| **`FLAGS`** | 3 bits | **`ZF`** (*Zero Flag* = 1 si resultado es cero), **`CF`** (*Carry Flag*), **`SF`** (*Sign Flag* si MSB=1). |

### 4.2 Ciclo Canónico de 4 Fases
1. **Fetch (Búsqueda):** `PC ➔ MAR`, lectura jerárquica (`L1I → L2 → MMU/RAM`), carga en `MDR ➔ IR` e incremento de `PC`.
2. **Decode (Decodificación):** La Unidad de Control interpreta el opcode en `IR` y prepara las micro-palabras activas.
3. **Execute (Ejecución):** Los buffers tri-estado enrutan operandos a la ALU o periféricos E/S y actualizan `ZF/CF/SF`.
4. **Store / Writeback (Almacenamiento):** El resultado se escribe en el registro destino o memoria (`L1D → L2 → RAM`), devolviendo los buses inactivos a **`[High-Z]`**.

---

## 5. Micro-Palabra de Control y Regla de Oro Tri-Estado (`High-Z`)

Cada unidad conectada a un bus emplea un **buffer tri-estado** con tres estados lógicos: **`1`** (Alto), **`0`** (Bajo) y **`High-Z`** (Alta Impedancia / aislamiento eléctrico).

> **Regla de Oro del Hardware:** En cualquier micro-paso de reloj, **estrictamente UN emisor** puede activar su señal `En_*` (`1`) sobre un mismo bus. El resto de componentes permanece en **`High-Z`** para evitar contención de bus o cortocircuitos eléctricos.

| Bit | Señal | Tipo | Micro-Operación Exacta |
| :---: | :--- | :---: | :--- |
| `0` | `En_PC` | Enable | Habilita `PC` en el bus para direccionar la siguiente instrucción. |
| `1` | `Ld_MAR` | Load | Carga en `MAR` la dirección presente en el bus. |
| `2` | `En_MAR` | Enable | Conduce el contenido de `MAR` al Bus de Direcciones externo. |
| `3` | `Mem_R` | Control | Dispara una lectura jerárquica de memoria (`L1 → L2 → MMU/RAM`). |
| `4` | `Mem_W` | Control | Dispara una escritura en memoria (marca *Dirty Bit* en el marco modificado). |
| `5` | `Ld_MDR` | Load | Captura en `MDR` el byte entrante desde el Bus de Datos o Bus Interno. |
| `6` | `En_MDR` | Enable | Emite el contenido de `MDR` hacia el bus activo. |
| `7` | `Ld_IR` | Load | Carga la instrucción buscada desde `MDR` hacia `IR`. |
| `8` | `En_ALU` | Enable | Libera el resultado de la ALU sobre el Bus Interno CPU. |
| `9` | `Ld_AX` | Load | Almacena el valor del bus en el acumulador `AX`. |
| `10` | `En_AX` | Enable | Emite el valor de `AX` hacia el Bus Interno. |
| `11` | `Ld_BX` | Load | Almacena el valor del bus en `BX`. |
| `12` | `En_BX` | Enable | Emite el valor de `BX` hacia el Bus Interno. |
| `13` | `Ld_CX` | Load | Almacena el valor del bus en `CX`. |
| `14` | `En_CX` | Enable | Emite el valor de `CX` hacia el Bus Interno. |
| `15` | `Ld_DX` | Load | Almacena el valor del bus en `DX`. |
| `16` | `En_DX` | Enable | Emite el valor de `DX` hacia el Bus Interno. |
| `17` | `En_KBD` | Enable | Lee el siguiente byte ASCII desde la cola circular del Teclado hacia el bus. |
| `18` | `Ld_LCD` | Load | Escribe el carácter ASCII del bus en el buffer VRAM de la Pantalla LCD 8×1. |

---

## 6. Arquitectura del Conjunto de Instrucciones (ISA) y Modos de Direccionamiento

**Modos de direccionamiento soportados:** Inmediato (`MOV AX, 05h`), Por Registro (`ADD AX, BX`), Directo a Memoria (`MOV AX, [20h]`), Indirecto por Registro (`MOV AX, [BX]`) y Saltos por Etiqueta/Relativos (`JNZ LOOP`).

| Opcode (Hex)* | Mnemónico | Sintaxis de Ejemplo | Semántica Operacional | Banderas |
| :---: | :--- | :--- | :--- | :---: |
| `0x01` | **`MOV`** | `MOV AX, 05h` / `MOV [dir], AX` | Transfiere valores inmediatos, entre registros o memoria. | — |
| `0x02` | **`ADD`** | `ADD AX, BX` | Suma origen al destino y guarda el resultado en destino. | `ZF, CF, SF` |
| `0x03` | **`SUB`** | `SUB AX, BX` | Resta origen al destino y guarda el resultado en destino. | `ZF, CF, SF` |
| `0x04` | **`INC`** | `INC AX` | Incrementa en 1 el registro destino. | `ZF, SF` |
| `0x05` | **`DEC`** | `DEC CX` | Decrementa en 1 el registro destino (control de bucles). | `ZF, SF` |
| `0x06` | **`CMP`** | `CMP AX, BX` | Evalúa `AX - BX` actualizando banderas sin alterar `AX`. | `ZF, CF, SF` |
| `0x07` | **`JMP`** | `JMP ETIQUETA` | Salto incondicional cargando la dirección destino en `PC`. | — |
| `0x08` | **`JZ`** | `JZ FIN` | Salta a la etiqueta/dirección si `ZF = 1`. | — |
| `0x09` | **`JNZ`** | `JNZ LOOP` | Salta a la etiqueta/dirección si `ZF = 0`. | — |
| `0x0A` | **`IN`** | `IN AX` | Extrae un carácter ASCII de la cola FIFO del Teclado (`0xF0–0xF7`). | `ZF` |
| `0x0B` | **`OUT`** | `OUT AX` | Envía un carácter ASCII a la VRAM de la LCD 8×1 (`0xF8–0xFF`). | — |
| `0x0C` | **`NOP`** | `NOP` | Consume un ciclo de reloj sin modificar el estado. | — |
| `0x0D` | **`HLT`** | `HLT` | Detiene limpiamente el reloj y finaliza la ejecución. | — |

*\*Nota: El ensamblador de 2 pasadas en `04_Perifericos_Y_Control.gs` resuelve etiquetas en la Pasada 1 y emite los bytes de código máquina en la Pasada 2.*

---

## 7. Mapas de Memoria, Caché Multinivel y Memoria Virtual Paginada

### 7.1 Jerarquía de Caché (Harvard Dividida L1 + L2 Unificada)
| Nivel | Capacidad | Organización | Rol |
| :--- | :---: | :--- | :--- |
| **L1I (Instrucciones)** | **8 Bytes** | 1 línea × 8 Bytes | Dedicada a búsquedas de instrucciones desde `PC`. |
| **L1D (Datos)** | **8 Bytes** | 1 línea × 8 Bytes | Dedicada a lecturas y escrituras de operandos. |
| **L2 (Unificada)** | **32 Bytes** | 4 líneas × 8 Bytes (1 bloque) | Buffer intermedio entre L1 y RAM física con telemetría de Hit/Miss Rate en vivo. |

### 7.2 Mapa de RAM Física (256 Bytes · `00h–FFh`)
| Rango Hex | Marco | Tamaño | Asignación |
| :--- | :---: | :---: | :--- |
| `0x00 – 0xDF` | Marcos 0 al 6 | 224 Bytes | Páginas residentes de código y datos de usuario (32 Bytes por marco). |
| `0xE0 – 0xEF` | Marco 7 (bajo) | 16 Bytes | Área general de datos/trabajo dentro del Marco 7. |
| `0xF0 – 0xF7` | Marco 7 (Entrada) | 8 Bytes | **Cola Circular de Teclado (Ring Buffer)** (`En_KBD`). |
| `0xF8 – 0xFF` | Marco 7 (Salida) | 8 Bytes | **Buffer de Video LCD 8×1 (VRAM)** (`Ld_LCD`). |

### 7.3 Memoria Virtual Paginada (Swap: 512 Bytes · `000h–1FFh`) y Flujo de Page Fault
- **Paginación:** 16 Páginas Virtuales (`VPN 0–15`, 32 Bytes c/u) mapeadas sobre 8 Marcos Físicos (`PFN 0–7`).
- **Tabla de Marcos:** 16 entradas visibles rastreando `VPN`, Bit Presente (`P`), `PFN`, `Dirty Bit` y Bit de Referencia (`Ref`).
- **Secuencia de Fallo de Página (*Page Fault*):**
  1. La CPU solicita una dirección virtual cuya entrada en la Tabla de Marcos tiene **`P = 0`**.
  2. La MMU pausa el reloj, resalta la alerta de *Page Fault* y selecciona un marco víctima mediante **FIFO / LRU**.
  3. Si **`Dirty Bit = 1`**, la MMU ejecuta **Write-Back** guardando los 32 bytes modificados en el disco **Swap**.
  4. Se carga la página solicitada (32 Bytes) desde Swap hacia RAM, se actualiza `P = 1` y la ejecución continúa.

---

## 8. Estructura del Repositorio, Editor CRUD y Guía Rápida

### 8.1 Archivos Clave
| Archivo / Carpeta | Responsabilidad |
| :--- | :--- |
| `01_Config_Y_Buses.gs` | Constantes UI, depurador visual de 4 buses (`AnimateBusTransfer`, `ResetBusesToHighZ`) y Modo Turbo. |
| `02_Memoria_Y_Virtual.gs` | RAM física, Swap de 512B, MMU, Page Faults, validador de límites (`ValidateMemoryBounds`) y control de velocidad (`SetExecutionSpeed`). |
| `03_Cache_Jerarquia.gs` | Controlador `HierarchicalMemoryRead`, lógica L1I/L1D/L2 y contadores Hit/Miss en tiempo real. |
| `04_Perifericos_Y_Control.gs` | Motor CPU, ALU, ensamblador de 2 pasadas, Teclado FIFO, LCD 8×1 y **Editor de Programas CRUD persistente**. |
| `05_Constructor_Diseno_UI.gs` | Constructor automático de hojas, estilos, menú `onOpen()` e inicialización de `Catalogo_Programas`. |
| `quantum/` | Simulador Qiskit (`bell_state_simulator.py`), `requirements.txt`, `bell_circuit.png` y `bell_histogram.png`. |
| `docs/` | Portal Web (`index.html`), investigación criogénica bilingüe (`QUANTUM_CRYOGENIC_ES/EN.md`), diapositivas y recursos gráficos. |

### 8.2 Operación del Simulador y Editor CRUD
1. Abre el [Simulador en Google Sheets](https://docs.google.com/spreadsheets/d/1GSkjrYjDr-xYP_vY09SOu5YP6mDYAkPklD_ZkgIGQ4E/edit?usp=sharing) (haz una copia personal para ejecutar scripts).
2. En el menú superior **`CPU Lacanasso`**, presiona **Inicializar Interfaz** para poblar `Catalogo_Programas` con los 3 programas oficiales de demostración (*1. Bucle Aritmético JNZ*, *2. Teclado FIFO a LCD 8×1*, *3. Estrés de Memoria Virtual*).
3. **Operaciones CRUD:** Usa **Nuevo Programa**, **Abrir Programa**, **Guardar Cambios** y **Eliminar Programa** (protegido con cuadro de confirmación explícita `YES/NO`).
4. **Controles de Ejecución:** Haz clic en **Ensamblar**, elige el retardo (`0 ms` Turbo, `40 ms` Normal, `150 ms` Didáctico) y controla la ejecución con **`STEP`**, **`RUN`**, **`PAUSE`** o **`RESET`**.

---

## 9. Módulo de Computación Cuántica (Qiskit) y Hardware Criogénico

- **Informe Completo Bilingüe:** [Español (`docs/QUANTUM_CRYOGENIC_ES.md`)](./docs/QUANTUM_CRYOGENIC_ES.md) · [English (`docs/QUANTUM_CRYOGENIC_EN.md`)](./docs/QUANTUM_CRYOGENIC_EN.md).
- **Fundamento Criogénico:** Los qubits superconductores Transmon operan en microondas (~4–6 GHz) y requieren enfriamiento escalonado dentro de un **refrigerador de dilución ³He/⁴He** (`50 K → 4 K → 800 mK → 100 mK → 10–15 mK`) para garantizar $k_B T \ll \hbar\omega$, protegiendo **$T_1$** (relajación térmica) y **$T_2$** (coherencia de fase).
- **Circuito del Estado de Bell $|\Phi^+\rangle = \frac{|00\rangle + |11\rangle}{\sqrt{2}}$:** Implementado en `quantum/bell_state_simulator.py` aplicando **Hadamard ($H$)** en $q_0$ seguido de **$CNOT(q_0 \to q_1)$**, ejecutado con **1024 shots** en `AerSimulator`.
- **Resultados Experimentales Verificados:**
  - `|00⟩`: **499 shots (48.7%)** · `|11⟩`: **525 shots (51.3%)**
  - `|01⟩`: **0 shots (0.0%)** · `|10⟩`: **0 shots (0.0%)** *(confirmando entrelazamiento máximo)*.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/bell_circuit.png" alt="Circuito Cuántico Estado de Bell" width="100%" /><br />
      <sub><code>quantum/bell_circuit.png</code> — H(q₀) + CNOT(q₀ → q₁)</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/bell_histogram.png" alt="Histograma 1024 Shots Estado de Bell" width="100%" /><br />
      <sub><code>quantum/bell_histogram.png</code> — AerSimulator (1024 shots)</sub>
    </td>
  </tr>
</table>

### Ejecución Local del Simulador Cuántico
```powershell
pip install -r quantum/requirements.txt
python quantum/bell_state_simulator.py
```

---

## 10. Biblioteca Oficial de 16 Cápsulas de Video (8 Pares Teoría + Práctica · CC ES/EN)

Incrustadas en el [Portal Web en GitHub Pages](https://davidtorricove.github.io/lacanasso-simulador-cpu-p2/#videos) y reunidas en la [Playlist Oficial de YouTube](https://youtube.com/playlist?list=PLPkbobnyJ0U0&si=nutW8Xklcb0vhmim) — cada cápsula dura ≤ 5 minutos con subtítulos CC sincronizados en Español e Inglés:

| Par | Expositor | Eje Temático | 📘 Teoría (≤ 5 min) | 🧪 Práctica en Vivo (≤ 5 min) |
| :---: | :--- | :--- | :---: | :---: |
| **Par 1** | **David Torrico** | Modelo Von Neumann, Registros y Ciclo Canónico (`Fetch–Decode–Execute–Store`) | [#01 Ver](https://youtu.be/PiqqGvMlpNI) | [#02 Ver](https://youtu.be/QJfzIlmAj7Q) |
| **Par 2** | **David Torrico** | Buses del Sistema, Buffers Tri-Estado (`High-Z`) y Micro-Palabra de 19 Señales | [#03 Ver](https://youtu.be/JadHBUQelTs) | [#04 Ver](https://youtu.be/KqKLMlZ2-_4) |
| **Par 3** | **Jorge Aguirre** | Jerarquía de Caché Multinivel (`L1I`, `L1D`, `L2` Unificada) y Hit Rate | [#05 Ver](https://youtu.be/MMnC29pHGHE) | [#06 Ver](https://youtu.be/Wq8hgVJUgaE) |
| **Par 4** | **Jorge Aguirre** | Memoria Física vs. Virtual Paginada, Tabla de Marcos y `Page Fault` Write-Back | [#07 Ver](https://youtu.be/Sjo5A65roGw) | [#08 Ver](https://youtu.be/o9R1rIfNqys) |
| **Par 5** | **David Torrico** | E/S Mapeada en Memoria: Teclado Virtual FIFO (`0xF0–0xF7`) y LCD 8×1 (`0xF8–0xFF`) | [#09 Ver](https://youtu.be/bfUYQh7PtA8) | [#10 Ver](https://youtu.be/_yG6ZN5ZCzQ) |
| **Par 6** | **David Torrico** | Diseño de ISA (13 Opcodes), Ensamblador 2 Pasadas y Editor CRUD en Vivo | [#11 Ver](https://youtu.be/Wtc-Ou4ciQ0) | [#12 Ver](https://youtu.be/oqQS-1FTl7M) |
| **Par 7** | **Jorge Aguirre** | Metodologías Ágiles en Ingeniería: Tablero Kanban (WIP) y Flujo Gitflow | [#13 Ver](https://youtu.be/qw4CC8AHD6I) | [#14 Ver](https://youtu.be/s0wmwZsy8tU) |
| **Par 8** | **Jorge Aguirre** | Computación Cuántica: Qubits, Criogenia (15 mK) y Simulación en Qiskit | [#15 Ver](https://youtu.be/bjxTBWc95qc) | [#16 Ver](https://youtu.be/WJzWe_pL5K0) |