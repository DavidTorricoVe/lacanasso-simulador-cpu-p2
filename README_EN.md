<div align="center">

<img src="./docs/logo.jpg" alt="Team Lacanazzo" width="115" />

# 🖥️ 8-Bit CPU Simulator, CRUD Editor & Quantum Module — Team Lacanazzo

**Universidad Católica Boliviana "San Pablo" — Santa Cruz Campus**  
**Program:** Software Engineering · **Course:** Computer Architecture (`SIS-131`)  
**Professor:** Eng. Paulo César Loayza Carrasco · **Semester II-2026**

[![Web Portal](https://img.shields.io/badge/🌐_Interactive_Web_Portal-GitHub_Pages-0F766E?style=for-the-badge)](https://davidtorricove.github.io/lacanasso-simulador-cpu-p2/)
[![CPU Simulator](https://img.shields.io/badge/📊_CPU_Simulator-Google_Sheets-16A34A?style=for-the-badge)](https://docs.google.com/spreadsheets/d/1GSkjrYjDr-xYP_vY09SOu5YP6mDYAkPklD_ZkgIGQ4E/edit?usp=sharing)
[![YouTube Playlist](https://img.shields.io/badge/📺_16_CC_Videos-Official_Playlist-DC2626?style=for-the-badge)](https://youtube.com/playlist?list=PLPkbobnyJ0U0&si=nutW8Xklcb0vhmim)
[![Kanban Board](https://img.shields.io/badge/📋_Kanban_Board-GitHub_Projects-0F172A?style=for-the-badge)](https://github.com/DavidTorricoVe/lacanasso-simulador-cpu-p2/projects)

![Architecture](https://img.shields.io/badge/CPU-8--Bit_Von_Neumann-0E7490?style=flat-square)
![MicroWord](https://img.shields.io/badge/Micro--Word-19_Signals_%7C_High--Z-14B8A6?style=flat-square)
![ISA](https://img.shields.io/badge/ISA-13_Opcodes_%7C_2--Pass_Assembler-C2410C?style=flat-square)
![Memory](https://img.shields.io/badge/Memory-L1%2FL2_%2B_256B_RAM_%2B_512B_Swap-2563EB?style=flat-square)
![Qiskit](https://img.shields.io/badge/Qiskit-Bell_State_1024_Shots_%7C_15_mK-7E22CE?style=flat-square)

[**📖 Leer el Manual Técnico Completo en Español (`README.md`)**](./README.md)

</div>

---

## 📑 Table of Contents

1. [Project Overview & Community Gift](#1-project-overview--community-gift)
2. [Engineering Team — Team Lacanazzo](#2-engineering-team--team-lacanazzo)
3. [Microarchitecture Diagrams (Mermaid)](#3-microarchitecture-diagrams-mermaid)
4. [Register File, 8-Bit ALU & Canonical Cycle](#4-register-file-8-bit-alu--canonical-cycle)
5. [Bit-by-Bit Control Micro-Word & Tri-State Golden Rule (`High-Z`)](#5-bit-by-bit-control-micro-word--tri-state-golden-rule-high-z)
6. [Instruction Set Architecture (ISA), Encoding & 2-Pass Assembler](#6-instruction-set-architecture-isa-encoding--2-pass-assembler)
7. [Physical RAM, Harvard Multilevel Cache & Paged Virtual Memory Maps](#7-physical-ram-harvard-multilevel-cache--paged-virtual-memory-maps)
8. [Illustrated Installation, Operation & CRUD Manual](#8-illustrated-installation-operation--crud-manual)
9. [Quantum Computing Module (Qiskit) & Cryogenic Hardware (15 mK)](#9-quantum-computing-module-qiskit--cryogenic-hardware-15-mk)
10. [Official Library of 16 Video Capsules (CC ES/EN) & Gitflow](#10-official-library-of-16-video-capsules-cc-esen--gitflow)

---

## 1. Project Overview & Community Gift

Open educational platform developed by **Team Lacanazzo** as the Final Exam capstone project for **Computer Architecture (`SIS-131`)**. It consolidates an **8-bit single-core Von Neumann processor** engineered in **Google Sheets + Google Apps Script (GAS)** with live visual debugging across **4 tri-state buses (`High-Z`)**, a **Harvard L1I / L1D + unified L2 cache hierarchy**, **paged virtual memory (512B Swap / 256B RAM)** with Page Faults and Dirty Write-Back, **Memory-Mapped I/O** (`FIFO Keyboard` + `8×1 LCD`), a **persistent CRUD Program Editor with a 2-pass assembler**, a bilingual **GitHub Pages** portal, **16 video capsules (ES/EN CC)**, and a **Python Quantum Computing module using IBM Qiskit (`AerSimulator`)** paired with `15 mK` cryogenic hardware research.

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
        🔹 <b>Microarchitecture &amp; Tri-State Buses (<code>01_Config_Y_Buses.gs</code>):</b> Register bank, 8-bit ALU with live binary monitor, 4 animated system buses, and <code>High-Z</code> collision guard.<br />
        🔹 <b>ISA, 2-Pass Assembler &amp; CRUD (<code>04_Perifericos_Y_Control.gs</code>):</b> 13-opcode instruction set, symbol table resolution, FIFO Keyboard, 8×1 LCD VRAM, and persistent CRUD IDE.<br />
        🔹 <b>Web Portal &amp; Cryogenics (Task #40):</b> Bilingual GitHub Pages portal, <code>15 mK</code> dilution refrigeration paper, and <b>Video Pairs 1, 2, 5 &amp; 6</b>.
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
        🔸 <b>Cache Hierarchy (<code>03_Cache_Jerarquia.gs</code>):</b> Harvard split <b>L1I (8B) / L1D (8B)</b>, unified <b>L2 cache (32B)</b>, <i>Write-Through</i> coherence, and live <i>Hit Rate</i> telemetry.<br />
        🔸 <b>Virtual Memory &amp; MMU (<code>02_Memoria_Y_Virtual.gs</code>):</b> 512B virtual space (16 pages), 256B physical RAM (8 frames), Frame Table (<code>P</code>, <code>Dirty</code>), Page Faults (FIFO/LRU), and Write-Back.<br />
        🔸 <b>QA Stability &amp; Quantum Lab (Tasks #38, #39):</b> Bounds guard <code>ValidateMemoryBounds</code>, Turbo Mode, Python/Qiskit simulation (1024 shots), Kanban/Gitflow, and <b>Video Pairs 3, 4, 7 &amp; 8</b>.
      </p>
    </td>
  </tr>
</table>

---

## 3. Microarchitecture Diagrams (Mermaid)

### 3.1 Full 8-Bit CPU, 4 Buses, Cache Hierarchy, MMU & Memory-Mapped I/O

```mermaid
flowchart TB
    subgraph CPU["Single-Core 8-Bit CPU (Von Neumann Architecture)"]
        direction LR
        REGS["General Purpose Registers<br/>AX · BX · CX · DX (8-bit)"]
        CTRL["Control & Addressing<br/>PC (9b) · IR (8b) · MAR (9b) · MDR (8b)"]
        ALU["8-Bit ALU<br/>FLAGS: ZF · CF · SF"]
        CU["Control Unit<br/>Control Micro-Word (19 Signals)"]
        IBUS[("CPU Internal Bus<br/>Tri-State Buffers / High-Z")]

        REGS <--> IBUS
        CTRL <--> IBUS
        ALU <--> IBUS
        CU -.->|En_* / Ld_*| REGS
        CU -.->|En_* / Ld_*| CTRL
        CU -.->|ALU Ops| ALU
    end

    ABUS[("Address Bus<br/>Unidirectional (A0–A8)")]
    DBUS[("Data Bus<br/>Bidirectional (D0–D7)")]
    CBUS[("Control Bus<br/>Mem_R · Mem_W · CLK · I/O")]

    CTRL --> ABUS
    CTRL <--> DBUS
    CU --> CBUS

    subgraph MEM["Memory Hierarchy & MMU"]
        direction TB
        L1I["L1I Cache (8 Bytes)<br/>1 line × 8B · Instructions"]
        L1D["L1D Cache (8 Bytes)<br/>1 line × 8B · Data"]
        L2["Unified L2 Cache (32 Bytes)<br/>4 lines × 8B"]
        MMU["MMU + Frame Table<br/>16 Entries (VPN, P, PFN, Dirty, Ref)"]
        RAM["Physical RAM (256 Bytes · 00h–FFh)<br/>8 Frames × 32 Bytes"]
        SWAP["Virtual Memory / Swap (512 Bytes · 000h–1FFh)<br/>16 Pages × 32 Bytes"]

        L1I <--> L2
        L1D <--> L2
        L2 <--> MMU
        MMU <--> RAM
        RAM <-->|Page Fault / Write-Back| SWAP
    end

    subgraph IO["Memory-Mapped I/O Peripherals (Frame 7 · Uncacheable)"]
        KBD["Virtual FIFO Keyboard<br/>0xF0–0xF7 (8B) · En_KBD"]
        LCD["8×1 LCD VRAM Display<br/>0xF8–0xFF (8B) · Ld_LCD"]
    end

    ABUS --> MEM
    DBUS <--> MEM
    CBUS --> MEM
    RAM <--> IO
```

### 3.2 Canonical 4-Stage Instruction Cycle (`ADD AX, BX`)

```mermaid
sequenceDiagram
    autonumber
    participant PC as PC / MAR
    participant CU as Control Unit
    participant MEM as L1I / L2 / MMU
    participant IR as MDR / IR
    participant ALU as Registers & ALU

    Note over PC,ALU: STAGE 1 — FETCH
    CU->>PC: En_PC=1, Ld_MAR=1 (Others High-Z)
    PC->>MEM: Address Bus [MAR] · Mem_R=1
    MEM-->>IR: Data Bus [Opcode] · Ld_MDR=1 ➔ En_MDR=1, Ld_IR=1 (PC++)

    Note over PC,ALU: STAGE 2 — DECODE
    IR->>CU: Decode Opcode via ISA Table (FetchOperand if 2-byte)

    Note over PC,ALU: STAGE 3 — EXECUTE
    CU->>ALU: En_AX=1 / En_BX=1 / En_ALU=1 (8-bit Compute + ZF, CF, SF)

    Note over PC,ALU: STAGE 4 — STORE / WRITEBACK
    ALU->>ALU: Ld_AX=1 (or Mem_W=1 via MMU/L1D) ➔ Return all buses to [High-Z]
```

### 3.3 MMU Address Translation & Page Fault with Dirty Write-Back

```mermaid
flowchart LR
    VA["Virtual Address (9-bit)<br/>VPN = ⌊vAddr / 32⌋ · Offset = vAddr mod 32"] --> CHK{"Frame Table<br/>Present Bit P == 1?"}
    CHK -- "Yes (Page Hit)" --> HIT["Set Ref=1 (and Dirty=1 if Write)<br/>Phys = PFN×32 + Offset"]
    CHK -- "No (Page Fault)" --> ALRT["🚨 Pause Clock & Page Fault Alert<br/>Pick Victim Frame (0–6) via FIFO/LRU"]
    ALRT --> DRTY{"Victim has<br/>Dirty == 1?"}
    DRTY -- "Yes" --> WB["💾 Write-Back: Flush 32B<br/>from victim RAM frame to Swap"]
    DRTY -- "No" --> LD["📥 Load requested 32B VPN<br/>from Swap into target RAM frame"]
    WB --> LD
    LD --> UPD["Update MMU Table (P=1, PFN, Order)<br/>Resume instruction"]
    UPD --> HIT
```

---

## 4. Register File, 8-Bit ALU & Canonical Cycle

### 4.1 System Register Specification
| Register | Width | Bit Mask | Hex Range | Architectural Role |
| :--- | :---: | :---: | :---: | :--- |
| **`AX`** | 8-bit | `val & 0xFF` | `00h–FFh` | Primary accumulator for ALU computation and I/O transfers. |
| **`BX`** | 8-bit | `val & 0xFF` | `00h–FFh` | Base register for operands and indirect addressing `[BX]`. |
| **`CX`** | 8-bit | `val & 0xFF` | `00h–FFh` | Loop counter register for countdown loops (`DEC CX` + `JNZ`). |
| **`DX`** | 8-bit | `val & 0xFF` | `00h–FFh` | Auxiliary data register and Keyboard/LCD I/O transfer register. |
| **`PC`** | 9-bit | `val & 0x1FF` | `000h–1FFh` | *Program Counter*: points to the next opcode/operand in virtual memory. |
| **`IR`** | 8-bit | `val & 0xFF` | `00h–FFh` | *Instruction Register*: holds the currently executing opcode. |
| **`MAR`** | 9-bit | `val & 0x1FF` | `000h–1FFh` | *Memory Address Register*: drives addresses onto the Address Bus. |
| **`MDR`** | 8-bit | `val & 0xFF` | `00h–FFh` | *Memory Data Register*: bidirectional interface with the Data Bus. |
| **`FLAGS`** | 3-bit | `{ZF, CF, SF}` | `0 / 1` | Arithmetic/logic condition flags tested by conditional branches. |

### 4.2 Formal 8-Bit ALU & Flag Equations (`ExecuteALU`)
Given unsigned operands $A, B \in [0, 255]$ and raw intermediate result $R$:

* **8-bit masking:** $R_8 = R \mathbin{\&} \text{0xFF} = R \bmod 256$
* **Zero Flag ($ZF$):** $ZF = \mathbb{I}(R_8 = 0)$ (`1` when all 8 output bits equal `00000000b`).
* **Carry / Borrow Flag ($CF$):**
  * For `ADD`/`INC`: $CF = \mathbb{I}(R > 255)$.
  * For `SUB`/`CMP`: $CF = \mathbb{I}(A < B)$ (unsigned borrow).
  * For `DEC`: $CF = \mathbb{I}(A = 0)$.
* **Sign Flag ($SF$):** $SF = \mathbb{I}((R_8 \mathbin{\&} \text{0x80}) \neq 0)$ (mirrors MSB $b_7$ in two's complement).

---

## 5. Bit-by-Bit Control Micro-Word & Tri-State Golden Rule (`High-Z`)

### 5.1 Mathematical Tri-State Driver Model & Contention Invariant
Every module $i$ attached to a shared bus uses a tri-state buffer with 8-bit data input $D_i \in \{0,1\}^8$ and enable line $En_i \in \{0,1\}$:

$$Y_i = \begin{cases} D_i & \text{if } En_i = 1 \quad (\text{Active Emitter}) \\ Z & \text{if } En_i = 0 \quad (\text{High Impedance / Isolated}) \end{cases}$$

> **Hardware Golden Rule (Enforced by `SetControlSignals`):** For any shared bus $B$ at micro-step $t$:
> $$\sum_{i \in \text{Emitters}(B)} En_i(t) \le 1$$
> If more than one `En_*` emitter attempts to drive the bus simultaneously, the governor forces excess emitters back to `Hi-Z` and logs a collision-prevention alert.

### 5.2 Bit-by-Bit Control Micro-Word Breakdown ("The Master Key")

> *Implementation note:* The 18 control lines in `UI_CONFIG.CONTROL_WORD.SIGNALS` render live in `Hoja 1` (`C25:C42`); `En_MAR` (external Address Bus driver) is asserted implicitly alongside `Mem_R` / `Mem_W` on `I4:M4`.

| Bit | Signal | Row (`Hoja 1`) | Type | Exact Micro-Operation (RTL) | Active Stages |
| :---: | :--- | :---: | :---: | :--- | :---: |
| `0` | **`En_PC`** | `C25` | Emitter (Tri-State) | $\text{Bus}_{\text{Int}} \leftarrow PC$ | `T1 Fetch` |
| `1` | **`Ld_MAR`** | `C26` | Load Latch | $MAR \leftarrow \text{Bus}_{\text{Int}}$ | `T1 Fetch`, `T3 Load/Store` |
| `2*` | **`En_MAR`** | `I4:M4` | External Emitter | $\text{Bus}_{\text{Addr}} \leftarrow MAR$ (implicit on `Mem_R/W`) | `T1 Fetch`, `T3/T4 Mem` |
| `3` | **`Mem_R`** | `C27` | Control Bus | Triggers hierarchical read `L1 → L2 → MMU/RAM` | `T1 Fetch`, `T3 Load` |
| `4` | **`Mem_W`** | `C28` | Control Bus | Triggers hierarchical write + sets `Dirty = 1` | `T4 Store` |
| `5` | **`Ld_MDR`** | `C29` | Load Latch | $MDR \leftarrow \text{Bus}_{\text{Data}}$ | `T1 Fetch`, `T3 Load` |
| `6` | **`En_MDR`** | `C30` | Emitter (Tri-State) | $\text{Bus} \leftarrow MDR$ | `T1 Fetch`, `T4 Store` |
| `7` | **`Ld_IR`** | `C31` | Load Latch | $IR \leftarrow \text{Bus}_{\text{Int}}$ | `T1 Fetch` |
| `8` | **`En_ALU`** | `C32` | Emitter (Tri-State) | $\text{Bus}_{\text{Int}} \leftarrow \text{ALU}_{\text{out}}$ | `T3 Execute`, `T4 Jump` |
| `9` | **`Ld_AX`** | `C33` | Load Latch | $AX \leftarrow \text{Bus}_{\text{Int}}$ | `T4 Store` |
| `10` | **`En_AX`** | `C34` | Emitter (Tri-State) | $\text{Bus}_{\text{Int}} \leftarrow AX$ | `T3 Execute` |
| `11` | **`Ld_BX`** | `C35` | Load Latch | $BX \leftarrow \text{Bus}_{\text{Int}}$ | `T4 Store` |
| `12` | **`En_BX`** | `C36` | Emitter (Tri-State) | $\text{Bus}_{\text{Int}} \leftarrow BX$ | `T3 Execute` |
| `13` | **`Ld_CX`** | `C37` | Load Latch | $CX \leftarrow \text{Bus}_{\text{Int}}$ | `T4 Store` |
| `14` | **`En_CX`** | `C38` | Emitter (Tri-State) | $\text{Bus}_{\text{Int}} \leftarrow CX$ | `T3 Execute` |
| `15` | **`Ld_DX`** | `C39` | Load Latch | $DX \leftarrow \text{Bus}_{\text{Int}}$ | `T4 Store` |
| `16` | **`En_DX`** | `C40` | Emitter (Tri-State) | $\text{Bus}_{\text{Int}} \leftarrow DX$ | `T3 Execute` |
| `17` | **`En_KBD`** | `C41` | I/O Emitter (Tri-State) | $\text{Bus}_{\text{Data}} \leftarrow \text{FIFO}[0\text{xF0}]$ | `T3 Execute (IN)` |
| `18` | **`Ld_LCD`** | `C42` | I/O Latch | $\text{VRAM}[0\text{xF8}+\text{cur}] \leftarrow \text{Bus}_{\text{Data}}$ | `T4 Store (OUT)` |

---

## 6. Instruction Set Architecture (ISA), Encoding & 2-Pass Assembler

### 6.1 Supported Addressing Modes
| Mode | Syntax | Effective Address ($EA$) / Operand Calculation | Length |
| :--- | :--- | :--- | :---: |
| **Immediate** | `MOV AX, 05h` | $\text{Value} = \text{imm}_8$ (byte following opcode) | 2 Bytes |
| **Register** | `ADD AX, BX` | Internal CPU register bank operands | 1 Byte |
| **Direct Memory** | `LOAD BX, [40h]` / `STORE [80h], AX` | $EA = \text{addr}_8 \in [0\text{x00}, 0\text{xFF}]$ | 2 Bytes |
| **Paged Virtual** | `VLOAD DX, [A2h]` / `VSTORE [80h], AX` | $EA_{\text{virt}} = ((\text{imm} \mathbin{\&} \text{0xF0}) \ll 1) \mid (\text{imm} \mathbin{\&} \text{0x0F})$ (9-bit) | 2 Bytes |
| **Label / Branch** | `JNZ BUCLE` / `JMP FIN` | $PC \leftarrow \text{SymbolTable}[\text{LABEL}]$ | 2 Bytes |

### 6.2 Complete ISA Table (13 Opcode Families)
| Opcode (Hex) | Mnemonic | Bytes | Example Syntax | RTL Semantics | Flags |
| :---: | :--- | :---: | :--- | :--- | :---: |
| `0x01` | **`MOV`** | 1–2 | `MOV AX, 05h` / `MOV AX, DX` | $R_{\text{dest}} \leftarrow \text{imm} \text{ or } R_{\text{src}}$ | — |
| `0x02` | **`ADD`** | 1–2 | `ADD AX, BX` | $R_{\text{dest}} \leftarrow (R_{\text{dest}} + R_{\text{src}}) \mathbin{\&} \text{0xFF}$ | `ZF, CF, SF` |
| `0x03` | **`SUB`** | 1–2 | `SUB AX, DX` | $R_{\text{dest}} \leftarrow (R_{\text{dest}} - R_{\text{src}}) \mathbin{\&} \text{0xFF}$ | `ZF, CF, SF` |
| `0x04` | **`INC`** | 1 | `INC DX` | $R_{\text{dest}} \leftarrow (R_{\text{dest}} + 1) \mathbin{\&} \text{0xFF}$ | `ZF, CF, SF` |
| `0x05` | **`DEC`** | 1 | `DEC CX` | $R_{\text{dest}} \leftarrow (R_{\text{dest}} - 1) \mathbin{\&} \text{0xFF}$ | `ZF, CF, SF` |
| `0x06` | **`CMP`** | 1–2 | `CMP AX, BX` | Evaluates $AX - BX$ without modifying $AX$ | `ZF, CF, SF` |
| `0x07` | **`JMP`** | 2 | `JMP INICIO` | $PC \leftarrow \text{addr}$ (unconditional branch) | — |
| `0x08` | **`JZ`** | 2 | `JZ FIN` | If $ZF = 1 \Rightarrow PC \leftarrow \text{addr}$ | — |
| `0x09` | **`JNZ`** | 2 | `JNZ BUCLE` | If $ZF = 0 \Rightarrow PC \leftarrow \text{addr}$ | — |
| `0x0A` | **`IN`** | 1 | `IN DX, [KBD]` | $R_{\text{dest}} \leftarrow \text{RAM}[0\text{xF0}]$; shifts FIFO queue | `ZF` |
| `0x0B` | **`OUT`** | 1 | `OUT [LCD], DX` | $\text{RAM}[0\text{xF8}+\text{cursor}] \leftarrow R_{\text{src}}$; $\text{cursor} = (\text{cursor}+1)\bmod 8$ | — |
| `0x0C` | **`NOP`** | 1 | `NOP` | Consumes 1 clock cycle with no state changes | — |
| `0x0D` | **`HLT`** | 1 | `HLT` | `CPU.isHalted = true`; halts the clock cleanly | — |

### 6.3 Two-Pass Assembler & `DB` Directive (`BtnEnsamblarIDE`)
1. **Pass 1 (Symbol Table):** Scans `Editor` rows `A4:E38` from `START_PC`, maps every label (`BUCLE:`, `FIN:`) to its exact virtual address, and validates mnemonics against the `ISA` sheet.
2. **Pass 2 (Hex Emission):** Resolves labels (supporting forward and backward jumps), evaluates `DB AddrHex:ValHex` directives (e.g., `DB 142:99` seeds `0x99` into Virtual Page `0x0A` in Swap), and writes validated machine code into `G4:J38`.

---

## 7. Physical RAM, Harvard Multilevel Cache & Paged Virtual Memory Maps

### 7.1 Address Bit-Decomposition Formulas
* **Cache (8-Byte lines):** $\text{Tag} = \lfloor \text{vAddr} / 8 \rfloor$ (upper 6 bits), $\text{Offset}_{\text{L1}} = \text{vAddr} \bmod 8$ (lower 3 bits), $\text{Slot}_{\text{L2}} = \text{Tag} \bmod 4$.
* **Virtual Memory (512B = 9-bit):** $\text{VPN} = \lfloor \text{vAddr} / 32 \rfloor \in [0, 15]$ (4 bits), $\text{Offset}_{\text{page}} = \text{vAddr} \bmod 32 \in [0, 31]$ (5 bits).
* **Physical Memory (256B = 8-bit):** $\text{PhysAddr} = (\text{PFN} \times 32) + \text{Offset}_{\text{page}} \in [0\text{x00}, 0\text{xFF}]$.

### 7.2 Multilevel Cache Hierarchy (`03_Cache_Jerarquia.gs`)
| Level | Capacity | Organization | `Hoja 1` Range | Policy & Telemetry |
| :--- | :---: | :--- | :---: | :--- |
| **L1I (Instructions)** | **8 Bytes** | 1 line × 8B (Harvard) | `E26:P26` | Dedicated to `Fetch`; shielded from data thrashing (`L1D`). |
| **L1D (Data)** | **8 Bytes** | 1 line × 8B (Harvard) | `E29:P29` | Operand reads/writes; *Write-Through* coherence. |
| **L2 (Unified)** | **32 Bytes** | 4 lines × 8B (1 block) | `E32:P35` | Buffers L1I/L1D misses; live Hit/Miss/Rate % in `E39:I41`. |

### 7.3 Complete Physical RAM Map (256 Bytes · `00h–FFh`)
| Hex Range | Physical Frame | Size | Rows (`Hoja 1`) | System Allocation |
| :--- | :---: | :---: | :---: | :--- |
| `0x00 – 0x7F` | Frames `0` to `3` | 128 Bytes | Rows `6–13` | User machine code segment (`CODE_RAM`). |
| `0x80 – 0xDF` | Frames `4` to `6` | 96 Bytes | Rows `14–19` | Resident data and variables (`DATA_RAM`). |
| `0xE0 – 0xEF` | Frame `7` (low) | 16 Bytes | Row `20` | General scratch area in Frame 7. |
| `0xF0 – 0xF7` | Frame `7` (Input) | 8 Bytes | Row `21` (`C21:J21`) | **Virtual Keyboard FIFO Ring Buffer** (`En_KBD`, *Uncacheable*). |
| `0xF8 – 0xFF` | Frame `7` (Output) | 8 Bytes | Row `21` (`K21:R21`) | **8×1 LCD VRAM Display** (`Ld_LCD`, *Uncacheable*). |

### 7.4 Virtual Space / Swap (512 Bytes · `000h–1FFh`) & Frame Table (`T27:AA42`)
* **16 Virtual Pages (`VPN 00h–0Fh`, 32B each)** stored in `Memoria_Virtual_Swap` (`C6:R37`).
* **Pinned Frame 7 (`Order = 999`):** Protects I/O ports (`0xF0–0xFF`) from ever being evicted to Swap.
* **Selectable Policies in `V25`:** **`FIFO`** (evicts oldest loaded frame) or **`LRU`** (refreshes `Order = STEP_COUNTER` on every hit to evict the least recently used page).

---

## 8. Illustrated Installation, Operation & CRUD Manual

### 8.1 Visual Schematic of the Main Dashboard (`Hoja 1` in Google Sheets)

```text
+-----------------------------------------------------------------------------------------------+
|  [K2:R2] LIVE BUS PATH MONITOR (Src ━━► Dest)       |  [T2:AA2] PHASE BANNER (FETCH..STORE)   |
+-----------------------------------------------------------------------------------------------+
|  [C4:G4] INTERNAL BUS | [I4:M4] ADDRESS BUS     | [O4:R4] DATA BUS  | [T4:AA4] CONTROL BUS    |
+---------------------------------------------------------------------+-------------------------+
|  [C6:R21] 256B PHYSICAL RAM MATRIX (16×16 Hex)                      | [U6:U13] PC..DX         |
|   · Rows 6–13 : Code (00h–7Fh)                                      | [U15:U17] ZF, CF, SF    |
|   · Rows 14–20: Data (80h–EFh)                                      | [U18] Speed Delay (ms)  |
|   · Row 21    : [F0h–F7h] FIFO Keyboard | [F8h–FFh] 8×1 LCD VRAM    | [W7:AA8] ALU Monitor    |
+--------------------------+------------------------------------------+ [W12:AA13] MMU Monitor  |
| [C25:C42] MICRO-WORD     | [E26:P35] L1I / L1D / L2 CACHES          | [T20:AA23] KBD & LCD    |
|  18 Signals ('1'/'Hi-Z') | [E39:I41] HIT / MISS / RATE % METRICS    | [T27:AA42] MMU TABLE    |
|                          | [K39:P42] I/O HISTORY (IN / OUT)         | [AC6:AC42] SYSTEM LOG   |
+--------------------------+------------------------------------------+-------------------------+
```

### 8.2 Step-by-Step Installation & Operation
1. **Open & Copy:** Open the [Google Sheets Simulator](https://docs.google.com/spreadsheets/d/1GSkjrYjDr-xYP_vY09SOu5YP6mDYAkPklD_ZkgIGQ4E/edit?usp=sharing) and select **`File ➔ Make a copy`** to your Google Drive to enable Apps Script execution.
2. **Initialize UI:** Wait ~3 seconds for the top **`CPU Lacanasso`** menu and click **`Inicializar Interfaz`**. This builds all 5 sheets (`Hoja 1`, `Memoria_Virtual_Swap`, `ISA`, `Editor`, `Catalogo_Programas`) and seeds the 3 official demo programs.
3. **Run the 3 Official Demo Programs:**
   * **Program 1 (Arithmetic JNZ Loop):** Decrementing `CX` loop demonstrating rising `L1I Hit Rate`.
   * **Program 2 (Memory-Mapped I/O):** Type up to 8 characters in `V19`, enqueue them into `0xF0–0xF7`, and watch them render onto the green 8×1 LCD (`T22:AA22`).
   * **Program 3 (Virtual Stress):** Modifies a resident page (`Dirty=1`), then accesses `VPN 0x08` and `0x0A` to trigger live **Page Faults**, **Dirty Write-Back to Swap**, and L1/L2 evictions.
4. **Operate the Persistent CRUD Editor (`Catalogo_Programas`):**
   * **Create (`BtnCRUD_NuevoPrograma`):** Prompts for name/description and opens a valid starter template in `Editor`.
   * **Read/Open (`BtnCRUD_AbrirPrograma`):** Lists saved programs and loads the chosen one into `A4:E38`.
   * **Update (`BtnCRUD_GuardarCambios`):** Persists edits to source code, `PC`, MMU policy, and initial keyboard buffer.
   * **Delete (`BtnCRUD_EliminarPrograma`):** Requires explicit **`YES / NO`** confirmation before removing a program.
5. **Speed & Execution Controls:** Set `U18` via `SetExecutionSpeed()` (`0 ms` Turbo, `40 ms` Normal, `150 ms` Didactic) and control the CPU with **`STEP`**, **`RUN`**, **`PAUSE`**, or **`RESET`**.

### 8.3 Modular Source Code Architecture
| File / Folder | Owner | Engineering Responsibility |
| :--- | :--- | :--- |
| `01_Config_Y_Buses.gs` | David Torrico | `UI_CONFIG`, 8-bit ALU, binary monitor, 4 tri-state buses (`AnimateBusTransfer`, `ResetBusesToHighZ`), and `SetControlSignals` collision guard. |
| `02_Memoria_Y_Virtual.gs` | Jorge Aguirre | 256B RAM, 512B Swap, `MMU_Translate`, `HandlePageFault` (FIFO/LRU + Write-Back), `ValidateMemoryBounds`, and `SetExecutionSpeed`. |
| `03_Cache_Jerarquia.gs` | Jorge Aguirre | `HierarchicalMemoryRead` (L1I/L1D ➔ L2 ➔ MMU/RAM), `HierarchicalMemoryWrite` (*Write-Through*), and `UpdateCacheMetrics`. |
| `04_Perifericos_Y_Control.gs` | David & Jorge | FIFO Keyboard, 8×1 LCD, ISA loader, 2-pass assembler, `Fetch/Decode/Execute/Store` engine, 3 demos, and **persistent CRUD Editor**. |
| `05_Constructor_Diseno_UI.gs` | David Torrico | Automated 5-sheet builder, `onOpen()` menu, and institutional styling. |
| `quantum/` | Jorge Aguirre | `bell_state_simulator.py`, `requirements.txt`, `bell_circuit.png`, and `bell_histogram.png`. |
| `docs/` | David & Jorge | Web Portal (`index.html`), cryogenic papers (`QUANTUM_CRYOGENIC_ES/EN.md`), final defense slides (`Defensa_Oral_CPU_8Bits_Equipo_Lacanazzo.pptx`), and `assets/`. |

---

## 9. Quantum Computing Module (Qiskit) & Cryogenic Hardware (15 mK)

* **Full Bilingual Research Paper:** [English (`docs/QUANTUM_CRYOGENIC_EN.md`)](./docs/QUANTUM_CRYOGENIC_EN.md) · [Español (`docs/QUANTUM_CRYOGENIC_ES.md`)](./docs/QUANTUM_CRYOGENIC_ES.md).
* **Mathematical Foundation (Bloch Sphere & Bell State):**
  A pure qubit is expressed as $|\psi\rangle = \alpha|0\rangle + \beta|1\rangle$ with $|\alpha|^2 + |\beta|^2 = 1$. Starting from $|00\rangle$ and applying **Hadamard ($H$)** on $q_0$ followed by **$CNOT(q_0 \to q_1)$**:
  $$|00\rangle \xrightarrow{H \otimes I} \frac{|00\rangle + |01\rangle}{\sqrt{2}} \xrightarrow{\text{CNOT}} |\Phi^+\rangle = \frac{|00\rangle + |11\rangle}{\sqrt{2}}$$
* **Dilution Cryogenics (`10–15 mK`):** Superconducting Transmon qubits (~4–6 GHz) require $k_B T \ll \hbar\omega$. A `³He/⁴He` dilution refrigerator steps down across thermal stages (`300 K → 50 K → 4 K → 800 mK → 100 mK → 15 mK`, colder than interstellar space at `2.7 K`) to preserve **$T_1$** (thermal relaxation) and **$T_2$** (phase coherence) within the hybrid **Host CPU ➔ FPGA / Cryo-CMOS ➔ QPU** stack.
* **Verified Experimental Results (`AerSimulator`, 1024 shots):**
  * `|00⟩`: **499 shots (48.7%)** · `|11⟩`: **525 shots (51.3%)**
  * `|01⟩`: **0 shots (0.0%)** · `|10⟩`: **0 shots (0.0%)** *(confirming maximal entanglement)*.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/assets/bell_circuit.png" alt="Bell State Quantum Circuit" width="100%" /><br />
      <sub><code>quantum/bell_circuit.png</code> — Unitary Circuit H(q₀) + CNOT(q₀ → q₁)</sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/assets/bell_histogram.png" alt="Bell State 1024-Shot Histogram" width="100%" /><br />
      <sub><code>quantum/bell_histogram.png</code> — AerSimulator Distribution (1024 shots)</sub>
    </td>
  </tr>
</table>

### Running the Quantum Simulator Locally
```powershell
pip install -r quantum/requirements.txt
python quantum/bell_state_simulator.py
```

---

## 10. Official Library of 16 Video Capsules (CC ES/EN) & Gitflow

> 🎬 **Interactive Portal:** [Watch all 16 embedded videos with ES/EN CC](https://davidtorricove.github.io/lacanasso-simulador-cpu-p2/#videos) · **Official Playlist:** [Team Lacanazzo YouTube](https://youtube.com/playlist?list=PLPkbobnyJ0U0&si=nutW8Xklcb0vhmim)

| Pair | Presenter | Curriculum Axis (Each capsule ≤ 5 min · ES/EN Closed Captions) | 📘 Theory | 🧪 Practice |
| :---: | :--- | :--- | :---: | :---: |
| **Pair 01** | **David Torrico** | Von Neumann Model, Registers & Canonical Cycle (`Fetch–Decode–Execute–Store`) | [#01 Watch](https://youtu.be/PiqqGvMlpNI) | [#02 Watch](https://youtu.be/QJfzIlmAj7Q) |
| **Pair 02** | **David Torrico** | System Buses, Tri-State Buffers (`High-Z`) & Control Micro-Word | [#03 Watch](https://youtu.be/JadHBUQelTs) | [#04 Watch](https://youtu.be/KqKLMlZ2-_4) |
| **Pair 03** | **Jorge Aguirre** | Multilevel Cache Hierarchy (`L1I`, `L1D`, Unified `L2`) & *Hit Rate* | [#05 Watch](https://youtu.be/MMnC29pHGHE) | [#06 Watch](https://youtu.be/Wq8hgVJUgaE) |
| **Pair 04** | **Jorge Aguirre** | Physical vs. Paged Virtual Memory, Frame Table & *Page Fault* (*Write-Back*) | [#07 Watch](https://youtu.be/Sjo5A65roGw) | [#08 Watch](https://youtu.be/o9R1rIfNqys) |
| **Pair 05** | **David Torrico** | Memory-Mapped I/O: Virtual FIFO Keyboard (`0xF0–0xF7`) & 8×1 LCD (`0xF8–0xFF`) | [#09 Watch](https://youtu.be/bfUYQh7PtA8) | [#10 Watch](https://youtu.be/_yG6ZN5ZCzQ) |
| **Pair 06** | **David Torrico** | 13-Opcode ISA Design, 2-Pass Assembler & Persistent CRUD Editor Live | [#11 Watch](https://youtu.be/Wtc-Ou4ciQ0) | [#12 Watch](https://youtu.be/oqQS-1FTl7M) |
| **Pair 07** | **Jorge Aguirre** | Agile Engineering Methodologies: Kanban Board (WIP) & Gitflow Workflow | [#13 Watch](https://youtu.be/qw4CC8AHD6I) | [#14 Watch](https://youtu.be/s0wmwZsy8tU) |
| **Pair 08** | **Jorge Aguirre** | Quantum Computing: Qubits, Cryogenics (`15 mK`) & Qiskit `AerSimulator` | [#15 Watch](https://youtu.be/bjxTBWc95qc) | [#16 Watch](https://youtu.be/WJzWe_pL5K0) |

### Agile Management (Kanban) & Rigorous Gitflow
* **Protected branches:** `main` (production + GitHub Pages) ← `develop` (continuous integration) ← per-member `feature/david/*`, `feature/jorge/*`, `fix/*`, and `docs/*` branches.
* **Full traceability:** Semantic commits (`feat`, `fix`, `docs`, `refactor`), peer-reviewed Pull Requests, and automated Issue closing in **GitHub Projects** (`Milestone: Final Exam`).
