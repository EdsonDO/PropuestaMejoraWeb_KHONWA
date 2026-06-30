export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  desc: string;
}

export const menuCategories = [
  { id: "aeropuertos", label: "Aeropuertos" },
  { id: "chaufas", label: "Chaufas" },
  { id: "classics", label: "Los Clásicos" },
  { id: "parrillas", label: "Parrillas & Criollos" },
  { id: "pollos", label: "Pollos a la Brasa" },
  { id: "cerdo", label: "Platos con Cerdo" },
  { id: "pato", label: "Platos con Pato" },
  { id: "sopas", label: "Sopas" },
  { id: "bebidas", label: "Bebidas & Jugos" }
];

export const menuItems: MenuItem[] = [
  // Aeropuertos
  {
    id: "aero_pollo",
    name: "Aeropuerto de Pollo",
    price: 21.00,
    category: "aeropuertos",
    image: "/assets/menu_images/AEROPUERTODEPOLLO.png",
    desc: "Arroz chaufa, tallarín saltado, frejolito chino y pollo salteado al wok en un solo plato."
  },
  {
    id: "aero_especial",
    name: "Aeropuerto Especial",
    price: 23.00,
    category: "aeropuertos",
    image: "/assets/menu_images/AEROPUERTOESPECIAL.png",
    desc: "Nuestra clásica receta combinada con carnes selectas: cerdo, pollo y carne de res."
  },
  {
    id: "aero_wings",
    name: "Aeropuerto Wings",
    price: 25.00,
    category: "aeropuertos",
    image: "/assets/menu_images/AEROPUERTOWINGS.png",
    desc: "Espectacular combinación acompañada de alitas crujientes bañadas en salsa especial."
  },

  // Chaufas
  {
    id: "chaufa_pollo",
    name: "Chaufa de Pollo",
    price: 17.00,
    category: "chaufas",
    image: "/assets/menu_images/CHAUFADEPOLLO.png",
    desc: "Arroz frito al wok con pollo en cubos, huevo, cebollita china y el secreto Khon Wa."
  },
  {
    id: "chaufa_especial",
    name: "Chaufa Especial",
    price: 23.00,
    category: "chaufas",
    image: "/assets/menu_images/CHAUFAESPECIAL.png",
    desc: "Arroz chaufa premium con abundante pollo, cerdo asado y langostinos salteados."
  },
  {
    id: "chaufa_langostinos",
    name: "Chaufa de Langostinos",
    price: 22.00,
    category: "chaufas",
    image: "/assets/menu_images/CHAUFALANGOSTINOS.png",
    desc: "Arroz chaufa salteado con deliciosos y frescos langostinos seleccionados."
  },
  {
    id: "chaufa_pato",
    name: "Chaufa con Pato Asado",
    price: 22.00,
    category: "chaufas",
    image: "/assets/menu_images/CHAUFACONPATOASADO.png",
    desc: "Arroz chaufa combinado con jugoso pato asado al estilo tradicional oriental."
  },
  {
    id: "chaufa_chancho",
    name: "Chaufa con Chancho Asado",
    price: 18.00,
    category: "chaufas",
    image: "/assets/menu_images/CHAUFACONCHANCHOASADO.png",
    desc: "Arroz chaufa salteado al wok con sabrosos trozos de chancho asado de la casa."
  },
  {
    id: "chaufa_champinon",
    name: "Chaufa con Champiñones",
    price: 18.00,
    category: "chaufas",
    image: "/assets/menu_images/CHAUFACHAMPIÑONES.png",
    desc: "Opción vegetariana salteada al wok con champiñones frescos y cebolla china."
  },

  // Los Clásicos
  {
    id: "classic_chijaukay",
    name: "Pollo Chi Jau Kay",
    price: 26.00,
    category: "classics",
    image: "/assets/menu_images/CHIJAUKAY.png",
    desc: "Pollo deshuesado crocante bañado en nuestra tradicional salsa de ostión y especias chinas."
  },
  {
    id: "classic_kamlu",
    name: "Kam Lu Wantán",
    price: 26.00,
    category: "classics",
    image: "/assets/menu_images/KAMLUWANTAN.png",
    desc: "Wantanes rellenos crujientes con salsa de tamarindo agridulce, pollo, chancho y verduras."
  },
  {
    id: "classic_tipakay",
    name: "Pollo Ti Pa Kay",
    price: 26.00,
    category: "classics",
    image: "/assets/menu_images/POLLOTIPAKAY.png",
    desc: "Láminas de pollo rebozadas en salsa agridulce de tamarindo con piña y durazno."
  },
  {
    id: "classic_wantan_frito",
    name: "Wantán Frito (12 und)",
    price: 12.00,
    category: "classics",
    image: "/assets/menu_images/WANTANFRITO.png",
    desc: "Clásicos wantanes fritos rellenos de carne de la casa, acompañados de salsa tamarindo."
  },

  // Parrillas & Criollos
  {
    id: "parrilla_khonwa",
    name: "Parrilla Khon Wa",
    price: 70.00,
    category: "parrillas",
    image: "/assets/menu_images/PARRILLAKHONWA.png",
    desc: "El buffet parrillero definitivo de la casa: cortes finos de carne, pollo, chorizo y guarniciones."
  },
  {
    id: "parrilla_dos",
    name: "Parrilla para Dos",
    price: 60.00,
    category: "parrillas",
    image: "/assets/menu_images/PARRILLAPARADOS.png",
    desc: "Selección parrillera de carne de res, pechuga de pollo, chuleta y papas fritas para compartir."
  },
  {
    id: "parrilla_anticucho",
    name: "Anticuchos de Corazón",
    price: 20.00,
    category: "parrillas",
    image: "/assets/menu_images/ANTICUCHOSCORAZONDERES.png",
    desc: "Jugosos anticuchos de corazón de res marinados en ají panca tradicional a la parrilla."
  },
  {
    id: "parrilla_brocheta",
    name: "Brocheta de Pollo",
    price: 22.00,
    category: "parrillas",
    image: "/assets/menu_images/BROCHETADEPOLLO.png",
    desc: "Brochetas de pechuga de pollo intercaladas con pimientos y cebollas a la parrilla."
  },
  {
    id: "criollo_lomo_saltado",
    name: "Lomo Saltado",
    price: 29.00,
    category: "parrillas",
    image: "/assets/menu_images/LOMOSALTADO.png",
    desc: "Lomo fino salteado con cebolla, tomate, ají amarillo y crujientes papas fritas."
  },
  {
    id: "parrilla_chuleta",
    name: "Chuleta de Cerdo",
    price: 23.00,
    category: "parrillas",
    image: "/assets/menu_images/CHULETADECERDO.png",
    desc: "Chuleta de cerdo tierna dorada a la parrilla con papas y ensalada fresca."
  },
  {
    id: "parrilla_filete_pechuga",
    name: "Filete de Pollo Pechuga",
    price: 21.00,
    category: "parrillas",
    image: "/assets/menu_images/FILETEDEPOLLO.png",
    desc: "Filete de pechuga de pollo jugoso cocido a la parrilla, con papas y ensalada."
  },

  // Pollos a la Brasa
  {
    id: "pollo_entero",
    name: "1 Pollo a la Brasa",
    price: 63.90,
    category: "pollos",
    image: "/assets/menu_images/UNPOLLOALABRASA.png",
    desc: "Un pollo entero a la brasa marinado con nuestra receta secreta de la casa."
  },
  {
    id: "pollo_entero_papas_gaseosa",
    name: "1 Pollo + Papas + Gaseosa",
    price: 70.00,
    category: "pollos",
    image: "/assets/menu_images/UNPOLLOALABRASAMASPAPASFRITAS.png",
    desc: "Combo familiar de un pollo entero a la brasa con papas fritas crocantes y una gaseosa de 1.5 Lt."
  },
  {
    id: "pollo_medio",
    name: "1/2 Pollo a la Brasa",
    price: 34.90,
    category: "pollos",
    image: "/assets/menu_images/MEDIOPOLLOALABRASA.png",
    desc: "Medio pollo a la brasa jugoso, acompañado de papas fritas y ensalada clásica."
  },
  {
    id: "pollo_cuarto",
    name: "1/4 Pollo a la Brasa",
    price: 18.90,
    category: "pollos",
    image: "/assets/menu_images/CUARTOPOLLOALABRASA.png",
    desc: "Un cuarto de pollo a la brasa, papas fritas crocantes y ensalada."
  },
  {
    id: "pollo_cuarto_hco",
    name: "1/4 Pollo Brasa HCO",
    price: 16.90,
    category: "pollos",
    image: "/assets/menu_images/CUARTOPOLLOALABRASAHCO.png",
    desc: "Un cuarto de pollo a la brasa estilo Huánuco/Pucallpa con papas de la región."
  },
  {
    id: "pollo_cuarto_chaufa",
    name: "1/4 Pollo + Chaufa",
    price: 24.00,
    category: "pollos",
    image: "/assets/menu_images/CUARTOPOLLOALABRASAMASCHAUFA.png",
    desc: "Un cuarto de pollo a la brasa acompañado de porción generosa de arroz chaufa."
  },

  // Platos con Cerdo
  {
    id: "cerdo_ajo",
    name: "Chancho al Ajo",
    price: 26.00,
    category: "cerdo",
    image: "/assets/menu_images/CHANCHOALAJO.png",
    desc: "Trozos de chancho tierno salteados al wok con abundante ajo y salsa oriental."
  },
  {
    id: "cerdo_mensi",
    name: "Chancho con Mensi",
    price: 26.00,
    category: "cerdo",
    image: "/assets/menu_images/CHANCHOCNMENSI.png",
    desc: "Láminas de chancho asado salteadas con salsa mensi y cebollita china."
  },
  {
    id: "cerdo_tausi",
    name: "Chancho con Tausi",
    price: 26.00,
    category: "cerdo",
    image: "/assets/menu_images/CHANCHOCNTAUSI.png",
    desc: "Sabrosos trozos de chancho salteados con pimientos y nuestra salsa especial de tausi."
  },
  {
    id: "cerdo_pina",
    name: "Chancho Agria Piña",
    price: 26.00,
    category: "cerdo",
    image: "/assets/menu_images/CHANCHOCONPINAYDURAZNO.png",
    desc: "Chancho crocante bañado en salsa de tamarindo con trozos de piña y durazno."
  },
  {
    id: "cerdo_verduras",
    name: "Chancho con Verduras",
    price: 26.00,
    category: "cerdo",
    image: "/assets/menu_images/CHANCHOCONVERDURAS.png",
    desc: "Chancho asado salteado al wok con verduras de estación crujientes."
  },

  // Platos con Pato
  {
    id: "pato_ajo",
    name: "Pato al Ajo",
    price: 29.00,
    category: "pato",
    image: "/assets/menu_images/PATOALAJO.png",
    desc: "Jugoso pato asado salteado al wok con láminas de ajo frito y salsa de soya."
  },
  {
    id: "pato_mensi",
    name: "Pato con Mensi",
    price: 29.00,
    category: "pato",
    image: "/assets/menu_images/PATOCONMENSI.png",
    desc: "Pato asado troceado salteado con frejolito chino en salsa mensi oriental."
  },
  {
    id: "pato_pina",
    name: "Pato Agridulce Piña",
    price: 29.00,
    category: "pato",
    image: "/assets/menu_images/PATOCONPIÑAYDURAZNO.png",
    desc: "Tradicional pato pekinés bañado en salsa agridulce de piña, durazno y pimientos."
  },
  {
    id: "pato_tausi",
    name: "Pato con Tausi",
    price: 29.00,
    category: "pato",
    image: "/assets/menu_images/PATOCONTAUSI.png",
    desc: "Presa de pato salteada con verduras chinas en salsa fermentada de tausi."
  },
  {
    id: "pato_verduras",
    name: "Pato con Verduras",
    price: 29.00,
    category: "pato",
    image: "/assets/menu_images/PATOCONVERDURAS.png",
    desc: "Pato asado deshuesado salteado con holantao, col china y pimientos."
  },

  // Sopas
  {
    id: "sopa_wantan",
    name: "Sopa Wantán",
    price: 17.00,
    category: "sopas",
    image: "/assets/menu_images/SOPAWANTAN.png",
    desc: "Caldo de pollo reconfortante con wantanes rellenos de carne, col china y fideos."
  },
  {
    id: "sopa_fuchifu",
    name: "Sopa Fu Chi Fu",
    price: 15.00,
    category: "sopas",
    image: "/assets/menu_images/SOPAFUCHIFU.png",
    desc: "Sopa espesa tradicional china a base de clara de huevo, kion, pollo picado y cebollita."
  },
  {
    id: "sopa_pacpow",
    name: "Sopa Pac Pow",
    price: 16.00,
    category: "sopas",
    image: "/assets/menu_images/SOPAPACPOW.png",
    desc: "Sopa agripicante tradicional oriental con verduras, pollo y champiñones."
  },
  {
    id: "sopa_pato",
    name: "Sopa de Pato Especial",
    price: 18.00,
    category: "sopas",
    image: "/assets/menu_images/SOPADEPATOESPECIAL.png",
    desc: "Caldo concentrado con trozos de pato asado, fideos chinos y verduras frescas."
  },

  // Bebidas & Jugos
  {
    id: "bebida_chicha_jarra",
    name: "Jarra de Chicha Morada",
    price: 16.00,
    category: "bebidas",
    image: "/assets/menu_images/JARRACHICHA.png",
    desc: "Refrescante bebida peruana de maíz morado hervido con frutas y especias aromáticas."
  },
  {
    id: "bebida_maracuya_jarra",
    name: "Jarra de Maracuyá",
    price: 14.00,
    category: "bebidas",
    image: "/assets/menu_images/JARRAMARACUYA.png",
    desc: "Jarra helada de puro jugo de maracuyá (fruta de la pasión), ácida y dulce en su punto."
  },
  {
    id: "bebida_limonada_jarra",
    name: "Jarra de Limonada",
    price: 15.00,
    category: "bebidas",
    image: "/assets/menu_images/JARRADELIMONADA.png",
    desc: "Jarra helada de limonada de limón criollo exprimido al instante."
  },
  {
    id: "bebida_limonada_frozen",
    name: "Limonada Frozen",
    price: 16.00,
    category: "bebidas",
    image: "/assets/menu_images/LIMONADAFROZEN.png",
    desc: "Limonada frappé licuada con hielo picado, refrescante y helada."
  },
  {
    id: "bebida_incakola_600",
    name: "Inca Kola 600ml",
    price: 5.00,
    category: "bebidas",
    image: "/assets/menu_images/INCAKOLA600ML.png",
    desc: "La gaseosa de sabor nacional, helada e ideal para acompañar tu chifita."
  },
  {
    id: "bebida_cocacola_600",
    name: "Coca Cola 600ml",
    price: 5.00,
    category: "bebidas",
    image: "/assets/menu_images/COCACOLA600ML.png",
    desc: "Coca Cola clásica de 600ml helada, para saciar la sed."
  }
];
