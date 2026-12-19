// Guarda la página y las capturas en el teléfono para que funcione sin internet.
// Cambia VERSION cada vez que actualices la guía: así todos reciben la versión nueva.
const VERSION="tareas-2026-12-19-v1";
const ARCHIVOS=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "img/chip_cocina.jpg", "img/chip_exterior.jpg", "img/chip_lavanderia.jpg", "img/chip_limpieza.jpg", "img/chip_mantenimiento.jpg", "img/chip_mascotas.jpg", "img/chip_organizacion.jpg", "img/chip_recados.jpg", "img/chip_repite.jpg", "img/chip_vehiculo.jpg", "img/paso_filtro.jpg", "img/t/acampada.jpg", "img/t/alimentar.jpg", "img/t/amano.jpg", "img/t/arena.jpg", "img/t/aspirado.jpg", "img/t/bano.jpg", "img/t/basura.jpg", "img/t/batidora.jpg", "img/t/bebidas.jpg", "img/t/caja.jpg", "img/t/canalones.jpg", "img/t/cargacarro.jpg", "img/t/cava.jpg", "img/t/cocinalimpia.jpg", "img/t/cocinar.jpg", "img/t/compra.jpg", "img/t/compras.jpg", "img/t/cortinas.jpg", "img/t/doblar.jpg", "img/t/dormitorio.jpg", "img/t/escaleras.jpg", "img/t/escritorio.jpg", "img/t/filtro.jpg", "img/t/garaje.jpg", "img/t/gasolina.jpg", "img/t/gimnasio.jpg", "img/t/instalacion.jpg", "img/t/jardin.jpg", "img/t/lavacarro.jpg", "img/t/lavadora.jpg", "img/t/lavavajillas.jpg", "img/t/lena.jpg", "img/t/manguera.jpg", "img/t/mecanica.jpg", "img/t/mesa.jpg", "img/t/muebles.jpg", "img/t/navidad.jpg", "img/t/neumaticos.jpg", "img/t/nieve.jpg", "img/t/parrilla.jpg", "img/t/paseo.jpg", "img/t/patio.jpg", "img/t/picnic.jpg", "img/t/piscina.jpg", "img/t/plantas.jpg", "img/t/platos.jpg", "img/t/porche.jpg", "img/t/presion.jpg", "img/t/recoger.jpg", "img/t/repite.jpg", "img/t/sabanas.jpg", "img/t/utensilios.jpg", "img/t/zapatos.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  if(url.origin!==location.origin)return; // fuentes de Google: las maneja el navegador
  // Primero intenta internet (para tener lo último); si no hay señal, usa lo guardado.
  e.respondWith(fetch(e.request).then(r=>{const copia=r.clone();caches.open(VERSION).then(c=>c.put(e.request,copia));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
});
