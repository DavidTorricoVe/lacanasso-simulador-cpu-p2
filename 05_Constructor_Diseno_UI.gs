/**
 * ============================================================================
 * ARCHIVO 05: 05_Constructor_Diseno_UI.gs
 * PROPÓSITO: Construir las 4 pestañas incluyendo el nuevo IDE de Ensamblador en "Editor"
 * ============================================================================
 */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("⚡ SIMULADOR LACANASSO")
    .addItem("🛠️ 1. Construir / Formatear las 4 Pestañas (Desde Cero)", "ConstruirInterfazCompleta")
    .addSeparator()
    .addItem("📥 Cargar Programa 1 en IDE (Aritmético + Bucles 4 Regs)", "CargarCatalogoProg1")
    .addItem("⌨️ Cargar Programa 2 en IDE (Eco Interactivo Teclado ➔ LCD)", "CargarCatalogoProg2")
    .addItem("🔥 Cargar Programa 3 en IDE (Estrés Caché + Page Faults)", "CargarCatalogoProg3")
    .addSeparator()
    .addItem("⚙️ Ensamblar Código del IDE (A:D ➔ G:J) y Cargar a RAM", "BtnAssembleAndLoad")
    .addItem("✅ Solo Ensamblar y Validar Sintaxis en el IDE", "BtnEnsamblarIDE")
    .addItem("🚀 LOAD (Cargar Tabla Hexadecimal G:J al Simulador)", "BtnLoad")
    .addSeparator()
    .addItem("👣 STEP (Ejecutar 1 Instrucción con Ruta Animada)", "BtnStep")
    .addItem("▶️ RUN (Ejecución Continua en Modo Turbo)", "BtnRun")
    .addItem("⏸️ PAUSE (Pausar Ejecución)", "BtnPause")
    .addItem("🔄 RESET (Reiniciar Todo el Hardware)", "BtnReset")
    .addSeparator()
    .addItem("⌨️ Encolar Texto de Entrada en el Teclado", "BtnEnqueueKey")
    .addToUi();
}

function PrepararLienzoHoja(sheet, minRows, minCols, hideGrid) {
  if (sheet.getMaxColumns() < minCols) {
    sheet.insertColumnsAfter(sheet.getMaxColumns(), minCols - sheet.getMaxColumns());
  }
  if (sheet.getMaxRows() < minRows) {
    sheet.insertRowsAfter(sheet.getMaxRows(), minRows - sheet.getMaxRows());
  }
  const fullRange = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  fullRange.breakApart();
  sheet.clear();
  sheet.setHiddenGridlines(Boolean(hideGrid));
}

function StyleCard(range, borderColor) {
  range.setBorder(
    true, true, true, true, true, true,
    "#CBD5E1", SpreadsheetApp.BorderStyle.SOLID
  );
  range.setBorder(
    true, true, true, true, null, null,
    borderColor || "#0F172A", SpreadsheetApp.BorderStyle.SOLID_MEDIUM
  );
}

function ConstruirInterfazCompleta() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let mainSheet = ss.getSheetByName(UI_CONFIG.SHEETS.MAIN);
  if (!mainSheet) mainSheet = ss.insertSheet(UI_CONFIG.SHEETS.MAIN, 0);

  let virtualSheet = ss.getSheetByName(UI_CONFIG.SHEETS.VIRTUAL);
  if (!virtualSheet) virtualSheet = ss.insertSheet(UI_CONFIG.SHEETS.VIRTUAL, 1);

  let isaSheet = ss.getSheetByName(UI_CONFIG.SHEETS.ISA);
  if (!isaSheet) isaSheet = ss.insertSheet(UI_CONFIG.SHEETS.ISA, 2);

  let editorSheet = ss.getSheetByName(UI_CONFIG.SHEETS.EDITOR);
  if (!editorSheet) editorSheet = ss.insertSheet(UI_CONFIG.SHEETS.EDITOR, 3);

  ConstruirHojaISA(isaSheet);
  ConstruirHojaEditor(editorSheet);
  ConstruirHojaMemoriaVirtual(virtualSheet);
  ConstruirHojaPrincipal(mainSheet);

  CargarCatalogoProg1();
  BtnLoad();

  ss.setActiveSheet(mainSheet);
  SpreadsheetApp.getActiveSpreadsheet().toast(
    "¡Consola Principal, Memoria Virtual, Tabla ISA e IDE Ensamblador listos al 100%!",
    "⚡ Simulador Lacanasso Listo", 6
  );
}

