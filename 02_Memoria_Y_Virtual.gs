/**
 * ============================================================================
 * ARCHIVO 02 / FILE 02: 02_Memoria_Y_Virtual.gs
 * PROYECTO / PROJECT: Simulador CPU 8-Bits Von Neumann — Equipo Lacanazzo (UCB)
 * RESPONSABLE / OWNER: Jorge Aguirre (@jorgeagch)
 * ALCANCE / SCOPE:
 *   - T05: RAM Física de 256 Bytes (8 Marcos × 32B, 0x00–0xFF).
 *   - T06: Memoria Virtual / Swap de 512 Bytes (16 Páginas × 32B, 0x000–0x1FF).
 *   - T07: Unidad de Gestión de Memoria (MMU) y Tabla de Marcos (16 entradas).
 *   - T08: Manejo de Page Faults (FIFO/LRU) con Write-Back por Dirty Bit.
 *   - T38: Auditoría de estabilidad, validación de límites y control de velocidad.
 * ============================================================================
 */

const NUM_FRAMES = 8;
const FRAME_SIZE = 32;
const NUM_PAGES = 16;
const PAGE_SIZE = 32;

/**
 * Resuelve el nombre oficial de la hoja de Memoria Virtual sincronizado con UI_CONFIG.
 * Resolves the virtual memory sheet name consistently with UI_CONFIG.
 */
function getVirtualSheetName() {
  return (typeof UI_CONFIG !== "undefined" && UI_CONFIG.SHEETS && UI_CONFIG.SHEETS.VIRTUAL)
    ? UI_CONFIG.SHEETS.VIRTUAL
    : "Memoria_Virtual_Swap";
}

// ============================================================================
// TAREA 05 & 06: DESCOMPOSICIÓN DE DIRECCIONES Y ACCESO A RAM / SWAP
// ADDRESS DECOMPOSITION & PHYSICAL RAM / VIRTUAL SWAP ACCESS
// ============================================================================

/**
 * Descompone una dirección física de 8 bits (00h–FFh) en Marco (PFN: 0–7) y Offset (0–31).
 * Splits an 8-bit physical address into Frame Number (PFN 0–7) and Byte Offset (0–31).
 * @param {number} physicalAddress Dirección física (0x00–0xFF).
 * @returns {{frame: number, offset: number}}
 */
function getFrameAndOffset(physicalAddress) {
  const addr = (Number(physicalAddress) || 0) & 0xFF;
  return {
    frame: Math.floor(addr / FRAME_SIZE),
    offset: addr % FRAME_SIZE
  };
}

/**
 * Descompone una dirección virtual de 9 bits (000h–1FFh) en Página Virtual (VPN: 0–15) y Offset (0–31).
 * Splits a 9-bit virtual address into Virtual Page Number (VPN 0–15) and Byte Offset (0–31).
 * @param {number} vAddress Dirección virtual (0x000–0x1FF).
 * @returns {{vpn: number, offset: number}}
 */
function getVirtualPageAndOffset(vAddress) {
  const vAddr = (Number(vAddress) || 0) & 0x1FF;
  return {
    vpn: Math.floor(vAddr / PAGE_SIZE),
    offset: vAddr % PAGE_SIZE
  };
}

/**
 * Lee un byte directo de la matriz de RAM Física (256B) en Hoja 1.
 * Reads a single raw byte from the Physical RAM grid (256B) in the main sheet.
 */
function RawRAMRead(physicalAddress) {
  ValidateMemoryBounds(physicalAddress, false);
  const sheet = getSheet(UI_CONFIG.SHEETS.MAIN);
  if (!sheet) return 0;
  const addr = (Number(physicalAddress) || 0) & 0xFF;
  const row = UI_CONFIG.RAM.ROW_OFFSET + Math.floor(addr / 16);
  const col = UI_CONFIG.RAM.COL_OFFSET + (addr % 16);
  return parseHex(sheet.getRange(row, col).getValue()) & 0xFF;
}

/**
 * Escribe un byte en la matriz de RAM Física (256B) con pulso visual opcional.
 * Writes a raw byte into Physical RAM (256B) with optional visual highlight pulse.
 */
