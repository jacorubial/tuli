// Catálogo de ingredientes. Una línea por ingrediente:
// nombre | sinónimos | lugar (V cajón de verduras, H heladera, F freezer, A alacena) | días que suele durar | dibujo:color | marcas
// Marcas: c carne, p pescado, g gluten, l lácteo, h huevo, n frutos secos o maní, m miel, b básico, * protagonista (sirve para buscar recetas)
const LISTA = `
tomate|tomate cherry,tomate perita,tomates frescos|V|7|redonda:#e2412e|*
cebolla|cebolla blanca,cebolla morada,cebolla colorada|V|30|bulbo:#d99a4e|
cebolla de verdeo|verdeo,cebollin,cebollita de verdeo,ciboulette|V|7|tallo:#4d9a4f|
ajo|diente de ajo,ajo en polvo|V|45|bulbo:#efe6da|
papa|patata,papas blancas|V|21|tuberculo:#cf9f5f|*
batata|boniato,camote|V|14|tuberculo:#c9623a|*
zanahoria||V|21|raiz:#f08327|*
zapallito|zapallito verde,zapallito redondo,zucchini,zuchini,zuccini,calabacin,zapallito largo|V|7|larga:#5f9c45|*
zapallo|calabaza,zapallo anco,anco,cabutia,zapallo cabutia|V|21|zapallo:#ee8a2b|*
berenjena||V|7|berenjena:#5b2d6e|*
morrón|morron rojo,morron verde,morron amarillo,pimiento,aji morron,pimiento rojo,aji|V|10|morron:#dd3a2a|*
lechuga|lechuga criolla,lechuga mantecosa,mix de verdes,hojas verdes|V|5|hoja:#7cb950|
rúcula|rucula|V|4|hoja:#4f8f3c|
espinaca||V|4|hoja:#2f7d3f|*
acelga||V|5|hoja:#3c8b45|*
repollo|col,repollo blanco,repollo colorado|V|21|repollo:#a5cc7a|*
brócoli|brocoli,brecol|V|6|arbol:#3f8f3f|*
coliflor||V|7|arbol:#efe8d2|*
champiñones|champinon,hongos,hongo,portobello,girgolas,setas|V|5|hongo:#d8c3a5|*
choclo|maiz,choclo en lata,choclo en grano,granos de choclo,choclo cremoso,elote|A|300|choclo:#ffc93c|*
arvejas|arveja,guisantes,chicharos|A|300|lata:#6fb04a|*
chauchas|chaucha,judias verdes,ejotes|V|6|tallo:#4b9444|*
remolacha|betarraga,betabel|V|14|raiz:#99264d|*
apio||V|10|tallo:#8cc063|
puerro||V|8|tallo:#a3c77d|*
pepino||V|7|larga:#4d9447|
rabanito|rabano|V|7|raiz:#d63a5e|
palta|aguacate|V|4|palta:#4b7a35|*
perejil|perejil fresco|V|6|hierba:#3f9447|b
albahaca|albahaca fresca|V|4|hierba:#3a9a3f|
cilantro||V|5|hierba:#4ca04a|
menta|hierbabuena|V|6|hierba:#49a86a|
jengibre|kion|V|21|tuberculo:#d5b27a|
limón|jugo de limon,lima,ralladura de limon|V|21|citrico:#ffd93b|
naranja|jugo de naranja,mandarina,ralladura de naranja|V|14|citrico:#f7941d|
manzana|manzana verde,manzana roja|V|21|manzana:#d8392f|*
banana|platano,cambur|V|5|banana:#ffd23f|*
frutilla|fresa,frutillas congeladas|V|3|frutilla:#e23345|*
pera||V|7|pera:#bcc94b|
durazno|melocoton|V|5|redonda:#f5a462|
uva||V|6|uvas:#6f3b86|
arándanos|arandano,frutos rojos,moras,frambuesa|V|5|uvas:#3f4f93|
ananá|pina,anana en lata|V|6|zapallo:#f2c230|
kiwi||V|10|redonda:#8d6b3b|
huevo|huevos,clara de huevo,yema,yemas,claras|H|21|huevo:#f3d3b0|h*
leche|leche entera,leche descremada|H|5|carton:#5aa9e6|l
leche vegetal|leche de almendras,leche de soja,leche de avena,bebida vegetal|H|6|carton:#9ccc65|
leche de coco|crema de coco|A|300|lata:#c9b79c|
leche en polvo||A|180|paquete:#5aa9e6|l
leche condensada||A|300|lata:#f2d7a0|l
manteca|mantequilla|H|60|manteca:#ffe08a|l
margarina||H|90|manteca:#ffe9a8|
crema|crema de leche,nata,crema para batir|H|7|pote:#fdf3df|l
yogur|yogurt,yogur natural,yogur griego|H|12|pote:#f6c7d6|l
queso cremoso|queso fresco,cuartirolo,queso port salut,queso para derretir,queso|H|10|queso:#ffe18a|l*
mozzarella|muzzarella,muzarela,mozarella,muzza|H|10|queso:#fff0c2|l*
queso en fetas|queso de maquina,queso tybo,queso barra,tybo,danbo,queso cheddar,cheddar|H|10|queso:#ffc845|l
queso rallado|parmesano,queso parmesano,reggianito,queso sardo,queso reggianito,pecorino,queso duro|H|30|queso:#f3cf72|l
queso crema|queso untable,casancrem,mendicrim,philadelphia|H|15|pote:#fff7e8|l
queso azul|roquefort|H|21|queso:#dfe3dd|l
ricota|ricotta,requeson|H|6|pote:#fffdf5|l*
dulce de leche||H|60|frasco:#b0672f|l
jamón|jamon cocido,paleta,lomito,jamon crudo|H|5|fiambre:#f1a1a8|c
salame|chorizo colorado,longaniza,mortadela,salamin|H|15|fiambre:#b53a35|c
panceta|bacon,tocino,panceta ahumada|H|8|panceta:#d9534a|c*
salchicha|salchichas,pancho,salchichas de viena|H|8|salchicha:#e07a55|cg
carne picada|picada,carne molida,carne picada especial|H|2|carne:#c23b36|c*
carne|bife,bifes,nalga,cuadril,roast beef,carne de vaca,carnes,peceto,bola de lomo,lomo,osobuco,paleta vacuna|H|3|carne:#b8322f|c*
milanesa|milanesas,milanesa de carne,milanesa de pollo|F|60|carne:#cf8f45|cg*
hamburguesa|hamburguesas,medallon de carne|F|90|carne:#8d4a35|c*
pollo|pechuga,pechuga de pollo,pata muslo,muslo,suprema,supremas,pollo entero,alitas|H|2|pollo:#f0b98a|c*
cerdo|bondiola,carre,costillita,costeleta de cerdo,solomillo|H|3|carne:#e58f86|c*
chorizo|morcilla,chorizo parrillero|H|4|salchicha:#b04a3a|c*
pescado|merluza,filet de merluza,filet de pescado,salmon,tilapia,trucha|H|2|pescado:#7fb3c8|p*
camarones|camaron,langostino,gamba,mariscos,calamar,mejillon|F|60|pescado:#f29a7e|p*
atún|atun en lata,atun al natural,caballa,sardina,jurel|A|700|lata:#3d86b8|p*
anchoas|anchoa,boqueron|H|60|lata:#6f8fa0|p
tofu||H|7|manteca:#f5efdf|*
milanesa de soja|milanesas de soja,milanesa vegetariana,hamburguesa veggie,hamburguesa vegetariana,hamburguesa de soja,medallon vegetal,medallon de legumbres,medallones de garbanzo|F|90|carne:#c7a15a|g*
soja texturizada|proteina de soja,carne de soja|A|300|paquete:#b88b57|*
tapas de empanada|tapa de empanada,tapas para empanadas,discos de empanada|H|15|masa:#f1d9ae|g*
tapa de tarta|tapas de tarta,masa de tarta,tapa de pascualina,masa de hojaldre,hojaldre|H|15|masa:#efd2a0|g*
prepizza|pre pizza,masa de pizza|H|7|masa:#e6bf85|g*
pan|pan frances,pan baguette,pan duro,pan del dia anterior,pan casero|A|3|pan:#d99a4e|g
pan lactal|pan de molde,pan de miga,pan integral,rodajas de pan,pan de sandwich|A|7|panlactal:#e0ac65|g
pan de hamburguesa|pan de pancho,pan de viena,figazas|A|6|pan:#dd9445|g
pan árabe|pan pita,pita|A|6|masa:#ead0a2|g
tortillas de trigo|rapiditas,tortilla mexicana,tortillas para wraps,wraps,fajitas,tortillas de harina|A|20|masa:#f0ddb4|g
pan rallado|rebozador,panko|A|120|paquete:#dba65b|g
arroz|arroz blanco,arroz integral,arroz yamani,arroz largo fino,arroz carnaroli,arroz parboil|A|365|paquete:#e2412e|*
fideos|pasta,spaghetti,espagueti,tallarin,tallarines,tirabuzones,monos,mostachol,mostacholes,macarrones,penne,fideos secos,fettuccine,coditos,fideos soperos|A|365|fideos:#f5c451|g*
fideos de arroz|noodles de arroz|A|365|fideos:#efe7d3|*
ñoquis|noqui,gnocchi|H|5|paquete:#f0cf8c|g*
ravioles|raviol,sorrentino,capelettis,cappelletti,capeletti|H|5|masa:#f3d489|gl*
masa de lasagna|laminas de lasagna,placas de lasagna,lasagna,lasana|A|300|masa:#f2cf7d|g*
polenta|harina de maiz,semola de maiz|A|300|paquete:#ffc93c|*
lentejas|lenteja,lentejas en lata|A|365|legumbre:#8b5a34|*
garbanzos|garbanzo,garbanzos en lata|A|365|legumbre:#e0b46c|*
porotos|poroto,alubias,frijol,frijoles,porotos negros,porotos en lata,judias|A|365|legumbre:#5a2f2a|*
quinoa|quinua|A|365|legumbre:#e8d3a0|*
cuscús|cuscus,couscous|A|365|paquete:#edc873|g*
harina|harina 0000,harina 000,harina comun,harina de trigo,harina integral|A|180|paquete:#5a87c6|g
harina leudante||A|180|paquete:#3d6db5|g
harina de garbanzo||A|180|paquete:#d8ab4e|
maicena|almidon de maiz,fecula de maiz,fecula|A|365|paquete:#f7e08a|
polvo de hornear|polvo para hornear,royal,bicarbonato,bicarbonato de sodio|A|300|frasco:#e55b4d|
levadura|levadura seca,levadura fresca|A|120|paquete:#c9a36a|
azúcar|azucar blanca,azucar mascabo,azucar negra,azucar rubia,azucar impalpable|A|700|paquete:#8ecae6|b
cacao|cacao amargo,cacao en polvo,chocolate en polvo,nesquik|A|365|paquete:#6b3f2a|
chocolate|chips de chocolate,chocolate semiamargo,tableta de chocolate,chocolate con leche,chocolate amargo|A|200|chocolate:#5b3222|
avena|avena arrollada,avena instantanea|A|240|paquete:#d9b779|g
granola|cereales,copos de maiz|A|120|paquete:#c78b4a|gn
galletitas|galletitas dulces,chocolinas,galletas,galletitas de vainilla,galletas marias|A|120|paquete:#e08e45|g
galletitas de agua|galletitas saladas,crackers,criollitas|A|120|paquete:#eec27c|g
coco rallado|coco|A|180|paquete:#f4f1ea|
nueces|nuez,almendra,castana,mani,frutos secos,avellana,castanas de caju|A|120|nuez:#a86f3d|n
manteca de maní|mantequilla de mani,pasta de mani|A|120|frasco:#c98a46|n
pasas de uva|pasa,pasas|A|240|uvas:#5a2f45|
edulcorante|stevia,sucralosa|A|300|frasco:#cfe8d5|
chía|chia,semillas de chia|A|240|paquete:#6d6a78|
semillas|semillas de sesamo,sesamo,girasol,semillas de girasol,lino|A|240|paquete:#c9b37e|
miel||A|700|frasco:#f0a81f|m
mermelada|jalea,dulce de membrillo,dulce de batata|A|60|frasco:#b32645|
gelatina|gelatina sin sabor|A|365|paquete:#e8506e|c
vainilla|esencia de vainilla,extracto de vainilla|A|700|botella:#8c5a33|b
puré de tomate|pure de tomate,salsa de tomate,tomate triturado,tomate en lata,tomate cubeteado,extracto de tomate,tomate perita en lata,pulpa de tomate,salsa pomarola|A|300|carton:#e2412e|
caldo|caldo de verdura,cubito de caldo,cubo de caldo,caldo en cubo,caldo vegetal|A|365|paquete:#f08a24|
caldo de carne|caldo de pollo,caldo de gallina,caldo de pescado,caldo de hueso|A|365|paquete:#a9552f|c
aceitunas|aceituna,oliva,olivas|A|90|frasco:#6d7f2e|
alcaparras|alcaparra,pickle,pepinillo,pepinillos|H|120|frasco:#7f9440|
salsa de soja|soja liquida,sillao|A|365|botella:#3b2520|g
mayonesa|mayo|H|60|frasco:#fff0b8|h
mostaza||H|120|frasco:#e6b323|
ketchup||H|120|botella:#d6312b|
salsa picante|tabasco,sriracha|H|200|botella:#e0461f|
salsa inglesa|salsa worcestershire,worcestershire|A|365|botella:#4a2a20|p
hummus|humus|H|6|pote:#e0bf83|
aceite|aceite de girasol,aceite de oliva,aceite de maiz,aceite neutro,rocio vegetal,spray vegetal|A|365|botella:#f0c02e|b
vinagre|vinagre de manzana,vinagre de alcohol,aceto,aceto balsamico,vinagre balsamico|A|700|botella:#8a3a4a|b
sal|sal fina,sal gruesa,sal marina|A|999|salero:#e8eef0|b
pimienta|pimienta negra|A|700|salero:#6b6b6b|b
orégano|oregano,provenzal,tomillo,romero,laurel,hierbas,hierbas secas|A|365|salero:#6c9a4a|b
pimentón|pimenton,pimenton dulce,paprika,aji molido|A|365|salero:#cf3f22|b
comino||A|365|salero:#a67b45|b
curry|curcuma|A|365|salero:#e0a21a|
nuez moscada||A|365|salero:#9a6b43|b
canela|canela en polvo|A|365|salero:#a5562c|b
agua|agua caliente,agua fria,agua tibia,hielo,soda|A|999|botella:#9fd3ee|b
vino|vino blanco,vino tinto|A|60|botella:#7b1f3a|
cerveza||A|120|botella:#e7a93a|g
café|cafe,cafe instantaneo|A|200|frasco:#4d2f20|
`;

