/* Turbo Caos · datos del juego (copiados de Scripts/Nucleo/Datos.cs de la versión 4) */
window.TC = {
  unityId: "e0d5412c-2d5d-444c-9276-3d14bfd7b5a9",
  unityPagina: "https://play.unity.com/en/games/e0d5412c-2d5d-444c-9276-3d14bfd7b5a9/instalador",
  unityFrame: "https://play.unity.com/api/v1/games/game/e0d5412c-2d5d-444c-9276-3d14bfd7b5a9/build/latest/frame",
  velocidadBase: 108, // km/h (30 m/s en ControlAuto)

  autos: [
    { nombre: "La Diligencia", piloto: 0, color: "#8f1c3b", precio: 0, vel: 1.00, acel: 1.00, agarre: 1.00, integ: 100,
      desc: "El hot rod del Sheriff, con cuernos de toro al frente. Equilibrado en todo.",
      mejoras: [["V8 del Oeste", "+6 % de velocidad y +10 % de aceleración por nivel."], ["Escapes de herradura", "+0,4 s de turbo y 1 s menos de recarga por nivel."], ["Cuernos de toro", "+25 de integridad y 4 % menos de daño por nivel."], ["Llantas de diligencia", "Más agarre y mejor manejo en la tierra."], ["Revólver de seis tiros", "+3 de daño y disparo más rápido por nivel."]] },
    { nombre: "El Toro", piloto: 1, color: "#d92e1f", precio: 0, vel: 1.03, acel: 0.93, agarre: 0.95, integ: 125,
      desc: "Camioneta roja con defensa de tubos: rápida en recta y aguanta golpes.",
      mejoras: [["Motor diésel de carga", "+7 % de velocidad punta, +6 % de aceleración por nivel."], ["Turbo de camión", "Turbo más largo (+0,6 s) pero recarga lenta (-0,5 s)."], ["Barra de toro reforzada", "+40 de integridad y 6 % menos de daño: es un tanque."], ["Llantas de barro", "Poco agarre extra, pero vuela en la tierra."], ["Escopeta de dos caños", "+4 de daño por nivel; dispara un poco más lento."]] },
    { nombre: "Lagartija", piloto: 5, color: "#8cd926", precio: 0, vel: 0.97, acel: 1.14, agarre: 1.15, integ: 80,
      desc: "Buggy liviano: arranca volando y dobla como en rieles, pero es frágil.",
      mejoras: [["Motor de moto", "Arranque explosivo: +15 % de aceleración y +4 % de velocidad."], ["Nitro de feria", "Recarga rapidísima: 1,4 s menos por nivel."], ["Jaula de tubos", "+18 de integridad por nivel (es liviano)."], ["Ruedas de duna", "El mejor agarre del juego, en asfalto y en tierra."], ["Lanzadardos", "Daño bajo pero dispara muy seguido."]] },
    { nombre: "Acorazado", piloto: 4, color: "#6b785c", precio: 900, vel: 0.95, acel: 0.90, agarre: 1.00, integ: 155,
      desc: "Blindado militar: lento para arrancar, casi indestructible.",
      mejoras: [["Motor de tanque", "+5 % de velocidad y +12 % de aceleración por nivel."], ["Inyección militar", "+0,5 s de turbo y 0,8 s menos de recarga."], ["Placas de acero", "+45 de integridad y 7 % menos de daño por nivel."], ["Orugas de goma", "Agarre firme y buen manejo fuera del camino."], ["Torreta pesada", "+5 de daño por nivel: cada tiro duele."]] },
    { nombre: "Trufi Loco", piloto: 3, color: "#f9cc26", precio: 1300, vel: 0.99, acel: 1.06, agarre: 0.94, integ: 115,
      desc: "El micro de la ciudad con parrilla en el techo: ágil y resistente.",
      mejoras: [["Motor de línea 7", "+6 % de velocidad y +9 % de aceleración por nivel."], ["Bocina turbo", "+0,5 s de turbo y 1,1 s menos de recarga."], ["Parachoques de micro", "+30 de integridad y 4 % menos de daño."], ["Llantas recauchutadas", "Más agarre para las curvas de la ciudad."], ["Cañón de la parrilla", "+3 de daño y disparo más rápido."]] },
    { nombre: "Rayo Andino", piloto: 2, color: "#3373f2", precio: 2000, vel: 1.09, acel: 1.02, agarre: 0.90, integ: 80,
      desc: "Bólido con alerón: el más rápido del Gran Premio, pero nervioso.",
      mejoras: [["Motor de Fórmula", "+8 % de velocidad y aceleración por nivel."], ["Nitro de competición", "+0,7 s de turbo y 0,9 s menos de recarga."], ["Monocasco de carbono", "+15 de integridad y 5 % menos de daño."], ["Slicks de carrera", "Mucho agarre en asfalto, poco en tierra."], ["Cañón de precisión", "+3 de daño y disparo más rápido."]] },
    { nombre: "PumaKatari", piloto: 6, color: "#e8631f", precio: 1600, vel: 1.00, acel: 0.86, agarre: 0.96, integ: 170, nuevo: true,
      desc: "El bus municipal de La Paz: pesado y lento al salir, pero nadie lo mueve del camino.",
      mejoras: [["Motor eléctrico", "Torque eléctrico: +16 % de aceleración y +4 % de velocidad."], ["Carga rápida", "La batería se recarga: 1,5 s menos de recarga del turbo."], ["Chasis municipal", "+50 de integridad y 6 % menos de daño por nivel."], ["Llantas de bus", "Más agarre para no volcar en las curvas."], ["Cañón del techo", "+4 de daño por nivel."]] },
    { nombre: "Minibús Alteño", piloto: 7, color: "#2e8ce6", precio: 1800, vel: 1.02, acel: 1.08, agarre: 0.92, integ: 110, nuevo: true,
      desc: "El minibús de El Alto: ¡Ceja, Ceja! Frena donde quiere y acelera como loco.",
      mejoras: [["Motor de la Ceja", "+13 % de aceleración y +5 % de velocidad por nivel."], ["Nitro del voceador", "+0,6 s de turbo y 1 s menos de recarga."], ["Burrera cromada", "+28 de integridad y 3 % menos de daño."], ["Llantas de ripio", "Agarre y buen manejo en los caminos de tierra."], ["Cañón de la parrilla", "+3 de daño y disparo bastante más rápido."]] },
    { nombre: "Cybertruck Camba", piloto: 8, color: "#b8bfc7", precio: 2600, vel: 1.08, acel: 1.04, agarre: 0.88, integ: 140, nuevo: true,
      desc: "La camioneta de acero del camba: muy rápida y blindada, pero dobla como un ropero.",
      mejoras: [["Tres motores eléctricos", "+7 % de velocidad y +12 % de aceleración por nivel."], ["Modo bestia", "Turbo larguísimo: +0,8 s por nivel."], ["Acero inoxidable", "+35 de integridad y 8 % menos de daño por nivel."], ["Suspensión de aire", "Corrige lo pesado: mucho más agarre en las curvas."], ["Cañón de plasma", "+4 de daño y disparo más rápido."]] },
    { nombre: "Hilux Beniana", piloto: 9, color: "#1f5e3b", precio: 2200, vel: 1.00, acel: 1.00, agarre: 1.02, integ: 135, nuevo: true,
      desc: "La Hilux de los llanos con la vaca atrás: reina del barro y de los vados.",
      mejoras: [["Motor 4x4", "+5 % de velocidad y +11 % de aceleración por nivel."], ["Snorkel con nitro", "+0,5 s de turbo y 1 s menos de recarga."], ["Burrera con winche", "+32 de integridad y 5 % menos de daño."], ["Llantas pantaneras", "La mejor en tierra, barro y agua."], ["Rifle de vaquero", "+3 de daño y disparo más rápido."]] }
  ],

  iconosMejoras: ["motor", "turbo", "blindaje", "neumaticos", "canon"],
  nombresMejoras: ["Motor", "Turbo", "Blindaje", "Neumáticos", "Cañón"],

  pilotos: [
    { nombre: "Sheriff Tornillo", origen: "Univalle", color: "#8f1c3b", desc: "El robot vaquero del equipo Death Squad. Poncho guindo y sombrero con la U." },
    { nombre: "Chola Turbina", origen: "La Paz", color: "#d12650", desc: "Cholita luchadora de El Alto: bombín, trenzas con tullmas y pollera que vuela en las curvas." },
    { nombre: "Diablo Pistón", origen: "Oruro", color: "#bf1a1a", desc: "Bailarín de la Diablada con máscara de cuernos, serpientes y pechera bordada." },
    { nombre: "Ekeko Nitro", origen: "Alasita", color: "#e06b1a", desc: "El dios de la abundancia, cargado de costalitos y billetes. Trae suerte en las cajas." },
    { nombre: "Minero Quispe", origen: "Potosí", color: "#f2c21a", desc: "Minero del Cerro Rico con casco, lámpara y su chuspa de coca. No le teme a los túneles." },
    { nombre: "Tigre Machetero", origen: "Beni", color: "#e0962e", desc: "Jaguar de los llanos de Moxos con la corona de plumas de los macheteros." },
    { nombre: "Llamita Turbo", origen: "Altiplano", color: "#7a3ac7", desc: "Llama con borlas de colores en las orejas y gafas de aviadora. Escupe velocidad." },
    { nombre: "Minibusero Alteño", origen: "El Alto", color: "#2a5aa8", desc: "Chofer de la línea de la Ceja: gorra roja, chamarra y canguro lleno de monedas. ¡Sube, sube!", nuevo: true },
    { nombre: "Camba", origen: "Santa Cruz", color: "#1f8a3d", desc: "Cruceño de sonrisa grande, sombrero de saó y pañuelo verde y blanco. Maneja relajado... hasta que no.", nuevo: true },
    { nombre: "Beniano", origen: "Beni", color: "#a83329", desc: "Vaquero de los llanos de Moxos con sombrero de jipi, lazo y camisa a cuadros. No le teme al barro.", nuevo: true }
  ],

  mapas: [
    { id: "lapaz", nombre: "La Paz", color: "#cc2633", musica: "Andina", lema: "Teleféricos sobre el Illimani",
      desc: "Altiplano a 4000 metros: el Illimani nevado al fondo, las líneas roja, amarilla y verde del teleférico cruzando sobre la pista, las agujas del Valle de la Luna y las casas de ladrillo de El Alto." },
    { id: "oruro", nombre: "Oruro", color: "#f2b31a", musica: "Carnaval", lema: "La capital del Carnaval",
      desc: "Corre bajo los arcos del Carnaval con máscaras de la Diablada, pasa junto al Santuario del Socavón, la Virgen sobre el cerro Santa Bárbara, el monumento al casco minero y el lago con flamencos." },
    { id: "potosi", nombre: "Potosí", color: "#994d33", musica: "Andina", lema: "La Villa Imperial del Cerro Rico",
      desc: "El Cerro Rico con sus bocaminas domina el horizonte. Pasa frente a la Casa de la Moneda, cruza el túnel minero y atraviesa el salar con el cementerio de trenes." },
    { id: "cochabamba", nombre: "Cochabamba", color: "#4da6f2", musica: "Carrera", lema: "El valle del Cristo de la Concordia",
      desc: "El Cristo de la Concordia mira la pista desde el cerro San Pedro. Laguna Alalay, la Catedral, los puestos de La Cancha, maizales y eucaliptos." },
    { id: "santacruz", nombre: "Santa Cruz", color: "#33a64d", musica: "Tropical", lema: "Toborochis, palmeras y arena",
      desc: "Llanura tropical con la Catedral de ladrillo de dos torres, el Cristo Redentor sobre su columna, palmeras, toborochis floridos y las Lomas de Arena." },
    { id: "chuquisaca", nombre: "Chuquisaca", color: "#e8e8e8", musica: "Carrera", lema: "La Ciudad Blanca de los dinosaurios",
      desc: "Sucre, la Ciudad Blanca: casas coloniales de teja, la Casa de la Libertad, la pared de Cal Orck'o con huellas y los dinosaurios del parque cretácico." },
    { id: "tarija", nombre: "Tarija", color: "#8c2673", musica: "Carnaval", lema: "Viñedos del valle chapaco",
      desc: "El valle de los viñedos: filas de parras, la bodega con barricas, la Casa Dorada y la iglesia de San Roque entre cerros suaves." },
    { id: "beni", nombre: "Beni", color: "#268ca6", musica: "Tropical", lema: "Llanos de Moxos y bufeos",
      desc: "Llanos inundables de Moxos: lagunas por todas partes, bufeos rosados que saltan, vacas, chozas de jatata, palmeras y la Catedral de Trinidad." },
    { id: "pando", nombre: "Pando", color: "#1a6633", musica: "Tropical", lema: "La selva de la castaña",
      desc: "Selva amazónica: castaños gigantes, camino de tierra roja, casas sobre pilotes y el gran puente en arco sobre el río, como el Puente de la Amistad." }
  ],

  niveles: [
    { nombre: "Primera vuelta", icono: "modo_carrera", hora: "Día", desc: "Carrera corta de 2 vueltas contra 3 rivales. Llega entre los 3 primeros." },
    { nombre: "Contra el reloj", icono: "modo_reloj", hora: "Atardecer", desc: "Solo tú y el cronómetro, 2 vueltas. Bronce para pasar, oro para presumir." },
    { nombre: "Gran carrera", icono: "modo_carrera", hora: "Día", desc: "3 vueltas contra 4 rivales. Llega 1.º o 2.º." },
    { nombre: "Eliminación", icono: "modo_eliminacion", hora: "Día", desc: "6 autos. Cada 40 segundos el último queda fuera. Sé el último en pie." },
    { nombre: "En reversa · de noche", icono: "modo_carrera", hora: "Noche", desc: "La pista al revés y de noche, con faroles y faros. 3 vueltas, llega 1.º o 2.º." },
    { nombre: "Gran final", icono: "icono_trofeo", hora: "Día", desc: "Los 6 autos, 3 vueltas. Solo vale ganar: abre el siguiente departamento." }
  ],

  poderes: [
    { nombre: "Misil", icono: "misil", tipo: "ataque", desc: "Teledirigido: persigue al auto que va delante de ti." },
    { nombre: "Lluvia de misiles", icono: "triplemisil", tipo: "ataque", nuevo: true, desc: "Tres misiles a la vez, cada uno a un rival distinto de los que van adelante." },
    { nombre: "Rayo del Illimani", icono: "rayo", tipo: "ataque", nuevo: true, desc: "Cae un rayo sobre todos los que van delante de ti y los deja aturdidos." },
    { nombre: "Bola de fuego", icono: "bolafuego", tipo: "ataque", nuevo: true, desc: "Sale disparada por la pista, rebota en las paredes y explota al tocar un auto." },
    { nombre: "Remolino de polvo", icono: "remolino", tipo: "ataque", nuevo: true, desc: "Un remolino del altiplano corre hacia adelante y hace girar a quien alcanza." },
    { nombre: "Dinamita", icono: "dinamita", tipo: "trampa", desc: "Se lanza con la mecha encendida y explota a los pocos segundos." },
    { nombre: "Mancha de aceite", icono: "aceite", tipo: "trampa", desc: "Queda en la pista: el que la pisa hace un trompo." },
    { nombre: "Cohetillos", icono: "cohetillos", tipo: "trampa", nuevo: true, desc: "Tres petardos de fiesta que se quedan atrás y revientan cuando pasa un auto." },
    { nombre: "Escudo", icono: "escudo", tipo: "defensa", desc: "4 segundos de protección contra disparos, misiles y explosiones." },
    { nombre: "Resorte", icono: "resorte", tipo: "defensa", nuevo: true, desc: "Un salto alto hacia adelante, con un escudo corto mientras vuelas." },
    { nombre: "Nitro triple", icono: "nitro", tipo: "velocidad", nuevo: true, desc: "Tres impulsos de turbo seguidos para escaparte o alcanzar." },
    { nombre: "Imán de monedas", icono: "iman", tipo: "velocidad", nuevo: true, desc: "Durante 7 segundos las monedas cercanas vuelan hacia ti." }
  ],

  shaders: [
    { nombre: "TC_Agua", icono: "bi-water", desc: "Lagos y ríos de los vados: olas en el vértice (3 ondas seno), dos mapas de normales que se cruzan, corriente, Fresnel, color por profundidad, espuma en la orilla y refracción del fondo." },
    { nombre: "TC_PinturaAuto", icono: "bi-car-front-fill", desc: "Pintura con barniz (clear coat), escamas metálicas que brillan al sol, color de borde por Fresnel y tierra en la parte baja del auto." },
    { nombre: "TC_Polvo", icono: "bi-cloud-haze2-fill", desc: "Polvo, humo y salpicaduras: nube con ruido animado, iluminada por el sol, que se desvanece cerca de la cámara y contra el suelo." },
    { nombre: "TC_Fuego", icono: "bi-fire", desc: "Llamas aditivas del nitro y chispas, con núcleo blanco caliente y lenguas de ruido." },
    { nombre: "TC_Cielo", icono: "bi-cloud-sun-fill", desc: "Cielo procedural: degradado, sol que sigue a la luz, nubes que se mueven y estrellas de noche." },
    { nombre: "TC_Escudo", icono: "bi-shield-shaded", desc: "Escudo de energía con Fresnel, panal de hexágonos y un pulso que lo recorre." },
    { nombre: "TC_Vegetacion", icono: "bi-tree-fill", desc: "Palmeras, eucaliptos, viñas y toborochis que se mueven con el viento, y su sombra también." },
    { nombre: "Post-proceso URP", icono: "bi-camera-reels-fill", desc: "Bloom, color y viñeta en todo el juego; con el turbo: aberración cromática, distorsión y desenfoque." }
  ],

  dificultades: [
    { nombre: "FÁCIL", desc: "Rivales tranquilos para aprender las pistas." },
    { nombre: "NORMAL", desc: "Rivales más rápidos que en versiones anteriores." },
    { nombre: "DIFÍCIL", desc: "Derrapan para cargar mini-turbos, usan más el turbo y frenan más tarde." },
    { nombre: "MUY DIFÍCIL", desc: "Todo lo anterior y además te alcanzan si te escapas." }
  ],

  galeria: [
    ["autos_v4", "Los 4 autos nuevos de la versión 4"],
    ["pilotos_v4", "Minibusero Alteño, Camba y Beniano"],
    ["vistas_v4", "Los 9 mapas vistos desde el aire"],
    ["vados_v4", "Los vados: todas las pistas cruzan un río"],
    ["pilotos", "Los pilotos del Gran Premio"],
    ["pilotos_manejando_accesorios", "Pilotos manejando con sus accesorios"],
    ["poderes_nuevos", "Los poderes nuevos"],
    ["menu_escena", "El escenario del menú: altiplano, Illimani y arco de carnaval"],
    ["todos_top", "Los autos desde arriba"],
    ["minis", "Miniaturas de las pistas"],
    ["prev_autos", "Autos de la versión 2"]
  ]
};
