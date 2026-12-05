# 8-Bit CPU Simulator, CRUD Editor & Quantum Module — Team Lacanasso

**Universidad Católica Boliviana "San Pablo" — Santa Cruz Campus**  
**Program:** Software Engineering · **Course:** Computer Architecture (SIS-131)  
**Professor:** Eng. Paulo César Loayza Carrasco  
**Team Lacanasso:** David Rodrigo Torrico Vera (`@DavidTorricoVe`) & Jorge (`@jorgeagch`)

[Leer en Español (`README.md`)](./README.md) · [Interactive Web Portal (GitHub Pages)](https://davidtorricove.github.io/lacanasso-simulador-cpu-p2/) · [Google Sheets Simulator](https://docs.google.com/spreadsheets/d/1GSkjrYjDr-xYP_vY09SOu5YP6mDYAkPklD_ZkgIGQ4E/edit?usp=sharing) · [Kanban Board](https://github.com/DavidTorricoVe/lacanasso-simulador-cpu-p2/projects)

---

## 1. Project Overview

Open educational platform created as the Final Exam capstone project for **Computer Architecture (SIS-131)**. It consolidates an **8-bit Von Neumann processor** engineered in **Google Sheets + Google Apps Script (GAS)** with live visual debugging across 4 tri-state buses (`High-Z`), a multilevel cache hierarchy (**L1I / L1D / L2**), **paged virtual memory with Swap**, memory-mapped I/O (**FIFO Keyboard + 8×1 LCD**), a **persistent CRUD Program Editor with a 2-pass assembler**, and a **Python Quantum Computing module using Qiskit (`AerSimulator`)** paired with cryogenic hardware research.

---

## 2. Microarchitecture Diagram (Mermaid)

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

## 3. Register File & Canonical Instruction Cycle

### 3.1 System Registers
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

### 3.2 Canonical 4-Stage Cycle
1. **Fetch:** `PC ➔ MAR`, hierarchical read (`L1I → L2 → MMU/RAM`), latch into `MDR ➔ IR`, and increment `PC`.
2. **Decode:** Control Unit decodes the opcode in `IR` and schedules the active control micro-words.
3. **Execute:** Tri-state buffers route operands into the ALU or I/O devices and update `ZF/CF/SF`.
4. **Store / Writeback:** Results are written back to target registers or memory (`L1D → L2 → RAM`), returning idle buses to **`[High-Z]`**.

---

## 4. Control Micro-Word & Tri-State Golden Rule (`High-Z`)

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

## 5. Instruction Set Architecture (ISA) & Addressing Modes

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

## 6. Memory Maps, Multilevel Cache & Paged Virtual Memory

### 6.1 Cache Hierarchy (Split Harvard L1 + Unified L2)
| Level | Capacity | Organization | Role |
| :--- | :---: | :--- | :--- |
| **L1I (Instructions)** | **8 Bytes** | 1 × 8-Byte line | Dedicated to `PC` instruction fetches. |
| **L1D (Data)** | **8 Bytes** | 1 × 8-Byte line | Dedicated to operand reads and writes. |
| **L2 (Unified)** | **32 Bytes** | 4 × 8-Byte lines (1 block) | Intermediate buffer between L1 and physical RAM with live Hit/Miss Rate telemetry. |

### 6.2 Physical RAM Map (256 Bytes · `00h–FFh`)
| Hex Range | Frame | Size | Allocation |
| :--- | :---: | :---: | :--- |
| `0x00 – 0xDF` | Frames 0 to 6 | 224 Bytes | Resident user code and data pages (32 Bytes per frame). |
| `0xE0 – 0xEF` | Frame 7 (low) | 16 Bytes | General data/scratch area inside Frame 7. |
| `0xF0 – 0xF7` | Frame 7 (Input) | 8 Bytes | **Keyboard Circular Ring Buffer** (`En_KBD`). |
| `0xF8 – 0xFF` | Frame 7 (Output) | 8 Bytes | **8×1 LCD Video Buffer (VRAM)** (`Ld_LCD`). |

### 6.3 Paged Virtual Memory (Swap: 512 Bytes · `000h–1FFh`) & Page Fault Flow
* **Paging:** 16 Virtual Pages (`VPN 0–15`, 32 Bytes each) mapped onto 8 Physical Frames (`PFN 0–7`).
* **Frame Table:** 16 visible entries tracking `VPN`, Present Bit (`P`), `PFN`, `Dirty Bit`, and Reference Bit (`Ref`).
* **Page Fault Sequence:**
  1. CPU references a virtual address whose Frame Table entry has **`P = 0`**.
  2. MMU pauses the clock, highlights the Page Fault alert, and chooses a victim frame via **FIFO / LRU**.
  3. If **`Dirty Bit = 1`**, MMU performs **Write-Back** flushing the 32 modified bytes to **Swap**.
  4. The requested 32-Byte page is loaded from Swap into RAM, `P` is set to `1`, and execution resumes.

---

## 7. Repository Structure, CRUD Editor & Quick Start

### 7.1 Key Files
| File / Folder | Responsibility |
| :--- | :--- |
| `01_Config_Y_Buses.gs` | UI constants, 4-bus visual debugger (`AnimateBusTransfer`, `ResetBusesToHighZ`), and Turbo Mode. |
| `02_Memoria_Y_Virtual.gs` | Physical RAM, 512B Swap, MMU, Page Faults, bounds checker (`ValidateMemoryBounds`), and speed helper (`SetExecutionSpeed`). |
| `03_Cache_Jerarquia.gs` | `HierarchicalMemoryRead` controller, L1I/L1D/L2 logic, and live Hit/Miss counters. |
| `04_Perifericos_Y_Control.gs` | CPU engine, ALU, 2-pass assembler, FIFO Keyboard, 8×1 LCD, and **persistent CRUD Program Editor**. |
| `05_Constructor_Diseno_UI.gs` | Automated sheet builder, styling, `onOpen()` menu, and `Catalogo_Programas` initialization. |
| `quantum/` | Qiskit simulator (`bell_state_simulator.py`), `requirements.txt`, `bell_circuit.png`, and `bell_histogram.png`. |
| `docs/` | Web Portal (`index.html`), bilingual cryogenic research (`QUANTUM_CRYOGENIC_ES/EN.md`), slides, and assets. |

### 7.2 Operating the Simulator & CRUD Editor
1. Open the [Google Sheets Simulator](https://docs.google.com/spreadsheets/d/1GSkjrYjDr-xYP_vY09SOu5YP6mDYAkPklD_ZkgIGQ4E/edit?usp=sharing) (make a personal copy to run scripts).
2. From the **`CPU Lacanasso`** top menu, click **Initialize Interface** to seed `Catalogo_Programas` with the 3 official demo programs (*1. JNZ Arithmetic Loop*, *2. FIFO Keyboard to 8×1 LCD*, *3. Virtual Memory Stress Test*).
3. **CRUD Operations:** Use **New Program**, **Open Program**, **Save Changes**, and **Delete Program** (with explicit `YES/NO` confirmation dialog).
4. **Execution Controls:** Click **Assemble**, pick a delay (`0 ms` Turbo, `40 ms` Normal, `150 ms` Didactic), and drive execution via **`STEP`**, **`RUN`**, **`PAUSE`**, or **`RESET`**.

---

## 8. Quantum Computing Module (Qiskit) & Cryogenic Hardware

* **Full Bilingual Research Paper:** [English (`docs/QUANTUM_CRYOGENIC_EN.md`)](./docs/QUANTUM_CRYOGENIC_EN.md) · [Español (`docs/QUANTUM_CRYOGENIC_ES.md`)](./docs/QUANTUM_CRYOGENIC_ES.md).
* **Cryogenic Foundation:** Superconducting Transmon qubits operate at ~4–6 GHz and require multi-stage cooling inside a **³He/⁴He dilution refrigerator** (`50 K → 4 K → 800 mK → 100 mK → 10–15 mK`) so that $k_B T \ll \hbar\omega$, protecting **$T_1$** (thermal relaxation) and **$T_2$** (dephasing coherence).
* **Bell State Circuit $|\Phi^+\rangle = \frac{|00\rangle + |11\rangle}{\sqrt{2}}$:** Implemented in `quantum/bell_state_simulator.py` using **Hadamard ($H$)** on $q_0$ followed by **$CNOT(q_0 \to q_1)$** and sampled over **1024 shots** on `AerSimulator`.
* **Verified Experimental Results:**
  * `|00⟩`: **499 shots (48.7%)** · `|11⟩`: **525 shots (51.3%)**
  * `|01⟩`: **0 shots (0.0%)** · `|10⟩`: **0 shots (0.0%)** *(confirming maximal entanglement)*.

### Running the Quantum Simulator Locally
```powershell
pip install -r quantum/requirements.txt
python quantum/bell_state_simulator.py
```

---

## 9. Library of 16 Video Capsules (8 Theory + Practice Pairs · CC ES/EN)

Embedded on the [GitHub Pages Web Portal](https://davidtorricove.github.io/lacanasso-simulador-cpu-p2/#videos), each strictly ≤ 5 minutes with synchronized Spanish & English Closed Captions:

| Pair | Owner | Curriculum Axis (1 Theory Video + 1 Practical Demo Video) |
| :---: | :---: | :--- |
| **Pair 1** | David | Von Neumann Model, Registers & Canonical Cycle (`Fetch–Decode–Execute–Store`) |
| **Pair 2** | David | System Buses, Tri-State Buffers (`High-Z`) & Control Micro-Word |
| **Pair 3** | Jorge | Multilevel Cache Hierarchy (`L1I`, `L1D`, Unified `L2`) & Hit Rate |
| **Pair 4** | Jorge | Physical vs. Paged Virtual Memory, Frame Table & `Page Fault` Write-Back |
| **Pair 5** | David | Memory-Mapped I/O: Virtual FIFO Keyboard & 8×1 LCD Display |
| **Pair 6** | David | ISA Design, 2-Pass Assembler & Persistent CRUD Editor Live |
| **Pair 7** | Jorge | Agile Engineering Methodologies: Kanban Board & Gitflow Workflow |
| **Pair 8** | Jorge | Quantum Computing: Qubits, Cryogenics (15 mK) & Qiskit Simulation |