export const LUGARES = { H: 'Heladera', V: 'Cajón de verduras', F: 'Freezer', A: 'Alacena' };

// Minúsculas, sin acentos y en singular, así "Limones" y "limón" son lo mismo.
export const normal = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9 ]+/g, ' ').trim().split(/\s+/)
  .map((p) => (p.length > 4 && /[aeiou][lnrj]es$/.test(p) ? p.slice(0, -2) : p.length > 3 && p.endsWith('s') ? p.slice(0, -1) : p)).join(' ');

export const CATALOGO = new Map();
const indice = []; // [palabras normalizadas, ingrediente]
for (const linea of LISTA.trim().split('\n')) {
  const [nombre, otros, lugar, dias, dibujo, marcas] = linea.split('|');
  const [forma, color] = dibujo.split(':');
  const i = { nombre, lugar, dias: +dias, forma, color, marcas };
  CATALOGO.set(nombre, i);
  for (const s of [nombre, ...otros.split(',').filter(Boolean)]) indice.push([normal(s), i]);
}
// Los nombres más largos primero: "pan rallado" antes que "pan".
indice.sort((a, b) => b[0].length - a[0].length);

const memoria = new Map();
export function buscar(texto) {
  const t = ` ${normal(texto)} `;
  if (!memoria.has(t)) memoria.set(t, indice.find(([s]) => t.includes(` ${s} `))?.[1] ?? null);
  return memoria.get(t);
}
export const clave = (texto) => buscar(texto)?.nombre ?? normal(texto);
export const tiene = (texto, marca) => !!buscar(texto)?.marcas.includes(marca);
const VEGETAL = /\b(vegetal|veggie|vegetarian[oa]|vegan[oa]|soja|lenteja|garbanzo)\b/;
const ANIMAL = /\b(carne|pollo|pavo|cordero|conejo|pato|jamon|panceta|tocino|bacon|chorizo|salame|cerdo|ternera|vacuno|higado|mondongo|pescado|atun|salmon|merluza|anchoa|marisco|camaron|langostino|pulpo|calamar|gelatina|grasa vacuna|grasa de cerdo|chicharron)\b/;
// Ante la duda, no es vegetariano.
export const esAnimal = (texto) => {
  const t = normal(texto);
  if (VEGETAL.test(t) && !/caldo/.test(t)) return false;
  const i = buscar(texto);
  return /[cp]/.test(i?.marcas ?? '') || ANIMAL.test(t);
};

