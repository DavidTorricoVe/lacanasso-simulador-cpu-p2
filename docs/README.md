# Simulador CPU de 8 Bits, Editor CRUD y Módulo Cuántico — Equipo Lacanasso

**Universidad Católica Boliviana "San Pablo" — Sede Santa Cruz**  
**Carrera:** Ingeniería de Software · **Asignatura:** Arquitectura de Computadoras (SIS-131)  
**Docente:** Ing. Paulo César Loayza Carrasco  
**Equipo Lacanasso:** David Rodrigo Torrico Vera (`@DavidTorricoVe`) & Jorge (`@jorgeagch`)

[Read in English (`README_EN.md`)](./README_EN.md) · [Portal Web Interactivo (GitHub Pages)](https://davidtorricove.github.io/lacanasso-simulador-cpu-p2/) · [Simulador en Google Sheets](https://docs.google.com/spreadsheets/d/1GSkjrYjDr-xYP_vY09SOu5YP6mDYAkPklD_ZkgIGQ4E/edit?usp=sharing) · [Tablero Kanban](https://github.com/DavidTorricoVe/lacanasso-simulador-cpu-p2/projects)

---

## 1. Visión General del Proyecto

Plataforma educativa abierta desarrollada como proyecto integrador del Examen Final de **Arquitectura de Computadoras (SIS-131)**. Integra un **procesador Von Neumann de 8 bits** implementado en **Google Sheets + Google Apps Script (GAS)** con depuración visual en tiempo real de sus 4 buses tri-estado (`High-Z`), jerarquía de caché multinivel (**L1I / L1D / L2**), **memoria virtual paginada con Swap**, periféricos mapeados en memoria (**Teclado FIFO + LCD 8×1**), un **Editor CRUD persistente con ensamblador de 2 pasadas**, y un **módulo de Computación Cuántica en Python con Qiskit (`AerSimulator`)** acompañado de investigación técnica sobre hardware criogénico.

---

## 2. Diagrama de Microarquitectura (Mermaid)

```mermaid
flowchart TB
    subgraph CPU["CPU Mononúcleo 8-Bits (Arquitectura Von Neumann)"]
        direction LR
        REGS["Registros Generales<br/>AX · BX · CX · DX (8-bit)"]
        CTRL["Control y Direccionamiento<br/>PC · IR · MAR · MDR"]
        ALU["ALU 8-Bits<br/>FLAGS: ZF · CF · SF"]
        CU["Unidad de Control<br/>Micro-palabra (19 señales)"]
        IBUS[("Bus Interno CPU<br/>(Buffers Tri-Estado / High-Z)")]

        REGS <--> IBUS
        CTRL <--> IBUS
        ALU <--> IBUS
        CU -.->|Señales Enable/Load| REGS
        CU -.->|Señales Enable/Load| CTRL
        CU -.->|Operación ALU| ALU
    end

    ABUS[("Bus de Direcciones<br/>Unidireccional (9-bit Virt / 8-bit Fís)")]
    DBUS[("Bus de Datos<br/>Bidireccional (8-bit)")]
    CBUS[("Bus de Control<br/>Mem_R · Mem_W · Clock · Reset · I/O")]

    CTRL --> ABUS
    CTRL <--> DBUS
    CU --> CBUS

    subgraph MEM["Jerarquía de Memoria y MMU"]
        direction TB
        L1I["Caché L1I (8 Bytes)<br/>1 línea instrucciones"]
        L1D["Caché L1D (8 Bytes)<br/>1 línea datos"]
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

## 3. Registros y Ciclo de Instrucción Canónico

### 3.1 Banco de Registros
| Registro | Tamaño | Función Arquitectónica |
| :--- | :---: | :--- |
| **`AX`** | 8 bits | Acumulador principal para operaciones aritméticas y lógicas. |
| **`BX`** | 8 bits | Registro base para operandos y direccionamiento indirecto. |
| **`CX`** | 8 bits | Registro contador empleado en bucles decrecientes (`DEC CX`, `JNZ`). |
| **`DX`** | 8 bits | Registro auxiliar de datos y operaciones de Entrada/Salida (`IN`/`OUT`). |
| **`PC`** | 8/9 bits | *Program Counter*: apunta a la dirección de la próxima instrucción. |
| **`IR`** | 8 bits | *Instruction Register*: almacena el opcode y operandos en ejecución. |
| **`MAR`** | 8/9 bits | *Memory Address Register*: interfaz de salida hacia el Bus de Direcciones. |
| **`MDR`** | 8 bits | *Memory Data Register*: interfaz bidireccional hacia el Bus de Datos. |
| **`FLAGS`** | 3 bits | **`ZF`** (*Zero Flag* = 1 si resultado es 0), **`CF`** (*Carry Flag* por acarreo), **`SF`** (*Sign Flag* por bit de signo). |

### 3.2 Fases del Ciclo Canónico
1. **Fetch (Búsqueda):** `PC ➔ MAR`, lectura jerárquica (`L1I → L2 → MMU/RAM`), carga en `MDR ➔ IR` e incremento de `PC`.
2. **Decode (Decodificación):** La Unidad de Control interpreta el opcode en `IR` y selecciona la secuencia de micro-palabras.
3. **Execute (Ejecución):** Se habilitan los buffers tri-estado de los operandos hacia la ALU o periféricos y se actualizan `ZF/CF/SF`.
4. **Store / Writeback (Almacenamiento):** El resultado retorna al registro destino o a la jerarquía de memoria (`L1D → L2 → RAM`), dejando los buses inactivos en **`[High-Z]`**.

---

## 4. Micro-palabra de Control y Regla de Oro Tri-Estado (`High-Z`)

Cada dispositivo conectado al bus posee un **buffer tri-estado** con tres salidas posibles: **`1`** (alto), **`0`** (bajo) y **`High-Z`** (alta impedancia / desconectado eléctricamente).

> **Regla de Oro del Hardware:** En cada micro-paso de reloj, **exactamente UN emisor** puede tener su señal `En_*` activa (`1`) sobre un mismo bus. Todos los demás emisores permanecen en **`High-Z`** para evitar cortocircuitos o contención de bus.

| Bit | Señal | Tipo | Dirección / Acción Exacta |
| :---: | :--- | :---: | :--- |
| `0` | `En_PC` | Enable | Coloca el contenido de `PC` en el bus para direccionar la siguiente instrucción. |
| `1` | `Ld_MAR` | Load | Carga el valor presente en el bus dentro de `MAR`. |
| `2` | `En_MAR` | Enable | Proyecta la dirección de `MAR` sobre el Bus de Direcciones externo. |
| `3` | `Mem_R` | Control | Solicita lectura a la jerarquía de memoria (`L1 → L2 → MMU/RAM`). |
| `4` | `Mem_W` | Control | Solicita escritura en la jerarquía de memoria (marca *Dirty Bit* si aplica). |
| `5` | `Ld_MDR` | Load | Captura en `MDR` el byte proveniente del Bus de Datos o del Bus Interno. |
| `6` | `En_MDR` | Enable | Emite el dato almacenado en `MDR` hacia el bus activo. |
| `7` | `Ld_IR` | Load | Carga la instrucción desde `MDR` hacia `IR` para decodificación. |
| `8` | `En_ALU` | Enable | Habilita la salida del resultado calculado por la ALU sobre el Bus Interno. |
| `9` | `Ld_AX` | Load | Almacena el dato del bus en el acumulador `AX`. |
| `10` | `En_AX` | Enable | Emite el valor de `AX` hacia el Bus Interno. |
| `11` | `Ld_BX` | Load | Almacena el dato del bus en `BX`. |
| `12` | `En_BX` | Enable | Emite el valor de `BX` hacia el Bus Interno. |
| `13` | `Ld_CX` | Load | Almacena el dato del bus en `CX`. |
| `14` | `En_CX` | Enable | Emite el valor de `CX` hacia el Bus Interno. |
| `15` | `Ld_DX` | Load | Almacena el dato del bus en `DX`. |
| `16` | `En_DX` | Enable | Emite el valor de `DX` hacia el Bus Interno. |
| `17` | `En_KBD` | Enable | Habilita la lectura del siguiente carácter ASCII desde el Ring Buffer del Teclado. |
| `18` | `Ld_LCD` | Load | Escribe el carácter del bus hacia el buffer de video VRAM de la pantalla LCD 8×1. |

---

## 5. Repertorio de Instrucciones (ISA) y Modos de Direccionamiento

**Modos de direccionamiento soportados:** Inmediato (`MOV AX, 05h`), Registro (`ADD AX, BX`), Directo a Memoria (`MOV AX, [20h]`), Indirecto por Registro (`MOV AX, [BX]`) y Relativo/Etiqueta en saltos (`JNZ LOOP`).

| Opcode (Hex)* | Mnemónico | Sintaxis Ejemplo | Descripción Operacional | Banderas Afectadas |
| :---: | :--- | :--- | :--- | :---: |
| `0x01` | **`MOV`** | `MOV AX, 05h` / `MOV [dir], AX` | Transfiere un dato inmediato, entre registros o entre registro y memoria. | — |
| `0x02` | **`ADD`** | `ADD AX, BX` | Suma destino + origen y almacena el resultado en destino. | `ZF, CF, SF` |
| `0x03` | **`SUB`** | `SUB AX, BX` | Resta destino − origen y almacena el resultado en destino. | `ZF, CF, SF` |
| `0x04` | **`INC`** | `INC AX` | Incrementa en 1 el registro indicado. | `ZF, SF` |
| `0x05` | **`DEC`** | `DEC CX` | Decrementa en 1 el registro indicado (ideal para bucles). | `ZF, SF` |
| `0x06` | **`CMP`** | `CMP AX, BX` | Compara (`AX - BX`) actualizando banderas sin sobrescribir `AX`. | `ZF, CF, SF` |
| `0x07` | **`JMP`** | `JMP ETIQUETA` | Salto incondicional cargando la dirección destino en `PC`. | — |
| `0x08` | **`JZ`** | `JZ FIN` | Salta a la etiqueta/dirección si `ZF = 1`. | — |
| `0x09` | **`JNZ`** | `JNZ LOOP` | Salta a la etiqueta/dirección si `ZF = 0`. | — |
| `0x0A` | **`IN`** | `IN AX` | Lee un carácter ASCII de la cola circular del Teclado (`0xF0–0xF7`). | `ZF` |
| `0x0B` | **`OUT`** | `OUT AX` | Envía un carácter ASCII al buffer VRAM de la Pantalla LCD 8×1 (`0xF8–0xFF`). | — |
| `0x0C` | **`NOP`** | `NOP` | Consume un ciclo de reloj sin modificar registros ni memoria. | — |
| `0x0D` | **`HLT`** | `HLT` | Detiene limpiamente el reloj y finaliza la ejecución del programa. | — |

*\*Nota: El ensamblador de 2 pasadas en `04_Perifericos_Y_Control.gs` resuelve etiquetas en la primera pasada y codifica mnemónicos y operandos en la segunda.*

---

## 6. Mapas de Memoria, Caché Multinivel y Memoria Virtual

### 6.1 Jerarquía de Caché (Harvard L1 + L2 Unificada)
| Nivel | Capacidad | Organización | Política / Función |
| :--- | :---: | :--- | :--- |
| **L1I (Instrucciones)** | **8 Bytes** | 1 línea de 8 Bytes | Exclusiva para *Instruction Fetch* desde `PC`. |
| **L1D (Datos)** | **8 Bytes** | 1 línea de 8 Bytes | Exclusiva para lecturas y escrituras de operandos. |
| **L2 (Unificada)** | **32 Bytes** | 4 líneas de 8 Bytes (1 bloque) | Nivel intermedio entre L1 y RAM física; actualiza métricas de *Hit/Miss Rate* en tiempo real. |

### 6.2 Mapa de Memoria Física (RAM: 256 Bytes · `00h–FFh`)
| Rango Hex | Marco (Frame) | Tamaño | Uso Asignado |
| :--- | :---: | :---: | :--- |
| `0x00 – 0xDF` | Marcos 0 al 6 | 224 Bytes | Páginas activas de código ensamblado y variables de usuario (32B por marco). |
| `0xE0 – 0xEF` | Marco 7 (parte baja) | 16 Bytes | Área de datos/pila general dentro del Marco 7. |
| `0xF0 – 0xF7` | Marco 7 (E/S Entrada) | 8 Bytes | **Cola Circular (Ring Buffer) del Teclado** (`En_KBD`). |
| `0xF8 – 0xFF` | Marco 7 (E/S Salida) | 8 Bytes | **Buffer de Video VRAM de la Pantalla LCD 8×1** (`Ld_LCD`). |

### 6.3 Memoria Virtual Paginada (Swap: 512 Bytes · `000h–1FFh`) y Flujo de Page Fault
* **Paginación:** 16 Páginas Virtuales (`VPN 0–15`) de 32 Bytes cada una mapeadas sobre 8 Marcos Físicos (`PFN 0–7`).
* **Tabla de Marcos:** 16 filas visibles con `VPN`, Bit Presente (`P`), `PFN`, `Dirty Bit` y Bit de Referencia (`Ref`).
* **Mecanismo de Fallo de Página (`Page Fault`):**
  1. La CPU solicita una dirección virtual con bit **`P = 0`**.
  2. La MMU detiene el ciclo, dispara la alerta visual de *Page Fault* y selecciona un marco víctima según la política configurada (**FIFO / LRU**).
  3. Si el marco víctima tiene **`Dirty Bit = 1`**, ejecuta **Write-Back** guardando los 32 Bytes modificados de vuelta al **Swap**.
  4. Carga los 32 Bytes de la página solicitada desde Swap a RAM física, actualiza la Tabla de Marcos (`P = 1`) y reanuda la instrucción.

---

## 7. Estructura del Repositorio, Editor CRUD e Instalación

### 7.1 Archivos Principales
| Archivo / Carpeta | Responsabilidad |
| :--- | :--- |
| `01_Config_Y_Buses.gs` | Constantes UI, motor visual de los 4 buses (`AnimateBusTransfer`, `ResetBusesToHighZ`) y Modo Turbo. |
| `02_Memoria_Y_Virtual.gs` | RAM física, Swap de 512B, MMU, Page Faults, validación de límites (`ValidateMemoryBounds`) y velocidad (`SetExecutionSpeed`). |
| `03_Cache_Jerarquia.gs` | Controlador jerárquico `HierarchicalMemoryRead`, cachés L1I/L1D/L2 y cálculo de Hit/Miss Rate. |
| `04_Perifericos_Y_Control.gs` | Motor de CPU, ALU, ensamblador de 2 pasadas, Teclado FIFO, LCD 8×1 y **Editor CRUD persistente**. |
| `05_Constructor_Diseno_UI.gs` | Generador automático de hojas, estilos, menú `onOpen()` e inicialización de `Catalogo_Programas`. |
| `quantum/` | Simulador cuántico `bell_state_simulator.py`, `requirements.txt`, `bell_circuit.png` y `bell_histogram.png`. |
| `docs/` | Portal Web (`index.html`), investigación criogénica bilingüe (`QUANTUM_CRYOGENIC_ES/EN.md`), diapositivas y recursos. |

### 7.2 Operación Rápida del Simulador y Editor CRUD
1. Abre el [Simulador en Google Sheets](https://docs.google.com/spreadsheets/d/1GSkjrYjDr-xYP_vY09SOu5YP6mDYAkPklD_ZkgIGQ4E/edit?usp=sharing) (haz una copia en tu Google Drive si deseas editar y ejecutar macros).
2. En el menú superior **`CPU Lacanasso`**, selecciona **Construir / Inicializar Interfaz** (crea automáticamente la hoja `Catalogo_Programas` con los 3 programas oficiales: *1. Aritmético con bucle JNZ*, *2. Teclado FIFO a LCD 8×1* y *3. Estrés de Memoria Virtual*).
3. **Operaciones CRUD:** Usa las opciones **Nuevo Programa**, **Abrir Programa**, **Guardar Cambios** y **Eliminar Programa** (con diálogo de confirmación `YES/NO`).
4. **Ejecución:** Presiona **Ensamblar**, ajusta el retardo en ms (`0 ms` Turbo, `40 ms` Normal, `150 ms` Didáctico) y controla el flujo con **`STEP`**, **`RUN`**, **`PAUSE`** o **`RESET`**.

---

## 8. Módulo de Computación Cuántica (Qiskit) y Hardware Criogénico

* **Investigación Bilingüe Completa:** [Español (`docs/QUANTUM_CRYOGENIC_ES.md`)](./docs/QUANTUM_CRYOGENIC_ES.md) · [English (`docs/QUANTUM_CRYOGENIC_EN.md`)](./docs/QUANTUM_CRYOGENIC_EN.md).
* **Fundamento Criogénico:** Los qubits superconductores (*Transmons*) operan a ~4–6 GHz y requieren enfriamiento escalonado en un **refrigerador de dilución de ³He/⁴He** (`50 K → 4 K → 800 mK → 100 mK → 10–15 mK`) para evitar excitaciones térmicas ($k_B T \ll \hbar\omega$) y preservar los tiempos de coherencia **$T_1$** (relajación) y **$T_2$** (desfasaje).
* **Circuito Estado de Bell $|\Phi^+\rangle = \frac{|00\rangle + |11\rangle}{\sqrt{2}}$:** Implementado en `quantum/bell_state_simulator.py` con compuerta **Hadamard ($H$)** en $q_0$ seguida de **$CNOT(q_0 \to q_1)$** y medición sobre **1024 shots** en `AerSimulator`.
* **Resultados Experimentales Verificados:**
  * `|00⟩`: **499 shots (48.7%)** · `|11⟩`: **525 shots (51.3%)**
  * `|01⟩`: **0 shots (0.0%)** · `|10⟩`: **0 shots (0.0%)** *(confirmando entrelazamiento puro)*.

### Cómo ejecutar el módulo cuántico localmente
```powershell
pip install -r quantum/requirements.txt
python quantum/bell_state_simulator.py
```

---

## 9. Biblioteca de 16 Cápsulas de Video (8 Pares Teoría + Práctica · CC ES/EN)

Disponibles en el [Portal Web de GitHub Pages](https://davidtorricove.github.io/lacanasso-simulador-cpu-p2/#videos), cada una con duración estricta ≤ 5 minutos y subtítulos CC sincronizados en Español e Inglés:

| Par | Responsable | Eje Curricular (1 Video Teórico + 1 Video Práctico) |
| :---: | :---: | :--- |
| **Par 1** | David | Modelo Von Neumann, Registros y Ciclo Canónico (`Fetch–Decode–Execute–Store`) |
| **Par 2** | David | Buses del Sistema, Buffers Tri-Estado (`High-Z`) y Micro-palabra de Control |
| **Par 3** | Jorge | Jerarquía de Caché Multinivel (`L1I`, `L1D` y `L2` Unificada) y Hit Rate |
| **Par 4** | Jorge | Memoria Física vs. Virtual Paginada, Tabla de Marcos y `Page Fault` con Write-Back |
| **Par 5** | David | Periféricos Mapeados en Memoria: Teclado Virtual FIFO y Pantalla LCD 8×1 |
| **Par 6** | David | Diseño de la ISA, Ensamblador de 2 Pasadas y Editor CRUD en Acción |
| **Par 7** | Jorge | Metodologías Ágiles en Ingeniería: Tablero Kanban y Flujo Gitflow |
| **Par 8** | Jorge | Computación Cuántica: Qubits, Criogenia (15 mK) y Simulación en Qiskit |