/* Las fotos que empiezan con https son ilustrativas (Unsplash, licencia gratuita).
   Cuando el bar tenga las suyas, guardalas en img/ y poné acá el nombre sin .webp. */
/* CARTA Y DATOS DEL BAR. Para cambiar un precio, editá el número.
   precio: null  ->  la página muestra "Consultar".
   compacta: true  ->  la sección se muestra sin fotos (entradas, empanadas y bebidas). */
const BAR = {
  pedidos: '5493755500250',   // WhatsApp de pedidos
  reservas: '5493755222929',  // WhatsApp de reservas
  abre: 19, cierra: 2         // hora de apertura y cierre
};
const CARTA = [
  { id: 'hamburguesas', nombre: 'Hamburguesas', frase: 'A la mesa con papas', foto: 'completa', items: [
    { id: 'simple', nombre: 'Simple', tipo: 'Tradicionales', detalle: 'Lechuga, tomate, carne y mayonesa', precio: 5000, foto: 'simple' },
    { id: 'completa', nombre: 'Completa', tipo: 'Tradicionales', detalle: 'Lechuga, tomate, carne, jamón, huevo, queso y mayonesa', precio: 6500, foto: 'completa-carta' },
    { id: 'doble', nombre: 'Doble', tipo: 'Tradicionales', detalle: 'Lechuga, tomate, doble carne, doble jamón, doble huevo, doble queso y mayonesa', precio: 10000, foto: 'https://images.unsplash.com/photo-1651993841930-946a700c1524?w=1000&q=75&auto=format&fit=crop' },
    { id: 'desmechada-simple', nombre: 'Desmechada simple', tipo: 'Desmechadas', detalle: '120 g de carne desmechada, doble cheddar y mayonesa', precio: null, foto: 'desm-real' },
    { id: 'desmechada', nombre: 'Desmechada completa', tipo: 'Desmechadas', detalle: '120 g de carne desmechada, doble cheddar, pepinillos, panceta y mayonesa', precio: null, foto: 'desm-real' },
    { id: 'desmechada-especial', nombre: 'Desmechada especial', tipo: 'Desmechadas', detalle: '120 g de carne desmechada, doble cheddar, pepinillos, panceta, coleslaw y mayonesa', precio: null, foto: 'desm-real' }
  ]},
  { id: 'pizzas', nombre: 'Pizzas', frase: 'Para compartir, o no', foto: 'https://images.unsplash.com/photo-1662938979428-ab8f34fff816?w=1000&q=75&auto=format&fit=crop', items: [
    { id: 'muzzarella', nombre: 'Mozzarella', detalle: 'Salsa filetto, mozzarella y aceitunas', precio: 9500, foto: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000&q=75&auto=format&fit=crop' },
    { id: 'especial', nombre: 'Especial', detalle: 'Salsa filetto, mozzarella, jamón, morrones y aceitunas', precio: 10500, foto: 'https://images.unsplash.com/photo-1639249544644-362331e90c9b?w=1000&q=75&auto=format&fit=crop' },
    { id: 'napolitana', nombre: 'Napolitana', detalle: 'Salsa filetto, mozzarella, rodajas de tomate y aceitunas', precio: 10500, foto: 'https://images.unsplash.com/photo-1662938979428-ab8f34fff816?w=1000&q=75&auto=format&fit=crop' },
    { id: 'especial-tomates', nombre: 'Especial con tomates', detalle: 'Salsa filetto, mozzarella, jamón, rodajas de tomate y aceitunas', precio: 11500 },
    { id: 'choclo', nombre: 'Choclo', detalle: 'Salsa filetto, mozzarella y choclo', precio: 12000 },
    { id: 'calabresa', nombre: 'Calabresa', detalle: 'Salsa filetto, mozzarella, calabresa y aceitunas', precio: 12500 },
    { id: 'roquefort', nombre: 'Roquefort', detalle: 'Salsa filetto, mozzarella, roquefort y aceitunas', precio: 13000 },
    { id: 'primavera', nombre: 'Primavera', detalle: 'Salsa filetto, mozzarella, jamón, tomate, huevo y aceitunas', precio: 15000 },
    { id: 'anchoas', nombre: 'Anchoas', detalle: 'Salsa filetto, mozzarella, anchoas, tomates confitados y aceitunas', precio: 15000 },
    { id: 'pizza-desmechada', nombre: 'Carne desmechada', tipo: 'Pizzas de la casa', detalle: 'De la casa. Salsa filetto, mozzarella y carne desmechada', precio: 15000 },
    { id: 'pizza-desmechada-caballo', nombre: 'Carne desmechada a caballo', tipo: 'Pizzas de la casa', detalle: 'De la casa. Salsa filetto, mozzarella, carne desmechada y huevo frito', precio: 17000 }
  ]},
  { id: 'entradas', nombre: 'Entradas', frase: 'Para picar entre todos', compacta: true, foto: 'https://images.unsplash.com/photo-1665117861973-fffa50c1afec?w=1000&q=75&auto=format&fit=crop', items: [
    { id: 'papas-fritas', nombre: 'Papas fritas clásicas', tipo: 'Papas fritas', detalle: 'Con sal y ketchup', precio: 4000, foto: 'https://images.unsplash.com/photo-1665117861973-fffa50c1afec?w=1000&q=75&auto=format&fit=crop' },
    { id: 'papas-cheddar', nombre: 'Papas con cheddar', tipo: 'Papas fritas', detalle: 'Papas fritas con sal, gratinadas con cheddar', precio: 5000, foto: 'https://images.unsplash.com/photo-1700835880456-2e5519fa54d6?w=1000&q=75&auto=format&fit=crop' },
    { id: 'papas-cheddar-bacon', nombre: 'Papas con cheddar y bacon', tipo: 'Papas fritas', detalle: 'Papas fritas con sal, gratinadas con cheddar y bacon', precio: 6500, foto: 'https://images.unsplash.com/photo-1700835880456-2e5519fa54d6?w=1000&q=75&auto=format&fit=crop' },
    { id: 'picada-grande', nombre: 'Picada grande', tipo: 'Picadas', detalle: 'Mozzarella, jamón, nuggets, calabresa, aceitunas y papas fritas', precio: 18000 },
    { id: 'picada-chica', nombre: 'Picada pequeña', tipo: 'Picadas', detalle: 'Mozzarella, jamón, aceitunas y papas fritas', precio: 10000 },
    { id: 'nuggets', nombre: 'Nuggets de pollo', detalle: 'Nuggets de pollo fritos', precio: 6500 },
    { id: 'bastones-mozzarella', nombre: 'Bastones de mozzarella', detalle: 'Bastones de queso mozzarella rebozados y fritos', precio: null },
    { id: 'aros-cebolla', nombre: 'Aros de cebolla', detalle: 'Onion rings: cebolla en juliana rebozada y frita', precio: 4500 }
  ]},
  { id: 'empanadas', nombre: 'Empanadas', frase: 'Fritas, por docena', compacta: true, foto: 'barra', items: [
    { id: 'empanadas-carne', nombre: 'Docena de empanadas de carne', detalle: 'De carne molida, fritas. Podés pedir desde media docena', precio: 15000 },
    { id: 'empanadas-pollo', nombre: 'Docena de empanadas de pollo', detalle: 'De pollo, fritas. Podés pedir desde media docena', precio: 15000 }
  ]},
  { id: 'tragos', nombre: 'Tragos', frase: 'Bien fríos siempre', compacta: true, foto: 'tragos', items: [
    { id: 'caipirinha', nombre: 'Caipiriña', tipo: 'Cócteles', detalle: 'Velho Barreiro, limón y azúcar', precio: 4500 },
    { id: 'caipiroska', nombre: 'Caipiroska clásica', tipo: 'Cócteles', detalle: 'Vodka Skyy, limón y azúcar', precio: 4500 },
    { id: 'caipiroska-saborizada', nombre: 'Caipiroska saborizada', tipo: 'Cócteles', detalle: 'Absolut, limón, azúcar y fruta: frutos rojos, maracuyá, durazno o ananá', precio: 6000 },
    { id: 'gin-tonic', nombre: 'Gin tonic clásico', tipo: 'Cócteles', detalle: 'Gin, agua tónica y limón, naranja o pepino', precio: 5000 },
    { id: 'gin-tonic-saborizado', nombre: 'Gin tonic saborizado', tipo: 'Cócteles', detalle: 'Gin, agua tónica y fruta: frutos rojos, maracuyá, frutilla o pomelo', precio: 6000 },
    { id: 'fernet', nombre: 'Fernet', tipo: 'Cócteles', detalle: 'Fernet con Coca-Cola', precio: 4500 },
    { id: 'gancia-fresh', nombre: 'Gancia fresh', tipo: 'Cócteles', detalle: 'Gancia, frutilla, limón y Sprite', precio: 4500 },
    { id: 'cuba-libre', nombre: 'Cuba libre', tipo: 'Cócteles', detalle: 'Ron, limón y Coca-Cola', precio: 4500 },
    { id: 'campari-orange', nombre: 'Campari orange', tipo: 'Cócteles', detalle: 'Campari y naranja', precio: 5000 },
    { id: 'campari-spritz', nombre: 'Campari spritz', tipo: 'Cócteles', detalle: 'Campari, prosecco y soda', precio: 5000 },
    { id: 'aperol-spritz', nombre: 'Aperol spritz', tipo: 'Cócteles', detalle: 'Aperol, prosecco y soda', precio: 5000 },
    { id: 'aperol-mimosa', nombre: 'Aperol mimosa', tipo: 'Cócteles', detalle: 'Aperol, naranja y prosecco', precio: 5000 },
    { id: 'tequila-sunrise', nombre: 'Tequila sunrise', tipo: 'Cócteles', detalle: 'Tequila, naranja y granadina', precio: 5000 },
    { id: 'daiquiri', nombre: 'Daiquiri', tipo: 'Cócteles', detalle: 'Ron, azúcar y fruta: frutos rojos, frutilla, maracuyá, durazno o ananá', precio: 6500 },
    { id: 'mojito', nombre: 'Mojito', tipo: 'Cócteles', detalle: 'Ron, limón, azúcar y menta', precio: 4500 },
    { id: 'paloma', nombre: 'Paloma', tipo: 'Cócteles', detalle: 'Tequila, limón, azúcar, sal, frutilla y Sprite', precio: 4500 },
    { id: 'sex-on-a-beach', nombre: 'Sex on a Beach', tipo: 'Cócteles', detalle: 'Vodka, licor de durazno, naranja y arándanos', precio: 5000 },
    { id: 'long-island', nombre: 'Long Island Tea', tipo: 'Cócteles', detalle: 'Vodka, tequila, ron, triple sec, limón, Coca-Cola y azúcar', precio: 5000 },
    { id: 'laguna-azul', nombre: 'Laguna azul', tipo: 'Cócteles', detalle: 'Vodka, blue curaçao, limón y Sprite', precio: 3500 },
    { id: 'malibu-sunset', nombre: 'Malibú sunset', tipo: 'Cócteles', detalle: 'Malibú, ananá y granadina', precio: 6000 },
    { id: 'blue-hawaii', nombre: 'Blue Hawaii', tipo: 'Cócteles', detalle: 'Malibú, blue curaçao, ananá, limón y Sprite', precio: null },
    { id: 'negroni', nombre: 'Negroni', tipo: 'Aperitivos', detalle: 'Aperitivo. Campari, gin, vermouth rosso y naranja', precio: null },
    { id: 'americano', nombre: 'Americano', tipo: 'Aperitivos', detalle: 'Aperitivo. Campari, vermouth rosso, soda y naranja', precio: null },
    { id: 'boulevardier', nombre: 'Boulevardier', tipo: 'Aperitivos', detalle: 'Aperitivo. Campari, Martini Rosso y whiskey', precio: 6000 }
  ]},
  { id: 'cervezas', nombre: 'Cervezas', frase: 'Tirada, de litro o en torre', compacta: true, foto: 'cerveza', items: [
    { id: 'artesanal-golden', nombre: 'Artesanal Golden', tipo: 'Artesanal tirada', detalle: 'Cerveza artesanal tirada', precio: 5000 },
    { id: 'artesanal-honey', nombre: 'Artesanal Honey', tipo: 'Artesanal tirada', detalle: 'Cerveza artesanal tirada', precio: 5000 },
    { id: 'artesanal-roja', nombre: 'Artesanal Roja', tipo: 'Artesanal tirada', detalle: 'Cerveza artesanal tirada', precio: 5000 },
    { id: 'artesanal-ipa', nombre: 'Artesanal IPA', tipo: 'Artesanal tirada', detalle: 'Cerveza artesanal tirada', precio: 5000 },
    { id: 'litro-heineken', nombre: 'Heineken de litro', tipo: 'Cervezas de litro', detalle: 'Botella de 1 litro', precio: 8000 },
    { id: 'litro-miller', nombre: 'Miller de litro', tipo: 'Cervezas de litro', detalle: 'Botella de 1 litro', precio: 6500 },
    { id: 'litro-imperial', nombre: 'Imperial de litro', tipo: 'Cervezas de litro', detalle: 'Botella de 1 litro', precio: 6000 },
    { id: 'litro-amstel', nombre: 'Amstel de litro', tipo: 'Cervezas de litro', detalle: 'Botella de 1 litro', precio: 5300 },
    { id: 'torre-heineken', nombre: 'Torre de Heineken', tipo: 'Torres', detalle: 'Torre de 4 litros para compartir', precio: 23000 },
    { id: 'torre-miller', nombre: 'Torre de Miller', tipo: 'Torres', detalle: 'Torre de 4 litros para compartir', precio: 23000 },
    { id: 'torre-imperial', nombre: 'Torre de Imperial', tipo: 'Torres', detalle: 'Torre de 4 litros para compartir', precio: 22000 },
    { id: 'torre-amstel', nombre: 'Torre de Amstel', tipo: 'Torres', detalle: 'Torre de 4 litros para compartir', precio: 21000 }
  ]},
  { id: 'vinos', nombre: 'Vinos y whisky', frase: 'Para brindar', compacta: true, foto: 'barra', items: [
    { id: 'cordero-piel-lobo', nombre: 'Cordero con Piel de Lobo', tipo: 'Vinos y espumantes', detalle: '', precio: 8500 },
    { id: 'trumpeter', nombre: 'Trumpeter', tipo: 'Vinos y espumantes', detalle: '', precio: 14000 },
    { id: 'santa-julia-tinto', nombre: 'Santa Julia tinto', tipo: 'Vinos y espumantes', detalle: 'Vino tinto', precio: 12000 },
    { id: 'santa-julia-blanco', nombre: 'Santa Julia blanco', tipo: 'Vinos y espumantes', detalle: 'Vino blanco', precio: 12000 },
    { id: 'chandon-delice', nombre: 'Chandon Délice', tipo: 'Vinos y espumantes', detalle: 'Espumante', precio: 27000 },
    { id: 'jack-daniels', nombre: "Jack Daniel's", tipo: 'Whisky y licores', detalle: 'Whisky', precio: 6000 },
    { id: 'jack-daniels-honey', nombre: "Jack Daniel's Honey", tipo: 'Whisky y licores', detalle: 'Whisky', precio: 6000 },
    { id: 'black-label', nombre: 'Black Label', tipo: 'Whisky y licores', detalle: 'Whisky', precio: 6000 },
    { id: 'double-black', nombre: 'Double Black', tipo: 'Whisky y licores', detalle: 'Whisky', precio: 7500 },
    { id: 'chivas', nombre: 'Chivas', tipo: 'Whisky y licores', detalle: 'Whisky', precio: 7500 },
    { id: 'american-honey', nombre: 'American Honey', tipo: 'Whisky y licores', detalle: 'Licor de whisky', precio: 5500 },
    { id: 'sheridan', nombre: "Sheridan's", tipo: 'Whisky y licores', detalle: 'Licor', precio: 3500 }
  ]},
  { id: 'sin-alcohol', nombre: 'Sin alcohol', frase: 'Para todos', compacta: true, foto: 'barra', items: [
    { id: 'frozen', nombre: 'Frozen', detalle: 'Con hielo molido. Frutos rojos, durazno, ananá o maracuyá', precio: 6000 },
    { id: 'agua', nombre: 'Agua 500 ml', detalle: '', precio: 2500 },
    { id: 'agua-saborizada', nombre: 'Agua saborizada 500 ml', detalle: '', precio: 3000 },
    { id: 'gaseosa-500', nombre: 'Gaseosa 500 ml', detalle: 'Coca-Cola, Sprite o Fanta', precio: 3000 },
    { id: 'gaseosa-litro', nombre: 'Gaseosa 1 litro', detalle: 'Coca-Cola, Sprite o Fanta', precio: 5000 }
  ]}
];

/* EVENTOS. Agregá uno nuevo copiando una línea. Si la fecha todavía no pasó,
   la página lo anuncia sola como "Próxima fecha". El flyer va en img/. */
const EVENTOS = [
  { titulo: 'Bate Coração en vivo', detalle: 'Noche de pagode', fecha: '2026-12-07T22:00', foto: 'ev-pagode' },
  { titulo: 'DJ Rodri Meza', detalle: 'Inauguración del bar', fecha: '2025-04-19T20:00', foto: 'ev-apertura' }
];
