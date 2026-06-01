function initMap() {
  const map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 49.902145, lng: 15.1493477 },
    zoom: 8,
    mapTypeId: google.maps.MapTypeId.TERRAIN  // Capa 5: relieve/terreno
  });

  // Capa 4: transporte público
  const transitLayer = new google.maps.TransitLayer();
  transitLayer.setMap(map);

  addStations(map);
  addRoutes(map);
}

window.initMap = initMap;

function getMarkerStyle(station) { //Función estilo de los punteros

  if (station.type !== "foreign") {

    let scale = 5; // pequeño por defecto

    if (station.type === "core") scale = 10;     // Praga
    if (station.type === "major") scale = 7;     // grandes ciudades

    return {
      path: google.maps.SymbolPath.CIRCLE,
      scale: scale,
      fillColor: "#005BBB", // azul ČD
      fillOpacity: 1,
      strokeColor: "#ffffff",
      strokeWeight: 2
    };
  }

  return {
    path: google.maps.SymbolPath.CIRCLE,
    scale: 7,
    fillColor: "#D4A017", // amarillo mostaza
    fillOpacity: 1,
    strokeColor: "#ffffff",
    strokeWeight: 2
  };
}

function getRouteColor(type) { // Función estilo de las rutas
  if (type === "domestic") return "#005BBB";   // azul ČD
  if (type === "international") return "#D4A017"; // amarillo mostaza
}

function addStations(map) { // Función crear punteros

  const infoWindow = new google.maps.InfoWindow(); // Una sola instancia compartida

  Object.entries(STATIONS).forEach(([key, station]) => {

    const marker = new google.maps.Marker({
      position: { lat: station.lat, lng: station.lng },
      map: map,
      title: station.name,
      icon: getMarkerStyle(station)
    });

    // Capa 3: InfoWindows con nombre, traducción y descripción
    marker.addListener("click", () => {
      const traduccion = station.nameEs ? `<span style="color:#666;font-size:0.85em">${station.nameEs}</span><br>` : "";
      infoWindow.setContent(`
        <div style="font-family:Arial,sans-serif;max-width:200px">
          <strong style="font-size:1.05em">${station.name}</strong><br>
          ${traduccion}
          <hr style="margin:5px 0;border:none;border-top:1px solid #ddd">
          <span style="font-size:0.9em">${station.desc}</span>
        </div>
      `);
      infoWindow.open(map, marker);
    });

  });
}

function addRoutes(map) {

  ROUTES.forEach(route => {

    new google.maps.Polyline({
      path: route.path,
      strokeColor: getRouteColor(route.type),
      strokeWeight: 4,
      strokeOpacity: 0.85,
      map: map
    });

  });

}

