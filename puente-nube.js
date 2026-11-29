// Puente para que el Cotizador pueda usar la misma nube que la app de Notas.
// La nube trabaja con la forma de la app (State.catalogo), y el Cotizador
// tiene la suya (CAT), asi que aqui se traducen una a la otra.
const State = { catalogo: [], stock: {} };
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function persistCatalogo() {
  try { localStorage.setItem("mte_catalogo", JSON.stringify(State.catalogo)); } catch (e) {}
}
function persistStock() {
  try { localStorage.setItem("mte_stock", JSON.stringify(State.stock)); } catch (e) {}
}
function toast(msg) {
  const c = document.getElementById("estado-nube");
  if (c) c.textContent = msg;
}
function nubeLeerLocal() {
  try { State.catalogo = JSON.parse(localStorage.getItem("mte_catalogo")) || []; }
  catch (e) { State.catalogo = []; }
  try { State.stock = JSON.parse(localStorage.getItem("mte_stock")) || {}; }
  catch (e) { State.stock = {}; }
}
// Despues de sincronizar, el Cotizador vuelve a leer y se repinta.
function nubeDespues() {
  if (typeof load === "function") {
    load();
    if (typeof fillProvSelects === "function") fillProvSelects();
    if (typeof renderCot === "function") renderCot();
    if (typeof renderPl === "function") renderPl();
    const sub = document.getElementById("sub");
    if (sub) sub.textContent = State.catalogo.length + " productos en el catálogo";
  }
}
function renderNota() { nubeDespues(); }
function renderVitrina() {}
function renderAjustes() {}
