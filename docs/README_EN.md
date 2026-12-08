<div align="center">

<img src="docs/logo.jpg" alt="Team Lacanazzo" width="110" />

# 8-Bit CPU Simulator, CRUD Editor & Quantum Module — Team Lacanazzo

**Universidad Católica Boliviana "San Pablo" — Santa Cruz Campus**  
**Program:** Software Engineering · **Course:** Computer Architecture (SIS-131)  
**Professor:** Eng. Paulo César Loayza Carrasco

[![Web Portal](https://img.shields.io/badge/🌐_Interactive_Web_Portal-GitHub_Pages-0F766E?style=for-the-badge)](https://davidtorricove.github.io/lacanasso-simulador-cpu-p2/)
[![CPU Simulator](https://img.shields.io/badge/📊_CPU_Simulator-Google_Sheets-16A34A?style=for-the-badge)](https://docs.google.com/spreadsheets/d/1GSkjrYjDr-xYP_vY09SOu5YP6mDYAkPklD_ZkgIGQ4E/edit?usp=sharing)
[![YouTube Playlist](https://img.shields.io/badge/📺_16_Video_Capsules-YouTube_Playlist-DC2626?style=for-the-badge)](https://youtube.com/playlist?list=PLPkbobnyJ0U0&si=nutW8Xklcb0vhmim)
[![Kanban Board](https://img.shields.io/badge/📋_Kanban_Board-GitHub_Projects-0F172A?style=for-the-badge)](https://github.com/DavidTorricoVe/lacanasso-simulador-cpu-p2/projects)

![Architecture](https://img.shields.io/badge/CPU-8--Bit_Von_Neumann-0E7490?style=flat-square)
![Buses](https://img.shields.io/badge/Control_Word-19_Signals_%7C_High--Z-14B8A6?style=flat-square)
![ISA](https://img.shields.io/badge/ISA-13_Opcodes_%7C_2--Pass_Assembler-C2410C?style=flat-square)
![Memory](https://img.shields.io/badge/Memory-L1%2FL2_%2B_256B_RAM_%2B_512B_Swap-2563EB?style=flat-square)
![Qiskit](https://img.shields.io/badge/Qiskit-Bell_State_1024_Shots_%7C_15_mK-7E22CE?style=flat-square)

[**📖 Leer en Español (`README.md`)**](./README.md)

</div>

---

## 1. Project Overview

Open educational platform created as the Final Exam capstone project for **Computer Architecture (SIS-131)**. It consolidates an **8-bit Von Neumann processor** engineered in **Google Sheets + Google Apps Script (GAS)** with live visual debugging across 4 tri-state buses (`High-Z`), a multilevel cache hierarchy (**L1I / L1D / L2**), **paged virtual memory with Swap**, memory-mapped I/O (**FIFO Keyboard + 8×1 LCD**), a **persistent CRUD Program Editor with a 2-pass assembler**, and a **Python Quantum Computing module using Qiskit (`AerSimulator`)** paired with cryogenic hardware research.

---

## 2. Engineering Team — Team Lacanazzo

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
      <sub><b>Software Engineering (UCB San Pablo) · Commercial Engineer</b></sub>
      <p align="left">
        <br />
        🔹 <b>CPU Microarchitecture &amp; Tri-State Buses:</b> 4-bus interconnect, strict <code>[High-Z]</code> electrical isolation, and 19-signal control micro-word.<br />
        🔹 <b>ISA, 2-Pass Assembler &amp; CRUD IDE:</b> 13-opcode instruction set, label resolution, and persistent CRUD management in <code>Catalogo_Programas</code>.<br />
        🔹 <b>Memory-Mapped I/O:</b> Virtual FIFO Keyboard ring buffer (<code>0xF0–0xF7</code>) and 8×1 LCD VRAM display (<code>0xF8–0xFF</code>).<br />
        🔹 <b>Web Portal &amp; Cryogenic Research:</b> Bilingual GitHub Pages portal, 15 mK dilution cooling paper, and <b>Video Pairs 1, 2, 5 &amp; 6</b>.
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
      <sub><b>Software Engineering (UCB San Pablo)</b></sub>
      <p align="left">
        <br />
        🔸 <b>Multilevel Cache Hierarchy:</b> Split Harvard <b>L1I (8B) / L1D (8B)</b> caches, unified <b>L2 cache (32B)</b>, locality analysis, and live Hit/Miss Rate telemetry.<br />
        🔸 <b>Paged Virtual Memory &amp; MMU:</b> 512B virtual space (16 pages) mapped onto 256B physical RAM (8 frames), Frame Table (<code>P</code>, <code>Dirty</code>), Page Faults, Write-Back, and Swap.<br />
        🔸 <b>GAS Stability &amp; QA:</b> Memory bounds validation, virtual memory stress testing (Program 3), and Turbo Mode speed optimization.<br />
        🔸 <b>Quantum Computing &amp; Agile Delivery:</b> Python simulation in <b>IBM Qiskit / AerSimulator</b> (<code>bell_state_simulator.py</code>, 1024 shots), Kanban/Gitflow workflow, and <b>Video Pairs 3, 4, 7 &amp; 8</b>.
      </p>
    </td>
  </tr>
</table>

---

## 3. Microarchitecture Diagram (Mermaid)

```mermaid
flowchart TB
    subgraph CPU["Single-Core 8-Bit CPU (Von Neumann Architecture)"]
        direction LR
        REGS["General Purpose Registers<br/>AX · BX · CX · DX (8-bit)"]
        CTRL["Control & Addressing<br/>PC · IR · MAR · MDR"]
        ALU["8-Bit ALU<br/>FLAGS: ZF · CF · SF"]
        CU["Control Unit<br/>Control Micro-Word (19 signals)"]
        IBUS[("CPU Internal Bus<br/>(Tri-State Buffers / High-Z)")]

        REGS <--> IBUS
        CTRL <--> IBUS
        ALU <--> IBUS
        CU -.->|Enable/Load Signals| REGS
        CU -.->|Enable/Load Signals| CTRL
        CU -.->|ALU Ops| ALU
    end

    ABUS[("Address Bus<br/>Unidirectional (9-bit Virt / 8-bit Phys)")]
    DBUS[("Data Bus<br/>Bidirectional (8-bit)")]
    CBUS[("Control Bus<br/>Mem_R · Mem_W · Clock · Reset · I/O")]

    CTRL --> ABUS
    CTRL <--> DBUS
    CU --> CBUS

    subgraph MEM["Memory Hierarchy & MMU"]
        direction TB
        L1I["L1I Cache (8 Bytes)<br/>1 instruction line"]
        L1D["L1D Cache (8 Bytes)<br/>1 data line"]
        L2["Unified L2 Cache (32 Bytes)<br/>4 lines of 8 Bytes"]
        MMU["MMU + Frame Table<br/>16 entries (VPN, P, PFN, Dirty, Ref)"]
        RAM["Physical RAM (256 Bytes · 00h–FFh)<br/>8 Frames of 32 Bytes"]
        SWAP["Virtual Memory / Swap (512 Bytes · 000h–1FFh)<br/>16 Pages of 32 Bytes"]

        L1I <--> L2
        L1D <--> L2
        L2 <--> MMU
        MMU <--> RAM
        RAM <-->|Page Fault / Write-Back| SWAP
    end

    subgraph IO["Memory-Mapped I/O Peripherals (RAM)"]
        KBD["Virtual FIFO Keyboard<br/>0xF0 – 0xF7 (8 Bytes) · En_KBD"]
        LCD["8x1 LCD VRAM Display<br/>0xF8 – 0xFF (8 Bytes) · Ld_LCD"]
    end

    ABUS --> MEM
    DBUS <--> MEM
    CBUS --> MEM
    RAM <--> IO
```

---

## 4. Register File & Canonical Instruction Cycle

### 4.1 System Registers
| Register | Width | Architectural Role |
| :--- | :---: | :--- |
| **`AX`** | 8-bit | Primary accumulator for arithmetic and logic operations. |
| **`BX`** | 8-bit | Base register for operands and indirect memory addressing. |
| **`CX`** | 8-bit | Loop counter register for iterative countdown loops (`DEC CX`, `JNZ`). |
| **`DX`** | 8-bit | Auxiliary data register for general computation and I/O (`IN`/`OUT`). |
| **`PC`** | 8/9-bit | *Program Counter*: holds the address of the next instruction to fetch. |
| **`IR`** | 8-bit | *Instruction Register*: latches the fetched opcode and operands. |
| **`MAR`** | 8/9-bit | *Memory Address Register*: drives the external Address Bus. |
| **`MDR`** | 8-bit | *Memory Data Register*: bidirectional interface to the Data Bus. |
| **`FLAGS`** | 3-bit | **`ZF`** (*Zero Flag* = 1 on zero result), **`CF`** (*Carry Flag*), **`SF`** (*Sign Flag* on MSB=1). |

### 4.2 Canonical 4-Stage Cycle
1. **Fetch:** `PC ➔ MAR`, hierarchical read (`L1I → L2 → MMU/RAM`), latch into `MDR ➔ IR`, and increment `PC`.
2. **Decode:** Control Unit decodes the opcode in `IR` and schedules the active control micro-words.
3. **Execute:** Tri-state buffers route operands into the ALU or I/O devices and update `ZF/CF/SF`.
4. **Store / Writeback:** Results are written back to target registers or memory (`L1D → L2 → RAM`), returning idle buses to **`[High-Z]`**.

---

## 5. Control Micro-Word & Tri-State Golden Rule (`High-Z`)

Every bus-attached unit uses a **tri-state buffer** supporting three logical states: **`1`** (High), **`0`** (Low), and **`High-Z`** (High Impedance / electrically isolated).

> **Hardware Golden Rule:** At any clock micro-step, **strictly ONE emitter** may assert its `En_*` signal (`1`) onto a given bus. All other devices remain in **`High-Z`** to prevent bus contention or electrical collisions.

| Bit | Signal | Type | Exact Micro-Operation |
| :---: | :--- | :---: | :--- |
| `0` | `En_PC` | Enable | Drives `PC` onto the bus to address the next instruction. |
| `1` | `Ld_MAR` | Load | Latches the bus address into `MAR`. |
| `2` | `En_MAR` | Enable | Drives `MAR` onto the external Address Bus. |
| `3` | `Mem_R` | Control | Triggers a hierarchical memory read (`L1 → L2 → MMU/RAM`). |
| `4` | `Mem_W` | Control | Triggers a memory write (flags *Dirty Bit* on modified frames). |
| `5` | `Ld_MDR` | Load | Latches incoming byte from Data Bus or Internal Bus into `MDR`. |
| `6` | `En_MDR` | Enable | Drives `MDR` content onto the active bus. |
| `7` | `Ld_IR` | Load | Loads fetched instruction from `MDR` into `IR`. |
| `8` | `En_ALU` | Enable | Drives ALU output onto the CPU Internal Bus. |
| `9` | `Ld_AX` | Load | Latches bus value into accumulator `AX`. |
| `10` | `En_AX` | Enable | Drives `AX` onto the Internal Bus. |
| `11` | `Ld_BX` | Load | Latches bus value into `BX`. |
| `12` | `En_BX` | Enable | Drives `BX` onto the Internal Bus. |
| `13` | `Ld_CX` | Load | Latches bus value into `CX`. |
| `14` | `En_CX` | Enable | Drives `CX` onto the Internal Bus. |
| `15` | `Ld_DX` | Load | Latches bus value into `DX`. |
| `16` | `En_DX` | Enable | Drives `DX` onto the Internal Bus. |
| `17` | `En_KBD` | Enable | Reads next ASCII byte from the Keyboard Ring Buffer onto the bus. |
| `18` | `Ld_LCD` | Load | Writes ASCII character from the bus into the 8×1 LCD VRAM buffer. |

---

## 6. Instruction Set Architecture (ISA) & Addressing Modes

**Supported addressing modes:** Immediate (`MOV AX, 05h`), Register (`ADD AX, BX`), Direct Memory (`MOV AX, [20h]`), Register-Indirect (`MOV AX, [BX]`), and Label/Relative Jumps (`JNZ LOOP`).

| Opcode (Hex)* | Mnemonic | Example Syntax | Operational Semantics | Flags Updated |
| :---: | :--- | :--- | :--- | :---: |
| `0x01` | **`MOV`** | `MOV AX, 05h` / `MOV [addr], AX` | Transfers immediate, register, or memory values. | — |
| `0x02` | **`ADD`** | `ADD AX, BX` | Adds source to destination and stores result in destination. | `ZF, CF, SF` |
| `0x03` | **`SUB`** | `SUB AX, BX` | Subtracts source from destination and stores result in destination. | `ZF, CF, SF` |
| `0x04` | **`INC`** | `INC AX` | Increments target register by 1. | `ZF, SF` |
| `0x05` | **`DEC`** | `DEC CX` | Decrements target register by 1 (loop control). | `ZF, SF` |
| `0x06` | **`CMP`** | `CMP AX, BX` | Evaluates `AX - BX` updating flags without modifying `AX`. | `ZF, CF, SF` |
| `0x07` | **`JMP`** | `JMP LABEL` | Unconditional branch loading target address into `PC`. | — |
| `0x08` | **`JZ`** | `JZ DONE` | Branches to label/address if `ZF = 1`. | — |
| `0x09` | **`JNZ`** | `JNZ LOOP` | Branches to label/address if `ZF = 0`. | — |
| `0x0A` | **`IN`** | `IN AX` | Dequeues an ASCII character from Keyboard FIFO (`0xF0–0xF7`). | `ZF` |
| `0x0B` | **`OUT`** | `OUT AX` | Outputs an ASCII character to 8×1 LCD VRAM (`0xF8–0xFF`). | — |
| `0x0C` | **`NOP`** | `NOP` | Consumes one clock cycle with no state changes. | — |
| `0x0D` | **`HLT`** | `HLT` | Cleanly halts the clock and terminates execution. | — |

*\*Note: The 2-pass assembler in `04_Perifericos_Y_Control.gs` resolves labels during Pass 1 and emits machine code bytes during Pass 2.*

---

## 7. Memory Maps, Multilevel Cache & Paged Virtual Memory

### 7.1 Cache Hierarchy (Split Harvard L1 + Unified L2)
| Level | Capacity | Organization | Role |
| :--- | :---: | :--- | :--- |
| **L1I (Instructions)** | **8 Bytes** | 1 × 8-Byte line | Dedicated to `PC` instruction fetches. |
| **L1D (Data)** | **8 Bytes** | 1 × 8-Byte line | Dedicated to operand reads and writes. |
| **L2 (Unified)** | **32 Bytes** | 4 × 8-Byte lines (1 block) | Intermediate buffer between L1 and physical RAM with live Hit/Miss Rate telemetry. |

### 7.2 Physical RAM Map (256 Bytes · `00h–FFh`)
| Hex Range | Frame | Size | Allocation |
| :--- | :---: | :---: | :--- |
| `0x00 – 0xDF` | Frames 0 to 6 | 224 Bytes | Resident user code and data pages (32 Bytes per frame). |
| `0xE0 – 0xEF` | Frame 7 (low) | 16 Bytes | General data/scratch area inside Frame 7. |
| `0xF0 – 0xF7` | Frame 7 (Input) | 8 Bytes | **Keyboard Circular Ring Buffer** (`En_KBD`). |
| `0xF8 – 0xFF` | Frame 7 (Output) | 8 Bytes | **8×1 LCD Video Buffer (VRAM)** (`Ld_LCD`). |

### 7.3 Paged Virtual Memory (Swap: 512 Bytes · `000h–1FFh`) & Page Fault Flow
- **Paging:** 16 Virtual Pages (`VPN 0–15`, 32 Bytes each) mapped onto 8 Physical Frames (`PFN 0–7`).
- **Frame Table:** 16 visible entries tracking `VPN`, Present Bit (`P`), `PFN`, `Dirty Bit`, and Reference Bit (`Ref`).
- **Page Fault Sequence:**
  1. CPU references a virtual address whose Frame Table entry has **`P = 0`**.
  2. MMU pauses the clock, highlights the Page Fault alert, and chooses a victim frame via **FIFO / LRU**.
  3. If **`Dirty Bit = 1`**, MMU performs **Write-Back** flushing the 32 modified bytes to **Swap**.
  4. The requested 32-Byte page is loaded from Swap into RAM, `P` is set to `1`, and execution resumes.

---

## 8. Repository Structure, CRUD Editor & Quick Start

### 8.1 Key Files
| File / Folder | Responsibility |
| :--- | :--- |
| `01_Config_Y_Buses.gs` | UI constants, 4-bus visual debugger (`AnimateBusTransfer`, `ResetBusesToHighZ`), and Turbo Mode. |
| `02_Memoria_Y_Virtual.gs` | Physical RAM, 512B Swap, MMU, Page Faults, bounds checker (`ValidateMemoryBounds`), and speed helper (`SetExecutionSpeed`). |
| `03_Cache_Jerarquia.gs` | `HierarchicalMemoryRead` controller, L1I/L1D/L2 logic, and live Hit/Miss counters. |
| `04_Perifericos_Y_Control.gs` | CPU engine, ALU, 2-pass assembler, FIFO Keyboard, 8×1 LCD, and **persistent CRUD Program Editor**. |
| `05_Constructor_Diseno_UI.gs` | Automated sheet builder, styling, `onOpen()` menu, and `Catalogo_Programas` initialization. |
| `quantum/` | Qiskit simulator (`bell_state_simulator.py`), `requirements.txt`, `bell_circuit.png`, and `bell_histogram.png`. |
| `docs/` | Web Portal (`index.html`), bilingual cryogenic research (`QUANTUM_CRYOGENIC_ES/EN.md`), slides, and assets. |

### 8.2 Operating the Simulator & CRUD Editor
1. Open the [Google Sheets Simulator](https://docs.google.com/spreadsheets/d/1GSkjrYjDr-xYP_vY09SOu5YP6mDYAkPklD_ZkgIGQ4E/edit?usp=sharing) (make a personal copy to run scripts).
2. From the top **`CPU Lacanasso`** menu, click **Initialize Interface** to seed `Catalogo_Programas` with the 3 official demo programs (*1. JNZ Arithmetic Loop*, *2. FIFO Keyboard to 8×1 LCD*, *3. Virtual Memory Stress Test*).
3. **CRUD Operations:** Use **New Program**, **Open Program**, **Save Changes**, and **Delete Program** (with explicit `YES/NO` confirmation dialog).
4. **Execution Controls:** Click **Assemble**, pick a delay (`0 ms` Turbo, `40 ms` Normal, `150 ms` Didactic), and drive execution via **`STEP`**, **`RUN`**, **`PAUSE`**, or **`RESET`**.

---

## 9. Quantum Computing Module (Qiskit) & Cryogenic Hardware

- **Full Bilingual Research Paper:** [English (`docs/QUANTUM_CRYOGENIC_EN.md`)](./docs/QUANTUM_CRYOGENIC_EN.md) · [Español (`docs/QUANTUM_CRYOGENIC_ES.md`)](./docs/QUANTUM_CRYOGENIC_ES.md).
- **Cryogenic Foundation:** Superconducting Transmon qubits operate at ~4–6 GHz and require multi-stage cooling inside a **³He/⁴He dilution refrigerator** (`50 K → 4 K → 800 mK → 100 mK → 10–15 mK`) so that $k_B T \ll \hbar\omega$, protecting **$T_1$** (thermal relaxation) and **$T_2$** (dephasing coherence).
- **Bell State Circuit $|\Phi^+\rangle = \frac{|00\rangle + |11\rangle}{\sqrt{2}}$:** Implemented in `quantum/bell_state_simulator.py` using **Hadamard ($H$)** on $q_0$ followed by **$CNOT(q_0 \to q_1)$** and sampled over **1024 shots** on `AerSimulator`.
- **Verified Experimental Results:**
  - `|00⟩`: **499 shots (48.7%)** · `|11⟩`: **525 shots (51.3%)**
  - `|01⟩`: **0 shots (0.0%)** · `|10⟩`: **0 shots (0.0%)** *(confirming maximal entanglement)*.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/bell_circuit.png" alt="Bell State Quantum Circuit" width="100%" /><br />
      <sub><code>quantum/bell_circuit.png</code> — H(q₀) + CNOT(q₀ → q₁)</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/bell_histogram.png" alt="Bell State 1024-Shot Histogram" width="100%" /><br />
      <sub><code>quantum/bell_histogram.png</code> — AerSimulator (1024 shots)</sub>
    </td>
  </tr>
</table>

### Running the Quantum Simulator Locally
```powershell
pip install -r quantum/requirements.txt
python quantum/bell_state_simulator.py
```

---

## 10. Official Library of 16 Video Capsules (8 Theory + Practice Pairs · CC ES/EN)

Embedded on the [GitHub Pages Web Portal](https://davidtorricove.github.io/lacanasso-simulador-cpu-p2/#videos) and gathered in the [Official YouTube Playlist](https://youtube.com/playlist?list=PLPkbobnyJ0U0&si=nutW8Xklcb0vhmim) — each strictly ≤ 5 minutes with synchronized Spanish & English Closed Captions:

| Pair | Presenter | Curriculum Axis | 📘 Theory (≤ 5 min) | 🧪 Live Practice (≤ 5 min) |
| :---: | :--- | :--- | :---: | :---: |
| **Pair 1** | **David Torrico** | Von Neumann Model, Registers & Canonical Cycle (`Fetch–Decode–Execute–Store`) | [#01 Watch](https://youtu.be/PiqqGvMlpNI) | [#02 Watch](https://youtu.be/QJfzIlmAj7Q) |
| **Pair 2** | **David Torrico** | System Buses, Tri-State Buffers (`High-Z`) & 19-Signal Control Micro-Word | [#03 Watch](https://youtu.be/JadHBUQelTs) | [#04 Watch](https://youtu.be/KqKLMlZ2-_4) |
| **Pair 3** | **Jorge Aguirre** | Multilevel Cache Hierarchy (`L1I`, `L1D`, Unified `L2`) & Hit Rate | [#05 Watch](https://youtu.be/MMnC29pHGHE) | [#06 Watch](https://youtu.be/Wq8hgVJUgaE) |
| **Pair 4** | **Jorge Aguirre** | Physical vs. Paged Virtual Memory, Frame Table & `Page Fault` Write-Back | [#07 Watch](https://youtu.be/Sjo5A65roGw) | [#08 Watch](https://youtu.be/o9R1rIfNqys) |
| **Pair 5** | **David Torrico** | Memory-Mapped I/O: Virtual FIFO Keyboard (`0xF0–0xF7`) & 8×1 LCD (`0xF8–0xFF`) | [#09 Watch](https://youtu.be/bfUYQh7PtA8) | [#10 Watch](https://youtu.be/_yG6ZN5ZCzQ) |
| **Pair 6** | **David Torrico** | 13-Opcode ISA Design, 2-Pass Assembler & Persistent CRUD Editor Live | [#11 Watch](https://youtu.be/Wtc-Ou4ciQ0) | [#12 Watch](https://youtu.be/oqQS-1FTl7M) |
| **Pair 7** | **Jorge Aguirre** | Agile Engineering Methodologies: Kanban Board (WIP) & Gitflow Workflow | [#13 Watch](https://youtu.be/qw4CC8AHD6I) | [#14 Watch](https://youtu.be/s0wmwZsy8tU) |
| **Pair 8** | **Jorge Aguirre** | Quantum Computing: Qubits, Cryogenics (15 mK) & Qiskit AerSimulator | [#15 Watch](https://youtu.be/bjxTBWc95qc) | [#16 Watch](https://youtu.be/WJzWe_pL5K0) |