/* PasaCasa — marca de agua + caducidad 7 días para enlaces de MUESTRA.
   Aplicado 2026-12-29 con OK de Fran, solo en muestra.html (enlaces de
   muestra de un cliente), nunca en la demo pública (demo.html intacta).

   Uso: muestra.html?caduca=2027-01-05T23:59:59+01:00&agencia=Nombre&estancia=Salón
   La fecha de caducidad se fija al generar el enlace (7 días desde el envío).

   Honestidad técnica: en una web estática (GitHub Pages) esto es disuasorio,
   no seguridad real: quien sepa puede ver el código. La caducidad real exige
   borrar el archivo del repo a los 7 días (tarea manual/programada) o un
   servidor. Por eso el enlace de muestra debe ser una URL no enlazada y
   borrarse al caducar; este script solo muestra el aviso y bloquea la vista. */
(function () {
  "use strict";
  var cfg = window.PASACASA_MUESTRA || {};
  var caduca = cfg.caduca ? new Date(cfg.caduca) : null;

  function overlay(texto, sub) {
    var d = document.createElement("div");
    d.setAttribute("role", "alert");
    d.style.cssText = "position:fixed;inset:0;z-index:99999;display:flex;" +
      "flex-direction:column;align-items:center;justify-content:center;gap:12px;" +
      "background:#101828;color:#fff;font-family:system-ui,sans-serif;" +
      "text-align:center;padding:24px";
    var h = document.createElement("p");
    h.textContent = texto;
    h.style.cssText = "font-size:22px;font-weight:700;margin:0;max-width:520px";
    var p = document.createElement("p");
    p.textContent = sub || "";
    p.style.cssText = "font-size:15px;opacity:.85;margin:0;max-width:520px";
    d.appendChild(h); d.appendChild(p);
    document.body.appendChild(d);
  }

  if (caduca && !isNaN(caduca) && new Date() > caduca) {
    overlay("Esta muestra ya no está disponible",
      "El enlace de muestra caducó a los 7 días. Escríbenos y te preparamos otra.");
    return; // sin marca de agua: la vista queda bloqueada
  }

  // Marca de agua diagonal repetida, no interactiva, sobre el 3D.
  var wm = document.createElement("div");
  wm.setAttribute("aria-hidden", "true");
  var etiqueta = "PasaCasa · Muestra gratis" +
    (cfg.agencia ? " · " + cfg.agencia : "") +
    (caduca ? " · hasta el " + caduca.toLocaleDateString("es-ES") : "");
  wm.style.cssText = "position:fixed;inset:-40%;z-index:99998;pointer-events:none;" +
    "display:flex;flex-wrap:wrap;align-content:space-around;justify-content:space-around;" +
    "transform:rotate(-24deg);overflow:hidden";
  for (var i = 0; i < 24; i++) {
    var s = document.createElement("span");
    s.textContent = etiqueta;
    s.style.cssText = "font:600 15px system-ui,sans-serif;color:rgba(16,24,40,.20);" +
      "padding:26px 34px;white-space:nowrap;text-shadow:0 1px 0 rgba(255,255,255,.35)";
    wm.appendChild(s);
  }
  document.body.appendChild(wm);

  // Aviso fijo inferior: recreación aproximada + caducidad.
  var aviso = document.createElement("div");
  aviso.className = "pasacasa-aviso";
  aviso.textContent = "Recreación 3D aproximada con IA desde fotos · Muestra de una estancia" +
    (caduca ? " · Disponible hasta el " + caduca.toLocaleDateString("es-ES") : "");
  aviso.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:10px;" +
    "z-index:99999;background:rgba(16,24,40,.88);color:#fff;font:500 12.5px system-ui,sans-serif;" +
    "padding:7px 14px;border-radius:999px;pointer-events:none;max-width:92vw;text-align:center";
  document.body.appendChild(aviso);
})();
