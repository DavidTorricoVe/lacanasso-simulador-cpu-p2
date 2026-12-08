/**
 * ============================================================================
 * ARCHIVO 03 / FILE 03: 03_Cache_Jerarquia.gs (QA v2.1 — SINCRONIZADO)
 * PROYECTO / PROJECT: Simulador CPU 8-Bits Von Neumann — Equipo Lacanazzo (UCB)
 * RESPONSABLE / OWNER: Jorge Aguirre (@jorgeagch)
 * ALCANCE / SCOPE:
 *   - T09: Jerarquía Harvard L1I (8B) / L1D (8B) y Caché L2 Unificada (32B, 4 líneas).
 *   - T10: Lógica jerárquica de Lectura/Escritura, Hit/Miss y cálculo de Hit Rate.
 * ============================================================================
 */

/**
 * Actualiza los contadores de Hits, Misses, Total y porcentaje de Hit Rate en Hoja 1.
 * Updates Hit, Miss, Total, and Hit Rate (%) telemetry in the cache metrics panel.
 * @param {number} levelIndex 0 = L1I, 1 = L1D, 2 = L2 Unificada.
 * @param {boolean} isHit True si fue acierto de caché; false si fue fallo (Miss).
 */
function UpdateCacheMetrics(levelIndex, isHit) {
  const sheet = getSheet(UI_CONFIG.SHEETS.MAIN);
  if (!sheet || levelIndex < 0 || levelIndex > 2) return;
  try {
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
  } catch (err) {
    WriteLog("❌ Error UpdateCacheMetrics: " + err.message);
  }
}

/**
 * Ejecuta una lectura jerárquica completa: L1 (Harvard L1I/L1D) ➔ L2 Unificada ➔ MMU/RAM.
 * Performs a full hierarchical read: L1 (Harvard L1I/L1D) ➔ Unified L2 ➔ MMU/RAM.
 * Nota: Las direcciones I/O (0xF0–0xFF) omiten la caché (uncacheable Memory-Mapped I/O).
 * @param {number} virtualAddress Dirección virtual de 9 bits (0x000–0x1FF).
 * @param {boolean} isInstructionFetch True para Fetch (L1I), false para Datos (L1D).
 * @returns {number} Byte leído (0x00–0xFF).
 */
function HierarchicalMemoryRead(virtualAddress, isInstructionFetch) {
  ValidateMemoryBounds(virtualAddress, true);
  const sheet = getSheet(UI_CONFIG.SHEETS.MAIN);
  const vAddr = (Number(virtualAddress) || 0) & 0x1FF;

  // 0. Bypass de Caché para Periféricos Mapeados en Memoria (0xF0–0xFF)
  if (vAddr >= UI_CONFIG.RAM.KBD_BASE_ADDR && vAddr <= 0xFF) {
    const physIO = MMU_Translate(vAddr, false);
    HighlightRAMCell(physIO, UI_CONFIG.COLORS.READ_PULSE);
    return RawRAMRead(physIO);
  }

  if (!sheet) return 0;

  try {
    const tag = Math.floor(vAddr / 8); // Línea de 8 Bytes (Tag = 6 bits superiores)
    const offset = vAddr % 8;          // Desplazamiento dentro de la línea (0–7)
    const l1RangeStr = isInstructionFetch ? UI_CONFIG.CACHE.L1I_RANGE : UI_CONFIG.CACHE.L1D_RANGE;
    const l1Name = isInstructionFetch ? "L1I" : "L1D";
    const l1MetricIdx = isInstructionFetch ? 0 : 1;

    const l1Range = sheet.getRange(l1RangeStr);
    const l1Row = l1Range.getValues()[0];

    // 1. Consultar Caché L1 (Separación Harvard: L1I para código, L1D para datos)
    if (parseInt(l1Row[0], 10) === 1 && parseHex(l1Row[1]) === tag) {
      l1Row[11] = "HIT";
      l1Range.setValues([l1Row]);
      UpdateCacheMetrics(l1MetricIdx, true);
      UpdateLiveBanner(`🟢 CACHE HIT EN ${l1Name} (Tag ${toHex2(tag)}h, Offset +${offset})`, UI_CONFIG.COLORS.CACHE_HIT, null);

      if (!TURBO_MODE && getAnimDelay() > 0) {
        l1Range.setBackground(UI_CONFIG.COLORS.CACHE_HIT);
        SmartWait(Math.floor(getAnimDelay() * 0.5));
        l1Range.setBackground("#FFFFFF");
      }
      return parseHex(l1Row[3 + offset]) & 0xFF;
    }

    // Fallo en L1 (CACHE MISS)
    UpdateCacheMetrics(l1MetricIdx, false);
    l1Row[11] = "MISS";
    l1Range.setValues([l1Row]);
    if (!TURBO_MODE && getAnimDelay() > 0) {
      l1Range.setBackground(UI_CONFIG.COLORS.CACHE_MISS);
      SmartWait(Math.floor(getAnimDelay() * 0.4));
      l1Range.setBackground("#FFFFFF");
    }

    // 2. Consultar Caché L2 Unificada (32 Bytes = 4 líneas × 8 Bytes)
    const l2Range = sheet.getRange(UI_CONFIG.CACHE.L2_RANGE);
    const l2Rows = l2Range.getValues();
    const l2Slot = tag % 4;
    let blockHex = null;

    for (let r = 0; r < l2Rows.length; r++) {
      if (parseInt(l2Rows[r][1], 10) === 1 && parseHex(l2Rows[r][2]) === tag) {
        UpdateCacheMetrics(2, true);
        UpdateLiveBanner(`🟢 CACHE HIT EN L2 (Línea L2-${r}, Tag ${toHex2(tag)}h)`, UI_CONFIG.COLORS.CACHE_HIT, null);
        blockHex = l2Rows[r].slice(4, 12).map(v => toHex2(parseHex(v)));
        break;
      }
    }

    // 3. Fallo en L2 -> Traducir vía MMU y cargar bloque de 8 Bytes desde RAM Física
    if (!blockHex) {
      UpdateCacheMetrics(2, false);
      UpdateLiveBanner(`🟠 CACHE MISS L1/L2 -> Leyendo bloque 8B desde MMU/RAM`, UI_CONFIG.COLORS.CACHE_MISS, null);
      const baseVAddr = tag * 8;
      const basePhys = MMU_Translate(baseVAddr, false);
      blockHex = [];
      for (let i = 0; i < 8; i++) {
        const bVal = RawRAMRead((basePhys + i) & 0xFF);
        blockHex.push(toHex2(bVal));
      }
      // Alojar bloque en L2 Unificada
      l2Rows[l2Slot] = [`L2-${l2Slot}`, 1, toHex2(tag), 0].concat(blockHex);
      l2Range.setNumberFormat("@");
      l2Range.setValues(l2Rows);
    }

    // 4. Promover bloque de 8 Bytes a L1 (L1I o L1D) para explotar localidad espacial
    const newL1Row = [1, toHex2(tag), 0].concat(blockHex).concat(["RECARGA"]);
    l1Range.setNumberFormat("@");
    l1Range.setValues([newL1Row]);

    return parseHex(blockHex[offset]) & 0xFF;
  } catch (err) {
    WriteLog("❌ Error HierarchicalMemoryRead: " + err.message);
    return RawRAMRead(MMU_Translate(vAddr, false));
  }
}