export const EVITABLES = { g: 'Sin TACC', l: 'Sin lácteos', h: 'Sin huevo', n: 'Sin frutos secos' };

const CONTIENE = { l: /leche(?! vegetal)|yogur|queso|manteca|crema|ricota/i, h: /huevo|mayonesa/i, g: /harina|\bpan\b|soja|fideo|avena|galletita/i, n: /nuez|nueces|almendra|maní/i, m: /miel/i };
// Si un consejo escrito ("Yogur natural, misma cantidad") le sirve a esa mesa.
export const consejoSirve = (t, m) => (!m.veg || /veggie/.test(t) || !/jamón|panceta|salame|pollo|cerdo|carne/i.test(t)) && !m.evita.some((e) => CONTIENE[e]?.test(t));

// Reemplazos de siempre, para no gastar consultas de la IA.
export const REEMPLAZOS = {
  crema: ['Queso crema aflojado con un chorrito de leche', 'Yogur natural, agregado fuera del fuego', 'Leche con 1 cucharadita de maicena, calentada hasta que espese'],
  manteca: ['Aceite: usá un poco menos (80 g por cada 100 g de manteca)', 'Margarina, misma cantidad'],
  huevo: ['Para budines: media banana pisada por huevo', 'Para ligar hamburguesas: 1 cucharada de avena o pan rallado con un chorrito de agua', 'Para rebozar: mostaza aflojada con agua'],
  leche: ['Leche vegetal, misma cantidad', 'Mitad yogur y mitad agua', 'Agua con 1 cucharada de manteca, en masas'],
  'harina leudante': ['Harina común con 2 cucharaditas de polvo de hornear por taza'],
  'polvo de hornear': ['Harina leudante en lugar de harina común', 'Media cucharadita de bicarbonato con un chorrito de limón'],
  harina: ['Maicena para espesar: usá la mitad', 'Avena procesada, en panqueques y galletitas'],
  maicena: ['El doble de harina común, cocinando unos minutos más'],
  cebolla: ['Cebolla de verdeo o puerro'],
  ajo: ['Media cucharadita de ajo en polvo', 'Cebolla de verdeo picada'],
  'cebolla de verdeo': ['Cebolla común, un poco menos', 'Puerro en rodajas finas'],
  limón: ['Vinagre: la mitad de la cantidad', 'Jugo de naranja, en postres'],
  'puré de tomate': ['Tomates frescos rallados, 10 minutos más de fuego', 'Ketchup diluido, si es poca cantidad'],
  tomate: ['Puré de tomate o tomate en lata, si va cocido'],
  'queso rallado': ['Queso cremoso o mozzarella, si se gratina', 'Pan rallado dorado con ajo, sobre pastas'],
  mozzarella: ['Queso cremoso o en fetas'],
  'queso cremoso': ['Mozzarella o queso en fetas', 'Ricota, en rellenos'],
  'queso crema': ['Ricota procesada', 'Yogur natural bien escurrido'],
  ricota: ['Queso crema, un poco menos', 'Tofu pisado con sal y limón'],
  'pan rallado': ['Avena procesada', 'Galletitas de agua molidas', 'Pan tostado rallado'],
  caldo: ['Agua con sal, ajo, laurel y un chorrito de salsa de soja'],
  'salsa de soja': ['Caldo concentrado con unas gotas de vinagre', 'Sal, si es solo para sazonar'],
  panceta: ['Jamón dorado en la sartén', 'Champiñones dorados con pimentón (veggie)'],
  jamón: ['Panceta o salame', 'Champiñones o tomate seco (veggie)'],
  'carne picada': ['Lentejas cocidas (veggie)', 'Soja texturizada hidratada (veggie)'],
  pollo: ['Garbanzos o tofu dorado (veggie)', 'Cerdo en tiras'],
  atún: ['Garbanzos pisados con limón (veggie)', 'Pollo desmenuzado'],
  morrón: ['Zanahoria en tiras finas', '1 cucharadita de pimentón, por el sabor'],
  champiñones: ['Zapallito o berenjena en cubos, bien dorados'],
  espinaca: ['Acelga, sin las pencas'],
  acelga: ['Espinaca, misma cantidad'],
  zapallito: ['Berenjena en cubos', 'Zapallo rallado'],
  papa: ['Batata', 'Zapallo, en purés'],
  zapallo: ['Batata o zanahoria'],
  'tapa de tarta': ['Masa casera: 2 tazas de harina, 1/3 de taza de aceite, 1/2 de agua y sal', 'Pan lactal aplastado cubriendo la fuente'],
  prepizza: ['Pan árabe o tortillas de trigo', 'Masa rápida: 1 taza de harina leudante y 1/2 taza de yogur'],
  miel: ['Azúcar disuelta en un poquito de agua', 'Mermelada, en salsas y aderezos'],
  yogur: ['Leche con un chorrito de limón, reposada 5 minutos', 'Queso crema con leche'],
  chocolate: ['3 cucharadas de cacao, 1 de manteca y 1 de azúcar por cada 50 g'],
  cacao: ['Chocolate en polvo, bajando el azúcar de la receta'],
  arroz: ['Quinoa o cuscús, ajustando el agua según el paquete'],
  lentejas: ['Porotos o garbanzos cocidos'],
  garbanzos: ['Porotos o lentejas cocidas'],
};