function RawRAMWrite(physicalAddress, byteValue, pulseColor) {
  ValidateMemoryBounds(physicalAddress, false);
  const sheet = getSheet(UI_CONFIG.SHEETS.MAIN);
  if (!sheet) return;
  const addr = (Number(physicalAddress) || 0) & 0xFF;
  const val = (Number(byteValue) || 0) & 0xFF;
  const row = UI_CONFIG.RAM.ROW_OFFSET + Math.floor(addr / 16);
  const col = UI_CONFIG.RAM.COL_OFFSET + (addr % 16);
  const cell = sheet.getRange(row, col);
  cell.setNumberFormat("@");
  cell.setValue(toHex2(val));
  if (pulseColor) {
    HighlightRAMCell(addr, pulseColor);
  }
}

/**
 * Ilumina temporalmente una celda de RAM física durante lectura o escritura.
 * Temporarily highlights a physical RAM cell during read or write access.
 */
function HighlightRAMCell(physicalAddress, color) {
  if (TURBO_MODE || getAnimDelay() <= 0) return;
  const sheet = getSheet(UI_CONFIG.SHEETS.MAIN);
  if (!sheet) return;
  const addr = (Number(physicalAddress) || 0) & 0xFF;
  const row = UI_CONFIG.RAM.ROW_OFFSET + Math.floor(addr / 16);
  const col = UI_CONFIG.RAM.COL_OFFSET + (addr % 16);
  const cell = sheet.getRange(row, col);
  const prevBg = cell.getBackground();
  cell.setBackground(color || UI_CONFIG.COLORS.READ_PULSE);
  SmartWait(Math.floor(getAnimDelay() * 0.45));
  cell.setBackground(prevBg);
}

/**
 * Lee un byte directo del espacio de Memoria Virtual / Swap (512B).
 * Reads a raw byte from the 512B Virtual Memory / Swap grid.
 */
function RawVirtualReadByte(virtualAddress) {
  ValidateMemoryBounds(virtualAddress, true);
  const vSheet = getSheet(getVirtualSheetName());
  if (!vSheet) return 0;
  const vAddr = (Number(virtualAddress) || 0) & 0x1FF;
  const row = UI_CONFIG.VIRTUAL_SWAP.ROW_OFFSET + Math.floor(vAddr / 16);
  const col = UI_CONFIG.VIRTUAL_SWAP.COL_OFFSET + (vAddr % 16);
  return parseHex(vSheet.getRange(row, col).getValue()) & 0xFF;
}

/**
 * Escribe un byte en el espacio de Memoria Virtual / Swap (512B).
 * Writes a raw byte into the 512B Virtual Memory / Swap grid.
 */
function RawVirtualWriteByte(virtualAddress, byteValue) {
  ValidateMemoryBounds(virtualAddress, true);
  const vSheet = getSheet(getVirtualSheetName());
  if (!vSheet) return;
  const vAddr = (Number(virtualAddress) || 0) & 0x1FF;
  const val = (Number(byteValue) || 0) & 0xFF;
  const row = UI_CONFIG.VIRTUAL_SWAP.ROW_OFFSET + Math.floor(vAddr / 16);
  const col = UI_CONFIG.VIRTUAL_SWAP.COL_OFFSET + (vAddr % 16);
  const cell = vSheet.getRange(row, col);
  cell.setNumberFormat("@");
  cell.setValue(toHex2(val));
}

/**
 * Lee un bloque completo de 32 Bytes (2 filas × 16 columnas) de una página virtual en Swap.
 * Reads a full 32-byte virtual page block (2 rows × 16 cols) from the Swap sheet.
 * @param {number} vpn Número de Página Virtual (0–15).
 * @returns {number[]} Arreglo de 32 bytes (0x00–0xFF).
 */
function ReadVirtualPageBlock(vpn) {
  const safeVpn = Math.max(0, Math.min(Number(vpn) || 0, NUM_PAGES - 1));
  const sheet = getSheet(getVirtualSheetName());
  if (!sheet) return Array(PAGE_SIZE).fill(0);
  try {
    const startRow = UI_CONFIG.VIRTUAL_SWAP.ROW_OFFSET + safeVpn * 2;
    const grid = sheet.getRange(startRow, UI_CONFIG.VIRTUAL_SWAP.COL_OFFSET, 2, 16).getValues();
    return grid[0].concat(grid[1]).map(v => parseHex(v) & 0xFF);
  } catch (err) {
    WriteLog("❌ Error ReadVirtualPageBlock(VPN " + safeVpn + "): " + err.message);
    return Array(PAGE_SIZE).fill(0);
  }
}

