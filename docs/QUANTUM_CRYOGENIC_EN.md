# Cryogenic Hardware and Hybrid Quantum-Classical Architecture

**Project:** 8-Bit CPU Simulator & Quantum Module — Team Lacanasso  
**Course:** Computer Architecture — UCB San Pablo  
**Repository Link:** Theoretical foundation for `quantum/bell_state_simulator.py` (Bell State $|\Phi^+\rangle$).

---

## 1. Cryogenic Hardware Fundamentals

Superconducting quantum processors (such as Transmon architectures used by IBM and Google) operate at microwave transition frequencies (~4 to 6 GHz). At room temperature (~300 K), ambient thermal energy $k_B T$ vastly exceeds the energy gap $\hbar \omega$ between $|0\rangle$ and $|1\rangle$, causing spontaneous excitations that destroy quantum states within nanoseconds.

To preserve **quantum coherence**, the QPU (Quantum Processing Unit) must be cooled inside a **$^3\text{He}/^4\text{He}$ dilution refrigerator** down to roughly **10–15 millikelvin (mK)**—colder than interstellar space (~2.7 K).

### 1.1 Thermal Stages of a Dilution Refrigerator
Cooling is achieved in progressive vacuum-isolated stages arranged in a chandelier-like structure:

| Thermal Stage | Typical Temperature | Architectural Role |
| :--- | :--- | :--- |
| **50 K Stage** | ~50 K | Primary infrared radiation shield; initial coaxial line attenuation. |
| **4 K Stage** | ~4 K | Pulse-tube cooling; houses low-noise cryogenic HEMT amplifiers for readout signals. |
| **Still** | ~800 mK | $^3\text{He}$ evaporation driving the dilution cycle; intermediate thermal isolation. |
| **Cold Plate** | ~100 mK | Additional thermal attenuators suppressing thermal photon noise along control lines. |
| **Mixing Chamber** | **10–15 mK** | Houses the QPU chip inside magnetic shields (Cryoperm/Mu-metal) to block external stray fields. |

### 1.2 Decoherence and Stability Metrics
Even at 15 mK, isolation is never absolute. Physical qubit stability is quantified by two key lifetimes:
* **$T_1$ (Thermal relaxation time):** Average time for an excited $|1\rangle$ state to spontaneously decay to $|0\rangle$ by losing energy to the environment.
* **$T_2$ (Dephasing / coherence time):** Duration over which the relative phase in a superposition (such as between $|00\rangle$ and $|11\rangle$ in $|\Phi^+\rangle$) remains intact.

---

## 2. Hybrid Quantum-Classical Architecture

A quantum computer **does not replace** a classical CPU; it operates as a **specialized coprocessor (QPU)** tightly orchestrated by classical hardware (CPUs, FPGAs, and conventional memory).

### 2.1 Layers of the Hybrid Stack
1. **Classical Application & Compilation Plane (Host CPU):**  
   Algorithms are written in classical software (e.g., Python + Qiskit). A *transpiler* maps logical gates ($H$, $CNOT$) to the hardware's native gate set while minimizing circuit depth to finish well within $T_1/T_2$.
2. **Real-Time Control Plane (FPGA / Cryo-CMOS):**  
   Translates compiled instructions into nanosecond **microwave pulses** routed down attenuated coaxial lines to the QPU, and demodulates reflected readout signals back into classical bits (`0` or `1`).
3. **Quantum Plane (QPU at ~15 mK):**  
   Executes unitary gate operations, generates superposition and entanglement, and collapses the state upon measurement.
4. **Iterative Hybrid Loop:**  
   In variational algorithms (VQE, QAOA) and error mitigation workflows, the QPU runs thousands of *shots* and returns measurement statistics to the host CPU to update parameters for the next iteration.

---

## 3. Bridge to Team Lacanasso's Project (Classical vs. Quantum)

Our project combines both paradigms to contrast their architectural foundations:

| Dimension | Lacanasso Classical Simulator (Google Sheets / GAS) | Lacanasso Quantum Module (`quantum/bell_state_simulator.py`) |
| :--- | :--- | :--- |
| **Information Unit** | Classical bit (`0` or `1`) grouped into 8-bit registers (`AX–DX`). | Qubit in superposition $\alpha|0\rangle + \beta|1\rangle$ (2 qubits on `AerSimulator`). |
| **Control & Execution** | Deterministic *Fetch–Decode–Execute–Store* cycle with 18 tri-state signals (`High-Z`). | Unitary circuit ($H$ on $q_0$ + $CNOT_{0,1}$) sampled over 1024 probabilistic *shots*. |
| **Data Correlation** | Explicit transfers across system buses (Internal, Address, Data, Control). | Quantum entanglement $|\Phi^+\rangle = \frac{|00\rangle + |11\rangle}{\sqrt{2}}$: measuring $q_0$ correlates $q_1$. |
| **Hierarchy / Environment** | Harvard L1I/L1D Cache, Unified L2, Paged MMU, and 512B Swap. | Ideal classical simulation (`AerSimulator`) modeling a noise-free QPU operating at ~15 mK. |