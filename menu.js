/* Las fotos que empiezan con https son ilustrativas (Unsplash, licencia gratuita).
   Cuando el bar tenga las suyas, guardalas en img/ y poné acá el nombre sin .webp. */
/* CARTA Y DATOS DEL BAR. Para cambiar un precio, editá el número.
   precio: null  ->  la página muestra "Consultar". */
const BAR = {
  pedidos: '5493755500250',   // WhatsApp de pedidos
  reservas: '5493755222929',  // WhatsApp de reservas
  abre: 19, cierra: 2         // hora de apertura y cierre
};
const CARTA = [
  { id: 'hamburguesas', nombre: 'Hamburguesas', frase: 'A la mesa con papas', foto: 'completa', items: [
    { id: 'desmechada', nombre: 'Desmechada', detalle: 'Pan de papa, carne de res desmechada, bacon, doble cheddar y pepinillos', precio: null, foto: 'desm-real' },
    { id: 'simple', nombre: 'Simple', detalle: '', precio: 2300, foto: 'simple' },
    { id: 'completa', nombre: 'Completa', detalle: 'Lechuga, tomate, jamón, queso y huevo', precio: 3000, foto: 'completa-carta' },
    { id: 'doble', nombre: 'Doble', detalle: '', precio: 4800, foto: 'https://images.unsplash.com/photo-1651993841930-946a700c1524?w=1000&q=75&auto=format&fit=crop' }
  ]},
  { id: 'pizzas', nombre: 'Pizzas', frase: 'Para compartir, o no', foto: 'https://images.unsplash.com/photo-1662938979428-ab8f34fff816?w=1000&q=75&auto=format&fit=crop', items: [
    { id: 'muzzarella', nombre: 'Muzzarella', detalle: 'Con aceitunas y morrón', precio: null, foto: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000&q=75&auto=format&fit=crop' },
    { id: 'napolitana', nombre: 'Napolitana', detalle: 'Con rodajas de tomate, aceitunas y morrón', precio: null, foto: 'https://images.unsplash.com/photo-1662938979428-ab8f34fff816?w=1000&q=75&auto=format&fit=crop' },
    { id: 'especial', nombre: 'Especial', detalle: 'Con jamón, aceitunas y morrón', precio: null, foto: 'https://images.unsplash.com/photo-1639249544644-362331e90c9b?w=1000&q=75&auto=format&fit=crop' }
  ]},
  { id: 'papas', nombre: 'Papas', frase: 'Para picar entre todos', foto: 'https://images.unsplash.com/photo-1665117861973-fffa50c1afec?w=1000&q=75&auto=format&fit=crop', items: [
    { id: 'papas-fritas', nombre: 'Papas fritas', detalle: '', precio: null, foto: 'https://images.unsplash.com/photo-1665117861973-fffa50c1afec?w=1000&q=75&auto=format&fit=crop' },
    { id: 'papas-cheddar', nombre: 'Papas fritas con cheddar', detalle: '', precio: null, foto: 'https://images.unsplash.com/photo-1700835880456-2e5519fa54d6?w=1000&q=75&auto=format&fit=crop' }
  ]},
  { id: 'tragos', nombre: 'Tragos y cervezas', frase: 'Bien fríos siempre', foto: 'tragos', items: [
    { id: 'sex-on-a-beach', nombre: 'Sex on a Beach', tipo: 'Tragos', detalle: 'Vodka, licor de durazno, naranja y arándanos', precio: 5000, foto: 'trago-arandanos' },
    { id: 'long-island', nombre: 'Long Island Tea', tipo: 'Tragos', detalle: 'Vodka, tequila, ron, triple sec, limón, Coca-Cola y azúcar', precio: 5000, foto: 'https://images.unsplash.com/photo-1643660090242-6a7322d18be9?w=1000&q=75&auto=format&fit=crop' },
    { id: 'pinta', nombre: 'Pinta artesanal', tipo: 'Cervezas', detalle: '', precio: null, foto: 'vaso' },
    { id: 'torre', nombre: 'Torre de cerveza', tipo: 'Cervezas', detalle: 'Para compartir en la mesa', precio: null, foto: 'cerveza' }
  ]}
];

/* EVENTOS. Agregá uno nuevo copiando una línea. Si la fecha todavía no pasó,
   la página lo anuncia sola como "Próxima fecha". El flyer va en img/. */
const EVENTOS = [
  { titulo: 'Bate Coração en vivo', detalle: 'Noche de pagode', fecha: '2026-12-07T22:00', foto: 'ev-pagode' },
  { titulo: 'DJ Rodri Meza', detalle: 'Inauguración del bar', fecha: '2025-04-19T20:00', foto: 'ev-apertura' }
];
