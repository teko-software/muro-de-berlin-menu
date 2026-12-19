# El Muro de Berlín, menú digital

Página y menú digital de El Muro de Berlín, resto bar de Oberá, Misiones. Es una **demo de Teko Software**: los precios están pendientes de confirmar con el bar.

Los clientes ven la carta, arman su pedido y lo envían por WhatsApp. También pueden reservar mesa. Está hecha con HTML, CSS y JavaScript puros.

## Verla en la compu

Abrí `index.html` con doble clic, o desde esta carpeta corré `python -m http.server 8123` y entrá a `http://localhost:8123`.

## Cambiar la carta

Todo está en `menu.js`: platos, precios, fotos, WhatsApp, horario y eventos.

- **Precio:** número entero, sin `$` ni puntos. Con `null` aparece "Consultar".
- **Sin foto:** si un plato no tiene `foto`, se ve como tarjeta corta, sin foto.
- **Cinta roja de la portada:** muestra los platos de comida; las secciones con `bebida: true` no salen.
- **Foto:** nombre de un archivo de `img/`, sin `.webp`. Las que empiezan con `https` son de Unsplash y se muestran como "Foto ilustrativa".
- Después de cambiar `estilo.css`, `menu.js` o `app.js`, subí el número de `?v=` en `index.html`.

## Antes de pasarla a versión final

La demo no aparece en Google. Cuando el bar la apruebe, hay que borrar `robots.txt` y la línea `noindex` de `index.html`.