/**
 * Escribe un bloque completo de 32 Bytes (Write-Back) hacia una página virtual en Swap.
 * Writes a full 32-byte block back to a virtual page in Swap (Dirty Write-Back).
 */
function WriteVirtualPageBlock(vpn, bytes32) {
  const safeVpn = Math.max(0, Math.min(Number(vpn) || 0, NUM_PAGES - 1));
  const sheet = getSheet(getVirtualSheetName());
  if (!sheet || !Array.isArray(bytes32) || bytes32.length < PAGE_SIZE) return;
  try {
    const startRow = UI_CONFIG.VIRTUAL_SWAP.ROW_OFFSET + safeVpn * 2;
    const row0 = bytes32.slice(0, 16).map(b => toHex2(b));
    const row1 = bytes32.slice(16, 32).map(b => toHex2(b));
    const rng = sheet.getRange(startRow, UI_CONFIG.VIRTUAL_SWAP.COL_OFFSET, 2, 16);
    rng.setNumberFormat("@");
    rng.setValues([row0, row1]);
  } catch (err) {
    WriteLog("❌ Error WriteVirtualPageBlock(VPN " + safeVpn + "): " + err.message);
  }
}

// ============================================================================
// TAREA 07 & 08: MMU, TABLA DE MARCOS Y PAGE FAULT CON WRITE-BACK (FIFO/LRU)
// MMU, FRAME TABLE & PAGE FAULT HANDLER WITH DIRTY WRITE-BACK
// ============================================================================

/** Tabla de páginas en memoria (espejo local para pruebas unitarias) / In-memory Page Table. */
var PageTable = Array.from({ length: NUM_PAGES }, (_, vpn) => ({
  VPN: vpn,
  Present: vpn < NUM_FRAMES ? 1 : 0,
  PFN: vpn < NUM_FRAMES ? vpn : -1,
  Dirty: 0,
  Ref: 0
}));

/** Cola FIFO de marcos residentes (0..6; Marco 7 reservado para E/S) / FIFO queue for frames 0..6. */
var fifoQueue = [0, 1, 2, 3, 4, 5, 6];

/**
 * Traduce una dirección virtual de 9 bits usando la Tabla de Marcos en memoria.
 * Translates a 9-bit virtual address using the in-memory PageTable (-1 triggers Page Fault).
 */
function TranslateAddress(virtualAddress) {
  if (!ValidateMemoryBounds(virtualAddress, true)) return -1;
  const { vpn, offset } = getVirtualPageAndOffset(virtualAddress);
  const entry = PageTable[vpn];
  if (!entry || entry.Present === 0 || entry.PFN < 0) return -1;
  entry.Ref = 1;
  return (entry.PFN * FRAME_SIZE) + offset;
}

/**
 * Gestiona un Fallo de Página en memoria usando FIFO y Write-Back cuando Dirty === 1.
 * Handles a Page Fault in memory using FIFO eviction and Dirty Bit Write-Back.
 */
function HandlePageFault(vpn) {
  const safeVpn = Math.max(0, Math.min(Number(vpn) || 0, NUM_PAGES - 1));
  let targetFrame = -1;

  // Buscar marco libre entre 0 y 6 (Marco 7 está reservado a E/S: F0h–FFh)
  for (let i = 0; i < NUM_FRAMES - 1; i++) {
    if (!PageTable.some(e => e.Present === 1 && e.PFN === i)) {
      targetFrame = i;
      break;
    }
  }

  if (targetFrame === -1) {
    const victima = fifoQueue.shift();
    if (victima !== undefined && PageTable[victima]) {
      targetFrame = PageTable[victima].PFN;
      if (PageTable[victima].Dirty === 1) {
        const dirtyBlock = [];
        for (let off = 0; off < PAGE_SIZE; off++) {
          dirtyBlock.push(RawRAMRead(targetFrame * FRAME_SIZE + off));
        }
        WriteVirtualPageBlock(victima, dirtyBlock);
        WriteLog(`💾 WRITE-BACK: VPN ${toHex2(victima)}h (Dirty=1) respaldada en Swap desde Marco ${targetFrame}.`);
      }
      PageTable[victima].Present = 0;
      PageTable[victima].PFN = -1;
      PageTable[victima].Dirty = 0;
      PageTable[victima].Ref = 0;
    } else {
      targetFrame = 0;
    }
  }

  const incomingBlock = ReadVirtualPageBlock(safeVpn);
  for (let off = 0; off < PAGE_SIZE; off++) {
    RawRAMWrite(targetFrame * FRAME_SIZE + off, incomingBlock[off], null);
  }

  PageTable[safeVpn].Present = 1;
  PageTable[safeVpn].PFN = targetFrame;
  PageTable[safeVpn].Dirty = 0;
  PageTable[safeVpn].Ref = 1;
  fifoQueue.push(safeVpn);
  return targetFrame;
}

