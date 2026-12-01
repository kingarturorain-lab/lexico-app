/**
 * LÉXICO: sincronización gratuita con tu hoja de Google.
 * Pega este código en Extensiones → Apps Script de tu hoja y publícalo
 * como "Aplicación web" (ver LEEME.md). No usa Claude ni consume tokens.
 *
 * Pestaña "Palabras": tu base de datos, que puedes editar a mano.
 *   Columnas: palabra | categoria | definicion | ejemplo | sinonimos
 * Pestaña "Estado": tu progreso (lo maneja la app; no la edites).
 */
const HOJA_PALABRAS = 'Palabras';
const HOJA_ESTADO = 'Estado';
const ENCABEZADO = ['palabra', 'categoria', 'definicion', 'ejemplo', 'sinonimos'];

function hoja_(nombre) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let h = ss.getSheetByName(nombre);
  if (!h) h = ss.insertSheet(nombre);
  if (nombre === HOJA_PALABRAS && h.getLastRow() === 0) {
    h.appendRow(ENCABEZADO);
    h.getRange(1, 1, 1, 5).setFontWeight('bold');
    h.setFrozenRows(1);
  }
  return h;
}

function leerPalabras_() {
  const h = hoja_(HOJA_PALABRAS);
  const n = h.getLastRow();
  if (n < 2) return [];
  return h.getRange(2, 1, n - 1, 5).getValues()
    .filter(r => String(r[0]).trim() && String(r[2]).trim())
    .map(r => ({
      w: String(r[0]).trim(),
      c: String(r[1] || 'Importada').trim(),
      d: String(r[2]).trim(),
      e: String(r[3] || '').trim(),
      s: String(r[4] || '').split(/[,|]/).map(x => x.trim()).filter(String)
    }));
}

function leerEstado_() {
  const h = hoja_(HOJA_ESTADO);
  const n = h.getLastRow();
  if (!n) return null;
  const txt = h.getRange(1, 1, n, 1).getValues().map(r => String(r[0])).join('');
  try { return JSON.parse(txt); } catch (e) { return null; }
}

function guardarEstado_(obj) {
  const h = hoja_(HOJA_ESTADO);
  h.clear();
  const t = JSON.stringify(obj || {});
  const partes = [];
  for (let i = 0; i < t.length; i += 40000) partes.push(["'" + t.slice(i, i + 40000)]);
  if (partes.length) h.getRange(1, 1, partes.length, 1).setValues(partes);
}

function salida_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    return salida_({ ok: true, words: leerPalabras_(), state: leerEstado_() });
  } catch (err) {
    return salida_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const datos = JSON.parse(e.postData.contents || '{}');
    // 1) Añadir palabras nuevas que vienen de la app (sin repetir)
    const nuevas = datos.add || [];
    if (nuevas.length) {
      const existentes = new Set(leerPalabras_().map(w => w.w.toLowerCase()));
      const filas = [];
      nuevas.forEach(w => {
        const k = String(w.w || '').trim().toLowerCase();
        if (!k || existentes.has(k) || !w.d) return;
        existentes.add(k);
        filas.push([w.w, w.c || '', w.d, w.e || '', w.s || '']);
      });
      if (filas.length) {
        const h = hoja_(HOJA_PALABRAS);
        h.getRange(h.getLastRow() + 1, 1, filas.length, 5).setValues(filas);
      }
    }
    // 2) Guardar el progreso
    if (datos.state) guardarEstado_(datos.state);
    return salida_({ ok: true, words: leerPalabras_() });
  } catch (err) {
    return salida_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Ejecuta esta función una vez para crear las pestañas y dar permisos. */
function configurar() {
  hoja_(HOJA_PALABRAS);
  hoja_(HOJA_ESTADO);
  SpreadsheetApp.getActiveSpreadsheet().toast('Léxico listo. Ahora publica: Implementar → Nueva implementación → Aplicación web.');
}