/**
 * Ejecuta una escritura jerárquica (Write-Through) manteniendo coherencia entre L1D, L2 y RAM/MMU.
 * Performs a write-through hierarchical write keeping L1D, L2, and MMU/RAM coherent.
 * @param {number} virtualAddress Dirección virtual de 9 bits (0x000–0x1FF).
 * @param {number} byteValue Valor de 8 bits a escribir (0x00–0xFF).
 */
function HierarchicalMemoryWrite(virtualAddress, byteValue) {
  ValidateMemoryBounds(virtualAddress, true);
  const sheet = getSheet(UI_CONFIG.SHEETS.MAIN);
  const vAddr = (Number(virtualAddress) || 0) & 0x1FF;
  const val = (Number(byteValue) || 0) & 0xFF;

  try {
    // 1. Traducir con isWrite=true (marca Dirty Bit = 1 en la Tabla de Marcos MMU)
    const physAddr = MMU_Translate(vAddr, true);
    RawRAMWrite(physAddr, val, UI_CONFIG.COLORS.WRITE_PULSE);

    // 2. Actualizar coherencia en L1D y L2 si la línea ya está en caché
    if (sheet && !(vAddr >= UI_CONFIG.RAM.KBD_BASE_ADDR && vAddr <= 0xFF)) {
      const tag = Math.floor(vAddr / 8);
      const offset = vAddr % 8;

      const l1dRange = sheet.getRange(UI_CONFIG.CACHE.L1D_RANGE);
      const l1dRow = l1dRange.getValues()[0];
      if (parseInt(l1dRow[0], 10) === 1 && parseHex(l1dRow[1]) === tag) {
        l1dRow[2] = 1; // Dirty en L1D
        l1dRow[3 + offset] = toHex2(val);
        l1dRow[11] = "WRITE";
        l1dRange.setNumberFormat("@");
        l1dRange.setValues([l1dRow]);
      }

      const l2Range = sheet.getRange(UI_CONFIG.CACHE.L2_RANGE);
      const l2Rows = l2Range.getValues();
      for (let r = 0; r < l2Rows.length; r++) {
        if (parseInt(l2Rows[r][1], 10) === 1 && parseHex(l2Rows[r][2]) === tag) {
          l2Rows[r][3] = 1; // Dirty en L2
          l2Rows[r][4 + offset] = toHex2(val);
          l2Range.setNumberFormat("@");
          l2Range.setValues(l2Rows);
          break;
        }
      }
    }
  } catch (err) {
    WriteLog("❌ Error HierarchicalMemoryWrite: " + err.message);
  }
}