/**
 * Traductor oficial MMU sincronizado con la Tabla de Marcos visual en Hoja 1 (T27:AA42).
 * Official MMU translator synchronized with the live Frame Table in Hoja 1 (T27:AA42).
 * @param {number} virtualAddress Dirección virtual de 9 bits (0x000–0x1FF).
 * @param {boolean} isWrite True si es escritura (activa Dirty Bit = 1).
 * @returns {number} Dirección física resultante (0x00–0xFF).
 */
function MMU_Translate(virtualAddress, isWrite) {
  ValidateMemoryBounds(virtualAddress, true);
  const sheet = getSheet(UI_CONFIG.SHEETS.MAIN);
  const { vpn, offset } = getVirtualPageAndOffset(virtualAddress);
  if (!sheet) return virtualAddress & 0xFF;

  try {
    const tableRange = sheet.getRange(UI_CONFIG.MMU.TABLE_RANGE);
    const rows = tableRange.getValues();
    const policy = (sheet.getRange(UI_CONFIG.MMU.POLICY_CELL).getValue() || "FIFO").toString().toUpperCase();

    const stepNum = parseInt(PropertiesService.getDocumentProperties().getProperty("STEP_COUNTER") || "10", 10) + 1;
    PropertiesService.getDocumentProperties().setProperty("STEP_COUNTER", String(stepNum));

    let present = parseInt(rows[vpn][2], 10) === 1;
    let pfn = parseInt(rows[vpn][3], 10);

    if (!present || isNaN(pfn)) {
      // --- PAGE FAULT DETECTADO (P = 0) ---
      setMergedBox(sheet, UI_CONFIG.MMU.ALERT_RANGE, `🚨 PAGE FAULT! VPN ${toHex2(vpn)}h (P=0)`, UI_CONFIG.COLORS.PAGE_FAULT, "#FFFFFF");
      UpdateLiveBanner(`🚨 INTERRUPCIÓN PAGE FAULT (VPN ${toHex2(vpn)}h)`, UI_CONFIG.COLORS.PAGE_FAULT, null);

      // Seleccionar víctima entre marcos 0..6 según FIFO o LRU (menor orden)
      let victimVpn = -1;
      let minOrder = Infinity;
      for (let i = 0; i < NUM_PAGES; i++) {
        const pFlag = parseInt(rows[i][2], 10) === 1;
        const fNum = parseInt(rows[i][3], 10);
        if (pFlag && !isNaN(fNum) && fNum >= 0 && fNum < 7) {
          const ord = parseInt(rows[i][6], 10) || 0;
          if (ord < minOrder) {
            minOrder = ord;
            victimVpn = i;
          }
        }
      }

      pfn = (victimVpn !== -1) ? parseInt(rows[victimVpn][3], 10) : 2;
      if (victimVpn !== -1) {
        const isDirty = parseInt(rows[victimVpn][4], 10) === 1;
        if (isDirty) {
          const dirtyBytes = [];
          for (let off = 0; off < PAGE_SIZE; off++) {
            dirtyBytes.push(RawRAMRead(pfn * FRAME_SIZE + off));
          }
          WriteVirtualPageBlock(victimVpn, dirtyBytes);
          WriteLog(`💾 PAGE FAULT WRITE-BACK (${policy}): VPN ${toHex2(victimVpn)}h (Dirty=1) ➔ Swap.`);
        }
        rows[victimVpn][2] = 0;
        rows[victimVpn][3] = "-";
        rows[victimVpn][4] = 0;
        rows[victimVpn][5] = 0;
        rows[victimVpn][6] = 0;
        rows[victimVpn][7] = "Desalojada (Swap)";
      }

      // Cargar página solicitada desde Swap a RAM física
      const block = ReadVirtualPageBlock(vpn);
      for (let off = 0; off < PAGE_SIZE; off++) {
        RawRAMWrite(pfn * FRAME_SIZE + off, block[off], null);
      }

      rows[vpn][2] = 1;
      rows[vpn][3] = pfn;
      rows[vpn][4] = isWrite ? 1 : 0;
      rows[vpn][5] = 1;
      rows[vpn][6] = stepNum;
      rows[vpn][7] = `RAM (Marco ${pfn})`;
      tableRange.setValues(rows);

      WriteLog(`🔄 PAGE FAULT RESUELTO: VPN ${toHex2(vpn)}h cargada en Marco ${pfn} (${policy}).`);
      if (!TURBO_MODE && getAnimDelay() > 0) SmartWait(getAnimDelay());
    } else {
      // --- PAGE HIT (P = 1) ---
      if (isWrite) rows[vpn][4] = 1;
      rows[vpn][5] = 1;
      if (policy === "LRU") rows[vpn][6] = stepNum;
      tableRange.setValues(rows);
      setMergedBox(sheet, UI_CONFIG.MMU.ALERT_RANGE, `🟢 MMU HIT · VPN ${toHex2(vpn)}h ➔ Marco ${pfn}`, UI_CONFIG.COLORS.MMU_OK, "#0F172A");
    }

    const physAddr = (pfn * FRAME_SIZE + offset) & 0xFF;
    sheet.getRange(UI_CONFIG.MMU_MONITOR.VALUES_RANGE).setValues([[
      `${toHex3(virtualAddress)}h`,
      `VPN ${toHex2(vpn)}h`,
      `+${toHex2(offset)}h`,
      `Marco ${pfn}`,
      `${toHex2(physAddr)}h`
    ]]);
    setMergedBox(
      sheet,
      UI_CONFIG.MMU_MONITOR.STATUS_RANGE,
      `🧭 MMU (${policy}): Virt ${toHex3(virtualAddress)}h ➔ Fís ${toHex2(physAddr)}h${isWrite ? " [Dirty=1]" : ""}`,
      "#F0FDFA",
      "#0F172A"
    );
    return physAddr;
  } catch (err) {
    WriteLog("❌ Error MMU_Translate: " + err.message);
    return virtualAddress & 0xFF;
  }
}

