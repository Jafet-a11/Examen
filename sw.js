const CACHE_NAME = 'tienda-campus-shell-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/estilos.css',
  '/app.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Caché abierto');
        return cache.addAll(urlsToCache);
      })
  );
});
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});

/*
 * ¿Cómo beneficia a los usuarios cargar rápido el App Shell aunque no haya conexión?
 *
 * Beneficia enormemente la experiencia del usuario. Al cargar el App Shell (la estructura visual)
 * de forma instantánea desde el caché, el usuario visualiza que la aplicación es mas rápida y confiable.

/*
 * ¿Qué diferencia hay entre el shell y los productos dinámicos?
 *
 * La diferencia es la separación entre la estructura y el contenido.
 *
 * 1.  El Shell: Es la interfaz de usuario estática y básica. Incluye el encabezado, el menú de
 * navegación y el pie de página. Es como el "esqueleto" de la aplicación. Se cachea de forma
 * permanente porque cambia muy poco.
 *
 * 2.  Los Productos Dinámicos: Son los datos que cambian con frecuencia, como la lista de productos,
 * sus precios o el stock. Estos datos se cargan desde una API o una base de datos después de que
 * el shell ya es visible en la pantalla. No forman parte del caché del shell para asegurar
 * que el usuario siempre vea la información más actualizada cuando tenga conexión.
 */