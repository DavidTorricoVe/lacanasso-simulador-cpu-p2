/**
 * ============================================================================
 * ARCHIVO 03 / FILE 03: 03_Cache_Jerarquia.gs (SYNC SHEETS + GIT v2.2)
 * PROYECTO / PROJECT: Simulador CPU 8-Bits Von Neumann — Equipo Lacanazzo (UCB)
 * RESPONSABLE / OWNER: Jorge Aguirre (@jorgeagch)
 * ALCANCE / SCOPE:
 *   - T09: Jerarquía Harvard L1I (8B) / L1D (8B) y Caché L2 Unificada (32B, 4 líneas).
 *   - T10: Lógica Hit/Miss animada, Write-Allocate y cálculo automático de Hit Rate %.
 * ============================================================================
 */

/** Actualiza contadores de Hits, Misses, Total y Hit Rate (%) en E39:I41. */
function UpdateCacheMetrics(levelIndex, isHit) {
  const sheet = getSheet(UI_CONFIG.SHEETS.MAIN);
  if (!sheet || levelIndex < 0 || levelIndex > 2) return;
  const range = sheet.getRange(UI_CONFIG.CACHE.METRICS_RANGE);
  const metrics = range.getValues();

  let hits = parseInt(metrics[levelIndex][1], 10) || 0;
  let misses = parseInt(metrics[levelIndex][2], 10) || 0;
  if (isHit) hits++; else misses++;
  const total = hits + misses;
  const rate = total > 0 ? ((hits / total) * 100).toFixed(1) + "%" : "0.0%";

  metrics[levelIndex][1] = hits;
  metrics[levelIndex][2] = misses;
  metrics[levelIndex][3] = total;
  metrics[levelIndex][4] = rate;
  range.setValues(metrics);
}

/**
 * Lectura jerárquica completa: Bypass E/S (F0h–FFh) ➔ L1 (L1I/L1D) ➔ L2 (32B) ➔ MMU/RAM.
 * Performs a full hierarchical read: I/O Bypass -> Harvard L1 -> Unified L2 -> MMU/RAM.
 */
function HierarchicalMemoryRead(virtualAddress, isInstructionFetch) {
  const sheet = getSheet(UI_CONFIG.SHEETS.MAIN);
  ValidateMemoryBounds(virtualAddress, true);
  const vAddr = (Number(virtualAddress) || 0) & 0x1FF;

  // Periféricos Memory-Mapped I/O (0xF0–0xFF) omiten la caché (Uncacheable)
  if (vAddr >= UI_CONFIG.RAM.KBD_BASE_ADDR && vAddr <= 0xFF) {
    const phys = MMU_Translate(vAddr, false);
    HighlightRAMCell(phys, UI_CONFIG.COLORS.READ_PULSE);
    return RawRAMRead(phys);
  }
  if (!sheet) return 0;

  const tag = Math.floor(vAddr / 8);
  const offset = vAddr % 8;
  const l1RangeStr = isInstructionFetch ? UI_CONFIG.CACHE.L1I_RANGE : UI_CONFIG.CACHE.L1D_RANGE;
  const l1Name = isInstructionFetch ? "L1I" : "L1D";
  const l1MetricIdx = isInstructionFetch ? 0 : 1;

  const l1Range = sheet.getRange(l1RangeStr);
  const l1Row = l1Range.getValues()[0];

  // 1. Consultar Caché L1 (Harvard: L1I para instrucciones, L1D para datos)
  if (parseInt(l1Row[0], 10) === 1 && parseHex(l1Row[1]) === tag) {
    l1Row[11] = "⚡ HIT";
    l1Range.setValues([l1Row]);
    UpdateCacheMetrics(l1MetricIdx, true);
    UpdateLiveBanner(`⚡ CACHE HIT EN ${l1Name} (Tag ${toHex2(tag)}h, Offset +${offset})`, UI_CONFIG.COLORS.CACHE_HIT, null);
    if (!TURBO_MODE && getAnimDelay() > 0) {
      l1Range.setBackground(UI_CONFIG.COLORS.CACHE_HIT);
      SmartWait(Math.floor(getAnimDelay() * 0.5));
      l1Range.setBackground("#FFFFFF");
    }
    return parseHex(l1Row[3 + offset]) & 0xFF;
  }

  // Fallo en L1 (CACHE MISS)
  l1Row[11] = "⚠️ MISS";
  l1Range.setValues([l1Row]);
  UpdateCacheMetrics(l1MetricIdx, false);
  if (!TURBO_MODE && getAnimDelay() > 0) {
    l1Range.setBackground(UI_CONFIG.COLORS.CACHE_MISS);
    SmartWait(Math.floor(getAnimDelay() * 0.4));
    l1Range.setBackground("#FFFFFF");
  }

  // 2. Consultar Caché L2 Unificada (4 líneas × 8 Bytes = 32 Bytes)
  const l2Range = sheet.getRange(UI_CONFIG.CACHE.L2_RANGE);
  const l2Data = l2Range.getValues();
  const l2LineIdx = tag % 4;
  const l2LineRange = sheet.getRange(32 + l2LineIdx, 5, 1, 12);

  const blockBytes = [];

  if (parseInt(l2Data[l2LineIdx][1], 10) === 1 && parseHex(l2Data[l2LineIdx][2]) === tag) {
    UpdateCacheMetrics(2, true);
    WriteLog(`⚡ ${l1Name} Miss ➔ L2 HIT (Tag ${toHex2(tag)}h en L2-${l2LineIdx}).`);
    if (!TURBO_MODE && getAnimDelay() > 0) {
      l2LineRange.setBackground(UI_CONFIG.COLORS.CACHE_HIT);
      SmartWait(Math.floor(getAnimDelay() * 0.5));
      l2LineRange.setBackground("#FFFFFF");
    }
    for (let b = 0; b < 8; b++) {
      blockBytes.push(toHex2(parseHex(l2Data[l2LineIdx][4 + b])));
    }
  } else {
    UpdateCacheMetrics(2, false);
    WriteLog(`⚠️ Miss en ${l1Name} y L2 (Tag ${toHex2(tag)}h) ➔ Traduciendo en MMU...`);
    if (!TURBO_MODE && getAnimDelay() > 0) {
      l2LineRange.setBackground(UI_CONFIG.COLORS.CACHE_MISS);
      SmartWait(Math.floor(getAnimDelay() * 0.4));
      l2LineRange.setBackground("#FFFFFF");
    }

    const baseVAddr = tag * 8;
    const basePhysAddr = MMU_Translate(baseVAddr, false);
    HighlightRAMCell((basePhysAddr + offset) & 0xFF, UI_CONFIG.COLORS.READ_PULSE);

    for (let b = 0; b < 8; b++) {
      blockBytes.push(toHex2(RawRAMRead((basePhysAddr + b) & 0xFF)));
    }

    l2Data[l2LineIdx] = [`L2-${l2LineIdx}`, 1, toHex2(tag), 0, ...blockBytes];
    l2Range.setNumberFormat("@");
    l2Range.setValues(l2Data);
  }

  const newL1Row = [1, toHex2(tag), 0, ...blockBytes, "CARGADO"];
  l1Range.setNumberFormat("@");
  l1Range.setValues([newL1Row]);

  return parseHex(blockBytes[offset]) & 0xFF;
}