// ============================================================================
// AUDITORÍA DE ESTABILIDAD, LÍMITES DE MEMORIA Y VELOCIDAD (TAREA #38)
// STABILITY AUDIT, MEMORY BOUNDS GUARD & EXECUTION SPEED CONTROL
// ============================================================================

/**
 * Valida que una dirección física (00h–FFh) o virtual (000h–1FFh) esté dentro de rango.
 * Validates that a physical (00h–FFh) or virtual (000h–1FFh) address is within legal bounds.
 * @param {number} addr Dirección a validar / Address to validate.
 * @param {boolean} isVirtual True para espacio virtual (9 bits), false para RAM física (8 bits).
 * @returns {boolean} True si es válida; false si excedió límites.
 */
function ValidateMemoryBounds(addr, isVirtual) {
  const maxAddr = isVirtual ? 0x1FF : 0xFF;
  const numAddr = Number(addr);
  if (isNaN(numAddr) || numAddr < 0 || numAddr > maxAddr) {
    const scope = isVirtual ? "Virtual (000h–1FFh)" : "RAM Física (00h–FFh)";
    UpdateLiveBanner(
      `⚠️ ALERTA DE LÍMITE DE MEMORIA (${scope})`,
      UI_CONFIG.COLORS.PAGE_FAULT,
      `Dirección fuera de rango detectada: ${addr} (protegida por máscara)`
    );
    WriteLog(`⚠️ BOUNDS ALERT: Dirección ${addr} fuera de ${scope}.`);
    return false;
  }
  return true;
}

/**
 * Ajusta el retardo de animación del simulador en la celda U18 (ms).
 * Adjusts simulator animation delay in cell U18 (0 = Turbo, 40 = Normal, 150 = Didactic).
 * @param {number} delayMs Milisegundos de pausa acotados a [0, 600].
 */
function SetExecutionSpeed(delayMs) {
  const sheet = getSheet(UI_CONFIG.SHEETS.MAIN);
  if (!sheet) return;
  const safeDelay = Math.max(0, Math.min(Number(delayMs) || 0, 600));
  sheet.getRange(UI_CONFIG.CPU_PANEL.SPEED_CELL).setValue(safeDelay);
  WriteLog(`⏱️ Velocidad de ejecución ajustada a ${safeDelay} ms.`);
}