function ConstruirHojaISA(sheet) {
  PrepararLienzoHoja(sheet, 50, 12, false);

  const headers = [[
    "Opcode (Hex)", "Mnemónico", "Tipo_Ciclo", "Operacion_ALU",
    "Reg_Destino", "Reg_Origen", "Tiene_Operando", "Condicion_Salto", "Señales Micro-Palabra", "Descripción Técnica"
  ]];

  const isaRows = [
    ["00", "NOP",            "NOP",       "NONE", "NONE", "NONE", "FALSE", "NONE",   "Ninguna",             "No operación"],
    // Movimientos Inmediatos (AX, BX, CX, DX)
    ["10", "MOV AX, imm",    "MOV_IMM",   "NONE", "AX",   "IMM",  "TRUE",  "NONE",   "En_MDR, Ld_AX",       "Carga byte inmediato en AX"],
    ["11", "MOV BX, imm",    "MOV_IMM",   "NONE", "BX",   "IMM",  "TRUE",  "NONE",   "En_MDR, Ld_BX",       "Carga byte inmediato en BX"],
    ["12", "MOV CX, imm",    "MOV_IMM",   "NONE", "CX",   "IMM",  "TRUE",  "NONE",   "En_MDR, Ld_CX",       "Carga byte inmediato en CX (Contador)"],
    ["13", "MOV DX, imm",    "MOV_IMM",   "NONE", "DX",   "IMM",  "TRUE",  "NONE",   "En_MDR, Ld_DX",       "Carga byte inmediato en DX (Datos/IO)"],
    // Movimientos entre los 4 Registros
    ["14", "MOV AX, BX",     "MOV_REG",   "NONE", "AX",   "BX",   "FALSE", "NONE",   "En_BX, Ld_AX",        "Copia BX en AX por Bus Interno"],
    ["15", "MOV AX, DX",     "MOV_REG",   "NONE", "AX",   "DX",   "FALSE", "NONE",   "En_DX, Ld_AX",        "Copia DX en AX por Bus Interno"],
    ["16", "MOV BX, AX",     "MOV_REG",   "NONE", "BX",   "AX",   "FALSE", "NONE",   "En_AX, Ld_BX",        "Copia AX en BX por Bus Interno"],
    ["17", "MOV DX, AX",     "MOV_REG",   "NONE", "DX",   "AX",   "FALSE", "NONE",   "En_AX, Ld_DX",        "Copia AX en DX por Bus Interno"],
    ["18", "MOV AX, CX",     "MOV_REG",   "NONE", "AX",   "CX",   "FALSE", "NONE",   "En_CX, Ld_AX",        "Copia CX en AX por Bus Interno"],
    ["19", "MOV CX, AX",     "MOV_REG",   "NONE", "CX",   "AX",   "FALSE", "NONE",   "En_AX, Ld_CX",        "Copia AX en CX por Bus Interno"],
    // Lectura y Escritura en Memoria y Páginas Virtuales (AX, BX, CX, DX)
    ["20", "LOAD AX, [mem]", "LOAD",      "NONE", "AX",   "MEM",  "TRUE",  "NONE",   "Ld_MAR, Mem_R, Ld_AX","Lee byte de memoria hacia AX vía Caché/MMU"],
    ["21", "LOAD BX, [mem]", "LOAD",      "NONE", "BX",   "MEM",  "TRUE",  "NONE",   "Ld_MAR, Mem_R, Ld_BX","Lee byte de memoria hacia BX vía Caché/MMU"],
    ["26", "LOAD CX, [mem]", "LOAD",      "NONE", "CX",   "MEM",  "TRUE",  "NONE",   "Ld_MAR, Mem_R, Ld_CX","Lee byte de memoria hacia CX vía Caché/MMU"],
    ["27", "LOAD DX, [mem]", "LOAD",      "NONE", "DX",   "MEM",  "TRUE",  "NONE",   "Ld_MAR, Mem_R, Ld_DX","Lee byte de memoria hacia DX vía Caché/MMU"],
    ["24", "STORE [mem], AX","STORE",     "NONE", "MEM",  "AX",   "TRUE",  "NONE",   "En_AX, Ld_MDR, Mem_W","Escribe AX en memoria (activa Dirty Bit)"],
    ["25", "STORE [mem], BX","STORE",     "NONE", "MEM",  "BX",   "TRUE",  "NONE",   "En_BX, Ld_MDR, Mem_W","Escribe BX en memoria (activa Dirty Bit)"],
    ["2A", "STORE [mem], CX","STORE",     "NONE", "MEM",  "CX",   "TRUE",  "NONE",   "En_CX, Ld_MDR, Mem_W","Escribe CX en memoria (activa Dirty Bit)"],
    ["2B", "STORE [mem], DX","STORE",     "NONE", "MEM",  "DX",   "TRUE",  "NONE",   "En_DX, Ld_MDR, Mem_W","Escribe DX en memoria (activa Dirty Bit)"],
    ["28", "VLOAD DX, [vpn]","VLOAD",     "NONE", "DX",   "MEM",  "TRUE",  "NONE",   "Ld_MAR, Mem_R, Ld_DX","Lee de Página Virtual Alta (00h-0Fh) hacia DX"],
    ["29", "VSTORE [vpn],AX","VSTORE",    "NONE", "MEM",  "AX",   "TRUE",  "NONE",   "En_AX, Ld_MDR, Mem_W","Escribe AX en Página Virtual Alta (fuerza Page Fault)"],
    // Operaciones Aritméticas y Lógicas en la ALU (100% conducidas por tabla)
    ["22", "SUB AX, imm",    "ALU_IMM",   "SUB",  "AX",   "IMM",  "TRUE",  "NONE",   "En_ALU, Ld_AX",       "Resta un valor inmediato a AX (AX = AX - imm)"],
    ["23", "DEC CX",         "ALU_UNARY", "DEC",  "CX",   "NONE", "FALSE", "NONE",   "En_ALU, Ld_CX",       "Decrementa contador CX en 1 (CX = CX - 1)"],
    ["30", "ADD AX, BX",     "ALU_REG",   "ADD",  "AX",   "BX",   "FALSE", "NONE",   "En_ALU, Ld_AX",       "Suma AX + BX y guarda en AX"],
    ["3A", "SUB AX, DX",     "ALU_REG",   "SUB",  "AX",   "DX",   "FALSE", "NONE",   "En_ALU, Ld_AX",       "Resta AX - DX y guarda en AX"],
    ["3B", "SUB AX, BX",     "ALU_REG",   "SUB",  "AX",   "BX",   "FALSE", "NONE",   "En_ALU, Ld_AX",       "Resta AX - BX y guarda en AX"],
    ["3C", "ADD AX, DX",     "ALU_REG",   "ADD",  "AX",   "DX",   "FALSE", "NONE",   "En_ALU, Ld_AX",       "Suma AX + DX y guarda en AX"],
    ["33", "ADD AX, imm",    "ALU_IMM",   "ADD",  "AX",   "IMM",  "TRUE",  "NONE",   "En_ALU, Ld_AX",       "Suma inmediato a AX"],
    ["34", "INC AX",         "ALU_UNARY", "INC",  "AX",   "NONE", "FALSE", "NONE",   "En_ALU, Ld_AX",       "Incrementa AX en 1"],
    ["35", "INC DX",         "ALU_UNARY", "INC",  "DX",   "NONE", "FALSE", "NONE",   "En_ALU, Ld_DX",       "Incrementa DX en 1"],
    ["3D", "INC BX",         "ALU_UNARY", "INC",  "BX",   "NONE", "FALSE", "NONE",   "En_ALU, Ld_BX",       "Incrementa BX en 1"],
    ["3E", "INC CX",         "ALU_UNARY", "INC",  "CX",   "NONE", "FALSE", "NONE",   "En_ALU, Ld_CX",       "Incrementa CX en 1"],
    ["36", "DEC AX",         "ALU_UNARY", "DEC",  "AX",   "NONE", "FALSE", "NONE",   "En_ALU, Ld_AX",       "Decrementa AX en 1"],
    ["3F", "DEC DX",         "ALU_UNARY", "DEC",  "DX",   "NONE", "FALSE", "NONE",   "En_ALU, Ld_DX",       "Decrementa DX en 1"],
    ["37", "CMP AX, imm",    "CMP_IMM",   "CMP",  "AX",   "IMM",  "TRUE",  "NONE",   "En_ALU",              "Compara AX con inmediato (actualiza banderas)"],
    ["38", "AND AX, BX",     "ALU_REG",   "AND",  "AX",   "BX",   "FALSE", "NONE",   "En_ALU, Ld_AX",       "AND lógico bit a bit entre AX y BX"],
    ["39", "XOR AX, BX",     "ALU_REG",   "XOR",  "AX",   "BX",   "FALSE", "NONE",   "En_ALU, Ld_AX",       "XOR lógico bit a bit entre AX y BX"],
    // Saltos Condicionales e Incondicionales
    ["40", "JMP addr",       "JMP",       "NONE", "PC",   "IMM",  "TRUE",  "ALWAYS", "En_ALU, Ld_PC",       "Salto incondicional a dirección o etiqueta"],
    ["31", "JZ addr",        "JCC",       "NONE", "PC",   "IMM",  "TRUE",  "ZF=1",   "En_ALU",              "Salta si bandera Zero es 1 (ZF == 1)"],
    ["32", "JNZ addr",       "JCC",       "NONE", "PC",   "IMM",  "TRUE",  "ZF=0",   "En_ALU",              "Salta si bandera Zero es 0 (ZF == 0)"],
    ["43", "JC addr",        "JCC",       "NONE", "PC",   "IMM",  "TRUE",  "CF=1",   "En_ALU",              "Salta si hay acarreo (CF == 1)"],
    // Periféricos E/S (Teclado FIFO y Pantalla LCD 8x1)
    ["50", "IN AX, [KBD]",   "IN_KBD",    "NONE", "AX",   "KBD",  "FALSE", "NONE",   "En_KBD, Ld_AX",       "Lee 1 byte de Cola Teclado hacia AX (En_KBD=1)"],
    ["51", "IN DX, [KBD]",   "IN_KBD",    "NONE", "DX",   "KBD",  "FALSE", "NONE",   "En_KBD, Ld_DX",       "Lee 1 byte de Cola Teclado hacia DX (En_KBD=1)"],
    ["52", "OUT [LCD], AX",  "OUT_LCD",   "NONE", "LCD",  "AX",   "FALSE", "NONE",   "En_AX, Ld_LCD",       "Envía byte de AX a Pantalla LCD 8x1 (Ld_LCD=1)"],
    ["53", "OUT [LCD], DX",  "OUT_LCD",   "NONE", "LCD",  "DX",   "FALSE", "NONE",   "En_DX, Ld_LCD",       "Envía byte de DX a Pantalla LCD 8x1 (Ld_LCD=1)"],
    ["FF", "HLT",            "HLT",       "NONE", "NONE", "NONE", "FALSE", "NONE",   "Halt Clock",          "Detiene el ciclo de reloj del procesador"]
  ];

  sheet.getRange(1, 1, 1, 10).setValues(headers)
    .setBackground(UI_CONFIG.COLORS.HEADER_DARK)
    .setFontColor(UI_CONFIG.COLORS.HEADER_TEXT)
    .setFontWeight("bold")
    .setHorizontalAlignment("center");

  const bodyRange = sheet.getRange(2, 1, isaRows.length, 10);
  bodyRange.setNumberFormat('@');
  bodyRange.setValues(isaRows);
  StyleCard(bodyRange, "#0F172A");
  sheet.setFrozenRows(1);
  for (let c = 1; c <= 10; c++) sheet.autoResizeColumn(c);
}

