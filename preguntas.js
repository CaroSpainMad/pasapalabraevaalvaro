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
const BANCO_VERSION = 4;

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
  { l: "Q", t: "e", n: 1, q: "Cantidad que va justo después del 14.", a: "quince", alt: ["15"] },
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
  { l: "Z", t: "e", n: 2, q: "Ciudad a orillas del río Ebro, capital de Aragón y famosa por la Basílica del Pilar.", a: "Zaragoza" },

  // =====================================================================
  // PAQUETE 2 · cine, series, música y videojuegos (2 por letra)
  // =====================================================================
  { l: "A", t: "e", n: 1, q: "Película de Disney con un joven de Agrabah, una lámpara mágica, un genio azul y una alfombra voladora.", a: "Aladdín", alt: ["aladdin", "aladin", "aladino"] },
  { l: "A", t: "e", n: 2, q: "Película de James Cameron con unos seres azules llamados na'vi que viven en el planeta Pandora.", a: "Avatar" },
  { l: "B", t: "e", n: 1, q: "Personaje amarillo y cuadrado de dibujos animados que vive en una piña bajo el mar, en Fondo de Bikini.", a: "Bob Esponja", alt: ["bob", "bobesponja"] },
  { l: "B", t: "e", n: 2, q: "Cantante puertorriqueño de reguetón y trap que lleva en su nombre artístico el de un conejo.", a: "Bad Bunny", alt: ["badbunny"] },
  { l: "C", t: "e", n: 1, q: "Monstruo verde de un videojuego de bloques que se acerca sin hacer ruido y explota.", a: "Creeper", alt: ["crepper"] },
  { l: "C", t: "e", n: 2, q: "Película de Pixar sobre un niño mexicano, Miguel, que llega al mundo de los muertos durante el Día de Muertos.", a: "Coco" },
  { l: "D", t: "e", n: 1, q: "Serie de anime en la que Goku busca siete esferas mágicas para pedir un deseo.", a: "Dragon Ball", alt: ["dragonball", "dragon ball z", "bola de dragon", "bolas de dragon", "dragonball z"] },
  { l: "D", t: "e", n: 2, q: "Pez azul con muy mala memoria que ayuda a un pez payaso a encontrar a su padre en una película de Pixar.", a: "Dory" },
  { l: "E", t: "e", n: 1, q: "Reina de Arendelle que congela todo lo que toca, hermana de Anna, en una película de Disney.", a: "Elsa" },
  { l: "E", t: "e", n: 2, q: "Película de Disney sobre la familia Madrigal, en Colombia, donde cada miembro tiene un don mágico menos Mirabel.", a: "Encanto" },
  { l: "F", t: "e", n: 1, q: "Película de Disney de 2013 sobre dos hermanas de un reino helado, con un reno llamado Sven y un amigo llamado Olaf.", a: "Frozen", alt: ["frozen el reino del hielo", "el reino del hielo"] },
  { l: "F", t: "e", n: 2, q: "Piloto asturiano de Fórmula 1 que fue campeón del mundo en 2005 y en 2006.", a: "Fernando Alonso", alt: ["alonso", "nano alonso", "fernando"] },
  { l: "G", t: "e", n: 1, q: "Instrumento de seis cuerdas que se toca rasgueando o punteando, muy típico del flamenco.", a: "guitarra", alt: ["guitarra española", "guitarra clasica", "guitarra electrica"] },
  { l: "G", t: "e", n: 2, q: "Villano de dibujos animados de acento raro, padre adoptivo de tres niñas y jefe de unos ayudantes amarillos.", a: "Gru", alt: ["felonius gru"] },
  { l: "H", t: "e", n: 1, q: "Joven mago con una cicatriz en forma de rayo que estudia en el colegio de magia de Hogwarts.", a: "Harry Potter", alt: ["harry", "potter"] },
  { l: "H", t: "e", n: 2, q: "Superhéroe de Marvel de piel verde y fuerza enorme que se transforma cuando se enfada.", a: "Hulk", alt: ["el increible hulk"] },
  { l: "I", t: "e", n: 1, q: "Superhéroe de Marvel con armadura roja y dorada, que es el millonario Tony Stark.", a: "Iron Man", alt: ["ironman", "hombre de hierro"] },
  { l: "I", t: "e", n: 2, q: "Streamer vasco que organiza La Velada, un gran evento de boxeo entre creadores de contenido.", a: "Ibai", alt: ["ibai llanos"] },
  { l: "J", t: "e", n: 1, q: "Película en la que un parque de atracciones tiene dinosaurios creados en un laboratorio.", a: "Jurassic Park", alt: ["jurassic world", "parque jurasico", "jurassic", "jurasico park"] },
  { l: "J", t: "e", n: 2, q: "Pirata de «Piratas del Caribe» con sombrero y andar tambaleante, interpretado por Johnny Depp.", a: "Jack Sparrow", alt: ["capitan jack sparrow", "jack", "sparrow"] },
  { l: "L", t: "e", n: 1, q: "Juguete danés de piezas de plástico que se encajan para construir, con sus propias películas y videojuegos.", a: "Lego" },
  { l: "L", t: "e", n: 2, q: "Centrocampista croata, Balón de Oro en 2018, que jugó muchos años en el equipo blanco de la capital.", a: "Luka Modrić", alt: ["modric", "luka modric", "luka"] },
  { l: "M", t: "e", n: 1, q: "Videojuego de bloques en el que se pica, se construye y hay que sobrevivir a los monstruos de noche.", a: "Minecraft", alt: ["mine craft"] },
  { l: "M", t: "e", n: 2, q: "Delantero argentino que fue campeón del mundo con su selección en 2022.", a: "Messi", alt: ["lionel messi", "leo messi", "lionel"] },
  { l: "N", t: "e", n: 1, q: "Pececillo payaso de Pixar que se pierde lejos de casa y cuyo padre cruza el océano para encontrarlo.", a: "Nemo", alt: ["buscando a nemo"] },
  { l: "N", t: "e", n: 2, q: "Ninja de anime, rubio y con marcas en las mejillas, que sueña con llegar a ser Hokage.", a: "Naruto", alt: ["naruto uzumaki"] },
  { l: "Ñ", t: "c", n: 1, q: "Monstruo de un videojuego de bloques, de ocho patas y ojos rojos, que trepa por las paredes.", a: "araña", alt: ["arana"] },
  { l: "Ñ", t: "c", n: 2, q: "Juguete con forma de persona, como Woody y Buzz en una famosa película de Pixar.", a: "muñeco", alt: ["muneco", "muñeca", "muneca"] },
  { l: "O", t: "e", n: 1, q: "Robot gigante, líder de los Autobots en Transformers, que se convierte en camión.", a: "Optimus Prime", alt: ["optimus"] },
  { l: "O", t: "e", n: 2, q: "Instrumento de viento de forma ovalada y varios agujeros que toca Link en un famoso videojuego de Nintendo.", a: "ocarina" },
  { l: "P", t: "e", n: 1, q: "Ratoncito amarillo eléctrico, de mejillas rojas, mascota de Ash en una saga de criaturas de bolsillo.", a: "Pikachu" },
  { l: "P", t: "e", n: 2, q: "Joven semidiós hijo de Poseidón, protagonista de libros y series sobre los dioses griegos.", a: "Percy Jackson", alt: ["percy"] },
  { l: "Q", t: "e", n: 1, q: "Deporte de magos que se juega volando en escobas, con una bola dorada con alas llamada snitch.", a: "Quidditch", alt: ["quiddich", "quidich"] },
  { l: "Q", t: "e", n: 2, q: "Banda británica de rock cuyo cantante, Freddie Mercury, lucía un gran bigote.", a: "Queen" },
  { l: "R", t: "e", n: 1, q: "Plataforma de videojuegos donde cada jugador crea y comparte sus propios mundos con avatares de bloques.", a: "Roblox" },
  { l: "R", t: "e", n: 2, q: "Cantante catalana de flamenco y pop urbano, autora del álbum «Motomami».", a: "Rosalía", alt: ["rosalia"] },
  { l: "S", t: "e", n: 1, q: "Ogro verde de pantano que vive con un burro parlanchín y se enamora de Fiona.", a: "Shrek" },
  { l: "S", t: "e", n: 2, q: "Cantante colombiana nacida en Barranquilla, famosa por la canción «Hips Don't Lie».", a: "Shakira" },
  { l: "T", t: "e", n: 1, q: "Película de Pixar en la que los juguetes cobran vida cuando nadie los mira, con un vaquero y un astronauta.", a: "Toy Story", alt: ["toystory"] },
  { l: "T", t: "e", n: 2, q: "Cantante estadounidense de la gira Eras Tour, con millones de fans que intercambian pulseras de la amistad.", a: "Taylor Swift", alt: ["swift", "taylor"] },
  { l: "U", t: "e", n: 1, q: "Película de Pixar en la que un anciano ata miles de globos a su casa para viajar a Sudamérica.", a: "Up" },
  { l: "U", t: "e", n: 2, q: "Instrumento de cuerda pequeño, de cuatro cuerdas, típico de Hawái.", a: "ukelele", alt: ["ukulele"] },
  { l: "V", t: "e", n: 1, q: "Princesa polinesia de Disney que navega por el océano con el semidiós Maui para salvar a su pueblo.", a: "Vaiana", alt: ["moana"] },
  { l: "V", t: "e", n: 2, q: "Extremo brasileño del equipo blanco de la capital, autor del tanto en la final europea de 2022 contra el Liverpool.", a: "Vinícius", alt: ["vinicius", "vini", "vinicius junior", "vinicius jr", "vini jr"] },
  { l: "X", t: "e", n: 1, q: "Consola de videojuegos de Microsoft con un logo verde.", a: "Xbox", alt: ["x box"] },
  { l: "X", t: "e", n: 2, q: "Equipo de mutantes de Marvel con Lobezno y el profesor Charles Xavier.", a: "X-Men", alt: ["xmen", "x men", "los x-men"] },
  { l: "Y", t: "e", n: 1, q: "Dinosaurio verde que come con su larga lengua y acompaña a Mario.", a: "Yoshi" },
  { l: "Y", t: "e", n: 2, q: "Maestro jedi pequeño, verde y de orejas largas, de La guerra de las galaxias.", a: "Yoda", alt: ["maestro yoda"] },
  { l: "Z", t: "e", n: 1, q: "Princesa de Hyrule en una saga de Nintendo cuyo héroe, Link, la rescata una y otra vez.", a: "Zelda", alt: ["princesa zelda"] },
  { l: "Z", t: "e", n: 2, q: "Película de Disney con una coneja policía y un astuto estafador en una ciudad habitada solo por animales.", a: "Zootrópolis", alt: ["zootropolis", "zootopia"] },

  // =====================================================================
  // PAQUETE 3 · «¿Quién canta esta canción?» (éxitos actuales 2025-2026)
  // =====================================================================
  { l: "A", t: "e", n: 1, q: "¿Quién canta «Superestrella», uno de los éxitos de 2026 en España? Es una cantante de Barcelona, antigua concursante de «Operación Triunfo».", a: "Aitana" },
  { l: "A", t: "e", n: 2, q: "¿Quién canta «Yes, And?», la artista estadounidense de coleta alta que protagonizó «Wicked» como la bruja buena?", a: "Ariana Grande", alt: ["ariana", "grande"] },
  { l: "B", t: "e", n: 1, q: "¿Qué grupo surcoreano de siete miembros canta «Swim», el sencillo con el que volvió en 2026 tras casi cuatro años sin publicar?", a: "BTS", alt: ["bts army", "bangtan", "bangtan boys"] },
  { l: "B", t: "e", n: 2, q: "¿Quién canta «Birds of a Feather»? Cantante estadounidense de voz susurrada que ganó un Óscar por una canción de Barbie.", a: "Billie Eilish", alt: ["billie", "eilish"] },
  { l: "C", t: "e", n: 2, q: "¿Quién canta «Good Luck, Babe!»? Cantante estadounidense famosa por sus maquillajes y disfraces extravagantes en directo.", a: "Chappell Roan", alt: ["chapel roan", "chappel roan", "chappell"] },
  { l: "D", t: "e", n: 1, q: "¿Quién canta «Dance the Night», la canción de la película de la muñeca más famosa del cine? Es una cantante británica de origen albanés.", a: "Dua Lipa", alt: ["dua", "lipa"] },
  { l: "E", t: "e", n: 1, q: "¿Quién canta «Azizam», palabra persa que significa «mi querido»? Es un cantante pelirrojo británico que toca con pedal de loops.", a: "Ed Sheeran", alt: ["sheeran", "ed"] },
  { l: "F", t: "e", n: 2, q: "¿Quién canta «Feliz cumpleaños Ferxxo»? Cantante colombiano de Medellín que se hace llamar con ese apodo.", a: "Feid", alt: ["ferxxo", "feid ferxxo"] },
  { l: "H", t: "e", n: 1, q: "¿Qué grupo ficticio canta «Golden» en la película de Netflix sobre cazadoras de demonios que son estrellas del pop coreano?", a: "HUNTR/X", alt: ["huntrx", "huntr x", "huntr/x", "hunter x", "hunters", "huntr", "huntrix"] },
  { l: "I", t: "e", n: 2, q: "¿Quién canta «Si no estás»? Cantante de Málaga que se hizo famoso con esta canción en 2023.", a: "Iñigo Quintero", alt: ["iñigo", "íñigo quintero", "inigo quintero", "quintero"] },
  { l: "L", t: "e", n: 1, q: "¿Quién canta «Die With a Smile» junto a Bruno Mars? Cantante estadounidense de peinados y looks extravagantes.", a: "Lady Gaga", alt: ["gaga", "la gaga"] },
  { l: "L", t: "e", n: 2, q: "¿Quién canta «pa ti toa» junto a Ana Mena? Cantante y bailarina madrileña, famosa por su melena rosa.", a: "Lola Índigo", alt: ["lola indigo", "indigo", "lola"] },
  { l: "M", t: "e", n: 1, q: "¿Quién canta «Billie Jean»? El «rey del pop», famoso por el moonwalk y por llevar un guante brillante.", a: "Michael Jackson", alt: ["jackson", "michael", "mj"] },
  { l: "M", t: "e", n: 2, q: "¿Quién canta «La Bachata»? Cantante colombiano de Pereira, con muchos éxitos en las listas.", a: "Manuel Turizo", alt: ["turizo", "manuel"] },
  { l: "O", t: "e", n: 1, q: "¿Quién canta «the cure»? Cantante estadounidense de pop-rock que se hizo famosa con «drivers license» y «vampire».", a: "Olivia Rodrigo", alt: ["olivia", "rodrigo"] },
  { l: "Q", t: "e", n: 1, q: "¿Quién canta «La Graciosa» junto a Elvis Crespo, la canción más escuchada del estío de 2026 en España? Es un cantante canario.", a: "Quevedo" },
  { l: "R", t: "e", n: 2, q: "¿Quién canta «APT.» junto a Bruno Mars? Cantante neozelandesa-coreana, miembro de un famoso grupo femenino de cuatro integrantes.", a: "Rosé", alt: ["rose", "rosé de blackpink", "rose blackpink", "park chaeyoung"] },
  { l: "S", t: "e", n: 1, q: "¿Quién canta «Espresso»? Cantante estadounidense rubia, con flequillo, famosa por su gira «Short n' Sweet».", a: "Sabrina Carpenter", alt: ["sabrina", "carpenter"] },
  { l: "S", t: "e", n: 2, q: "¿Quién canta «Back to Friends»? Joven cantante estadounidense de pop-rock que se hizo viral en 2025.", a: "Sombr", alt: ["sombre"] },
  { l: "T", t: "e", n: 2, q: "¿Quién canta «Blinding Lights»? Cantante canadiense que actuó en la Super Bowl y es muy famoso por sus canciones de sintetizador de los 80.", a: "The Weeknd", alt: ["weeknd", "the weekend", "weekend", "abel tesfaye"] },

  // =====================================================================
  // PAQUETE 4 · Cálculo mental (suma, resta, multiplicación y división)
  // La respuesta se escribe con letras ("cuarenta y dos") o con cifras ("42").
  // =====================================================================
  { l: "C", t: "e", n: 1, q: "¿Cuánto es 28 dividido entre 7?", a: "cuatro", alt: ["4"] },
  { l: "C", t: "e", n: 1, q: "Un delantero marca 5 goles por partido durante 8 partidos. ¿Cuántos goles marca en total?", a: "cuarenta", alt: ["40"] },
  { l: "C", t: "e", n: 1, q: "¿Cuánto es 6 multiplicado por 8?", a: "cuarenta y ocho", alt: ["48"] },
  { l: "C", t: "e", n: 1, q: "¿Cuánto es 4 multiplicado por 25?", a: "cien", alt: ["100"] },
  { l: "C", t: "e", n: 2, q: "¿Cuánto es 15 multiplicado por 8?", a: "ciento veinte", alt: ["120"] },
  { l: "C", t: "e", n: 2, q: "Un club deportivo tiene 6 grupos de 25 niños. ¿Cuántos niños hay en total?", a: "ciento cincuenta", alt: ["150"] },
  { l: "D", t: "e", n: 1, q: "¿Cuánto es 18 dividido entre 9?", a: "dos", alt: ["2"] },
  { l: "D", t: "e", n: 1, q: "¿Cuánto es 5 más 7?", a: "doce", alt: ["12"] },
  { l: "D", t: "e", n: 1, q: "¿Cuánto es 3 multiplicado por 6?", a: "dieciocho", alt: ["18"] },
  { l: "D", t: "e", n: 2, q: "En una tienda hay 40 cajas con 5 balones en cada una. ¿Cuántos balones hay en total?", a: "doscientos", alt: ["200"] },
  { l: "O", t: "e", n: 1, q: "¿Cuánto es 72 dividido entre 9?", a: "ocho", alt: ["8"] },
  { l: "O", t: "e", n: 1, q: "Tenías 20 euros y gastas 9 en un helado. ¿Cuántos euros te quedan?", a: "once", alt: ["11"] },
  { l: "O", t: "e", n: 2, q: "¿Cuánto es 16 multiplicado por 5?", a: "ochenta", alt: ["80"] },
  { l: "O", t: "e", n: 2, q: "¿Cuánto es 40 multiplicado por 20?", a: "ochocientos", alt: ["800"] },
  { l: "S", t: "e", n: 1, q: "¿Cuánto es 54 dividido entre 9?", a: "seis", alt: ["6"] },
  { l: "S", t: "e", n: 1, q: "¿Cuánto es 35 dividido entre 5?", a: "siete", alt: ["7"] },
  { l: "S", t: "e", n: 2, q: "Una skin cuesta 700 pavos y tienes 630. ¿Cuántos pavos te faltan?", a: "setenta", alt: ["70"] },
  { l: "S", t: "e", n: 1, q: "Un partido dura 90 minutos y ya han pasado 30. ¿Cuántos minutos faltan?", a: "sesenta", alt: ["60"] },
  { l: "S", t: "e", n: 2, q: "¿Cuánto es 24 multiplicado por 25?", a: "seiscientos", alt: ["600"] },
  { l: "T", t: "e", n: 1, q: "¿Cuánto es 12 menos 9?", a: "tres", alt: ["3"] },
  { l: "T", t: "e", n: 1, q: "¿Cuánto es 20 menos 7?", a: "trece", alt: ["13"] },
  { l: "T", t: "e", n: 1, q: "¿Cuánto es 5 multiplicado por 6?", a: "treinta", alt: ["30"] },
  { l: "T", t: "e", n: 1, q: "¿Cuánto es 4 multiplicado por 9?", a: "treinta y seis", alt: ["36"] },
  { l: "T", t: "e", n: 2, q: "¿Cuánto es 15 multiplicado por 20?", a: "trescientos", alt: ["300"] },
  { l: "U", t: "e", n: 1, q: "¿Cuánto es 8 menos 7?", a: "uno", alt: ["1"] },
  { l: "V", t: "e", n: 1, q: "¿Cuánto es 4 multiplicado por 5?", a: "veinte", alt: ["20"] },
  { l: "V", t: "e", n: 2, q: "Se reparten 100 cromos a partes iguales entre 4 amigos. ¿Cuántos cromos recibe cada amigo?", a: "veinticinco", alt: ["25"] },
  { l: "V", t: "e", n: 1, q: "¿Cuánto es 3 multiplicado por 9?", a: "veintisiete", alt: ["27"] },
  { l: "N", t: "e", n: 1, q: "¿Cuánto es 9 multiplicado por 10?", a: "noventa", alt: ["90"] },
  { l: "N", t: "e", n: 2, q: "¿Cuánto es 33 multiplicado por 3?", a: "noventa y nueve", alt: ["99"] },
  { l: "N", t: "e", n: 2, q: "¿Cuánto es 30 multiplicado por 30?", a: "novecientos", alt: ["900"] },
  { l: "Q", t: "e", n: 2, q: "¿Cuánto es 25 multiplicado por 20?", a: "quinientos", alt: ["500"] },
  { l: "M", t: "e", n: 1, q: "¿Cuánto es 500 más 500?", a: "mil", alt: ["1000", "1.000", "1 000"] },
  { l: "A", t: "c", n: 1, q: "¿Cuánto es 25 más 25?", a: "cincuenta", alt: ["50"] },
  { l: "A", t: "c", n: 2, q: "¿Cuánto es 42 dividido entre 3?", a: "catorce", alt: ["14"] },
  { l: "E", t: "c", n: 1, q: "¿Cuánto es 9 más 8?", a: "diecisiete", alt: ["17"] },
  { l: "E", t: "c", n: 2, q: "¿Cuánto es 64 dividido entre 4?", a: "dieciséis", alt: ["16", "dieciseis"] },
  { l: "H", t: "c", n: 2, q: "¿Cuánto es 17 multiplicado por 5?", a: "ochenta y cinco", alt: ["85"] },
  { l: "H", t: "c", n: 2, q: "¿Cuánto es 12 multiplicado por 7?", a: "ochenta y cuatro", alt: ["84"] },
  { l: "I", t: "c", n: 1, q: "¿Cuánto es 45 dividido entre 9?", a: "cinco", alt: ["5"] },
  { l: "I", t: "c", n: 1, q: "¿Cuánto es 30 menos 11?", a: "diecinueve", alt: ["19"] },
  { l: "L", t: "c", n: 2, q: "¿Cuánto es 500 multiplicado por 4?", a: "dos mil", alt: ["2000", "2.000", "2 000"] },
  { l: "L", t: "c", n: 2, q: "¿Cuánto es 1 000 multiplicado por 100?", a: "cien mil", alt: ["100000", "100.000", "100 000"] },
  { l: "R", t: "c", n: 1, q: "¿Cuánto es 36 menos 36?", a: "cero", alt: ["0"] },
  { l: "R", t: "c", n: 2, q: "Se reparten 86 cromos a partes iguales entre 2 amigos. ¿Cuántos cromos recibe cada amigo?", a: "cuarenta y tres", alt: ["43"] },
  { l: "Y", t: "c", n: 1, q: "¿Cuánto es 7 multiplicado por 5?", a: "treinta y cinco", alt: ["35"] },
  { l: "Y", t: "c", n: 1, q: "¿Cuánto es 8 multiplicado por 8?", a: "sesenta y cuatro", alt: ["64"] },
  { l: "Z", t: "c", n: 1, q: "¿Cuánto es 100 dividido entre 10?", a: "diez", alt: ["10"] },
  { l: "U", t: "c", n: 1, q: "¿Cuánto es 3 multiplicado por 3?", a: "nueve", alt: ["9"] },
  { l: "U", t: "c", n: 1, q: "¿Cuánto es 3 multiplicado por 7?", a: "veintiuno", alt: ["21", "veintiún"] }
];
