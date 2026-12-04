// MÓDULO 02: MEMORIA FÍSICA Y VIRTUAL Autor: Jorge
const NUM_FRAMES = 8;
const FRAME_SIZE = 32;

function getFrameAndOffset(physicalAddress) {
  const addr = physicalAddress & 0xFF;
  return { 
    frame: Math.floor(addr / FRAME_SIZE), 
    offset: addr % FRAME_SIZE 
  };
// TAREA 6: MEMORIA VIRTUAL 512B Y SWAP
const VMEM_SHEET = "Memoria_Virtual";
const PAGE_SIZE = 32;

function getVirtualPageAndOffset(vAddress) {
  const vAddr = vAddress & 0x1FF;
  return { 
    vpn: Math.floor(vAddr / PAGE_SIZE), 
    offset: vAddr % PAGE_SIZE 
  };
}

function ReadVirtualPageBlock(vpn) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(VMEM_SHEET);
  if (!sheet) return Array(PAGE_SIZE).fill(0);
  return sheet.getRange(5 + vpn, 3, 1, PAGE_SIZE).getValues()[0].map(v => parseInt(v, 16) || 0);
// TAREA 7: MMU Y TABLA DE PAGINAS
let PageTable = Array.from({ length: 16 }, (_, vpn) => ({ 
  VPN: vpn, 
  Present: 0, 
  PFN: 1, 
  Dirty: 0, 
  Ref: 0 
}));

function TranslateAddress(virtualAddress) {
  const { vpn, offset } = getVirtualPageAndOffset(virtualAddress);
  const entry = PageTable[vpn];
  if (entry.Present === 0) return -1; // Dispara Page Fault
  entry.Ref = 1;
  return (entry.PFN * FRAME_SIZE) + offset;
}
// TAREA 8: PAGE FAULT Y ALGORITMO FIFO
let fifoQueue = []; 

function HandlePageFault(vpn) { 
  let targetFrame = -1; 
  for (let i = 0; i < NUM_FRAMES; i++) { 
    if (!PageTable.some(e => e.Present === 1 && e.PFN === i)) { 
      targetFrame = i; 
      break; 
    } 
  } 
  if (targetFrame === -1) { 
    const victima = fifoQueue.shift(); 
    targetFrame = PageTable[victima].PFN; 
    PageTable[victima].Present = 0; 
  } 
  PageTable[vpn].Present = 1; 
  PageTable[vpn].PFN = targetFrame; 
  fifoQueue.push(vpn); 
}
// =====================================================================
// AUDITORÍA DE ESTABILIDAD, LÍMITES DE MEMORIA Y VELOCIDAD (TAREA #38)
// =====================================================================

/**
 * Valida que una dirección física (00h-FFh) o virtual (000h-1FFh) esté en rango.
 * Emite una alerta visual en el banner y registra el evento en la bitácora si
 * excede límites.
 */
function ValidateMemoryBounds(addr, isVirtual) {
  const maxAddr = isVirtual ? 0x1FF : 0xFF;
  const numAddr = Number(addr);
  if (isNaN(numAddr) || numAddr < 0 || numAddr > maxAddr) {
    const scope = isVirtual ? "Virtual (000h-1FFh)" : "RAM Física (00h-FFh)";
    UpdateLiveBanner(
      "! ALERTA DE LÍMITE DE MEMORIA (" + scope + ")",
      "#FF1744",
      "Dirección fuera de rango detectada: " + addr + " (protegida por máscara)"
    );
    WriteLog("! BOUNDS ALERT: Dirección " + addr + " fuera de " + scope + ".");
    return false;
  }
  return true;
}

/**
 * Ajusta la velocidad de animación del simulador en la celda U18 (ms).
 * Presets recomendados: 0 (Turbo), 40 (Normal), 150 (Didáctico/Lento).
 */
function SetExecutionSpeed(delayMs) {
  const sheet = getSheet(UI_CONFIG.SHEETS.MAIN);
  if (!sheet) return;
  const safeDelay = Math.max(0, Math.min(Number(delayMs) || 0, 600));
  sheet.getRange(UI_CONFIG.CPU_PANEL.SPEED_CELL).setValue(safeDelay);
  WriteLog("Velocidad de ejecución ajustada a " + safeDelay + "ms.");
}