// --- NUEVO DISEÑO DUAL DE LA PESTAÑA "Editor" (IDE ENSAMBLADOR + TABLA HEX) ---
function ConstruirHojaEditor(sheet) {
  PrepararLienzoHoja(sheet, 42, 14, true);
  sheet.getRange(1, 1, 42, 14).setBackground(UI_CONFIG.COLORS.CANVAS_BG).setFontFamily("Arial").setVerticalAlignment("middle");

  sheet.setColumnWidth(1, 52);  // Col A: Línea
  sheet.setColumnWidth(2, 95);  // Col B: Etiqueta (Label)
  sheet.setColumnWidth(3, 145); // Col C: Instrucción / Mnemónico ISA
  sheet.setColumnWidth(4, 110); // Col D: Operando / Etiqueta Destino
  sheet.setColumnWidth(5, 240); // Col E: Diagnóstico Ensamblador y Bytes
  sheet.setColumnWidth(6, 20);  // Col F: Separador
  sheet.setColumnWidth(7, 85);  // Col G: Dir. Virtual (Hex)
  sheet.setColumnWidth(8, 75);  // Col H: Byte (Hex)
  sheet.setColumnWidth(9, 230); // Col I: Detalle de Traducción
  sheet.setColumnWidth(10, 190);// Col J: Validación Sintaxis ISA
  sheet.setColumnWidth(11, 20); // Col K: Separador
  sheet.setColumnWidth(12, 195);// Col L: Etiqueta Parámetro
  sheet.setColumnWidth(13, 230);// Col M: Valor Parámetro

  // Banner Superior del IDE
  setMergedBox(
    sheet, "A1:M1",
    "💻 IDE DE DESARROLLO ENSAMBLADOR, VERIFICADOR DE SINTAXIS, ENSAMBLADOR DE 2 PASADAS Y CATÁLOGO DE PROGRAMAS",
    UI_CONFIG.COLORS.HEADER_DARK, "#FFFFFF"
  );
  sheet.getRange("A1:M1").setFontWeight("bold").setFontSize(10).setHorizontalAlignment("center");
  sheet.setRowHeight(1, 28);

  // Panel Izquierdo (A2:E38): IDE de Código Ensamblador en Texto
  setMergedBox(sheet, "A2:E2", "📝 1. EDITOR IDE DE CÓDIGO ENSAMBLADOR (ESCRIBE AQUÍ TUS INSTRUCCIONES Y ETIQUETAS)", "#0D9487", "#FFFFFF");
  sheet.getRange("A2:E2").setFontWeight("bold").setFontSize(9).setHorizontalAlignment("center");

  sheet.getRange("A3:E3").setValues([[
    "Línea", "Etiqueta (Label)", "Instrucción / Mnemónico ISA", "Operando / Etiqueta", "Diagnóstico de Sintaxis y Código Máquina"
  ]]).setBackground("#1E293B").setFontColor("#FFFFFF").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");

  sheet.getRange(UI_CONFIG.EDITOR.IDE_RANGE).setBackground("#FFFFFF").setFontFamily("Courier New").setFontSize(9);
  sheet.getRange("B4:D38").setFontWeight("bold").setHorizontalAlignment("center");
  StyleCard(sheet.getRange("A2:E38"), "#0D9487");

  // Panel Central (G2:J38): Tabla de Código Máquina Hexadecimal Generado
  setMergedBox(sheet, "G2:J2", "🔢 2. CÓDIGO MÁQUINA HEXADECIMAL GENERADO (O EDICIÓN HEX MANUAL)", "#1D4ED8", "#FFFFFF");
  sheet.getRange("G2:J2").setFontWeight("bold").setFontSize(9).setHorizontalAlignment("center");

  sheet.getRange("G3:J3").setValues([[
    "Dir. Virtual", "Byte (Hex)", "Traducción / Comentario", "Verificador ISA"
  ]]).setBackground("#1E293B").setFontColor("#FFFFFF").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");

  sheet.getRange(UI_CONFIG.EDITOR.HEX_RANGE).setBackground("#FFFFFF").setFontFamily("Courier New").setFontSize(8);
  sheet.getRange("G4:H38").setFontWeight("bold").setHorizontalAlignment("center");
  StyleCard(sheet.getRange("G2:J38"), "#1D4ED8");

  // Panel Derecho (L2:M18): Parámetros Dinámicos y Guía del IDE
  setMergedBox(sheet, "L2:L2", "📂 Programa Activo:", "#0F172A", "#FFFFFF");
  sheet.getRange("L2").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange("M2").setValue("Programa 1").setBackground("#DBEAFE").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center").setWrap(true);

  const params = [
    ["Dirección Inicial PC (Hex):", "00"],
    ["Política Reemplazo MMU:", "FIFO"],
    ["Texto Inicial Cola Teclado:", "LACANASO"],
    ["Delay Animación STEP (ms):", "40"]
  ];
  sheet.getRange("L3:M6").setNumberFormat('@').setValues(params);
  sheet.getRange("L3:L6").setBackground("#E2E8F0").setFontWeight("bold").setFontSize(8);
  sheet.getRange("M3:M6").setBackground("#FEF08A").setFontWeight("bold").setFontSize(9).setHorizontalAlignment("center");
  StyleCard(sheet.getRange("L2:M6"), "#0F172A");

  setMergedBox(sheet, "L8:M8", "🚀 FLUJO DE TRABAJO EN EL IDE ENSAMBLADOR", "#0F172A", "#FFFFFF");
  sheet.getRange("L8:M8").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");

  const guiaIDE = [
    ["Paso 1 (Escribir):", "Escribe tus mnemónicos en Col C (ej. MOV AX, imm o ADD AX, BX) y operandos o etiquetas en Col D."],
    ["Paso 2 (Etiquetas):", "Pon etiquetas como BUCLE en Col B y úsalas como destino en Col D (el IDE calcula el salto solo)."],
    ["Paso 3 (Ensamblar):", "En el menú '⚡ SIMULADOR LACANASSO' haz clic en '⚙️ Ensamblar Código del IDE y Cargar a RAM'."],
    ["Directiva DB (Swap):", "Usa 'DB' en Col C y '142:99' en Col D para precargar el byte 99h en la dirección virtual 142h."]
  ];
  sheet.getRange("L9:M12").setValues(guiaIDE).setFontSize(8).setWrap(true);
  sheet.getRange("L9:L12").setBackground("#E2E8F0").setFontWeight("bold");
  sheet.getRange("M9:M12").setBackground("#FFFFFF");
  StyleCard(sheet.getRange("L8:M12"), "#0F172A");
}