const STATIONS = {
  praga: {
    lat: 50.0830942996023, lng: 14.43634062992426, type: "core",
    name: "Praha",
    nameEs: "Praga",
    desc: "Una de las pocas capitales europeas que salió prácticamente intacta de la Segunda Guerra Mundial. Su centro histórico es Patrimonio de la UNESCO y alberga el castillo habitado más grande del mundo. El reloj astronómico de la Plaza de la Ciudad Vieja lleva funcionando desde 1410."
  },
  kolin: {
    lat: 50.02545493489912, lng: 15.214054411245028, type: "minor",
    name: "Kolín",
    desc: "En sus alrededores Napoleón Bonaparte sufrió en 1757 su primera gran derrota militar, a manos del ejército austriaco. La ciudad tiene además una de las sinagogas medievales mejor conservadas de Bohemia."
  },
  cTrebova: {
    lat: 49.89698459229025, lng: 16.446826088553166, type: "minor",
    name: "Česká Třebová",
    nameEs: "Třebová Checa",
    desc: "Apodada «la ciudad de los ferroviarios», tiene más empleados de los ferrocarriles per cápita que cualquier otra ciudad del país. Su museo ferroviario alberga locomotoras de vapor de principios del siglo XX en perfecto estado."
  },
  olomouc: {
    lat: 49.59261158795997, lng: 17.278253176823572, type: "minor",
    name: "Olomouc",
    desc: "Fue la capital de Moravia durante siglos y rival histórica de Praga. Tiene la segunda mayor concentración de fuentes barrocas de Europa tras Roma. También es famosa por el tvarůžky, un queso curado de olor muy intenso con denominación de origen protegida."
  },
  brno: {
    lat: 49.1905906979221, lng: 16.61274004436794, type: "major",
    name: "Brno",
    desc: "Gregor Mendel, el padre de la genética moderna, desarrolló sus experimentos con guisantes en el jardín del monasterio agustino de esta ciudad. Brno alberga también el circuito de Masaryk, uno de los trazados de carreras más antiguos de Europa, en uso desde 1930."
  },
  breclav: {
    lat: 48.75369135148527, lng: 16.893046921415227, type: "minor",
    name: "Břeclav",
    desc: "Situada en la región vinícola de Moravia del Sur, está rodeada de bodegas y campos de viñas. Muy cerca se encuentra Lednice-Valtice, conjunto palaciego declarado Patrimonio de la UNESCO que incluye el parque paisajístico más grande de Europa Central."
  },
  ostrava: {
    lat: 49.85187772080187, lng: 18.266833570637054, type: "major",
    name: "Ostrava",
    desc: "Durante décadas fue el corazón industrial de Checoslovaquia, apodada «la ciudad del acero y el carbón». Sus antiguas minas y altos hornos se han reconvertido en uno de los complejos culturales más originales de Europa: Dolní Vítkovice, donde hoy se celebran conciertos y exposiciones entre maquinaria del siglo XIX."
  },
  pardubice: {
    lat: 50.03154026823406, lng: 15.756251444746303, type: "minor",
    name: "Pardubice",
    desc: "Sede de la Velká pardubická, una de las carreras de obstáculos más duras y antiguas del mundo, disputada desde 1874. La ciudad también es cuna del semtex, el explosivo plástico desarrollado aquí en 1966 y que tristemente se haría célebre en atentados terroristas décadas después."
  },
  bohumin: {
    lat: 49.900769143244716, lng: 18.359504881543213, type: "minor",
    name: "Bohumín",
    desc: "Durante la Guerra Fría fue uno de los pasos fronterizos más vigilados del bloque del Este, ya que aquí confluían las esferas de influencia soviética de tres países. El famoso Orient Express pasaba por esta estación en su ruta entre París y Estambul."
  },
  tabor: {
    lat: 49.4140818809231, lng: 14.677071436219048, type: "minor",
    name: "Tábor",
    desc: "Fundada en 1420 por los husitas como ciudad utópica donde no existía la propiedad privada. Su casco histórico fue diseñado deliberadamente con calles laberínticas para confundir a los ejércitos invasores, y bajo él se extiende una red de túneles medievales visitable hoy en día."
  },
  cBudejovice: {
    lat: 48.97446082456825, lng: 14.488710271646674, type: "major",
    name: "České Budějovice",
    nameEs: "Budějovice Checa",
    desc: "La cervecera Budvar lleva aquí elaborando su Budweiser desde 1895, lo que desencadenó un litigio legal de más de un siglo con la estadounidense Anheuser-Busch. El juicio duró tanto que ambas marcas acabaron coexistiendo: Budvar en Europa y Bud en América."
  },
  karlupy: {
    lat: 50.238647964948534, lng: 14.313273878894462, type: "minor",
    name: "Kralupy nad Vltavou",
    desc: "En esta ciudad se instaló a finales del siglo XIX una de las primeras refinerías de petróleo de Europa Central, aprovechando el transporte fluvial del Moldava. El escritor Franz Kafka veraneó aquí de niño con su familia."
  },
  ustinL: {
    lat: 50.65974668402451, lng: 14.04487910153046, type: "major",
    name: "Ústí nad Labem",
    nameEs: "Ústí sobre el Elba",
    desc: "La ciudad fue prácticamente destruida al 80% durante los bombardeos aliados de 1945 por albergar industria química estratégica. Un dato sorprendente: el Mariánský most, su puente más famoso sobre el Elba, es una réplica casi exacta del Golden Gate de San Francisco, construida en los años 30."
  },
  decin: {
    lat: 50.76283905060382, lng: 14.197034414012883, type: "minor",
    name: "Děčín",
    desc: "Coronada por un imponente castillo barroco sobre un acantilado de arenisca, fue durante siglos residencia de los condes de Thun. El Elba se estrecha aquí entre las paredes de la Suiza Bohemia, un paisaje de columnas rocosas que inspiró a pintores románticos alemanes como Caspar David Friedrich."
  },
  lovosice: {
    lat: 50.50963178462685, lng: 14.059516092093578, type: "minor",
    name: "Lovosice",
    desc: "Aquí tuvo lugar en 1756 la primera batalla de la Guerra de los Siete Años, con victoria prusiana de Federico el Grande sobre Austria. La ciudad está rodeada de los montes Středohoří, un paisaje volcánico único de colinas cónicas que recuerda a una docena de Fujiyamas en miniatura."
  },
  beroun: {
    lat: 49.9570409287697, lng: 14.076084606161363, type: "minor",
    name: "Beroun",
    desc: "En sus proximidades se encuentra la cueva de Koněprusy, el sistema de cuevas kársticas más extenso de Bohemia. En ella se descubrió un taller medieval clandestino de falsificación de moneda del siglo XV, con todos sus utensilios intactos."
  },
  plzen: {
    lat: 49.74331575259472, lng: 13.388237168829393, type: "major",
    name: "Plzeň",
    nameEs: "Pilsen",
    desc: "En 1842 se elaboró aquí por primera vez la cerveza lager de fermentación baja que hoy conocemos como «tipo pilsner», el estilo de cerveza más consumido del mundo. Fue también la primera ciudad de Checoslovaquia liberada por el ejército estadounidense en 1945, hecho que los habitantes celebran cada año con gran entusiasmo."
  },
  cheb: {
    lat: 50.07404095868517, lng: 12.381060536399213, type: "minor",
    name: "Cheb",
    nameEs: "Eger",
    desc: "En el castillo de esta ciudad fue asesinado en 1634 Albrecht von Wallenstein, el general más poderoso de la Guerra de los Treinta Años, por orden del propio emperador que lo había contratado. Schiller inmortalizó el suceso en su trilogía teatral Wallenstein."
  },
 
  // Exterior
  cracovia: {
    lat: 50.06836642471086, lng: 19.947835632950955, type: "foreign",
    name: "Kraków",
    nameEs: "Cracovia",
    desc: "Capital cultural de Polonia y una de las pocas grandes ciudades del país que sobrevivió intacta a la Segunda Guerra Mundial. Junto a ella se encuentra Auschwitz-Birkenau, el mayor campo de exterminio nazi, hoy convertido en museo y memorial de la UNESCO."
  },
  viena: {
    lat: 48.18516058834511, lng: 16.37648380009467, type: "foreign",
    name: "Wien",
    nameEs: "Viena",
    desc: "Durante siglos fue la capital del Imperio Habsburgo, que gobernó buena parte de Europa Central incluida la actual República Checa. Mozart, Beethoven, Brahms y Freud vivieron y trabajaron aquí. Ocupa sistemáticamente el primer puesto en los rankings mundiales de calidad de vida."
  },
  bratislava: {
    lat: 48.15894554121699, lng: 17.10676681773652, type: "foreign",
    name: "Bratislava",
    desc: "Es la única capital del mundo que comparte frontera con dos países distintos: Austria y Hungría. Durante casi 300 años, entre 1563 y 1830, fue la capital del Reino de Hungría y sede de las coronaciones de los reyes húngaros."
  },
  budapest: {
    lat: 47.51091207750837, lng: 19.057992296665617, type: "foreign",
    name: "Budapest",
    desc: "Nació en 1873 de la unión de tres ciudades independientes: Buda, Óbuda y Pest. Tiene el metro más antiguo de Europa continental, inaugurado en 1896. Sus baños termales, alimentados por más de 120 manantiales naturales de agua caliente, llevan en funcionamiento desde la época otomana."
  },
  linz: {
    lat: 48.290433724427615, lng: 14.292019913459617, type: "foreign",
    name: "Linz",
    desc: "Adolf Hitler pasó su infancia aquí y tenía planes de convertirla en la capital cultural del Reich con un museo de arte descomunal que nunca se construyó. Hoy la ciudad se ha reinventado radicalmente: el Ars Electronica Center la convirtió en referente mundial del arte digital y la tecnología."
  },
  dresde: {
    lat: 51.04039206666376, lng: 13.731656582603394, type: "foreign",
    name: "Dresden",
    nameEs: "Dresde",
    desc: "Conocida como «la Florencia del Elba» por su extraordinaria arquitectura barroca, fue arrasada en febrero de 1945 en uno de los bombardeos más devastadores y controvertidos de la guerra. Su reconstrucción, símbolo de reconciliación, se completó con la inauguración de la Frauenkirche en 2005, sesenta años después."
  },
  berlin: {
    lat: 52.524982601080275, lng: 13.369375439396855, type: "foreign",
    name: "Berlin",
    nameEs: "Berlín",
    desc: "Estuvo dividida por un muro durante 28 años, de 1961 a 1989. Curiosamente, los berlineses del oeste podían viajar en tren a Praga y Budapest sin pasar por Berlín Este, usando una línea que atravesaba territorio de la RDA con las persianas bajadas obligatoriamente."
  },
  regensburg: {
    lat: 49.011744044390625, lng: 12.099244481881803, type: "foreign",
    name: "Regensburg",
    nameEs: "Ratisbona",
    desc: "Es la ciudad medieval mejor conservada de Alemania, con más de 1.500 edificios históricos catalogados. Su catedral gótica tardó más de 600 años en construirse, de 1273 a 1872. Johannes Kepler, el astrónomo que describió las órbitas de los planetas, murió aquí en 1630."
  },
  munich: {
    lat: 48.12734476281748, lng: 11.604895215316839, type: "foreign",
    name: "München",
    nameEs: "Múnich",
    desc: "Fue el escenario del Putsch de la Cervecería de 1923, el fallido golpe de estado de Hitler que acabó con él en la cárcel escribiendo el Mein Kampf. Alberga también el BMW Welt, uno de los museos de automóviles más visitados del mundo, y el Englischer Garten, un parque urbano mayor que el Central Park de Nueva York."
  },
  katowice: {
    lat: 50.25758802843158, lng: 19.017503256319696, type: "foreign",
    name: "Katowice",
    nameEs: "Catovice",
    desc: "Epicentro de la cuenca carbonífera de Silesia, fue durante el siglo XX una de las regiones industriales más contaminadas de Europa. Sus enormes instalaciones mineras abandonadas se han reconvertido en espacios culturales, y hoy alberga una escena musical electrónica muy activa."
  },
  zilina: {
    lat: 49.22727336450332, lng: 18.746394116538422, type: "foreign",
    name: "Žilina",
    desc: "Rodeada por los Cárpatos Occidentales, es la puerta de entrada a la región de los valles y castillos eslovacos. Kia Motors tiene aquí una de sus mayores fábricas de Europa, produciendo cientos de miles de vehículos al año desde 2006."
  },
  presov: {
    lat: 48.98335530137207, lng: 21.24889087189704, type: "foreign",
    name: "Prešov",
    desc: "Tiene uno de los centros históricos barrocos mejor conservados de Eslovaquia, con una plaza mayor flanqueada por palacios del siglo XVI. En sus alrededores existe una comunidad rutena con tradiciones, lengua e iglesias ortodoxas propias que se mantienen vivas desde la Edad Media."
  },
  kosice: {
    lat: 48.72280799373933, lng: 21.268683863128896, type: "foreign",
    name: "Košice",
    desc: "Fue Capital Europea de la Cultura en 2013. Su catedral de Santa Isabel es la más oriental y la más grande del estilo gótico en toda Europa Central. En 1995 protagonizó un hecho insólito: el Ayuntamiento declaró oficialmente que el oro de la ciudad (el llamado Tesoro de Košice, 2,9 kg de monedas de oro medieval) pertenece a sus ciudadanos."
  }
};

