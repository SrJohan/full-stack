// Lo escribe herramientas/web-datos.mjs a partir del contenido del juego
const DATOS = {
  "modulos": [
    {
      "nombre": "Programación",
      "mundos": [
        {
          "nombre": "La cafetería de Java",
          "jefe": "Doña Compila",
          "dibujo": "cafetera",
          "frase": "Aquí se sirve café perfecto o no se sirve. Enséñame ese código."
        }
      ]
    },
    {
      "nombre": "Python",
      "mundos": [
        {
          "nombre": "El nido de la pitón",
          "jefe": "Madre Pitón",
          "dibujo": "madrepiton",
          "frase": "Sssí, pasad. Una línea detrás de otra, sin empujar."
        },
        {
          "nombre": "El río que da vueltas",
          "jefe": "Rey Uróboros",
          "dibujo": "noriax",
          "frase": "Mientras tenga hambre, me como la cola. ¿Ya os lo he dicho?"
        },
        {
          "nombre": "El mercado de cajones",
          "jefe": "Doña Colección",
          "dibujo": "mercader",
          "frase": "¡Bienvenidos! Aquí todo tiene su estante."
        },
        {
          "nombre": "El árbol de las llamadas",
          "jefe": "Abuelo Recursivo",
          "dibujo": "recursor",
          "frase": "Para ganarme tienes que ganar a uno más pequeño que yo."
        },
        {
          "nombre": "La cueva de las trazas",
          "jefe": "La Gran Excepción",
          "dibujo": "excepcion",
          "frase": "Soy todo lo que no pensaste que podía pasar."
        },
        {
          "nombre": "El templo de los moldes",
          "jefe": "El Gran Alfarero",
          "dibujo": "alfarero",
          "frase": "Cuarenta Puntos y Comas. Obedientes. Sin preguntas."
        }
      ]
    },
    {
      "nombre": "Entorno Cliente",
      "mundos": [
        {
          "nombre": "La era del Monolito",
          "jefe": "El Monolito",
          "dibujo": "monolito",
          "frase": "SOY UNA SOLA PIEZA. TODO ESTÁ DENTRO DE MÍ."
        },
        {
          "nombre": "El circo de Don Igual",
          "jefe": "Don Igual",
          "dibujo": "igual",
          "frase": "¡Pasen, pasen! ¡En mi circo todos son iguales!"
        },
        {
          "nombre": "El reino colgante",
          "jefe": "El DOMinador",
          "dibujo": "domi",
          "frase": "EN MI REINO TODOS SOIS NODOS."
        },
        {
          "nombre": "El taller de Splice",
          "jefe": "Splice",
          "dibujo": "splice",
          "frase": "Pasa a mi taller. ¿Traes un array entero? No por mucho tiempo."
        },
        {
          "nombre": "La fiesta de Regex",
          "jefe": "Regex",
          "dibujo": "regex",
          "frase": "¡/^pasa.*$/i! Traducido: ¡pasa, que empieza la fiesta!"
        },
        {
          "nombre": "La estación Promesa",
          "jefe": "El Expreso Pendiente",
          "dibujo": "expreso",
          "frase": "SOY EL EXPRESO PENDIENTE. PROMETÍ LLEGAR. NO DIJE CUÁNDO."
        }
      ]
    },
    {
      "nombre": "Entorno Servidor",
      "mundos": [
        {
          "nombre": "El restaurante 500",
          "jefe": "Chef 500",
          "dibujo": "chef500",
          "frase": "¡MI COCINA, MIS ERRORES!"
        },
        {
          "nombre": "La imprenta nocturna",
          "jefe": "Doña Dólar",
          "dibujo": "dolar",
          "frase": "SOY DOÑA DÓLAR. VOY DELANTE DE TODAS LAS VARIABLES."
        },
        {
          "nombre": "La aduana de los formularios",
          "jefe": "El Aduanero POST",
          "dibujo": "aduanero",
          "frase": "¿ALGO QUE DECLARAR? LAS VARIABLES, CON SU DÓLAR."
        },
        {
          "nombre": "El hotel Sesión",
          "jefe": "El Conserje",
          "dibujo": "conserje",
          "frase": "BUENAS NOCHES. ¿SU NOMBRE? ¿SU CLAVE? NO ME LA DIGA: PÁSELA POR LA PICADORA."
        },
        {
          "nombre": "La mina de datos",
          "jefe": "La Reina de las Tablas",
          "dibujo": "reinatabla",
          "frase": "SOY LA REINA DE LAS TABLAS. TODO LO QUE EXISTE TIENE UNA FILA AQUÍ ABAJO."
        },
        {
          "nombre": "La pastelería de tres capas",
          "jefe": "La Gran Tarta MVC",
          "dibujo": "tartamvc",
          "frase": "TRES CAPAS, UN SOLO CUERPO. ¿CUÁL VAS A MORDER PRIMERO?"
        },
        {
          "nombre": "Correos de otro mundo",
          "jefe": "La Paloma Mayor",
          "dibujo": "palomarest",
          "frase": "SOY LA PALOMA MAYOR. LLEVO MENSAJES ENTRE TODOS LOS SERVIDORES DEL MUNDO."
        }
      ]
    },
    {
      "nombre": "Despliegue",
      "mundos": [
        {
          "nombre": "El puerto de salida",
          "jefe": "Leviatán Monolito",
          "dibujo": "leviatan",
          "frase": "Todo soy yo. Si toco una parte, tiembla el puerto."
        },
        {
          "nombre": "La torre del guardián",
          "jefe": "El Faro Ciego",
          "dibujo": "faro",
          "frase": "Soy el único que distingue los barcos. Sin nombre no hay puerto."
        },
        {
          "nombre": "La fragua de Tomcat",
          "jefe": "El Herrero Loco",
          "dibujo": "herrero",
          "frase": "Forjo en viernes y sin pruebas. ¿Algún problema?"
        },
        {
          "nombre": "El túnel de los fardos",
          "jefe": "El Pirata Anónimo",
          "dibujo": "pirata",
          "frase": "Entro sin nombre y salgo con todo."
        },
        {
          "nombre": "La casa de los nombres",
          "jefe": "El Gran Registrador",
          "dibujo": "bibliotecario",
          "frase": "Sin nombre no existes. Y el tuyo lo guardo yo."
        },
        {
          "nombre": "El archivo de las versiones",
          "jefe": "El Borrador de Historia",
          "dibujo": "escribajefe",
          "frase": "He borrado vuestra historia. Nada ocurrió."
        }
      ]
    },
    {
      "nombre": "Interfaces",
      "mundos": [
        {
          "nombre": "El telón y los bocetos",
          "jefe": "Maese Desorden",
          "dibujo": "caos",
          "frase": "Aquí cada botón vive donde quiere. ¿Lo encuentras?"
        },
        {
          "nombre": "El taller de vestuario",
          "jefe": "El Sastre Descosido",
          "dibujo": "sastre",
          "frase": "Cose tu estilo como quieras. Yo lo sobrescribo."
        },
        {
          "nombre": "El cuarto del proyector",
          "jefe": "El Proyeccionista",
          "dibujo": "proyeccionista",
          "frase": "Sesión sin subtítulos. Si no oyes, mala suerte."
        },
        {
          "nombre": "El escenario de los botones",
          "jefe": "El Titiritero",
          "dibujo": "titiritero",
          "frase": "Yo muevo los hilos. Cada clic es mío."
        },
        {
          "nombre": "El teatro abierto",
          "jefe": "El Portero Excluyente",
          "dibujo": "guardian",
          "frase": "Aquí se entra con buena vista, buen oído y ratón."
        },
        {
          "nombre": "El estreno general",
          "jefe": "El Gran Confuso",
          "dibujo": "critico",
          "frase": "He rediseñado todo anoche. Nadie lo ha probado."
        }
      ]
    },
    {
      "nombre": "Bases de datos",
      "mundos": [
        {
          "nombre": "El archivo de Doña Clave",
          "jefe": "Doña Clave",
          "dibujo": "bibliotecario",
          "frase": "En mi archivo cada ficha tiene un número. ¿Cuál es el tuyo?"
        }
      ]
    },
    {
      "nombre": "Sistemas",
      "mundos": [
        {
          "nombre": "El taller de Maese Soldador",
          "jefe": "Maese Soldador",
          "dibujo": "herrero",
          "frase": "En mi taller no se fuerza ninguna pieza. ¿Sabes dónde va esa RAM?"
        }
      ]
    },
    {
      "nombre": "Entornos",
      "mundos": [
        {
          "nombre": "El obrador del Alfarero",
          "jefe": "El Maestro Alfarero",
          "dibujo": "alfarero",
          "frase": "Un programa es como un botijo: se piensa antes de meterlo al horno."
        }
      ]
    },
    {
      "nombre": "Marcas",
      "mundos": [
        {
          "nombre": "La imprenta de Don Cajista",
          "jefe": "Don Cajista",
          "dibujo": "escribajefe",
          "frase": "En mi imprenta todo lo que se abre, se cierra. Incluida la puerta."
        }
      ]
    }
  ],
  "mano": [
    {
      "dibujo": "mono",
      "titulo": "Monolito",
      "pregunta": "El monolito estornuda: una pieza falla. ¿Qué puede pasarle a la app?",
      "opciones": [
        "Que caiga la aplicación entera",
        "Que solo falle esa pieza",
        "Que se arregle sola"
      ],
      "explicacion": "En un monolito todo va junto en un solo bloque: un fallo grave en una parte puede tumbarlo todo."
    },
    {
      "dibujo": "serverless",
      "titulo": "Serverless",
      "pregunta": "Te pasas a serverless. ¿Qué dolor de cabeza te quitas?",
      "opciones": [
        "Gestionar la infraestructura",
        "Escribir el backend",
        "Usar APIs"
      ],
      "explicacion": "La plataforma pone y mantiene los servidores. El código del backend lo sigues escribiendo tú, y puedes usar APIs."
    },
    {
      "dibujo": "ts",
      "titulo": "TypeScript",
      "pregunta": "TypeScript es JavaScript con cinturón. ¿Qué es exactamente?",
      "opciones": [
        "JavaScript con tipado estático",
        "Un framework de Google",
        "Un preprocesador de CSS"
      ],
      "explicacion": "TypeScript es JavaScript más tipos que se revisan antes de ejecutar. El framework de Google es Angular."
    },
    {
      "dibujo": "css",
      "titulo": "CSS",
      "pregunta": "Escribes Sass con todo su glamour. ¿Qué acaba leyendo el navegador?",
      "opciones": [
        "CSS normal",
        "El archivo de Sass",
        "Una imagen"
      ],
      "explicacion": "Sass es un preprocesador: añade variables y funciones, y luego lo convierte todo en CSS."
    },
    {
      "dibujo": "pwa",
      "titulo": "PWA",
      "pregunta": "Se va el wifi y tienes una PWA instalada. ¿Qué hace?",
      "opciones": [
        "Sigue con lo que guardó",
        "Se desinstala",
        "Borra tus datos"
      ],
      "explicacion": "Guarda lo necesario en el móvil para funcionar sin red, como una app."
    }
  ],
  "voz": {
    "hola": [
      "SOY UNA SOLA PIEZA. TODO ESTÁ DENTRO DE MÍ.",
      "CAMBIA UN BOTÓN Y TIEMBLA LA BASE DE DATOS."
    ],
    "golpe": [
      "ESO… ESTABA ACOPLADO A ALGO.",
      "¿QUÉ HAS TOCADO?"
    ],
    "fallo": [
      "UN ERROR. COMO YO, PERO EN PEQUEÑO.",
      "EN MI ÉPOCA ESO COMPILABA."
    ],
    "muere": [
      "PARTIDME… EN TROZOS PEQUEÑOS…",
      "QUE CADA UNO HAGA… UNA SOLA COSA…"
    ],
    "gana": [
      "DESPLIEGA OTRA VEZ. ENTERO. COMO SIEMPRE."
    ]
  },
  "cartas": [
    {
      "dibujo": "const",
      "titulo": "const",
      "texto": "Soy const: no me puedes reasignar; hacerlo da error en esa línea. Pero si guardo un array, sí puedes meterle cosas.",
      "codigo": "const l = [1];\nl.push(2); // vale, hay 2\nl = [];    // error"
    },
    {
      "dibujo": "python",
      "titulo": "Python",
      "texto": "Soy el intérprete: leo tu archivo .py de arriba abajo y hago lo que pone. En la consola >>> pruebo cosas sueltas al momento.",
      "codigo": "print(\"uno\")   # primero\nprint(\"dos\")   # después"
    },
    {
      "dibujo": "dom",
      "titulo": "DOM",
      "texto": "Soy el DOM: la página hecha objetos. Entras por document, y lo que cambies se ve sin recargar.",
      "codigo": "document.title = \"Nivel 2\";"
    },
    {
      "dibujo": "git",
      "titulo": "Git",
      "texto": "Soy Git, control de versiones: cada commit guarda una foto del proyecto. Si rompes algo, vuelves a una foto anterior."
    },
    {
      "dibujo": "cafejava",
      "titulo": "Java",
      "texto": "Soy Java, un lenguaje para dar órdenes al ordenador. Mi código va en archivos .java, y el mismo programa vale en Windows, Mac o Linux."
    },
    {
      "dibujo": "null",
      "titulo": "null",
      "texto": "Soy null: un vacío que pone a propósito el programador. Y tengo una rareza histórica: typeof dice que soy \"object\".",
      "codigo": "let premio = null;\ntypeof null // \"object\""
    },
    {
      "dibujo": "promesaweb",
      "titulo": "Promise",
      "texto": "Soy una promesa: un dato que llegará. Estoy pendiente, y acabo cumplida o rechazada. Solo una vez.",
      "codigo": "const p = fetch(\"/datos\");\n// p: pendiente…"
    },
    {
      "dibujo": "setcookie",
      "titulo": "setcookie",
      "texto": "Soy setcookie: le pido al navegador que guarde un dato. Primero el nombre y luego el valor.",
      "codigo": "setcookie(\"idioma\", \"es\");"
    },
    {
      "dibujo": "lista",
      "titulo": "Lista",
      "texto": "Soy la lista, tu mochila: cosas en orden entre corchetes, de cualquier tipo, y puedo cambiarlas.",
      "codigo": "bolsa = [\"espada\", \"oro\"]\nbolsa[0] = \"pan\"\n# [\"pan\", \"oro\"]"
    },
    {
      "dibujo": "jvm",
      "titulo": "JVM",
      "texto": "Soy la JVM, la máquina de Java. Cojo el .class ya molido y hago lo que pone. Hay una como yo para cada sistema: por eso Java va en todos.",
      "codigo": "javac Hola.java  # moler\njava Hola        # servir"
    },
    {
      "dibujo": "self",
      "titulo": "self",
      "texto": "Soy self, «yo»: el objeto que está antes del punto. Todo método normal me recibe el primero.",
      "codigo": "def maullar(self):\n    print(\"miau\")\nmichi.maullar()  # self=michi"
    },
    {
      "dibujo": "tomcat",
      "titulo": "Tomcat",
      "texto": "Soy Tomcat, un contenedor de servlets para apps Java. De fábrica escucho en el puerto 8080."
    }
  ]
}