function ConstruirHojaMemoriaVirtual(sheet) {
  PrepararLienzoHoja(sheet, 42, 26, true);
  sheet.getRange(1, 1, 42, 26).setBackground(UI_CONFIG.COLORS.CANVAS_BG).setFontFamily("Arial");

  sheet.setColumnWidth(1, 105);
  sheet.setColumnWidth(2, 85);
  for (let c = 3; c <= 18; c++) sheet.setColumnWidth(c, 38);
  sheet.setColumnWidth(19, 20);
  sheet.setColumnWidth(20, 60);
  sheet.setColumnWidth(21, 130);
  sheet.setColumnWidth(22, 85);
  sheet.setColumnWidth(23, 85);
  sheet.setColumnWidth(24, 85);
  sheet.setColumnWidth(25, 250);

  setMergedBox(
    sheet, "A1:Y2",
    "💿 ESPACIO DE MEMORIA VIRTUAL PAGINADA (512 BYTES = 16 PÁGINAS DE 32B) Y BITÁCORA DE SWAP / PAGE FAULTS",
    UI_CONFIG.COLORS.HEADER_DARK, "#FFFFFF"
  );
  sheet.getRange("A1:Y2").setFontWeight("bold").setFontSize(11).setHorizontalAlignment("center").setVerticalAlignment("middle");

  setMergedBox(
    sheet, "A4:R4",
    "🗺️ MATRIZ DE LAS 16 PÁGINAS VIRTUALES (VPN 00h A VPN 0Fh - 32 BYTES POR PÁGINA)",
    "#0D9487", "#FFFFFF"
  );
  sheet.getRange("A4:R4").setFontWeight("bold").setHorizontalAlignment("center");

  setMergedBox(sheet, "A5:B5", "PÁGINA / V-ADDR", "#1E293B", "#FFFFFF");
  sheet.getRange("A5:B5").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");

  const colHeaders = [[]];
  for (let i = 0; i < 16; i++) colHeaders[0].push(i.toString(16).toUpperCase() + "h");
  sheet.getRange("C5:R5").setValues(colHeaders)
    .setBackground("#1E293B").setFontColor("#FFFFFF").setFontWeight("bold").setHorizontalAlignment("center");

  for (let vpn = 0; vpn < 16; vpn++) {
    const rStart = UI_CONFIG.VIRTUAL_SWAP.ROW_OFFSET + (vpn * 2);
    const label = vpn === 7 ? `PÁGINA 07h\n(E/S F0-FFh)` : `PÁGINA ${toHex2(vpn)}h\n(32 Bytes)`;
    const lblRange = sheet.getRange(rStart, 1, 2, 1);
    lblRange.merge().getCell(1, 1).setValue(label);
    lblRange.setBackground(vpn < 7 ? "#DBEAFE" : (vpn === 7 ? "#CCFBF1" : "#FEF3C7"))
      .setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center").setVerticalAlignment("middle");

    sheet.getRange(rStart, 2).setValue(toHex3(vpn * 32) + "h").setBackground("#E2E8F0").setFontSize(8).setFontWeight("bold").setHorizontalAlignment("center");
    sheet.getRange(rStart + 1, 2).setValue(toHex3(vpn * 32 + 16) + "h").setBackground("#E2E8F0").setFontSize(8).setFontWeight("bold").setHorizontalAlignment("center");

    StyleCard(sheet.getRange(rStart, 1, 2, 18), "#0F172A");
  }
  sheet.getRange("C6:R37").setHorizontalAlignment("center").setFontFamily("Courier New").setFontWeight("bold").setFontSize(9);

  setMergedBox(sheet, "T4:Y4", "🚨 BITÁCORA DE FALLOS DE PÁGINA Y TRANSFERENCIAS SWAP (DISCO ➔ RAM)", "#991B1B", "#FFFFFF");
  sheet.getRange("T4:Y4").setFontWeight("bold").setHorizontalAlignment("center");

  sheet.getRange("T5:Y5").setValues([["Paso", "Evento MMU/Swap", "Página (VPN)", "Marco RAM", "Estado Dirty", "Detalle de Operación"]])
    .setBackground("#CBD5E1").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");

  sheet.getRange(UI_CONFIG.VIRTUAL_SWAP.SWAP_LOG_RANGE)
    .setBackground("#FFFFFF").setFontFamily("Courier New").setFontSize(8).setHorizontalAlignment("center");
  StyleCard(sheet.getRange("T4:Y37"), "#991B1B");
}