const ROUTES = [
  {
    type: "domestic",
    path: [
      STATIONS.praga,
      STATIONS.kolin,
      STATIONS.pardubice,
      STATIONS.cTrebova,
      STATIONS.brno,
      STATIONS.breclav
    ]
  },
  {
    type: "domestic",
    path: [
      STATIONS.praga,
      STATIONS.kolin,
      STATIONS.pardubice,
      STATIONS.cTrebova,
      STATIONS.olomouc,
      STATIONS.ostrava,
      STATIONS.bohumin
    ]
  },
  {
    type: "domestic",
    path: [
      STATIONS.praga,
      STATIONS.tabor,
      STATIONS.cBudejovice
    ]
  },
  {
    type: "domestic",
    path: [
      STATIONS.praga,
      STATIONS.beroun,
      STATIONS.plzen,
      STATIONS.cheb
    ]
  },
  {
    type: "domestic",
    path: [
      STATIONS.praga,
      STATIONS.karlupy,
      STATIONS.lovosice,
      STATIONS.ustinL,
      STATIONS.decin
    ]
  },

  // 🌍 internacionales
  {
    type: "international",
    path: [
      STATIONS.decin,
      STATIONS.dresde,
      STATIONS.berlin
    ]
  },
  {
    type: "international",
    path: [
      STATIONS.plzen,
      STATIONS.regensburg,
      STATIONS.munich
    ]
  },
  {
    type: "international",
    path: [
      STATIONS.cBudejovice,
      STATIONS.linz
    ]
  },
  {
    type: "international",
    path: [
      STATIONS.breclav,
      STATIONS.viena
    ]
  },
  {
    type: "international",
    path: [
      STATIONS.breclav,
      STATIONS.bratislava,
      STATIONS.budapest
    ]
  },
  {
    type: "international",
    path: [
      STATIONS.bohumin,
      STATIONS.katowice,
      STATIONS.cracovia
    ]
  },
  {
    type: "international",
    path: [
      STATIONS.bohumin,
      STATIONS.zilina,
      STATIONS.presov,
      STATIONS.kosice
    ]
  },
];

window.initMap = initMap;