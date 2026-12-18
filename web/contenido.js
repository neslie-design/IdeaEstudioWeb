/* ------------------------------------------------------------------
   CONTENIDO DE TU PÁGINA
   Este es el único archivo que necesitas tocar para cambiar textos,
   fotos y proyectos. Ábrelo con TextEdit, cambia lo que está entre
   comillas "así", guarda y recarga la página en el navegador.

   LO QUE FALTA QUE LLENES
   - contacto: tu ciudad, si quieres que aparezca al final de la página.
   - estudio: tu historia y cómo trabajas.
   - Los textos de los proyectos se escribieron viendo las fotos:
     corrígelos a tu gusto.

   SI AGREGAS O CAMBIAS FOTOS
   La página funciona igual. Para que además carguen rápido, pídele a
   Claude que corra "preparar-fotos.sh".

   PARA AGREGAR UN PROYECTO
   1. Crea una carpeta dentro de "img", por ejemplo: img/casa-lopez
   2. Pon ahí tus fotos o renders (JPG, unos 2000 px de ancho).
   3. Más abajo, copia un proyecto completo, desde su { hasta su },
      pégalo a continuación y cambia los datos.

   CUIDADO CON: las comillas y la coma al final de cada línea.
   ------------------------------------------------------------------ */

const CONTENIDO = {

  estudio: {
    nombre: "IdeaEstudio",
    frase: "Diseño interiores desde la planta hasta el último tirador. Cada proyecto empieza con la misma pregunta: qué va a pasar aquí todos los días.",
    titulo: "El estudio",
    texto: [
      "Aquí va tu historia: quién eres, dónde trabajas y qué te interesa de un espacio. Dos o tres frases bastan.",
      "Aquí, cómo trabajas: la primera visita, los planos, los modelos en 3D, la elección de materiales y el seguimiento de obra."
    ],
    servicios: ["Diseño de interiores", "Planos y modelos 3D", "Mobiliario a medida", "Dirección de obra"],
    foto: "img/live-aeropuerto/espejo.jpg",
    fotoDescripcion: "Espejo de arco junto a la ventana, bajo una lámpara de tela plisada"
  },

  contacto: {
    titulo: "Cuéntame tu proyecto",

    /* Escribe tu número a 10 dígitos, por ejemplo "55 1234 5678".
       Si no es de México, ponlo con su clave de país: "+34 612 345 678". */
    whatsapp: "56 2043 8869",
    whatsappBoton: "Escríbeme por WhatsApp",
    whatsappMensaje: "Hola, vi tu portafolio y me gustaría platicar contigo sobre un proyecto.",

    /* El saludo cuando te escriben desde la página de un proyecto.
       {proyecto} se cambia solo por el nombre del que estaban viendo. */
    whatsappMensajeProyecto: "Hola, vi el proyecto {proyecto} en tu portafolio y me gustaría platicar contigo.",

    /* Para quitar cualquiera de estos, déjalo vacío: "" */
    correo: "idea_estudio@outlook.com",
    instagram: "ideaestudiointerior",
    tiktok: "ideaestudio0",
    ciudad: ""
  },

  /* Los proyectos que se van alternando al abrir la página, por su id. */
  carrusel: ["live-aeropuerto", "tepeyac", "proyecto-casa", "vallejo", "roma-norte"],

  /* Las tarjetas de la portada. "proyecto" es el id del proyecto que abre. */
  tarjetas: [
    { titulo: "Recámaras",        frase: "Luz detrás de la cabecera",   foto: "img/live-aeropuerto/lampara.jpg",      proyecto: "live-aeropuerto", enfoque: "50% 35%" },
    { titulo: "Cocinas",          frase: "Hasta el último rincón",      foto: "img/cocina-laura/general.jpg",         proyecto: "cocina-laura", enfoque: "50% 55%" },
    { titulo: "Comedores",        frase: "La mesa como centro",         foto: "img/proyecto-casa/comedor.jpg",        proyecto: "proyecto-casa" },
    { titulo: "Barras",           frase: "Entre la cocina y la sala",   foto: "img/live-aeropuerto/barra-y-cafe.jpg", proyecto: "live-aeropuerto" },
    { titulo: "Muebles a medida", frase: "Madera, piedra y guardado",   foto: "img/proyecto-casa/repisas.jpg",        proyecto: "proyecto-casa" },
    { titulo: "Salas",            frase: "Rincones que se usan",        foto: "img/roma-norte/detalle.jpg",           proyecto: "roma-norte" },
    { titulo: "Clósets",          frase: "Vidrio ahumado y madera",     foto: "img/live-aeropuerto/closet.jpg",       proyecto: "live-aeropuerto" },
    { titulo: "Consultorios",     frase: "Calma desde la entrada",      foto: "img/consultorio/sillon.jpg",           proyecto: "consultorio", enfoque: "50% 80%" }
  ],

  /* La sección "Del plano al espacio" de la portada.
     El dibujo se trazó encima de tu foto. Si tienes el de SketchUp,
     exporta la misma escena con estilo de líneas y con render, y cambia
     "dibujo" y "foto": los dos deben tener el mismo encuadre.
     Para quitar la sección, borra desde "plano: {" hasta su "}," y
     escribe: plano: null, */
  plano: {
    titulo: "Del plano al espacio",
    pasos: ["Primero, el dibujo", "Después, el lugar"],
    texto: "Arrastra la línea para volver al dibujo.",
    dibujo: "img/live-aeropuerto/recamara-dibujo.svg",
    foto: "img/live-aeropuerto/recamara.jpg",
    descripcion: "Recámara con cabecera de madera clara, burós flotantes y lámpara de tela",
    enfoque: "50% 25%",
    proyecto: "live-aeropuerto"
  },

  /* Cinco fotos de detalle, en este orden: grande, horizontal, chica,
     chica y mediana. */
  detalles: {
    titulo: "De cerca",
    fotos: [
      { foto: "img/cocina-laura/fregadero.jpg",    texto: "Una línea de luz bajo la alacena",  proyecto: "cocina-laura", enfoque: "50% 45%" },
      { foto: "img/live-aeropuerto/mesa.jpg",      texto: "Negro mate a contraluz",            proyecto: "live-aeropuerto" },
      { foto: "img/proyecto-casa/espejos.jpg",     texto: "Tres espejos, ninguno igual",       proyecto: "proyecto-casa", enfoque: "50% 45%" },
      { foto: "img/vallejo/barra-liston.jpg",      texto: "Latón sobre la barra",              proyecto: "vallejo", enfoque: "65% 22%" },
      { foto: "img/live-aeropuerto/cafe.jpg",      texto: "El rincón del café",                proyecto: "live-aeropuerto", enfoque: "50% 42%" }
    ]
  },

  /* Los proyectos, en el orden en que quieres que aparezcan.

     id ............ nombre corto sin espacios ni acentos, único
     color ......... el color del proyecto; tiñe su ficha y su fila
     colorTexto .... color del texto encima (claro u oscuro)
     portada ....... una foto horizontal "foto.jpg", o dos o tres
                     verticales ["una.jpg", "otra.jpg"], lado a lado
     portadaVertical foto vertical para celular (opcional)
     fila .......... 2 o 3 fotos para la lista de proyectos
     destacado ..... true si quieres que ocupe una pantalla en portada
     pantalla ...... las fotos de esa pantalla (igual que "portada")
     oculto ........ true para guardarlo sin que aparezca en la página
     enfoque ....... opcional, junto a una foto: qué parte conservar al
                     recortarla. "50% 20%" = centro, hacia arriba
     ciudad, anio y superficie se pueden dejar vacíos: ""

     paginas es el recorrido del proyecto, como una revista. Puedes usar:
       { forma: "completa", foto, descripcion }       a todo el ancho
       { forma: "centrada", foto, descripcion }       con aire alrededor
       { forma: "doble",    fotos: [{ foto, descripcion }, { ... }] }  dos o tres
       { forma: "desfase",  fotos: [{ ... }, { ... }] }  una grande, una chica
       { forma: "nota",     foto, descripcion, texto }   foto y texto al lado
       { forma: "texto",    texto }                                        */
  proyectos: [

    {
      id: "live-aeropuerto",
      nombre: "Live Aeropuerto",
      tipo: "Residencial",
      ciudad: "",
      anio: "",
      superficie: "",
      color: "#c79d6a",
      colorTexto: "#1b150e",
      resumen: "Un departamento compacto resuelto con dos acabados: negro y madera clara. Aparecen en la barra, en el rincón del café y en el clóset, siempre juntos.",
      carpeta: "img/live-aeropuerto/",
      portada: ["barra.jpg", "recamara-closet.jpg"],
      pantalla: "cabecera.jpg",
      fila: ["barra.jpg", "cafe.jpg", "recamara-closet.jpg"],
      destacado: true,
      paginas: [
        { forma: "desfase", fotos: [
          { foto: "barra-y-cafe.jpg", descripcion: "Barra de madera con bancos negros y cava suspendida del techo", enfoque: "50% 40%" },
          { foto: "cafe.jpg", descripcion: "Mueble negro con repisas iluminadas, cafetera y mesa plegable para dos", enfoque: "50% 45%" }
        ] },
        { forma: "texto", texto: "La cava cuelga sobre la barra y las copas quedan a la mano. Nada de eso ocupa piso." },
        { forma: "completa", foto: "mesa.jpg", descripcion: "Mesa redonda negra entre el sofá gris y el mueble de televisión" },
        { forma: "doble", fotos: [
          { foto: "sala.jpg", descripcion: "Sala con lámpara de globos ahumados, espejo redondo y mueble del café al fondo" },
          { foto: "sala-amplia.jpg", descripcion: "Sala completa con sofá gris, mesas negras y puf tejido" }
        ] },
        { forma: "nota", foto: "closet.jpg", descripcion: "Clóset de madera clara con puertas corredizas de vidrio ahumado", enfoque: "50% 45%", texto: "El vidrio ahumado deja adivinar el interior sin mostrarlo todo." },
        { forma: "completa", foto: "cabecera.jpg", descripcion: "Cabecera de madera clara con luz escondida en el borde superior" },
        { forma: "desfase", fotos: [
          { foto: "lampara.jpg", descripcion: "Recámara de frente con lámpara de tela plisada y burós flotantes" },
          { foto: "espejo.jpg", descripcion: "Espejo de arco junto a la ventana" }
        ] },
        { forma: "plano", dibujo: "recamara-dibujo.svg", foto: "recamara.jpg", descripcion: "La recámara, del dibujo al espacio terminado", enfoque: "50% 25%" },
        { forma: "doble", fotos: [
          { foto: "recamara-amplia.jpg", descripcion: "Cama sobre base flotante de madera y espejo de arco" },
          { foto: "recamara-closet.jpg", descripcion: "Cama y clóset de vidrio ahumado bajo la lámpara de tela" }
        ] },
        { forma: "centrada", foto: "barra.jpg", descripcion: "Cocina negra y madera clara con barra, cava y copas colgantes", enfoque: "50% 45%" }
      ]
    },

    {
      id: "tepeyac",
      nombre: "Tepeyac",
      tipo: "Residencial",
      ciudad: "",
      anio: "",
      superficie: "",
      color: "#272b38",
      colorTexto: "#f1e4c8",
      resumen: "Sala, comedor y cocina en una sola vista. El dorado los une: está en el cuadro, en el marco del espejo y en las lámparas de la barra.",
      carpeta: "img/tepeyac/",
      portada: ["comedor.jpg", "cocina.jpg"],
      pantalla: ["sofa.jpg", "espejo.jpg", "sala.jpg"],
      fila: ["comedor.jpg", "espejo.jpg", "sala.jpg"],
      destacado: true,
      paginas: [
        { forma: "nota", foto: "sofa.jpg", descripcion: "Sofá curvo color arena con cojines de textura", enfoque: "50% 62%", texto: "Un sofá sin esquinas en una planta llena de ellas." },
        { forma: "doble", fotos: [
          { foto: "comedor.jpg", descripcion: "Comedor con sillas de terciopelo verde y cuadro de hojas doradas" },
          { foto: "espejo.jpg", descripcion: "Espejo de arco que refleja el comedor, junto a una orquídea" },
          { foto: "sala.jpg", descripcion: "Vista desde la sala hacia el comedor y la cocina" }
        ] },
        { forma: "texto", texto: "El espejo de arco queda frente al comedor y lo repite. La mesa y el cuadro se ven desde los dos lados de la sala." },
        { forma: "centrada", foto: "cocina.jpg", descripcion: "Barra de madera oscura con cubierta de piedra y dos lámparas de globo", enfoque: "50% 35%" }
      ]
    },

    {
      id: "proyecto-casa",
      nombre: "Proyecto Casa",
      tipo: "Residencial",
      ciudad: "",
      anio: "",
      superficie: "",
      color: "#3b2a21",
      colorTexto: "#f5efe8",
      resumen: "Comedor y sala comparten un mismo espacio. El negro veteado de la mesa vuelve a aparecer en el muro del fondo, enmarcado en madera oscura.",
      carpeta: "img/proyecto-casa/",
      portada: ["comedor.jpg", "mueble.jpg"],
      fila: ["mueble.jpg", "comedor.jpg", "repisas.jpg"],
      destacado: false,
      paginas: [
        { forma: "desfase", fotos: [
          { foto: "repisas.jpg", descripcion: "Repisas de madera oscura con jarrones y velas junto al panel negro veteado" },
          { foto: "espejos.jpg", descripcion: "Tres espejos orgánicos sobre el muro del comedor", enfoque: "50% 45%" }
        ] },
        { forma: "texto", texto: "La luz cálida va escondida detrás de la madera. De día el mueble es un muro; de noche se vuelve la lámpara de la sala." },
        { forma: "completa", foto: "vista-general.jpg", descripcion: "La sala vista desde el comedor, con el mueble iluminado al fondo", enfoque: "50% 46%" },
        { forma: "doble", fotos: [
          { foto: "comedor.jpg", descripcion: "Comedor de seis sillas con mesa negra veteada y lámpara de globos ahumados" },
          { foto: "mueble.jpg", descripcion: "Mueble de televisión a medida en madera oscura y panel negro veteado" }
        ] }
      ]
    },

    {
      id: "vallejo",
      nombre: "Vallejo",
      tipo: "Residencial",
      ciudad: "",
      anio: "",
      superficie: "",
      color: "#8a4a2a",
      colorTexto: "#fdf3ea",
      resumen: "Un muro de listones de madera ordena la sala. El mismo acabado sube sobre la barra y acompaña al espejo, para que todo se lea como una sola pieza.",
      carpeta: "img/vallejo/",
      portada: ["sala-comedor.jpg", "espejo.jpg"],
      pantalla: ["muro.jpg", "barra.jpg"],
      fila: ["sala-comedor.jpg", "muro.jpg", "barra.jpg"],
      destacado: true,
      paginas: [
        { forma: "desfase", fotos: [
          { foto: "muro.jpg", descripcion: "Muro de listones de madera con repisa iluminada y mueble flotante blanco" },
          { foto: "espejo.jpg", descripcion: "Espejo de piso a techo con luz perimetral junto al sofá gris", enfoque: "70% 60%" }
        ] },
        { forma: "texto", texto: "La luz va escondida en la repisa y detrás del espejo. Dibuja el contorno de las cosas cuando todo lo demás se apaga." },
        { forma: "doble", fotos: [
          { foto: "barra.jpg", descripcion: "Barra blanca con base gris y dos lámparas de latón" },
          { foto: "sala-comedor.jpg", descripcion: "Sala y comedor vistos desde la barra" }
        ] },
        { forma: "nota", foto: "barra-liston.jpg", descripcion: "Barra vista desde la sala, entre el sofá y el muro de listones", enfoque: "50% 45%", texto: "La barra separa la cocina sin cerrarla. En la cabecera, el mueble se vuelve repisa." },
        { forma: "centrada", foto: "muro-frente.jpg", descripcion: "El muro de listones visto de frente", enfoque: "50% 45%" }
      ]
    },

    {
      id: "roma-norte",
      nombre: "Roma Norte",
      tipo: "Residencial",
      ciudad: "",
      anio: "",
      superficie: "",
      color: "#2f4a3c",
      colorTexto: "#f2f4ec",
      resumen: "Un departamento abierto a su terraza. Un solo mueble de madera clara recorre el muro y resuelve guardado, repisas y televisión.",
      carpeta: "img/roma-norte/",
      portada: "sala-terraza.jpg",
      portadaVertical: "detalle.jpg",
      fila: ["sala-terraza.jpg", "detalle.jpg"],
      destacado: false,
      paginas: [
        { forma: "nota", foto: "sala-cama.jpg", descripcion: "Sala con el sofá abierto como cama, mueble de madera clara y piezas de cerámica en el muro", texto: "El sofá se abre y la sala se vuelve recámara. Nada más tiene que moverse de lugar." },
        { forma: "centrada", foto: "detalle.jpg", descripcion: "Mesa redonda con florero verde frente al mueble de madera clara" },
        { forma: "completa", foto: "sala-terraza.jpg", descripcion: "Sala con ventanal hacia una terraza con plantas" }
      ]
    },

    {
      id: "consultorio",
      nombre: "Consultorio Médico",
      tipo: "Salud",
      ciudad: "",
      anio: "",
      superficie: "",
      color: "#d9c8b3",
      colorTexto: "#2a2119",
      resumen: "Un consultorio que no se siente clínico. Tonos crema, listones de madera clara y un espejo de piso a techo que duplica la luz de la ventana.",
      carpeta: "img/consultorio/",
      portada: ["sillon.jpg", "camilla.jpg"],
      pantalla: ["frente.jpg", "espejo.jpg", "cabina.jpg"],
      fila: ["camilla.jpg", "sillon.jpg", "espejo.jpg"],
      destacado: true,
      paginas: [
        { forma: "desfase", fotos: [
          { foto: "frente.jpg", descripcion: "Camilla color crema frente a los muebles de madera clara" },
          { foto: "sillon.jpg", descripcion: "Sillón curvo blanco sobre un tapete de líneas onduladas", enfoque: "50% 85%" }
        ] },
        { forma: "texto", texto: "Un muro veteado separa la espera de la consulta sin llegar al techo. La luz pasa de un lado al otro." },
        { forma: "doble", fotos: [
          { foto: "camilla.jpg", descripcion: "Camilla junto al espejo enmarcado con listones de madera" },
          { foto: "espejo.jpg", descripcion: "Espejo de piso a techo que refleja el consultorio" }
        ] },
        { forma: "nota", foto: "cabina.jpg", descripcion: "Vista general de la cabina con muebles altos y luz bajo la repisa", enfoque: "50% 60%", texto: "Las puertas lisas guardan todo lo clínico. A la vista queda solo lo necesario." }
      ]
    },

    {
      id: "cocina-laura",
      nombre: "Cocina Laura",
      tipo: "Cocinas",
      ciudad: "",
      anio: "",
      superficie: "",
      color: "#48596a",
      colorTexto: "#f2f4f5",
      resumen: "Una cocina en escuadra que aprovecha las paredes hasta el techo. Gris claro arriba, madera abajo y una línea de luz entre los dos.",
      carpeta: "img/cocina-laura/",
      portada: ["general.jpg", "fregadero.jpg"],
      fila: ["esquina.jpg", "fregadero.jpg"],
      destacado: false,
      paginas: [
        { forma: "desfase", fotos: [
          { foto: "general.jpg", descripcion: "Cocina en escuadra con puertas gris claro, cajones de madera y cubierta veteada", enfoque: "50% 60%" },
          { foto: "fregadero.jpg", descripcion: "Tarja y llave negras bajo la línea de luz", enfoque: "50% 40%" }
        ] },
        { forma: "texto", texto: "Las puertas no llevan jaladeras. La única a la vista es la del mueble alto, en negro, igual que la tarja y la llave." },
        { forma: "centrada", foto: "esquina.jpg", descripcion: "La esquina de la cocina con el mueble alto de madera en primer plano", enfoque: "50% 55%" }
      ]
    },

    /* Guardado: su carpeta ya no está en "Proyectos". Para volver a
       mostrarlo, borra la línea oculto: true. */
    {
      id: "proyecto-tania",
      oculto: true,
      nombre: "Proyecto Tania",
      tipo: "Residencial",
      ciudad: "",
      anio: "",
      superficie: "",
      color: "#9a5636",
      colorTexto: "#fdf5ee",
      resumen: "Una planta larga ordenada con madera. El mismo listón viste la barra, sube al techo y reaparece en el mueble de la sala.",
      carpeta: "img/proyecto-tania/",
      portada: ["barra.jpg", "sala-comedor.jpg"],
      fila: ["barra.jpg", "sala-comedor.jpg", "mueble.jpg"],
      destacado: false,
      paginas: [
        { forma: "doble", fotos: [
          { foto: "comedor.jpg", descripcion: "Mesa redonda de acabado mármol blanco con sillas claras y base dorada" },
          { foto: "mueble.jpg", descripcion: "Mueble de televisión con listones de madera y repisas laterales" }
        ] },
        { forma: "texto", texto: "Cobre en la barra, dorado en el comedor. Los metales marcan cada zona sin levantar un solo muro." },
        { forma: "nota", foto: "barra.jpg", descripcion: "Barra con listones de madera, lámparas de cobre y bancos altos", enfoque: "50% 55%", texto: "La barra separa la cocina sin cerrarla: desde aquí se alcanza a ver hasta la ventana de la sala." },
        { forma: "centrada", foto: "sala-comedor.jpg", descripcion: "Sala y comedor con espejo redondo y árbol de flores rosas" }
      ]
    }

  ]
};