function ConstruirHojaPrincipal(sheet) {
  PrepararLienzoHoja(sheet, 45, 30, true);
  const fullCanvas = sheet.getRange(1, 1, 44, 30);
  fullCanvas.setBackground(UI_CONFIG.COLORS.CANVAS_BG).setFontFamily("Arial").setVerticalAlignment("middle");

  sheet.setColumnWidth(1, 88);  // Col A: Marcos Físicos (0..7) y ID Señal (S01..S18)
  sheet.setColumnWidth(2, 76);  // Col B: Offset RAM (00h..F0h) y Nombre Señal
  for (let c = 3; c <= 18; c++) sheet.setColumnWidth(c, 40); // Cols C..R: 16 columnas RAM
  sheet.setColumnWidth(19, 16); // Col S: Separador
  for (let c = 20; c <= 26; c++) sheet.setColumnWidth(c, 74); // Cols T..Z: 74px uniformes (nada se corta)
  sheet.setColumnWidth(27, 108);// Col AA: 108px para que Banderas ALU y Residencia MMU entren completos
  sheet.setColumnWidth(28, 16); // Col AB: Separador
  sheet.setColumnWidth(29, 370);// Col AC: Historial Cronológico de Micro-operaciones

  sheet.setRowHeight(1, 22);
  sheet.setRowHeight(2, 26);
  sheet.setRowHeight(3, 10);
  sheet.setRowHeight(4, 28);
  sheet.setRowHeight(23, 18);

  // 1. CABECERA SUPERIOR Y MONITORES EN VIVO (Filas 1-2)
  setMergedBox(sheet, "A1:I2", "⚡ LACANASSO — SIMULADOR AVANZADO CPU Y MEMORIA (8 BITS)", UI_CONFIG.COLORS.HEADER_DARK, "#FFFFFF");
  sheet.getRange("A1:I2").setFontWeight("bold").setFontSize(10).setHorizontalAlignment("center").setWrap(true);
  StyleCard(sheet.getRange("A1:I2"), "#0F172A");

  setMergedBox(sheet, "K1:R1", "🛣️ RUTA DE DATOS EN VIVO (EMISOR ➔ BUS ACTIVO ➔ RECEPTOR)", "#1E293B", "#FFFFFF");
  sheet.getRange("K1:R1").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  setMergedBox(sheet, UI_CONFIG.LIVE_PATH_MONITOR, "⚡ Esperando inicio de ciclo...", "#FEF08A", "#0F172A");
  sheet.getRange(UI_CONFIG.LIVE_PATH_MONITOR).setFontWeight("bold").setFontSize(9).setHorizontalAlignment("center");
  StyleCard(sheet.getRange("K1:R2"), "#1E293B");

  setMergedBox(sheet, "T1:AA1", "📡 ESTADO GLOBAL DEL PROCESADOR E INTERRUPCIONES", "#1E293B", "#FFFFFF");
  sheet.getRange("T1:AA1").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  setMergedBox(sheet, UI_CONFIG.BANNER_STATUS, "🟢 SISTEMA LISTO", UI_CONFIG.COLORS.MMU_OK, "#0F172A");
  sheet.getRange(UI_CONFIG.BANNER_STATUS).setFontWeight("bold").setFontSize(9).setHorizontalAlignment("center");
  StyleCard(sheet.getRange("T1:AA2"), "#1E293B");

  // 2. LOS 4 BUSES DEL SISTEMA INTERACTIVOS (Fila 4)
  Object.keys(UI_CONFIG.BUSES).forEach(key => {
    const b = UI_CONFIG.BUSES[key];
    setMergedBox(sheet, b.range, b.label, b.baseColor, "#FFFFFF");
    const br = sheet.getRange(b.range);
    br.setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
    StyleCard(br, "#0F172A");
  });

  ResetBusesToHighZ();
  // 3. MEMORIA RAM FÍSICA: 256 BYTES EN 8 MARCOS DE 32 BYTES (Filas 5 a 22, Cols A a R)
  setMergedBox(sheet, "A5:B5", "MARCO / DIR", UI_CONFIG.COLORS.HEADER_DARK, "#FFFFFF");
  sheet.getRange("A5:B5").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");

  const colHeaders = [[]];
  for (let i = 0; i < 16; i++) colHeaders[0].push(i.toString(16).toUpperCase() + "h");
  sheet.getRange("C5:R5").setValues(colHeaders)
    .setBackground(UI_CONFIG.COLORS.HEADER_DARK).setFontColor("#FFFFFF").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");

  for (let frame = 0; frame < 8; frame++) {
    const rStart = UI_CONFIG.RAM.ROW_OFFSET + (frame * 2);
    const frameLabel = frame === 7 ? "MARCO 7\n(E/S + VRAM)" : `MARCO ${frame}\n(32 Bytes)`;
    const fLblRange = sheet.getRange(rStart, 1, 2, 1);
    fLblRange.merge().getCell(1, 1).setValue(frameLabel);
    fLblRange.setBackground(frame < 4 ? "#DBEAFE" : (frame < 7 ? "#DCFCE7" : "#CCFBF1"))
      .setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");

    sheet.getRange(rStart, 2).setValue(toHex2(frame * 32) + "h").setBackground("#E2E8F0").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
    sheet.getRange(rStart + 1, 2).setValue(toHex2(frame * 32 + 16) + "h").setBackground("#E2E8F0").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");

    StyleCard(sheet.getRange(rStart, 1, 2, 18), "#0F172A");
  }
  sheet.getRange("C6:R21").setHorizontalAlignment("center").setFontFamily("Courier New").setFontWeight("bold").setFontSize(9);

  setMergedBox(sheet, "C22:J22", "⬆️ BUFFER ENTRADA TECLADO EN RAM [F0h - F7h] (8B FIFO)", "#A5F3FC", "#0F172A");
  sheet.getRange("C22:J22").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  setMergedBox(sheet, "K22:R22", "⬆️ BUFFER SALIDA VRAM LCD EN RAM [F8h - FFh] (8B Video)", "#BBF7D0", "#0F172A");
  sheet.getRange("K22:R22").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  StyleCard(sheet.getRange("C22:R22"), "#0F172A");

  // 4. BANCO DE REGISTROS DEL CPU Y BANDERAS (Cols T y U, Filas 5 a 18)
  setMergedBox(sheet, "T5:U5", "🧠 REGISTROS CPU", UI_CONFIG.COLORS.HEADER_DARK, "#FFFFFF");
  sheet.getRange("T5:U5").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");

  const regLabels = UI_CONFIG.CPU_PANEL.REG_ORDER.map(r => [r, "00"]);
  sheet.getRange("T6:U13").setNumberFormat('@').setValues(regLabels);
  sheet.getRange("T6:T13").setBackground("#CBD5E1").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange("U6:U13").setBackground("#FFFFFF").setFontFamily("Courier New").setFontWeight("bold").setFontSize(10).setHorizontalAlignment("center");
  StyleCard(sheet.getRange("T5:U13"), "#0F172A");

  setMergedBox(sheet, "T14:U14", "🚩 BANDERAS ALU", UI_CONFIG.COLORS.HEADER_DARK, "#FFFFFF");
  sheet.getRange("T14:U14").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  const flagLabels = UI_CONFIG.CPU_PANEL.FLAG_ORDER.map(f => [f, 0]);
  sheet.getRange("T15:U17").setValues(flagLabels);
  sheet.getRange("T15:T17").setBackground("#CBD5E1").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange("U15:U17").setBackground("#FFFFFF").setFontFamily("Courier New").setFontWeight("bold").setFontSize(10).setHorizontalAlignment("center");

  sheet.getRange("T18").setValue("Delay (ms)").setBackground("#E2E8F0").setFontSize(8).setFontWeight("bold").setHorizontalAlignment("center");
  sheet.getRange("U18").setValue(40).setBackground("#FEF08A").setFontWeight("bold").setFontSize(9).setHorizontalAlignment("center");
  StyleCard(sheet.getRange("T14:U18"), "#0F172A");

  // 5. MONITORES EN VIVO DE ALU (W5:AA8), MMU (W10:AA13) Y CONTROLES (W15:AA18)
  setMergedBox(sheet, "W5:AA5", "⚙️ MONITOR DE EJECUCIÓN ALU DE 8 BITS EN VIVO", "#1D4ED8", "#FFFFFF");
  sheet.getRange("W5:AA5").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange("W6:AA6").setValues([["Entrada A", "Operación ISA", "Entrada B", "Resultado", "Banderas ALU"]])
    .setBackground("#BFDBFE").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange(UI_CONFIG.ALU_MONITOR.VALUES_RANGE)
    .setBackground("#FFFFFF").setFontFamily("Courier New").setFontSize(8).setFontWeight("bold").setHorizontalAlignment("center");
  setMergedBox(sheet, UI_CONFIG.ALU_MONITOR.BINARY_RANGE, "🔢 Binario 8-Bit: 00000000b", "#EFF6FF", "#0F172A");
  sheet.getRange(UI_CONFIG.ALU_MONITOR.BINARY_RANGE).setFontFamily("Courier New").setFontSize(8).setFontWeight("bold").setHorizontalAlignment("center");
  StyleCard(sheet.getRange("W5:AA8"), "#1D4ED8");

  setMergedBox(sheet, "W10:AA10", "🧭 TRADUCTOR MMU EN VIVO (DIRECCIÓN VIRTUAL 9B ➔ FÍSICA 8B)", "#0F766E", "#FFFFFF");
  sheet.getRange("W10:AA10").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange("W11:AA11").setValues([["Dir. Virtual", "Página (VPN)", "Offset", "Marco (PFN)", "Dir. Física"]])
    .setBackground("#99F6E4").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange(UI_CONFIG.MMU_MONITOR.VALUES_RANGE)
    .setBackground("#FFFFFF").setFontFamily("Courier New").setFontSize(8).setFontWeight("bold").setHorizontalAlignment("center");
  setMergedBox(sheet, UI_CONFIG.MMU_MONITOR.STATUS_RANGE, "🧭 Esperando traducción de dirección...", "#F0FDFA", "#0F172A");
  sheet.getRange(UI_CONFIG.MMU_MONITOR.STATUS_RANGE).setFontSize(8).setFontWeight("bold").setHorizontalAlignment("center");
  StyleCard(sheet.getRange("W10:AA13"), "#0F766E");

  setMergedBox(sheet, "W15:AA15", "🎛️ CONTROLES DEL SIMULADOR (MENÚ '⚡ SIMULADOR LACANASSO')", "#334155", "#FFFFFF");
  sheet.getRange("W15:AA15").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange("W16:AA16").setValues([["🔄 BtnReset", "🚀 BtnLoad", "👣 BtnStep", "▶️ BtnRun", "⏸️ BtnPause"]])
    .setBackground("#E2E8F0").setFontFamily("Courier New").setFontSize(8).setFontWeight("bold").setHorizontalAlignment("center");
  setMergedBox(sheet, "W17:AA18", "💡 Usa el menú superior '⚡ SIMULADOR LACANASSO' para ensamblar desde el IDE y ejecutar con STEP o RUN Turbo.", "#FFFFFF", "#334155");
  sheet.getRange("W17:AA18").setFontSize(8).setHorizontalAlignment("center").setWrap(true);
  StyleCard(sheet.getRange("W15:AA18"), "#334155");

  // 6. PERIFÉRICOS INTERACTIVOS: TECLADO FIFO 8B Y PANTALLA LCD 8x1 (Cols T a AA, Filas 19 a 23)
  setMergedBox(sheet, "T19:U19", "⌨️ Texto Teclado:", UI_CONFIG.COLORS.HEADER_DARK, "#FFFFFF");
  sheet.getRange("T19:U19").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  setMergedBox(sheet, "V19:W19", "LACANASO", "#FEF08A", "#0F172A");
  sheet.getRange("V19:W19").setFontWeight("bold").setFontSize(9).setHorizontalAlignment("center");
  setMergedBox(sheet, "X19:AA19", "Cola FIFO RAM [F0h-F7h]", "#CFFAFE", "#0F172A");
  sheet.getRange("X19:AA19").setFontSize(8).setFontWeight("bold").setHorizontalAlignment("center");

  sheet.getRange(UI_CONFIG.PERIPHERALS.KBD_QUEUE_RANGE)
    .setBackground("#ECFEFF").setFontFamily("Courier New").setFontSize(8).setFontWeight("bold").setHorizontalAlignment("center");
  StyleCard(sheet.getRange("T19:AA20"), "#0F172A");

  setMergedBox(sheet, "T21:AA21", "📟 PANTALLA LCD ALFANUMÉRICA 8x1 (Mapeada en VRAM [F8h-FFh] | Señal Ld_LCD)", "#14532D", "#FFFFFF");
  sheet.getRange("T21:AA21").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");

  sheet.setRowHeight(22, 36);
  sheet.getRange(UI_CONFIG.PERIPHERALS.LCD_DISPLAY_RANGE)
    .setBackground(UI_CONFIG.COLORS.LCD_BG).setFontColor(UI_CONFIG.COLORS.LCD_FG)
    .setFontFamily("Courier New").setFontSize(16).setFontWeight("bold").setHorizontalAlignment("center");

  sheet.getRange(UI_CONFIG.PERIPHERALS.LCD_HEX_RANGE)
    .setBackground("#1E293B").setFontColor("#6EE7B7").setFontFamily("Courier New").setFontSize(7).setHorizontalAlignment("center");
  StyleCard(sheet.getRange("T21:AA23"), "#14532D");

  // 7. PANEL DE MICRO-PALABRA Y 18 BUFFERS TRI-ESTADO (Cols A a D, Filas 24 a 42)
  setMergedBox(sheet, "A24:D24", "🎛️ MICRO-PALABRA (18 SEÑALES TRI-ESTADO)", UI_CONFIG.COLORS.HEADER_DARK, "#FFFFFF");
  sheet.getRange("A24:D24").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");

  const sigRows = UI_CONFIG.CONTROL_WORD.SIGNALS.map((s, idx) => [
    `S${(idx + 1).toString().padStart(2, '0')}`, s.name, "Hi-Z", s.role
  ]);
  sheet.getRange(25, 1, 18, 4).setValues(sigRows);
  sheet.getRange(25, 1, 18, 1).setBackground("#CBD5E1").setFontSize(8).setFontWeight("bold").setHorizontalAlignment("center");
  sheet.getRange(25, 2, 18, 1).setBackground("#FFFFFF").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange(25, 3, 18, 1).setBackground(UI_CONFIG.COLORS.SIGNAL_HIZ).setFontFamily("Courier New").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange(25, 4, 18, 1).setBackground("#F8FAFC").setFontSize(7).setHorizontalAlignment("center");
  StyleCard(sheet.getRange("A24:D42"), "#0F172A");

  // 8. JERARQUÍA DE CACHÉ MULTINIVEL (L1I, L1D, L2), MÉTRICAS Y REGISTRO E/S (Cols E a P, Filas 24 a 42)
  const cacheHeaderCols = [["Valid", "Tag", "Dirty", "+0", "+1", "+2", "+3", "+4", "+5", "+6", "+7", "Estado"]];
  setMergedBox(sheet, "E24:P24", "⚡ CACHÉ L1I — INSTRUCCIONES (Harvard - 1 Línea de 8 Bytes)", "#065F46", "#FFFFFF");
  sheet.getRange("E24:P24").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange("E25:P25").setValues(cacheHeaderCols).setBackground("#A7F3D0").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange(UI_CONFIG.CACHE.L1I_RANGE).setBackground("#FFFFFF").setHorizontalAlignment("center").setFontFamily("Courier New").setFontSize(8).setFontWeight("bold");
  StyleCard(sheet.getRange("E24:P26"), "#065F46");

  setMergedBox(sheet, "E27:P27", "⚡ CACHÉ L1D — DATOS (Harvard - 1 Línea de 8 Bytes)", "#155E75", "#FFFFFF");
  sheet.getRange("E27:P27").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange("E28:P28").setValues(cacheHeaderCols).setBackground("#A5F3FC").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange(UI_CONFIG.CACHE.L1D_RANGE).setBackground("#FFFFFF").setHorizontalAlignment("center").setFontFamily("Courier New").setFontSize(8).setFontWeight("bold");
  StyleCard(sheet.getRange("E27:P29"), "#155E75");

  const l2HeaderCols = [["Línea", "Valid", "Tag", "Dirty", "+0", "+1", "+2", "+3", "+4", "+5", "+6", "+7"]];
  setMergedBox(sheet, "E30:P30", "🗄️ CACHÉ L2 — UNIFICADA (32 Bytes = 4 Líneas de 8 Bytes)", "#1E3A8A", "#FFFFFF");
  sheet.getRange("E30:P30").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange("E31:P31").setValues(l2HeaderCols).setBackground("#BFDBFE").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange(UI_CONFIG.CACHE.L2_RANGE).setBackground("#FFFFFF").setHorizontalAlignment("center").setFontFamily("Courier New").setFontSize(8).setFontWeight("bold");
  StyleCard(sheet.getRange("E30:P35"), "#1E3A8A");

  setMergedBox(sheet, "E37:I37", "📊 MÉTRICAS CACHÉ (HIT/MISS)", UI_CONFIG.COLORS.HEADER_DARK, "#FFFFFF");
  sheet.getRange("E37:I37").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange("E38:I38").setValues([["Nivel", "Hits", "Misses", "Accesos", "Hit Rate"]])
    .setBackground("#CBD5E1").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange(UI_CONFIG.CACHE.METRICS_RANGE).setBackground("#FFFFFF").setHorizontalAlignment("center").setFontSize(8).setFontWeight("bold");
  StyleCard(sheet.getRange("E37:I41"), "#0F172A");

  setMergedBox(sheet, "K37:P37", "🔌 REGISTRO HISTÓRICO E/S (IN / OUT)", "#065F46", "#FFFFFF");
  sheet.getRange("K37:P37").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange("K38:P38").setValues([["Paso", "Operación", "Puerto", "Reg", "Byte", "ASCII"]])
    .setBackground("#A7F3D0").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange(UI_CONFIG.PERIPHERALS.IO_HISTORY_RANGE)
    .setBackground("#FFFFFF").setFontFamily("Courier New").setFontSize(8).setHorizontalAlignment("center");
  StyleCard(sheet.getRange("K37:P42"), "#065F46");

  // 9. TABLA DE MARCOS DE PÁGINA MMU (Cols T..AA, Filas 24 a 42)
  setMergedBox(sheet, "T24:AA24", "🗺️ TABLA DE MARCOS DE PÁGINA (MMU — 16 PÁGINAS VIRTUALES DE 32 BYTES)", UI_CONFIG.COLORS.HEADER_DARK, "#FFFFFF");
  sheet.getRange("T24:AA24").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");

  setMergedBox(sheet, "T25:U25", "Política Reemplazo:", "#E2E8F0", "#0F172A");
  sheet.getRange("T25:U25").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange(UI_CONFIG.MMU.POLICY_CELL).setValue("FIFO").setBackground("#FEF08A").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  setMergedBox(sheet, UI_CONFIG.MMU.ALERT_RANGE, "🟢 MMU LISTA (Sin Fallos)", UI_CONFIG.COLORS.MMU_OK, "#0F172A");
  sheet.getRange(UI_CONFIG.MMU.ALERT_RANGE).setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");

  sheet.getRange("T26:AA26").setValues([["VPN", "Rango V-Addr", "Bit P", "Marco PFN", "Dirty (D)", "Ref (R)", "Orden/TS", "Residencia Actual"]])
    .setBackground("#CBD5E1").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange(UI_CONFIG.MMU.TABLE_RANGE).setBackground("#FFFFFF").setHorizontalAlignment("center").setFontFamily("Courier New").setFontSize(8);
  StyleCard(sheet.getRange("T24:AA42"), "#0F172A");

  // 10. HISTORIAL CRONOLÓGICO DE MICRO-OPERACIONES (Columna AC, Filas 5 a 42)
  sheet.getRange("AC5").setValue("📜 HISTORIAL DE MICRO-OPERACIONES Y TRAZA DE EJECUCIÓN")
    .setBackground(UI_CONFIG.COLORS.HEADER_DARK).setFontColor("#FFFFFF").setFontWeight("bold").setFontSize(8).setHorizontalAlignment("center");
  sheet.getRange(UI_CONFIG.LOG.RANGE).setBackground("#FFFFFF").setFontFamily("Courier New").setFontSize(8);
  StyleCard(sheet.getRange("AC5:AC42"), "#0F172A");
}