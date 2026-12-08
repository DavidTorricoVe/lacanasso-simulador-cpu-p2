<div align="center">

<img src="./docs/logo.jpg" alt="Equipo Lacanazzo" width="115" />

# 🖥️ Simulador CPU de 8 Bits, Editor CRUD & Módulo Cuántico — Equipo Lacanazzo

**Universidad Católica Boliviana "San Pablo" — Sede Santa Cruz**  
**Carrera:** Ingeniería de Software · **Asignatura:** Arquitectura de Computadores (`SIS-131`)  
**Docente:** Ing. Paulo César Loayza Carrasco · **Semestre II-2026**

[![Portal Web](https://img.shields.io/badge/🌐_Portal_Web_Interactivo-GitHub_Pages-0F766E?style=for-the-badge)](https://davidtorricove.github.io/lacanasso-simulador-cpu-p2/)
[![Simulador CPU](https://img.shields.io/badge/📊_Simulador_CPU-Google_Sheets-16A34A?style=for-the-badge)](https://docs.google.com/spreadsheets/d/1GSkjrYjDr-xYP_vY09SOu5YP6mDYAkPklD_ZkgIGQ4E/edit?usp=sharing)
[![Playlist YouTube](https://img.shields.io/badge/📺_16_Cápsulas_CC-Playlist_Oficial-DC2626?style=for-the-badge)](https://youtube.com/playlist?list=PLPkbobnyJ0U0&si=nutW8Xklcb0vhmim)
[![Tablero Kanban](https://img.shields.io/badge/📋_Tablero_Kanban-GitHub_Projects-0F172A?style=for-the-badge)](https://github.com/DavidTorricoVe/lacanasso-simulador-cpu-p2/projects)

![Arquitectura](https://img.shields.io/badge/CPU-Von_Neumann_8--Bits-0E7490?style=flat-square)
![MicroPalabra](https://img.shields.io/badge/Micro--Palabra-19_Señales_%7C_High--Z-14B8A6?style=flat-square)
![ISA](https://img.shields.io/badge/ISA-13_Opcodes_%7C_Ensamblador_2--Pasadas-C2410C?style=flat-square)
![Memoria](https://img.shields.io/badge/Memoria-L1%2FL2_%2B_256B_RAM_%2B_512B_Swap-2563EB?style=flat-square)
![Qiskit](https://img.shields.io/badge/Qiskit-Bell_State_1024_Shots_%7C_15_mK-7E22CE?style=flat-square)

[**📖 Read the Full English Technical Manual (`README_EN.md`)**](./README_EN.md)

</div>

---

## 📑 Tabla de Contenidos

1. [Visión General y Regalo Comunitario](#1-visión-general-y-regalo-comunitario)
2. [Equipo de Ingeniería — Equipo Lacanazzo](#2-equipo-de-ingeniería--equipo-lacanazzo)
3. [Diagramas de Microarquitectura (Mermaid)](#3-diagramas-de-microarquitectura-mermaid)
4. [Banco de Registros, ALU de 8 Bits y Ciclo Canónico](#4-banco-de-registros-alu-de-8-bits-y-ciclo-canónico)
5. [Especificación Bit a Bit de la Micro-Palabra y Regla Tri-Estado (`High-Z`)](#5-especificación-bit-a-bit-de-la-micro-palabra-y-regla-tri-estado-high-z)
6. [Arquitectura del Conjunto de Instrucciones (ISA), Codificación y Ensamblador de 2 Pasadas](#6-arquitectura-del-conjunto-de-instrucciones-isa-codificación-y-ensamblador-de-2-pasadas)
7. [Mapas de Memoria Física, Caché Harvard Multinivel y Memoria Virtual Paginada](#7-mapas-de-memoria-física-caché-harvard-multinivel-y-memoria-virtual-paginada)
8. [Manual Ilustrado de Instalación, Operación y Editor CRUD](#8-manual-ilustrado-de-instalación-operación-y-editor-crud)
9. [Módulo de Computación Cuántica (Qiskit) y Hardware Criogénico (15 mK)](#9-módulo-de-computación-cuántica-qiskit-y-hardware-criogénico-15-mk)
10. [Biblioteca Oficial de 16 Cápsulas de Video (CC ES/EN) y Flujo Gitflow](#10-biblioteca-oficial-de-16-cápsulas-de-video-cc-esen-y-flujo-gitflow)

---

## 1. Visión General y Regalo Comunitario

Plataforma educativa abierta desarrollada por el **Equipo Lacanazzo** como proyecto integrador del Examen Final de **Arquitectura de Computadores (`SIS-131`)**. Consolida un **procesador mononúcleo Von Neumann de 8 bits** en **Google Sheets + Google Apps Script (GAS)** con depuración visual en vivo sobre **4 buses tri-estado (`High-Z`)**, jerarquía de caché **Harvard L1I / L1D + L2 unificada**, **memoria virtual paginada (512B Swap / 256B RAM)** con *Page Faults* y *Write-Back*, periféricos **Memory-Mapped I/O** (`Teclado FIFO` + `LCD 8×1`), **Editor CRUD persistente con ensamblador de 2 pasadas**, un portal bilingüe en **GitHub Pages**, **16 cápsulas audiovisuales (CC ES/EN)** y un módulo de **Computación Cuántica en Python con IBM Qiskit (`AerSimulator`)** acompañado de investigación formal sobre criogenia a `15 mK`.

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
        🔹 <b>Microarquitectura &amp; Buses Tri-Estado (<code>01_Config_Y_Buses.gs</code>):</b> Banco de registros, ALU de 8 bits con monitor binario, 4 buses animados y gobernador <code>High-Z</code>.<br />
        🔹 <b>ISA, Ensamblador 2 Pasadas &amp; CRUD (<code>04_Perifericos_Y_Control.gs</code>):</b> Repertorio de 13 opcodes, resolución de símbolos, Teclado FIFO, VRAM LCD 8×1 y Editor CRUD persistente.<br />
        🔹 <b>Portal Web &amp; Criogenia (Tarea #40):</b> Portal interactivo ES/EN en GitHub Pages, investigación de dilución a <code>15 mK</code> y <b>Cápsulas Pares 1, 2, 5 y 6</b>.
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
        🔸 <b>Jerarquía de Caché (<code>03_Cache_Jerarquia.gs</code>):</b> Separación Harvard <b>L1I (8B) / L1D (8B)</b>, caché <b>L2 unificada (32B)</b>, coherencia <i>Write-Through</i> y telemetría de <i>Hit Rate</i>.<br />
        🔸 <b>Memoria Virtual &amp; MMU (<code>02_Memoria_Y_Virtual.gs</code>):</b> Espacio virtual de 512B (16 páginas), RAM de 256B (8 marcos), Tabla de Marcos (<code>P</code>, <code>Dirty</code>), <i>Page Faults</i> (FIFO/LRU) y <i>Write-Back</i>.<br />
        🔸 <b>Estabilidad QA &amp; Módulo Cuántico (Tareas #38, #39):</b> Validador de límites <code>ValidateMemoryBounds</code>, Modo Turbo, simulación Python/Qiskit (1024 shots), flujo Kanban/Gitflow y <b>Cápsulas Pares 3, 4, 7 y 8</b>.
      </p>
    </td>
  </tr>
</table>

---

## 3. Diagramas de Microarquitectura (Mermaid)

### 3.1 Arquitectura Global del Procesador, Buses, Caché, MMU y Periféricos I/O

```mermaid
flowchart TB
    subgraph CPU["CPU Mononúcleo de 8 Bits (Arquitectura Von Neumann)"]
        direction LR
        REGS["Banco de Registros<br/>AX · BX · CX · DX (8 bits)"]
        CTRL["Control y Direccionamiento<br/>PC (9b) · IR (8b) · MAR (9b) · MDR (8b)"]
        ALU["ALU de 8 Bits<br/>FLAGS: ZF · CF · SF"]
        CU["Unidad de Control<br/>Micro-Palabra (19 Señales)"]
        IBUS[("Bus Interno CPU<br/>Buffers Tri-Estado / High-Z")]

        REGS <--> IBUS
        CTRL <--> IBUS
        ALU <--> IBUS
        CU -.->|En_* / Ld_*| REGS
        CU -.->|En_* / Ld_*| CTRL
        CU -.->|ALU Ops| ALU
    end

    ABUS[("Bus de Direcciones<br/>Unidireccional (A0–A8)")]
    DBUS[("Bus de Datos<br/>Bidireccional (D0–D7)")]
    CBUS[("Bus de Control<br/>Mem_R · Mem_W · CLK · I/O")]

    CTRL --> ABUS
    CTRL <--> DBUS
    CU --> CBUS

    subgraph MEM["Jerarquía de Memoria y MMU"]
        direction TB
        L1I["Caché L1I (8 Bytes)<br/>1 línea × 8B · Instrucciones"]
        L1D["Caché L1D (8 Bytes)<br/>1 línea × 8B · Datos"]
        L2["Caché L2 Unificada (32 Bytes)<br/>4 líneas × 8B"]
        MMU["MMU + Tabla de Marcos<br/>16 Entradas (VPN, P, PFN, Dirty, Ref)"]
        RAM["RAM Física (256 Bytes · 00h–FFh)<br/>8 Marcos × 32 Bytes"]
        SWAP["Memoria Virtual / Swap (512 Bytes · 000h–1FFh)<br/>16 Páginas × 32 Bytes"]

        L1I <--> L2
        L1D <--> L2
        L2 <--> MMU
        MMU <--> RAM
        RAM <-->|Page Fault / Write-Back| SWAP
    end

    subgraph IO["Periféricos Mapeados en Memoria (Marco 7 · Uncacheable)"]
        KBD["Teclado Virtual FIFO<br/>0xF0–0xF7 (8B) · En_KBD"]
        LCD["Pantalla LCD 8×1 VRAM<br/>0xF8–0xFF (8B) · Ld_LCD"]
    end

    ABUS --> MEM
    DBUS <--> MEM
    CBUS --> MEM
    RAM <--> IO
```

### 3.2 Secuencia del Ciclo Canónico de 4 Fases (`ADD AX, BX`)

```mermaid
sequenceDiagram
    autonumber
    participant PC as PC / MAR
    participant CU as Unidad de Control
    participant MEM as Caché L1I / L2 / MMU
    participant IR as MDR / IR
    participant ALU as Registros & ALU

    Note over PC,ALU: FASE 1 — FETCH (Búsqueda)
    CU->>PC: En_PC=1, Ld_MAR=1 (Resto High-Z)
    PC->>MEM: Bus Direcciones [MAR] · Mem_R=1
    MEM-->>IR: Bus Datos [Opcode] · Ld_MDR=1 ➔ En_MDR=1, Ld_IR=1 (PC++)

    Note over PC,ALU: FASE 2 — DECODE (Decodificación)
    IR->>CU: Decodifica Opcode contra hoja ISA (FetchOperand si 2 bytes)

    Note over PC,ALU: FASE 3 — EXECUTE (Ejecución)
    CU->>ALU: En_AX=1 / En_BX=1 / En_ALU=1 (Cálculo 8 bits + ZF, CF, SF)

    Note over PC,ALU: FASE 4 — STORE / WRITEBACK (Almacenamiento)
    ALU->>ALU: Ld_AX=1 (o Mem_W=1 vía MMU/L1D) ➔ Todos los buses a [High-Z]
```

### 3.3 Flujo de Traducción MMU y Manejo de *Page Fault* con *Write-Back*

```mermaid
flowchart LR
    VA["Dirección Virtual (9 bits)<br/>VPN = ⌊vAddr / 32⌋ · Offset = vAddr mod 32"] --> CHK{"¿Tabla de Marcos<br/>Bit P == 1?"}
    CHK -- "Sí (Page Hit)" --> HIT["Actualizar Ref=1 (y Dirty=1 si Write)<br/>Phys = PFN×32 + Offset"]
    CHK -- "No (Page Fault)" --> ALRT["🚨 Pausar Reloj & Alerta Page Fault<br/>Elegir Marco Víctima (0–6) por FIFO/LRU"]
    ALRT --> DRTY{"¿Víctima tiene<br/>Dirty == 1?"}
    DRTY -- "Sí" --> WB["💾 Write-Back: Volcar 32B<br/>desde RAM víctima hacia Swap"]
    DRTY -- "No" --> LD["📥 Cargar 32B del VPN solicitado<br/>desde Swap hacia Marco libre"]
    WB --> LD
    LD --> UPD["Actualizar Tabla MMU (P=1, PFN, Orden)<br/>Reanudar instrucción"]
    UPD --> HIT
```

---

## 4. Banco de Registros, ALU de 8 Bits y Ciclo Canónico

### 4.1 Especificación de Registros del Sistema
| Registro | Ancho | Máscara Binaria | Rango Hex | Rol Arquitectónico |
| :--- | :---: | :---: | :---: | :--- |
| **`AX`** | 8 bits | `val & 0xFF` | `00h–FFh` | Acumulador principal para operaciones ALU y transferencias E/S. |
| **`BX`** | 8 bits | `val & 0xFF` | `00h–FFh` | Registro base para operandos y direccionamiento indirecto `[BX]`. |
| **`CX`** | 8 bits | `val & 0xFF` | `00h–FFh` | Registro contador de bucles decrecientes (`DEC CX` + `JNZ`). |
| **`DX`** | 8 bits | `val & 0xFF` | `00h–FFh` | Registro auxiliar de datos y puerto de enlace con Teclado/LCD. |
| **`PC`** | 9 bits | `val & 0x1FF` | `000h–1FFh` | *Program Counter*: apunta al próximo opcode/operando en memoria virtual. |
| **`IR`** | 8 bits | `val & 0xFF` | `00h–FFh` | *Instruction Register*: almacena el código de operación vigente. |
| **`MAR`** | 9 bits | `val & 0x1FF` | `000h–1FFh` | *Memory Address Register*: conduce direcciones hacia el Bus de Direcciones. |
| **`MDR`** | 8 bits | `val & 0xFF` | `00h–FFh` | *Memory Data Register*: interfaz bidireccional con el Bus de Datos. |
| **`FLAGS`** | 3 bits | `{ZF, CF, SF}` | `0 / 1` | Banderas aritmético-lógicas evaluadas por saltos condicionales. |

### 4.2 Ecuaciones Formales de la ALU de 8 Bits y Banderas (`ExecuteALU`)
Para operandos sin signo $A, B \in [0, 255]$ y resultado intermedio $R$:

* **Enmascaramiento de 8 bits:** $R_8 = R \mathbin{\&} \text{0xFF} = R \bmod 256$
* **Zero Flag ($ZF$):** $ZF = \mathbb{I}(R_8 = 0)$ (vale `1` si los 8 bits de salida son `00000000b`).
* **Carry / Borrow Flag ($CF$):**
  * En `ADD`/`INC`: $CF = \mathbb{I}(R > 255)$.
  * En `SUB`/`CMP`: $CF = \mathbb{I}(A < B)$ (préstamo sin signo).
  * En `DEC`: $CF = \mathbb{I}(A = 0)$.
* **Sign Flag ($SF$):** $SF = \mathbb{I}((R_8 \mathbin{\&} \text{0x80}) \neq 0)$ (refleja el bit más significativo $b_7$ en complemento a dos).

---

## 5. Especificación Bit a Bit de la Micro-Palabra y Regla Tri-Estado (`High-Z`)

### 5.1 Modelo Matemático del Buffer Tri-Estado e Invariante de Contención
Todo módulo $i$ acoplado a un bus compartido opera mediante un buffer tri-estado con entrada de datos $D_i \in \{0,1\}^8$ y línea de habilitación $En_i \in \{0,1\}$:

$$Y_i = \begin{cases} D_i & \text{si } En_i = 1 \quad (\text{Emisor Activo}) \\ Z & \text{si } En_i = 0 \quad (\text{Alta Impedancia / Aislado}) \end{cases}$$

> **Regla de Oro del Hardware (Invariante Verificada en `SetControlSignals`):** Para cualquier bus compartido $B$ en todo micro-ciclo $t$:
> $$\sum_{i \in \text{Emisores}(B)} En_i(t) \le 1$$
> Si más de una señal `En_*` intenta activarse simultáneamente, el gobernador bloquea los emisores excedentes a `Hi-Z` y registra una alerta en la bitácora evitando cortocircuito lógico.

### 5.2 Desglose Bit a Bit de la Micro-Palabra de Control ("La Llave Maestra")

> *Nota de implementación:* Las 18 líneas enumeradas en `UI_CONFIG.CONTROL_WORD.SIGNALS` se muestran en tiempo real en `Hoja 1` (`C25:C42`); el bit `En_MAR` (habilitación del Bus de Direcciones externo) se activa de forma implícita junto con `Mem_R` / `Mem_W` sobre `I4:M4`.

| Bit | Señal | Fila (`Hoja 1`) | Tipo | Micro-Operación Exacta (RTL) | Fases Activas |
| :---: | :--- | :---: | :---: | :--- | :---: |
| `0` | **`En_PC`** | `C25` | Emisor (Tri-Estado) | $\text{Bus}_{\text{Int}} \leftarrow PC$ | `T1 Fetch` |
| `1` | **`Ld_MAR`** | `C26` | Latch Carga | $MAR \leftarrow \text{Bus}_{\text{Int}}$ | `T1 Fetch`, `T3 Load/Store` |
| `2*` | **`En_MAR`** | `I4:M4` | Emisor Externo | $\text{Bus}_{\text{Dir}} \leftarrow MAR$ (implícito en `Mem_R/W`) | `T1 Fetch`, `T3/T4 Mem` |
| `3` | **`Mem_R`** | `C27` | Bus Control | Dispara lectura jerárquica `L1 → L2 → MMU/RAM` | `T1 Fetch`, `T3 Load` |
| `4` | **`Mem_W`** | `C28` | Bus Control | Dispara escritura jerárquica + marca `Dirty = 1` | `T4 Store` |
| `5` | **`Ld_MDR`** | `C29` | Latch Carga | $MDR \leftarrow \text{Bus}_{\text{Datos}}$ | `T1 Fetch`, `T3 Load` |
| `6` | **`En_MDR`** | `C30` | Emisor (Tri-Estado) | $\text{Bus} \leftarrow MDR$ | `T1 Fetch`, `T4 Store` |
| `7` | **`Ld_IR`** | `C31` | Latch Carga | $IR \leftarrow \text{Bus}_{\text{Int}}$ | `T1 Fetch` |
| `8` | **`En_ALU`** | `C32` | Emisor (Tri-Estado) | $\text{Bus}_{\text{Int}} \leftarrow \text{ALU}_{\text{out}}$ | `T3 Execute`, `T4 Jump` |
| `9` | **`Ld_AX`** | `C33` | Latch Carga | $AX \leftarrow \text{Bus}_{\text{Int}}$ | `T4 Store` |
| `10` | **`En_AX`** | `C34` | Emisor (Tri-Estado) | $\text{Bus}_{\text{Int}} \leftarrow AX$ | `T3 Execute` |
| `11` | **`Ld_BX`** | `C35` | Latch Carga | $BX \leftarrow \text{Bus}_{\text{Int}}$ | `T4 Store` |
| `12` | **`En_BX`** | `C36` | Emisor (Tri-Estado) | $\text{Bus}_{\text{Int}} \leftarrow BX$ | `T3 Execute` |
| `13` | **`Ld_CX`** | `C37` | Latch Carga | $CX \leftarrow \text{Bus}_{\text{Int}}$ | `T4 Store` |
| `14` | **`En_CX`** | `C38` | Emisor (Tri-Estado) | $\text{Bus}_{\text{Int}} \leftarrow CX$ | `T3 Execute` |
| `15` | **`Ld_DX`** | `C39` | Latch Carga | $DX \leftarrow \text{Bus}_{\text{Int}}$ | `T4 Store` |
| `16` | **`En_DX`** | `C40` | Emisor (Tri-Estado) | $\text{Bus}_{\text{Int}} \leftarrow DX$ | `T3 Execute` |
| `17` | **`En_KBD`** | `C41` | Emisor E/S (Tri-Estado) | $\text{Bus}_{\text{Datos}} \leftarrow \text{FIFO}[0\text{xF0}]$ | `T3 Execute (IN)` |
| `18` | **`Ld_LCD`** | `C42` | Latch E/S | $\text{VRAM}[0\text{xF8}+\text{cur}] \leftarrow \text{Bus}_{\text{Datos}}$ | `T4 Store (OUT)` |

---

## 6. Arquitectura del Conjunto de Instrucciones (ISA), Codificación y Ensamblador de 2 Pasadas

### 6.1 Modos de Direccionamiento Soportados
| Modo | Sintaxis | Cálculo de Dirección Efectiva ($EA$) / Operando | Longitud |
| :--- | :--- | :--- | :---: |
| **Inmediato** | `MOV AX, 05h` | $\text{Valor} = \text{imm}_8$ (byte siguiente a opcode) | 2 Bytes |
| **Por Registro** | `ADD AX, BX` | Operandos internos en banco de registros | 1 Byte |
| **Directo a Memoria** | `LOAD BX, [40h]` / `STORE [80h], AX` | $EA = \text{addr}_8 \in [0\text{x00}, 0\text{xFF}]$ | 2 Bytes |
| **Virtual Paginado** | `VLOAD DX, [A2h]` / `VSTORE [80h], AX` | $EA_{\text{virt}} = ((\text{imm} \mathbin{\&} \text{0xF0}) \ll 1) \mid (\text{imm} \mathbin{\&} \text{0x0F})$ (9 bits) | 2 Bytes |
| **Etiqueta / Salto** | `JNZ BUCLE` / `JMP FIN` | $PC \leftarrow \text{SymbolTable}[\text{LABEL}]$ | 2 Bytes |

### 6.2 Tabla Completa de Instrucciones ISA (13 Familias de Opcodes)
| Opcode (Hex) | Mnemónico | Bytes | Sintaxis de Ejemplo | Semántica RTL | Banderas |
| :---: | :--- | :---: | :--- | :--- | :---: |
| `0x01` | **`MOV`** | 1–2 | `MOV AX, 05h` / `MOV AX, DX` | $R_{\text{dest}} \leftarrow \text{imm} \text{ o } R_{\text{src}}$ | — |
| `0x02` | **`ADD`** | 1–2 | `ADD AX, BX` | $R_{\text{dest}} \leftarrow (R_{\text{dest}} + R_{\text{src}}) \mathbin{\&} \text{0xFF}$ | `ZF, CF, SF` |
| `0x03` | **`SUB`** | 1–2 | `SUB AX, DX` | $R_{\text{dest}} \leftarrow (R_{\text{dest}} - R_{\text{src}}) \mathbin{\&} \text{0xFF}$ | `ZF, CF, SF` |
| `0x04` | **`INC`** | 1 | `INC DX` | $R_{\text{dest}} \leftarrow (R_{\text{dest}} + 1) \mathbin{\&} \text{0xFF}$ | `ZF, CF, SF` |
| `0x05` | **`DEC`** | 1 | `DEC CX` | $R_{\text{dest}} \leftarrow (R_{\text{dest}} - 1) \mathbin{\&} \text{0xFF}$ | `ZF, CF, SF` |
| `0x06` | **`CMP`** | 1–2 | `CMP AX, BX` | Evalúa $AX - BX$ sin modificar $AX$ | `ZF, CF, SF` |
| `0x07` | **`JMP`** | 2 | `JMP INICIO` | $PC \leftarrow \text{addr}$ (salto incondicional) | — |
| `0x08` | **`JZ`** | 2 | `JZ FIN` | Si $ZF = 1 \Rightarrow PC \leftarrow \text{addr}$ | — |
| `0x09` | **`JNZ`** | 2 | `JNZ BUCLE` | Si $ZF = 0 \Rightarrow PC \leftarrow \text{addr}$ | — |
| `0x0A` | **`IN`** | 1 | `IN DX, [KBD]` | $R_{\text{dest}} \leftarrow \text{RAM}[0\text{xF0}]$; desplaza cola FIFO | `ZF` |
| `0x0B` | **`OUT`** | 1 | `OUT [LCD], DX` | $\text{RAM}[0\text{xF8}+\text{cursor}] \leftarrow R_{\text{src}}$; $\text{cursor} = (\text{cursor}+1)\bmod 8$ | — |
| `0x0C` | **`NOP`** | 1 | `NOP` | Consume 1 ciclo sin alterar estado | — |
| `0x0D` | **`HLT`** | 1 | `HLT` | `CPU.isHalted = true`; detiene el reloj limpiamente | — |

### 6.3 Ensamblador de 2 Pasadas y Directiva `DB` (`BtnEnsamblarIDE`)
1. **Pasada 1 (Tabla de Símbolos):** Recorre el editor `A4:E38` desde `START_PC`, registra cada etiqueta (`BUCLE:`, `FIN:`) con su dirección virtual exacta y valida que cada mnemónico exista en la hoja `ISA`.
2. **Pasada 2 (Emisión Hexadecimal):** Sustituye etiquetas por direcciones reales (soportando saltos hacia adelante y atrás), procesa directivas `DB DirHex:ValorHex` (ej. `DB 142:99` precarga `0x99` en la página virtual `0x0A` en Swap) y escribe el código máquina validado en `G4:J38`.

---

## 7. Mapas de Memoria Física, Caché Harvard Multinivel y Memoria Virtual Paginada

### 7.1 Descomposición Matemática de Direcciones
* **Caché (líneas de 8 Bytes):** $\text{Tag} = \lfloor \text{vAddr} / 8 \rfloor$ (6 bits superiores), $\text{Offset}_{\text{L1}} = \text{vAddr} \bmod 8$ (3 bits inferiores), $\text{Slot}_{\text{L2}} = \text{Tag} \bmod 4$.
* **Memoria Virtual (512B = 9 bits):** $\text{VPN} = \lfloor \text{vAddr} / 32 \rfloor \in [0, 15]$ (4 bits), $\text{Offset}_{\text{pag}} = \text{vAddr} \bmod 32 \in [0, 31]$ (5 bits).
* **Memoria Física (256B = 8 bits):** $\text{PhysAddr} = (\text{PFN} \times 32) + \text{Offset}_{\text{pag}} \in [0\text{x00}, 0\text{xFF}]$.

### 7.2 Jerarquía de Caché Multinivel (`03_Cache_Jerarquia.gs`)
| Nivel | Capacidad | Organización | Rango en `Hoja 1` | Política y Telemetría |
| :--- | :---: | :--- | :---: | :--- |
| **L1I (Instrucciones)** | **8 Bytes** | 1 línea × 8B (Harvard) | `E26:P26` | Solo `Fetch`; inmune a desalojos por datos (`L1D`). |
| **L1D (Datos)** | **8 Bytes** | 1 línea × 8B (Harvard) | `E29:P29` | Lecturas/escrituras de operandos; coherencia *Write-Through*. |
| **L2 (Unificada)** | **32 Bytes** | 4 líneas × 8B (1 bloque) | `E32:P35` | Amortigua *Cold/Conflict Misses* de L1I y L1D; *Hit Rate* en `E39:I41`. |

### 7.3 Mapa Completo de RAM Física (256 Bytes · `00h–FFh`)
| Rango Hex | Marco Físico | Tamaño | Filas (`Hoja 1`) | Asignación de Sistema |
| :--- | :---: | :---: | :---: | :--- |
| `0x00 – 0x7F` | Marcos `0` a `3` | 128 Bytes | Filas `6–13` | Segmento de código máquina de usuario (`CODE_RAM`). |
| `0x80 – 0xDF` | Marcos `4` a `6` | 96 Bytes | Filas `14–19` | Segmento de datos residentes y variables (`DATA_RAM`). |
| `0xE0 – 0xEF` | Marco `7` (bajo) | 16 Bytes | Fila `20` | Área reservada de trabajo del Marco 7. |
| `0xF0 – 0xF7` | Marco `7` (Entrada) | 8 Bytes | Fila `21` (`C21:J21`) | **Teclado Virtual Ring Buffer FIFO** (`En_KBD`, *Uncacheable*). |
| `0xF8 – 0xFF` | Marco `7` (Salida) | 8 Bytes | Fila `21` (`K21:R21`) | **Pantalla LCD 8×1 VRAM** (`Ld_LCD`, *Uncacheable*). |

### 7.4 Espacio Virtual / Swap (512 Bytes · `000h–1FFh`) y Tabla de Marcos (`T27:AA42`)
* **16 Páginas Virtuales (`VPN 00h–0Fh`, 32B c/u)** almacenadas en `Memoria_Virtual_Swap` (`C6:R37`).
* **Marco 7 fijado (`Orden = 999`):** Protege los puertos I/O (`0xF0–0xFF`) para que la MMU nunca los desaloje al disco Swap.
* **Políticas seleccionables en `V25`:** **`FIFO`** (desaloja la página más antigua en RAM) o **`LRU`** (actualiza `Orden = STEP_COUNTER` en cada acierto para desalojar la menos usada recientemente).

---

## 8. Manual Ilustrado de Instalación, Operación y Editor CRUD

### 8.1 Mapa Visual del Tablero Principal (`Hoja 1` en Google Sheets)

```text
+-----------------------------------------------------------------------------------------------+
|  [K2:R2] MONITOR RUTA EN VIVO (Origen ━━► Destino)  |  [T2:AA2] BANNER DE FASE (FETCH..STORE) |
+-----------------------------------------------------------------------------------------------+
|  [C4:G4] BUS INTERNO  | [I4:M4] BUS DIRECCIONES | [O4:R4] BUS DATOS | [T4:AA4] BUS CONTROL    |
+---------------------------------------------------------------------+-------------------------+
|  [C6:R21] MATRIZ RAM FÍSICA 256B (16×16 Hex)                        | [U6:U13] PC..DX         |
|   · Filas 6–13 : Código (00h–7Fh)                                   | [U15:U17] ZF, CF, SF    |
|   · Filas 14–20: Datos  (80h–EFh)                                   | [U18] Velocidad (ms)    |
|   · Fila 21    : [F0h–F7h] Teclado FIFO | [F8h–FFh] LCD 8×1 VRAM    | [W7:AA8] Monitor ALU    |
+--------------------------+------------------------------------------+ [W12:AA13] Monitor MMU  |
| [C25:C42] MICRO-PALABRA  | [E26:P35] CACHÉS L1I / L1D / L2          | [T20:AA23] KBD & LCD    |
|  18 Señales ('1'/'Hi-Z') | [E39:I41] MÉTRICAS HIT / MISS / RATE %   | [T27:AA42] TABLA MMU    |
|                          | [K39:P42] HISTORIAL E/S (IN / OUT)       | [AC6:AC42] BITÁCORA LOG |
+--------------------------+------------------------------------------+-------------------------+
```

### 8.2 Instalación y Puesta en Marcha (Paso a Paso)
1. **Abrir y Copiar:** Ingresa al [Simulador en Google Sheets](https://docs.google.com/spreadsheets/d/1GSkjrYjDr-xYP_vY09SOu5YP6mDYAkPklD_ZkgIGQ4E/edit?usp=sharing) y elige **`Archivo ➔ Hacer una copia`** en tu Google Drive para habilitar la ejecución de scripts.
2. **Inicializar Interfaz:** Espera 3 segundos a que aparezca el menú superior **`CPU Lacanasso`** y haz clic en **`Inicializar Interfaz`**. Esto construye las 5 pestañas (`Hoja 1`, `Memoria_Virtual_Swap`, `ISA`, `Editor`, `Catalogo_Programas`) y precarga los 3 programas oficiales.
3. **Ejecutar los 3 Programas Demostrativos:**
   * **Programa 1 (Aritmético JNZ):** Bucle decreciente con `CX` que demuestra `L1I Hit Rate` en aumento.
   * **Programa 2 (Periféricos E/S):** Escribe hasta 8 caracteres en `V19`, pulsa **Encolar Teclado** y observa la proyección carácter a carácter en el LCD verde (`T22:AA22`).
   * **Programa 3 (Estrés Virtual):** Modifica una página en RAM (`Dirty=1`), accede a `VPN 0x08` y `0x0A` disparando **Page Faults**, **Write-Back a Swap** y desalojos L1/L2.
4. **Usar el Editor CRUD (`Catalogo_Programas`):**
   * **Crear (`BtnCRUD_NuevoPrograma`):** Pide nombre/descripción y abre una plantilla ensamblador válida en `Editor`.
   * **Leer/Abrir (`BtnCRUD_AbrirPrograma`):** Lista los programas guardados y carga el seleccionado en `A4:E38`.
   * **Actualizar (`BtnCRUD_GuardarCambios`):** Persiste los cambios de código, `PC`, política MMU y texto inicial de teclado.
   * **Borrar (`BtnCRUD_EliminarPrograma`):** Exige confirmación explícita **`YES / NO`** antes de eliminar del catálogo.
5. **Velocidad y Controles:** Configura `U18` con `SetExecutionSpeed()` (`0 ms` Turbo, `40 ms` Normal, `150 ms` Didáctico) y controla la simulación con **`STEP`**, **`RUN`**, **`PAUSE`** o **`RESET`**.

### 8.3 Arquitectura Modular del Código Fuente
| Archivo / Carpeta | Responsable | Responsabilidad Técnica |
| :--- | :--- | :--- |
| `01_Config_Y_Buses.gs` | David Torrico | `UI_CONFIG`, ALU de 8 bits, monitor binario, 4 buses tri-estado (`AnimateBusTransfer`, `ResetBusesToHighZ`) y guardia de colisiones `SetControlSignals`. |
| `02_Memoria_Y_Virtual.gs` | Jorge Aguirre | RAM 256B, Swap 512B, `MMU_Translate`, `HandlePageFault` (FIFO/LRU + Write-Back), `ValidateMemoryBounds` y `SetExecutionSpeed`. |
| `03_Cache_Jerarquia.gs` | Jorge Aguirre | `HierarchicalMemoryRead` (L1I/L1D ➔ L2 ➔ MMU/RAM), `HierarchicalMemoryWrite` (*Write-Through*) y `UpdateCacheMetrics`. |
| `04_Perifericos_Y_Control.gs` | David & Jorge | Teclado FIFO, LCD 8×1, cargador ISA, ensamblador 2 pasadas, ciclo `Fetch/Decode/Execute/Store`, 3 demos y **Editor CRUD persistente**. |
| `05_Constructor_Diseno_UI.gs` | David Torrico | Constructor automatizado de las 5 hojas, menú `onOpen()` y formato visual corporativo. |
| `quantum/` | Jorge Aguirre | `bell_state_simulator.py`, `requirements.txt`, `bell_circuit.png` y `bell_histogram.png`. |
| `docs/` | David & Jorge | Portal Web (`index.html`), investigación criogénica (`QUANTUM_CRYOGENIC_ES/EN.md`), diapositivas finales (`Defensa_Oral_CPU_8Bits_Equipo_Lacanazzo.pptx`) y `assets/`. |

---

## 9. Módulo de Computación Cuántica (Qiskit) y Hardware Criogénico (15 mK)

* **Investigación Bilingüe Completa:** [Español (`docs/QUANTUM_CRYOGENIC_ES.md`)](./docs/QUANTUM_CRYOGENIC_ES.md) · [English (`docs/QUANTUM_CRYOGENIC_EN.md`)](./docs/QUANTUM_CRYOGENIC_EN.md).
* **Fundamento Matemático (Esfera de Bloch y Estado de Bell):**
  Un qubit puro se representa como $|\psi\rangle = \alpha|0\rangle + \beta|1\rangle$ con $|\alpha|^2 + |\beta|^2 = 1$. Partiendo de $|00\rangle$ y aplicando **Hadamard ($H$)** en $q_0$ seguida de **$CNOT(q_0 \to q_1)$**:
  $$|00\rangle \xrightarrow{H \otimes I} \frac{|00\rangle + |01\rangle}{\sqrt{2}} \xrightarrow{\text{CNOT}} |\Phi^+\rangle = \frac{|00\rangle + |11\rangle}{\sqrt{2}}$$
* **Criogenia por Dilución (`10–15 mK`):** Los qubits superconductores Transmon (~4–6 GHz) exigen $k_B T \ll \hbar\omega$. El refrigerador de dilución `³He/⁴He` desciende por etapas (`300 K → 50 K → 4 K → 800 mK → 100 mK → 15 mK`, más frío que el espacio interestelar a `2.7 K`) para preservar los tiempos de coherencia **$T_1$** (relajación térmica) y **$T_2$** (coherencia de fase) dentro de la arquitectura híbrida **CPU Host ➔ FPGA / Cryo-CMOS ➔ QPU**.
* **Evidencia Experimental Reproducible (`AerSimulator`, 1024 shots):**
  * `|00⟩`: **499 shots (48.7%)** · `|11⟩`: **525 shots (51.3%)**
  * `|01⟩`: **0 shots (0.0%)** · `|10⟩`: **0 shots (0.0%)** *(entrelazamiento máximo verificado)*.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/assets/bell_circuit.png" alt="Circuito Cuántico Estado de Bell" width="100%" /><br />
      <sub><code>quantum/bell_circuit.png</code> — Circuito Unitario H(q₀) + CNOT(q₀ → q₁)</sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/assets/bell_histogram.png" alt="Histograma 1024 Shots Estado de Bell" width="100%" /><br />
      <sub><code>quantum/bell_histogram.png</code> — Distribución AerSimulator (1024 shots)</sub>
    </td>
  </tr>
</table>

### Ejecución Local del Simulador Cuántico
```powershell
pip install -r quantum/requirements.txt
python quantum/bell_state_simulator.py
```

---

## 10. Biblioteca Oficial de 16 Cápsulas de Video (CC ES/EN) y Flujo Gitflow

> 🎬 **Portal Interactivo:** [Ver los 16 videos embebidos con CC ES/EN](https://davidtorricove.github.io/lacanasso-simulador-cpu-p2/#videos) · **Playlist Oficial:** [YouTube Equipo Lacanazzo](https://youtube.com/playlist?list=PLPkbobnyJ0U0&si=nutW8Xklcb0vhmim)

| Par | Expositor | Eje Curricular (Cada cápsula ≤ 5 min · CC en Español e Inglés) | 📘 Teoría | 🧪 Práctica |
| :---: | :--- | :--- | :---: | :---: |
| **Par 01** | **David Torrico** | Modelo Von Neumann, Registros y Ciclo Canónico (`Fetch–Decode–Execute–Store`) | [#01 Ver](https://youtu.be/PiqqGvMlpNI) | [#02 Ver](https://youtu.be/QJfzIlmAj7Q) |
| **Par 02** | **David Torrico** | Buses del Sistema, Buffers Tri-Estado (`High-Z`) y Micro-Palabra de Control | [#03 Ver](https://youtu.be/JadHBUQelTs) | [#04 Ver](https://youtu.be/KqKLMlZ2-_4) |
| **Par 03** | **Jorge Aguirre** | Jerarquía de Caché Multinivel (`L1I`, `L1D`, `L2` Unificada) y *Hit Rate* | [#05 Ver](https://youtu.be/MMnC29pHGHE) | [#06 Ver](https://youtu.be/Wq8hgVJUgaE) |
| **Par 04** | **Jorge Aguirre** | Memoria Física vs. Virtual Paginada, Tabla de Marcos y *Page Fault* (*Write-Back*) | [#07 Ver](https://youtu.be/Sjo5A65roGw) | [#08 Ver](https://youtu.be/o9R1rIfNqys) |
| **Par 05** | **David Torrico** | E/S Mapeada en Memoria: Teclado Virtual FIFO (`0xF0–0xF7`) y LCD 8×1 (`0xF8–0xFF`) | [#09 Ver](https://youtu.be/bfUYQh7PtA8) | [#10 Ver](https://youtu.be/_yG6ZN5ZCzQ) |
| **Par 06** | **David Torrico** | Diseño de ISA (13 Opcodes), Ensamblador 2 Pasadas y Editor CRUD en Vivo | [#11 Ver](https://youtu.be/Wtc-Ou4ciQ0) | [#12 Ver](https://youtu.be/oqQS-1FTl7M) |
| **Par 07** | **Jorge Aguirre** | Metodologías Ágiles en Ingeniería: Tablero Kanban (WIP) y Flujo Gitflow | [#13 Ver](https://youtu.be/qw4CC8AHD6I) | [#14 Ver](https://youtu.be/s0wmwZsy8tU) |
| **Par 08** | **Jorge Aguirre** | Computación Cuántica: Qubits, Criogenia (`15 mK`) y Qiskit `AerSimulator` | [#15 Ver](https://youtu.be/bjxTBWc95qc) | [#16 Ver](https://youtu.be/WJzWe_pL5K0) |

### Gestión Ágil (Kanban) y Gitflow Riguroso
* **Ramas protegidas:** `main` (producción + GitHub Pages) ← `develop` (integración continua) ← ramas individuales `feature/david/*`, `feature/jorge/*`, `fix/*`, `docs/*`.
* **Trazabilidad:** Commits semánticos (`feat`, `fix`, `docs`, `refactor`), Pull Requests con *Code Review* cruzado y cierre automatizado de tarjetas en **GitHub Projects** (`Milestone: Final Exam`).