/**
 * Escritura jerárquica con Write-Allocate en L1D/L2 y actualización Dirty en MMU/RAM/Swap.
 * Hierarchical write with Write-Allocate into L1D/L2 and Dirty marking in MMU/RAM/Swap.
 */
function HierarchicalMemoryWrite(virtualAddress, value) {
  const sheet = getSheet(UI_CONFIG.SHEETS.MAIN);
  ValidateMemoryBounds(virtualAddress, true);
  const vAddr = (Number(virtualAddress) || 0) & 0x1FF;
  const val = (Number(value) || 0) & 0xFF;
  const valHex = toHex2(val);

  const physAddr = MMU_Translate(vAddr, true);
  RawRAMWrite(physAddr, val, UI_CONFIG.COLORS.WRITE_PULSE);
  RawVirtualWriteByte(vAddr, val);

  if (sheet && vAddr < UI_CONFIG.RAM.KBD_BASE_ADDR) {
    const tag = Math.floor(vAddr / 8);
    const offset = vAddr % 8;
    const basePhysAddr = physAddr - offset;

    const l1dRange = sheet.getRange(UI_CONFIG.CACHE.L1D_RANGE);
    const l1dRow = l1dRange.getValues()[0];

    if (parseInt(l1dRow[0], 10) === 1 && parseHex(l1dRow[1]) === tag) {
      l1dRow[2] = 1;
      l1dRow[3 + offset] = valHex;
      l1dRow[11] = "✍️ WRITE HIT";
      l1dRange.setNumberFormat("@").setValues([l1dRow]);
      UpdateCacheMetrics(1, true);
    } else {
      UpdateCacheMetrics(1, false);
      const blockBytes = [];
      for (let b = 0; b < 8; b++) {
        blockBytes.push(toHex2(RawRAMRead((basePhysAddr + b) & 0xFF)));
      }
      const newL1D = [1, toHex2(tag), 1, ...blockBytes, "✍️ ALLOC"];
      l1dRange.setNumberFormat("@").setValues([newL1D]);

      const l2Range = sheet.getRange(UI_CONFIG.CACHE.L2_RANGE);
      const l2Data = l2Range.getValues();
      const l2LineIdx = tag % 4;
      l2Data[l2LineIdx] = [`L2-${l2LineIdx}`, 1, toHex2(tag), 1, ...blockBytes];
      l2Range.setNumberFormat("@").setValues(l2Data);
    }
  }
}
