/*
  BANCO DE PREGUNTAS · PASAPALABRA EVA Y ÁLVARO
  ---------------------------------------------
  Cada pregunta es una línea con estos campos:
    l   : letra del rosco (A-Z, sin K ni W)
    t   : "e" = "Empieza por..."   |   "c" = "Contiene la..."
    n   : nivel de dificultad. 1 = más fácil (10-11 años), 2 = más difícil (12-13 años)
    q   : la definición que se lee en voz alta
    a   : la respuesta correcta
    alt : (opcional) otras formas de escribirla que también se aceptan

  Para añadir preguntas propias sin tocar este archivo, usa el botón
  "Mis preguntas" dentro de la app.
*/
/* Sube este número cada vez que añadas o cambies preguntas: así los dispositivos saben que hay banco nuevo. */
const BANCO_VERSION = 1;

const BANCO = [
  // ---------- A ----------
  { l: "A", t: "e", n: 1, q: "Animal volador a rayas amarillas y negras que fabrica miel y tiene aguijón.", a: "abeja" },
  { l: "A", t: "e", n: 1, q: "Persona que hace cumplir las reglas y señala las faltas durante un partido.", a: "árbitro", alt: ["arbitro", "árbitra", "arbitra"] },
  { l: "A", t: "e", n: 1, q: "Vehículo con alas que vuela y transporta pasajeros.", a: "avión", alt: ["aeroplano"] },
  { l: "A", t: "e", n: 2, q: "Héroe griego de la guerra de Troya cuyo único punto débil era el talón.", a: "Aquiles" },
  { l: "A", t: "e", n: 2, q: "Océano que separa Europa y África de América.", a: "Atlántico", alt: ["océano atlántico"] },

  // ---------- B ----------
  { l: "B", t: "e", n: 1, q: "Deporte en el que se encesta un balón en un aro situado a tres metros de altura.", a: "baloncesto", alt: ["basket", "basquet", "básquet", "basquetbol", "básquetbol"] },
  { l: "B", t: "e", n: 1, q: "Vehículo de dos ruedas que se mueve dando pedales.", a: "bicicleta", alt: ["bici"] },
  { l: "B", t: "e", n: 1, q: "Mamífero marino enorme que respira por un orificio en el lomo y canta bajo el agua.", a: "ballena" },
  { l: "B", t: "e", n: 2, q: "Músculo del brazo que se abulta cuando doblas el codo.", a: "bíceps", alt: ["biceps"] },
  { l: "B", t: "e", n: 2, q: "Campo del equipo blanco de la capital, que lleva el apellido de un mítico presidente del club.", a: "Bernabéu", alt: ["santiago bernabeu", "santiago bernabéu"] },

  // ---------- C ----------
  { l: "C", t: "e", n: 1, q: "Animal de cuatro patas que relincha y sobre el que se puede montar.", a: "caballo" },
  { l: "C", t: "e", n: 1, q: "Animal del desierto con una o dos jorobas.", a: "camello" },
  { l: "C", t: "e", n: 1, q: "Vehículo que viaja al espacio impulsado por fuego.", a: "cohete" },
  { l: "C", t: "e", n: 2, q: "Conjunto de piezas óseas que protege el cerebro.", a: "cráneo", alt: ["craneo"] },
  { l: "C", t: "e", n: 2, q: "Torneo europeo de clubes más importante, que se juega cada temporada.", a: "Champions", alt: ["champions league", "la champions", "liga de campeones"] },

  // ---------- D ----------
  { l: "D", t: "e", n: 1, q: "Cada uno de los cinco apéndices de la mano o del pie.", a: "dedo" },
  { l: "D", t: "e", n: 1, q: "Mamífero marino muy inteligente que salta sobre las olas y se comunica con chasquidos.", a: "delfín", alt: ["delfin"] },
  { l: "D", t: "e", n: 1, q: "Séptimo día de la semana en España.", a: "domingo" },
  { l: "D", t: "e", n: 2, q: "Músculo con forma de triángulo que cubre el hombro.", a: "deltoides", alt: ["deltoide"] },
  { l: "D", t: "e", n: 2, q: "Pintor surrealista nacido en Figueres, famoso por su bigote y por sus relojes derretidos.", a: "Dalí", alt: ["dali", "salvador dali", "salvador dalí"] },

  // ---------- E ----------
  { l: "E", t: "e", n: 1, q: "Deporte de invierno en el que te deslizas por las pistas de una estación con dos tablas largas en los pies.", a: "esquí", alt: ["esqui", "esquiar"] },
  { l: "E", t: "e", n: 1, q: "El animal terrestre más grande del mundo, con trompa y colmillos.", a: "elefante" },
  { l: "E", t: "e", n: 1, q: "Recinto con gradas donde juegan los equipos y los aficionados animan.", a: "estadio" },
  { l: "E", t: "e", n: 2, q: "Lesión por una torcedura que daña la articulación, muy frecuente en el tobillo.", a: "esguince" },
  { l: "E", t: "e", n: 2, q: "Línea imaginaria que divide el planeta en hemisferio norte y hemisferio sur.", a: "ecuador" },

  // ---------- F ----------
  { l: "F", t: "e", n: 1, q: "Deporte en el que dos equipos de once jugadores intentan meter un balón en la portería, sobre todo con los pies.", a: "fútbol", alt: ["futbol", "balompié", "balompie"] },
  { l: "F", t: "e", n: 1, q: "Videojuego en el que cien jugadores aterrizan en un mapa, construyen paredes y luchan hasta que queda uno.", a: "Fortnite" },
  { l: "F", t: "e", n: 1, q: "Mes más corto del calendario.", a: "febrero" },
  { l: "F", t: "e", n: 2, q: "Pieza ósea del muslo, la más larga y fuerte del cuerpo humano.", a: "fémur", alt: ["femur"] },
  { l: "F", t: "e", n: 2, q: "Profesional sanitario que ayuda a recuperarse de las lesiones con ejercicios y masajes.", a: "fisioterapeuta", alt: ["fisio", "fisioterapeuta deportivo", "fisioterapeuta deportiva"] },

  // ---------- G ----------
  { l: "G", t: "e", n: 1, q: "Animal doméstico que maúlla y caza ratones.", a: "gato" },
  { l: "G", t: "e", n: 1, q: "Cada vez que el balón entra en la portería se marca uno.", a: "gol" },
  { l: "G", t: "e", n: 1, q: "Primate enorme, fuerte y peludo que vive en los bosques de África.", a: "gorila" },
  { l: "G", t: "e", n: 2, q: "Músculo grande de la nalga, el que más usas al levantarte de una silla.", a: "glúteo", alt: ["gluteo", "gluteos", "glúteos", "glúteo mayor", "gluteo mayor"] },
  { l: "G", t: "e", n: 2, q: "País europeo cuna de los Juegos Olímpicos y de la democracia, con capital en Atenas.", a: "Grecia" },

  // ---------- H ----------
  { l: "H", t: "e", n: 1, q: "Agua congelada, dura y muy fría.", a: "hielo" },
  { l: "H", t: "e", n: 1, q: "Cada una de las piezas duras y blancas que forman el esqueleto.", a: "hueso" },
  { l: "H", t: "e", n: 1, q: "Lugar donde se atiende y se opera a los enfermos.", a: "hospital" },
  { l: "H", t: "e", n: 2, q: "Pieza ósea del brazo que va desde el hombro hasta el codo.", a: "húmero", alt: ["humero"] },
  { l: "H", t: "e", n: 2, q: "El elemento químico más ligero y abundante del universo; junto con el oxígeno forma el agua.", a: "hidrógeno", alt: ["hidrogeno"] },

  // ---------- I ----------
  { l: "I", t: "e", n: 1, q: "Trozo de terreno rodeado de agua por todas partes.", a: "isla" },
  { l: "I", t: "e", n: 1, q: "Centro de estudios al que se va después de la primaria, donde se cursa la ESO.", a: "instituto", alt: ["insti", "ies"] },
  { l: "I", t: "e", n: 1, q: "Animal pequeño de seis patas, como la hormiga, la mosca o el escarabajo.", a: "insecto" },
  { l: "I", t: "e", n: 2, q: "País de Asia, uno de los más poblados del mundo, con capital en Nueva Delhi.", a: "India" },
  { l: "I", t: "e", n: 2, q: "Tendencia de un cuerpo a mantener su reposo o su movimiento si nada lo cambia.", a: "inercia" },

  // ---------- J ----------
  { l: "J", t: "e", n: 1, q: "Animal africano de cuello larguísimo que come hojas de los árboles altos.", a: "jirafa" },
  { l: "J", t: "e", n: 1, q: "Terreno con plantas y flores junto a una casa.", a: "jardín", alt: ["jardin"] },
  { l: "J", t: "e", n: 1, q: "Alimento muy típico de nuestra gastronomía: pata de cerdo curada y cortada en lonchas finas.", a: "jamón", alt: ["jamon", "jamón serrano", "jamon serrano", "jamón ibérico", "jamon iberico"] },
  { l: "J", t: "e", n: 2, q: "El planeta más grande del sistema solar, famoso por su Gran Mancha Roja.", a: "Júpiter", alt: ["jupiter"] },
  { l: "J", t: "e", n: 2, q: "Mando con una palanca que se usa para controlar videojuegos.", a: "joystick", alt: ["yoistic", "palanca de mando"] },

  // ---------- L ----------
  { l: "L", t: "e", n: 1, q: "Rey de la selva, el felino con melena.", a: "león", alt: ["leon"] },
  { l: "L", t: "e", n: 1, q: "Objeto de madera con una mina de grafito para escribir y dibujar.", a: "lápiz", alt: ["lapiz"] },
  { l: "L", t: "e", n: 1, q: "Satélite natural que gira alrededor de nuestro planeta.", a: "luna" },
  { l: "L", t: "e", n: 2, q: "Banda fuerte y elástica que une dos piezas óseas en una articulación, como los cruzados de la rodilla.", a: "ligamento" },
  { l: "L", t: "e", n: 2, q: "Capital de Perú.", a: "Lima" },

  // ---------- M ----------
  { l: "M", t: "e", n: 1, q: "Capital de España, donde están el Museo del Prado y la Plaza Mayor.", a: "Madrid" },
  { l: "M", t: "e", n: 1, q: "Fruta redonda, roja, verde o amarilla, con la que se hacen la sidra y las tartas.", a: "manzana" },
  { l: "M", t: "e", n: 1, q: "Torneo que enfrenta a las selecciones nacionales y se celebra cada cuatro años.", a: "Mundial", alt: ["el mundial", "copa del mundo", "mundial de fútbol", "mundial de futbol"] },
  { l: "M", t: "e", n: 2, q: "Parte de la célula que produce energía; se la llama «la central energética».", a: "mitocondria", alt: ["mitocondrias"] },
  { l: "M", t: "e", n: 2, q: "Mar que baña las costas españolas del este y del sur.", a: "Mediterráneo", alt: ["mediterraneo", "mar mediterráneo", "mar mediterraneo"] },

  // ---------- N ----------
  { l: "N", t: "e", n: 1, q: "Copos blancos que caen del cielo en invierno y permiten esquiar.", a: "nieve" },
  { l: "N", t: "e", n: 1, q: "Símbolo con el que se cuenta, como el 3, el 7 o el 10.", a: "número", alt: ["numero", "cifra"] },
  { l: "N", t: "e", n: 1, q: "Masa blanca o gris de vapor de agua que flota en el cielo y a veces trae lluvia.", a: "nube" },
  { l: "N", t: "e", n: 2, q: "Célula del sistema nervioso que transmite los impulsos eléctricos al cerebro.", a: "neurona" },
  { l: "N", t: "e", n: 2, q: "Unidad con la que se mide la fuerza, en honor a un científico inglés.", a: "newton", alt: ["newtons", "newtón"] },

  // ---------- Ñ ----------
  { l: "Ñ", t: "c", n: 1, q: "Periodo de doce meses, de enero a diciembre.", a: "año", alt: ["ano"] },
  { l: "Ñ", t: "c", n: 1, q: "Idioma que hablamos en España y en gran parte de América.", a: "español", alt: ["espanol", "castellano"] },
  { l: "Ñ", t: "c", n: 1, q: "Gran elevación natural del terreno, como el Everest o el Teide.", a: "montaña", alt: ["montana"] },
  { l: "Ñ", t: "c", n: 2, q: "Persona con la que compartes clase, equipo o trabajo.", a: "compañero", alt: ["companero", "compañera", "companera"] },
  { l: "Ñ", t: "c", n: 2, q: "Marca o aviso que indica algo, como las de los semáforos o las de tráfico.", a: "señal", alt: ["senal"] },

  // ---------- O ----------
  { l: "O", t: "e", n: 1, q: "Animal de granja que da lana y hace «bee».", a: "oveja" },
  { l: "O", t: "e", n: 1, q: "Órgano con el que vemos.", a: "ojo" },
  { l: "O", t: "e", n: 1, q: "Animal grande y peludo al que le gusta la miel y que hiberna en invierno.", a: "oso" },
  { l: "O", t: "e", n: 2, q: "Monte donde, según la mitología griega, vivían los dioses.", a: "Olimpo", alt: ["monte olimpo"] },
  { l: "O", t: "e", n: 2, q: "Camino curvo que sigue un planeta alrededor de su estrella.", a: "órbita", alt: ["orbita"] },

  // ---------- P ----------
  { l: "P", t: "e", n: 1, q: "Jugador que defiende la portería y puede parar el balón con las manos.", a: "portero", alt: ["portera", "guardameta"] },
  { l: "P", t: "e", n: 1, q: "Objeto esférico con el que se juega en muchos deportes de equipo.", a: "pelota", alt: ["balón", "balon"] },
  { l: "P", t: "e", n: 1, q: "Ave que no vuela, vive en zonas muy frías y camina balanceándose.", a: "pingüino", alt: ["pinguino"] },
  { l: "P", t: "e", n: 2, q: "Pieza ósea larga y delgada de la pierna, situada junto a la tibia.", a: "peroné", alt: ["perone"] },
  { l: "P", t: "e", n: 2, q: "Cordillera que separa España de Francia.", a: "Pirineos", alt: ["los pirineos", "pirineo"] },

  // ---------- Q ----------
  { l: "Q", t: "e", n: 1, q: "Alimento hecho con leche cuajada; hay manchego, de bola, en lonchas...", a: "queso" },
  { l: "Q", t: "e", n: 1, q: "Cantidad que va justo después del catorce.", a: "quince", alt: ["15"] },
  { l: "Q", t: "e", n: 1, q: "Pequeña tienda en la calle donde se venden revistas, chucherías y periódicos.", a: "quiosco", alt: ["kiosco", "kiosko"] },
  { l: "Q", t: "e", n: 2, q: "Ciencia que estudia la composición de las sustancias y cómo reaccionan entre sí.", a: "química", alt: ["quimica"] },
  { l: "Q", t: "e", n: 2, q: "Sala de un centro sanitario donde se realizan las operaciones.", a: "quirófano", alt: ["quirofano"] },

  // ---------- R ----------
  { l: "R", t: "e", n: 1, q: "Aparato que da la hora y se lleva en la muñeca o cuelga de la pared.", a: "reloj" },
  { l: "R", t: "e", n: 1, q: "Pequeño roedor de orejas redondas y larga cola que vive en los agujeros de las casas.", a: "ratón", alt: ["raton"] },
  { l: "R", t: "e", n: 1, q: "Instrumento con cuerdas con el que se golpea la bola amarilla en el tenis.", a: "raqueta" },
  { l: "R", t: "e", n: 2, q: "Pieza ósea redonda y pequeña situada en la parte delantera de la rodilla.", a: "rótula", alt: ["rotula"] },
  { l: "R", t: "e", n: 2, q: "Movimiento cultural de los siglos XV y XVI que nació en Italia y renovó el arte y la ciencia.", a: "Renacimiento", alt: ["el renacimiento"] },

  // ---------- S ----------
  { l: "S", t: "e", n: 1, q: "Astro que nos da luz y calor y alrededor del cual giran los planetas.", a: "Sol", alt: ["el sol"] },
  { l: "S", t: "e", n: 1, q: "En deportes de red, como el tenis, el golpe con el que se inicia cada jugada.", a: "saque", alt: ["servicio"] },
  { l: "S", t: "e", n: 1, q: "Reptil sin patas que se arrastra; algunos, como la cobra, son venenosos.", a: "serpiente", alt: ["culebra"] },
  { l: "S", t: "e", n: 2, q: "Capital de Andalucía, famosa por la Giralda y por su Feria de Abril.", a: "Sevilla" },
  { l: "S", t: "e", n: 2, q: "Obra musical larga y compleja escrita para una orquesta.", a: "sinfonía", alt: ["sinfonia"] },

  // ---------- T ----------
  { l: "T", t: "e", n: 1, q: "Aparato que sirve para hablar con una persona que está lejos.", a: "teléfono", alt: ["telefono", "móvil", "movil"] },
  { l: "T", t: "e", n: 1, q: "Reptil con caparazón que camina muy despacio y puede vivir más de cien años.", a: "tortuga" },
  { l: "T", t: "e", n: 1, q: "Planeta en el que vivimos, el tercero desde nuestra estrella.", a: "Tierra", alt: ["la tierra"] },
  { l: "T", t: "e", n: 2, q: "Cordón resistente que une un músculo con el esqueleto.", a: "tendón", alt: ["tendon"] },
  { l: "T", t: "e", n: 2, q: "Ola gigantesca provocada por un terremoto bajo el mar.", a: "tsunami", alt: ["tsunamis", "maremoto"] },

  // ---------- U ----------
  { l: "U", t: "e", n: 1, q: "Fruta pequeña que crece en racimos; con ella se hace el vino y se toman doce en Nochevieja.", a: "uva" },
  { l: "U", t: "e", n: 1, q: "Parte dura y plana que cubre la punta de los dedos y hay que cortarse de vez en cuando.", a: "uña", alt: ["una"] },
  { l: "U", t: "e", n: 1, q: "Animal fantástico de crin de colores con un cuerno en la frente.", a: "unicornio" },
  { l: "U", t: "e", n: 2, q: "Planeta del sistema solar que gira «tumbado» de lado y se ve de color azul verdoso.", a: "Urano" },
  { l: "U", t: "e", n: 2, q: "País de Sudamérica, con capital en Montevideo, que ganó la primera Copa del Mundo, en 1930.", a: "Uruguay" },

  // ---------- V ----------
  { l: "V", t: "e", n: 1, q: "Deporte de equipo en el que se golpea el balón con las manos por encima de una red alta, sin dejar que toque el suelo.", a: "voleibol", alt: ["vóleibol", "voley", "vóley", "volei", "vólei", "volley", "volleyball", "balonvolea"] },
  { l: "V", t: "e", n: 1, q: "Estación más calurosa, con las vacaciones escolares.", a: "verano" },
  { l: "V", t: "e", n: 1, q: "Relieve que, al entrar en erupción, echa lava y ceniza.", a: "volcán", alt: ["volcan"] },
  { l: "V", t: "e", n: 2, q: "Cada uno de los huesos pequeños que forman la columna.", a: "vértebra", alt: ["vertebra"] },
  { l: "V", t: "e", n: 2, q: "Pintor sevillano de la corte de Felipe IV, autor de Las Meninas.", a: "Velázquez", alt: ["velazquez", "diego velázquez", "diego velazquez"] },

  // ---------- X ----------
  { l: "X", t: "e", n: 1, q: "Instrumento musical de láminas de madera o metal que se tocan con dos palillos.", a: "xilófono", alt: ["xilofono"] },
  { l: "X", t: "c", n: 1, q: "Coche con conductor que se toma en la calle y marca el precio en un contador.", a: "taxi" },
  { l: "X", t: "c", n: 1, q: "Prueba que haces en el cole para demostrar lo que has aprendido.", a: "examen" },
  { l: "X", t: "c", n: 2, q: "Pieza ósea de la cara donde se encajan los dientes; hay uno superior y otro inferior.", a: "maxilar" },
  { l: "X", t: "c", n: 2, q: "Movimiento de doblar una articulación, como las que haces en el gimnasio con los brazos.", a: "flexión", alt: ["flexion", "flexiones"] },

  // ---------- Y ----------
  { l: "Y", t: "e", n: 1, q: "Alimento hecho con leche fermentada que se toma con cuchara; los hay de fresa, de limón, naturales...", a: "yogur", alt: ["yogurt"] },
  { l: "Y", t: "e", n: 1, q: "Parte amarilla del huevo.", a: "yema" },
  { l: "Y", t: "e", n: 1, q: "Barco de recreo, normalmente de lujo, para pasear por el mar.", a: "yate" },
  { l: "Y", t: "e", n: 2, q: "Material blanco con el que se inmoviliza un brazo o una pierna rota.", a: "yeso", alt: ["escayola"] },
  { l: "Y", t: "e", n: 2, q: "Disciplina de origen indio que combina posturas, respiración y relajación.", a: "yoga" },

  // ---------- Z ----------
  { l: "Z", t: "e", n: 1, q: "Calzado que cubre el pie; los hay de cordones, de cuero, de tacón...", a: "zapato", alt: ["zapatilla", "zapatillas", "zapatos"] },
  { l: "Z", t: "e", n: 1, q: "Animal de cola larga y espesa, de pelo rojizo, que en los cuentos siempre es muy astuto.", a: "zorro", alt: ["zorra"] },
  { l: "Z", t: "e", n: 1, q: "Líquido que se obtiene al exprimir naranjas u otras frutas.", a: "zumo", alt: ["jugo"] },
  { l: "Z", t: "e", n: 2, q: "Exfutbolista francés, campeón del mundo en 1998, que luego entrenó a un gran club blanco de la capital.", a: "Zidane", alt: ["zinedine zidane", "zizou"] },
  { l: "Z", t: "e", n: 2, q: "Ciudad a orillas del río Ebro, capital de Aragón y famosa por la Basílica del Pilar.", a: "Zaragoza" }
];
