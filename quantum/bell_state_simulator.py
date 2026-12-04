"""
Simulador de Estado de Bell |Phi+> = (|00> + |11>) / sqrt(2)
Equipo Lacanasso
Examen Final de Arquitectura de Computadores (UCB San Pablo)
"""

from pathlib import Path
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator
import matplotlib.pyplot as plt


def run_bell_state_simulation(shots: int = 1024) -> dict:
    # 1. Crear circuito cuántico con 2 qubits y 2 bits clásicos
    qc = QuantumCircuit(2, 2)
    qc.h(0)
    qc.cx(0, 1)
    qc.barrier()
    qc.measure([0, 1], [0, 1])

    print("=== CIRCUITO CUÁNTICO: ESTADO DE BELL |Phi+> ===")
    print(qc.draw(output="text"))

    # 2. Ejecutar simulación local con AerSimulator
    simulator = AerSimulator()
    compiled_circuit = transpile(qc, simulator)
    job = simulator.run(compiled_circuit, shots=shots)
    counts = job.result().get_counts(compiled_circuit)

    # Asegurar los 4 estados base para mostrar también los estados con 0%
    basis_states = ["00", "01", "10", "11"]
    full_counts = {state: counts.get(state, 0) for state in basis_states}

    print(f"\n=== RESULTADOS ({shots} shots en AerSimulator) ===")
    for state in basis_states:
        count = full_counts[state]
        pct = (count / shots) * 100
        print(f"Estado |{state}>: {count:4d} veces ({pct:5.2f}%)")

    # 3. Paleta editorial limpia
    BG_CREAM = "#FAF8F5"
    INK_DARK = "#1E293B"
    MUTED_SLATE = "#64748B"
    GRID_SOFT = "#E2E8F0"
    TERRACOTTA = "#C2410C"
    FOREST_TEAL = "#0F766E"
    EMPTY_BAR = "#CBD5E1"

    out_dir = Path(__file__).resolve().parent
    circuit_path = out_dir / "bell_circuit.png"
    hist_path = out_dir / "bell_histogram.png"

    # 4. Exportar diagrama del circuito con estilo personalizado
    circuit_style = {
        "backgroundcolor": BG_CREAM,
        "textcolor": INK_DARK,
        "linecolor": INK_DARK,
        "cregbundle": True,
        "displaycolor": {
            "h": (TERRACOTTA, "#FFFFFF"),
            "cx": (FOREST_TEAL, "#FFFFFF"),
            "measure": (INK_DARK, "#FFFFFF"),
        },
        "fontsize": 13,
        "subfontsize": 10,
    }

    fig_circuit = qc.draw(output="mpl", style=circuit_style, fold=-1)
    fig_circuit.suptitle(
        "Circuito Cuántico Estado de Bell |Phi+> = (|00> + |11>) / sqrt(2)",
        fontsize=12,
        fontweight="bold",
        color=INK_DARK,
        y=1.02,
    )
    fig_circuit.savefig(circuit_path, dpi=240, bbox_inches="tight", facecolor=BG_CREAM)
    plt.close(fig_circuit)

    # 5. Exportar gráfico comparativo de probabilidades (4 estados base)
    fig, ax = plt.subplots(figsize=(8.2, 4.8), facecolor=BG_CREAM)
    ax.set_facecolor(BG_CREAM)

    labels = [f"|{s}>" for s in basis_states]
    probs = [(full_counts[s] / shots) * 100 for s in basis_states]
    bar_colors = [FOREST_TEAL, EMPTY_BAR, EMPTY_BAR, TERRACOTTA]

    bars = ax.bar(
        labels,
        probs,
        color=bar_colors,
        width=0.52,
        edgecolor=INK_DARK,
        linewidth=0.9,
        zorder=3,
    )

    ax.axhline(
        50.0,
        color=MUTED_SLATE,
        linestyle="--",
        linewidth=1.1,
        zorder=2,
        label="Valor teórico ideal (50.0%)",
    )

    for bar, state, pct in zip(bars, basis_states, probs):
        cnt = full_counts[state]
        ax.text(
            bar.get_x() + bar.get_width() / 2,
            pct + 1.8,
            f"{pct:.1f}%\n({cnt} shots)",
            ha="center",
            va="bottom",
            fontsize=9.5,
            fontweight="bold" if cnt > 0 else "normal",
            color=INK_DARK if cnt > 0 else MUTED_SLATE,
        )

    ax.set_ylim(0, 64)
    ax.set_ylabel("Probabilidad de Medición (%)", fontsize=10.5, fontweight="bold", color=INK_DARK)
    ax.set_xlabel("Estados de la Base Computacional (q1 q0)", fontsize=10.5, fontweight="bold", color=INK_DARK)
    ax.set_title(
        f"Distribución de Mediciones — Estado de Bell |Phi+> ({shots} shots)",
        fontsize=12.5,
        fontweight="bold",
        color=INK_DARK,
        pad=14,
    )
    ax.grid(axis="y", color=GRID_SOFT, linestyle="-", linewidth=0.8, zorder=1)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    ax.spines["left"].set_color(MUTED_SLATE)
    ax.spines["bottom"].set_color(MUTED_SLATE)
    ax.tick_params(colors=INK_DARK, labelsize=10)
    ax.legend(frameon=False, loc="upper right", fontsize=9.5)

    fig.text(
        0.5,
        0.01,
        "Equipo Lacanasso — UCB San Pablo | Simulación local con Qiskit AerSimulator (|01> = 0%, |10> = 0%)",
        ha="center",
        fontsize=8.5,
        color=MUTED_SLATE,
    )

    plt.tight_layout(rect=[0, 0.04, 1, 1])
    fig.savefig(hist_path, dpi=240, facecolor=BG_CREAM)
    plt.close(fig)

    print(f"\nImágenes guardadas en:\n  {circuit_path}\n  {hist_path}")
    return full_counts


if __name__ == "__main__":
    run_bell_state_simulation(shots=1024)