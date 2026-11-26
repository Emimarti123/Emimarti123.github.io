// Información detallada de cada proyecto (la ventana "Ver más").
// Cada proyecto tiene sus imágenes, una descripción larga y los retos que resolví,
// en español (es) y en inglés (en).
// Para agregar fotos: guárdalas en img/proyectos/galeria/ y añádelas a "imagenes".
var PROYECTOS = {
  cursonet: {
    titulo: "CursoNet",
    codigo: "https://github.com/Emimarti123/CursoNet",
    etiquetas: ["PHP", "MySQL", "JavaScript", "CSS"],
    imagenes: [
      { src: "img/proyectos/galeria/cursonet-1.webp", es: "Pantalla de inicio de sesión", en: "Sign-in screen" },
      { src: "img/proyectos/galeria/cursonet-2.webp", es: "Panel del alumno con su avance", en: "Student dashboard with progress" },
      { src: "img/proyectos/galeria/cursonet-3.webp", es: "Catálogo de cursos con filtros", en: "Course catalog with filters" },
      { src: "img/proyectos/galeria/cursonet-4.webp", es: "Página de un curso terminado", en: "Page of a completed course" },
      { src: "img/proyectos/galeria/cursonet-5.webp", es: "Panel del docente con entregas por calificar", en: "Teacher dashboard with submissions to grade" },
      { src: "img/proyectos/galeria/cursonet-6.webp", es: "Lista de cursos del docente", en: "Teacher's course list" }
    ],
    es: {
      tipo: "Plataforma de cursos",
      descripcion: [
        "Plataforma para crear y tomar cursos en línea con cuatro roles: Super Admin, Director, Docente y Alumno. Cada uno entra a un panel distinto con solo lo que le toca.",
        "El docente arma sus cursos en módulos y lecciones; cada lección se construye con secciones de texto, código, video, imagen, enlace o nota, y puede terminar con un cuestionario. También deja tareas, las califica y publica avisos. El alumno busca cursos, se inscribe, estudia, entrega tareas, deja reseñas y descarga su constancia al terminar. Hay foro por curso, notificaciones y reportes descargables en Excel."
      ],
      retos: [
        { problema: "Cada rol debe ver solo lo suyo", solucion: "Sesiones de PHP y una función permitir() que cada página llama con los roles que aceptan; si no coincide, regresa al panel. El panel de inicio cambia según el rol.", con: ["PHP", "Sesiones"] },
        { problema: "Guardar contraseñas de forma segura", solucion: "Las contraseñas se guardan con password_hash y se comprueban con password_verify. Al iniciar sesión se regenera el id de sesión para evitar que alguien la robe.", con: ["password_hash", "session_regenerate_id"] },
        { problema: "Evitar inyección SQL y XSS", solucion: "Todas las consultas pasan por una sola función que usa sentencias preparadas de mysqli, y todo lo que se imprime pasa por htmlspecialchars.", con: ["mysqli", "Sentencias preparadas"] },
        { problema: "Subir fotos y tareas sin riesgos", solucion: "Límite de 2 MB, lista de extensiones permitidas, getimagesize para confirmar que una foto de verdad es imagen, nombres aleatorios y un .htaccess que apaga PHP en la carpeta de subidas.", con: ["PHP", "Apache .htaccess"] },
        { problema: "Mejorar la base sin perder datos", solucion: "Scripts de migración (versión 1 a 4) que agregan tablas y columnas nuevas sin borrar usuarios ni cursos.", con: ["MySQL", "SQL"] },
        { problema: "Mostrar el avance de los alumnos", solucion: "Gráficas de barras hechas solo con HTML y CSS, sin librerías, y exportación de reportes a CSV para abrir en Excel.", con: ["HTML", "CSS", "CSV"] }
      ]
    },
    en: {
      tipo: "Course platform",
      descripcion: [
        "A platform to create and take online courses with four roles: Super Admin, Director, Teacher and Student. Each one gets its own dashboard with only what they need.",
        "Teachers build courses from modules and lessons; each lesson is made of sections (text, code, video, image, link or note) and can end with a quiz. They also assign homework, grade it and post announcements. Students browse courses, enroll, study, submit homework, leave reviews and download a certificate when they finish. There's a forum per course, notifications and reports you can download for Excel."
      ],
      retos: [
        { problema: "Each role must see only its own pages", solucion: "PHP sessions plus a permitir() function every page calls with the roles it accepts; anyone else is sent back to their dashboard. The home dashboard changes by role.", con: ["PHP", "Sessions"] },
        { problema: "Storing passwords safely", solucion: "Passwords are stored with password_hash and checked with password_verify. The session id is regenerated on login to prevent session hijacking.", con: ["password_hash", "session_regenerate_id"] },
        { problema: "Preventing SQL injection and XSS", solucion: "Every query goes through one function that uses mysqli prepared statements, and everything printed goes through htmlspecialchars.", con: ["mysqli", "Prepared statements"] },
        { problema: "Safe photo and homework uploads", solucion: "2 MB limit, an allowlist of extensions, getimagesize to confirm a photo really is an image, random file names and an .htaccess that turns PHP off in the uploads folder.", con: ["PHP", "Apache .htaccess"] },
        { problema: "Upgrading the database without losing data", solucion: "Migration scripts (version 1 to 4) that add new tables and columns without deleting users or courses.", con: ["MySQL", "SQL"] },
        { problema: "Showing student progress", solucion: "Bar charts made with plain HTML and CSS, no libraries, plus CSV report export to open in Excel.", con: ["HTML", "CSS", "CSV"] }
      ]
    }
  },

  dexipedia: {
    titulo: "Dexipedia",
    codigo: "https://github.com/Emimarti123/Practicas/tree/main/03-dexipedia",
    etiquetas: ["PHP", "API REST", "cURL", "JavaScript"],
    imagenes: [
      { src: "img/proyectos/galeria/dexipedia-1.webp", es: "Lista de los 1025 Pokémon", en: "List of all 1025 Pokémon" },
      { src: "img/proyectos/galeria/dexipedia-2.webp", es: "Búsqueda con filtro por tipo", en: "Search filtered by type" },
      { src: "img/proyectos/galeria/dexipedia-3.webp", es: "Ficha de Charizard", en: "Charizard's page" },
      { src: "img/proyectos/galeria/dexipedia-4.webp", es: "Estadísticas, debilidades y cadena evolutiva", en: "Stats, weaknesses and evolution chain" }
    ],
    es: {
      tipo: "Consumo de API",
      descripcion: [
        "Pokédex de los 1025 Pokémon que obtiene sus datos de la PokeAPI. Se puede buscar por nombre o número, filtrar por tipo, generación y etapa evolutiva, ordenar y navegar por páginas de 48.",
        "Cada Pokémon tiene su ficha con datos físicos, habilidades, estadísticas base, efectividad de tipos (debilidades, resistencias e inmunidades) y su cadena evolutiva con la condición de cada evolución. También hay un botón “Surprise me” que abre uno al azar."
      ],
      retos: [
        { problema: "Pedir 1025 Pokémon uno por uno era muy lento", solucion: "Usé curl_multi para hacer las peticiones en paralelo, en tandas de 20, en vez de esperar una por una.", con: ["PHP", "cURL multi"] },
        { problema: "No volver a descargar todo en cada visita", solucion: "La lista completa se arma una sola vez y se guarda como caché en un archivo JSON; las búsquedas y filtros trabajan sobre ese archivo.", con: ["JSON", "Caché en archivo"] },
        { problema: "Buscar sin tener que presionar el botón", solucion: "JavaScript espera medio segundo después de que dejas de escribir (debounce) y envía la búsqueda; los filtros buscan al cambiar.", con: ["JavaScript", "Debounce"] },
        { problema: "Mostrar la cadena evolutiva", solucion: "Una función recursiva recorre el árbol de evoluciones de la API y arma cada etapa con su condición (nivel, objeto, etc.).", con: ["PHP", "Recursión"] },
        { problema: "Entradas inesperadas en la URL", solucion: "filter_var valida la página, la generación y el número del Pokémon, y todo el texto se escapa con htmlspecialchars.", con: ["filter_var", "htmlspecialchars"] }
      ]
    },
    en: {
      tipo: "API consumption",
      descripcion: [
        "A Pokédex of all 1025 Pokémon powered by the PokeAPI. You can search by name or number, filter by type, generation and evolution stage, sort, and browse pages of 48.",
        "Each Pokémon has its own page with physical data, abilities, base stats, type effectiveness (weaknesses, resistances and immunities) and its evolution chain with the condition for each evolution. There's also a “Surprise me” button that opens a random one."
      ],
      retos: [
        { problema: "Requesting 1025 Pokémon one by one was too slow", solucion: "I used curl_multi to send requests in parallel, in batches of 20, instead of waiting for each one.", con: ["PHP", "cURL multi"] },
        { problema: "Not downloading everything on every visit", solucion: "The full list is built once and cached in a JSON file; search and filters run against that file.", con: ["JSON", "File cache"] },
        { problema: "Searching without pressing a button", solucion: "JavaScript waits half a second after you stop typing (debounce) and submits the search; filters search as soon as they change.", con: ["JavaScript", "Debounce"] },
        { problema: "Showing the evolution chain", solucion: "A recursive function walks the API's evolution tree and builds each stage with its condition (level, item, etc.).", con: ["PHP", "Recursion"] },
        { problema: "Unexpected input in the URL", solucion: "filter_var validates the page, generation and Pokémon number, and all text is escaped with htmlspecialchars.", con: ["filter_var", "htmlspecialchars"] }
      ]
    }
  },

  cotizador: {
    titulo: "Cotizador Web",
    codigo: "https://github.com/Emimarti123/cotizador-web",
    etiquetas: ["HTML", "CSS", "JavaScript"],
    imagenes: [
      { src: "img/proyectos/galeria/cotizador-1.webp", es: "Formulario del cotizador", en: "Quote form" },
      { src: "img/proyectos/galeria/cotizador-2.webp", es: "Servicios elegidos y cupón válido", en: "Selected services and a valid coupon" },
      { src: "img/proyectos/galeria/cotizador-3.webp", es: "Resumen de la cotización", en: "Quote summary" }
    ],
    es: {
      tipo: "Calculadora web",
      descripcion: [
        "Calculadora que da un precio estimado para hacer una página web. El cliente escribe su nombre y cuántas páginas necesita, elige servicios extra (dominio, hosting, base de datos y SEO) y puede usar un cupón de descuento.",
        "Al calcular aparece una ventana con el desglose completo: precio de las páginas, servicios, subtotal, descuento, IVA y total."
      ],
      retos: [
        { problema: "Evitar cotizaciones con datos incompletos", solucion: "Antes de calcular se valida que haya nombre y un número de páginas válido; si no, aparece un mensaje de error junto a cada campo.", con: ["JavaScript", "Validación"] },
        { problema: "Reglas de precio fáciles de cambiar", solucion: "Las primeras 3 páginas cuestan $5,000 y cada página extra $2,000. El precio de cada servicio vive en un atributo data-precio del HTML, así se cambia sin tocar el código.", con: ["data-*", "DOM"] },
        { problema: "Saber si el cupón sirve antes de calcular", solucion: "El cupón se revisa mientras escribes (evento input) y muestra si es válido; aplica 15% de descuento y el IVA del 16% se calcula aparte.", con: ["JavaScript", "Eventos"] },
        { problema: "Mostrar el resultado de forma clara", solucion: "Una ventana emergente con el desglose, que se abre y se cierra cambiando clases de CSS.", con: ["CSS", "Pop-up"] }
      ]
    },
    en: {
      tipo: "Web calculator",
      descripcion: [
        "A calculator that estimates the price of building a website. The client enters their name and how many pages they need, picks extra services (domain, hosting, database and SEO) and can use a discount coupon.",
        "When you calculate, a window shows the full breakdown: page price, services, subtotal, discount, VAT and total."
      ],
      retos: [
        { problema: "Avoiding quotes with missing data", solucion: "Before calculating, it checks there's a name and a valid page count; otherwise an error message appears next to each field.", con: ["JavaScript", "Validation"] },
        { problema: "Pricing rules that are easy to change", solucion: "The first 3 pages cost $5,000 and each extra page $2,000. Each service's price lives in a data-precio attribute in the HTML, so it changes without touching the code.", con: ["data-*", "DOM"] },
        { problema: "Knowing if the coupon works before calculating", solucion: "The coupon is checked as you type (input event) and shows whether it's valid; it applies a 15% discount and the 16% VAT is calculated separately.", con: ["JavaScript", "Events"] },
        { problema: "Showing the result clearly", solucion: "A pop-up with the breakdown that opens and closes by toggling CSS classes.", con: ["CSS", "Pop-up"] }
      ]
    }
  },

  mikyosho: {
    titulo: "Mikyosho",
    codigo: "https://github.com/Emimarti123/2playergame",
    demo: "https://mikyosho.onrender.com/",
    etiquetas: ["Node.js", "Socket.IO", "Express", "Canvas", "node:test"],
    imagenes: [
      { src: "img/proyectos/galeria/mikyosho-1.webp", es: "Elección de personaje y escenario", en: "Character and stage select" },
      { src: "img/proyectos/galeria/mikyosho-2.webp", es: "Inicio de una ronda", en: "Start of a round" },
      { src: "img/proyectos/galeria/mikyosho-3.webp", es: "Un ninja lanza un shuriken mientras el otro ataca", en: "One ninja throws a shuriken while the other attacks" }
    ],
    es: {
      tipo: "Juego en línea",
      descripcion: [
        "Juego de pelea 1 vs 1 en tiempo real que se juega desde el navegador. Cada jugador elige personaje y escenario; los ninjas se mueven entre plataformas y pelean con espadazos, shurikens, pisotones y parry.",
        "Se juega por rondas con revancha al final y está publicado en Render. Sigo agregando personajes, escenarios y ajustando el balance."
      ],
      retos: [
        { problema: "Evitar trampas y que cada jugador vea algo distinto", solucion: "Servidor autoritativo: el servidor simula toda la física y manda el estado oficial 60 veces por segundo; el navegador solo envía las teclas presionadas.", con: ["Node.js", "Socket.IO"] },
        { problema: "Sentir lag al moverse", solucion: "Predicción del lado del cliente con el mismo código de física del servidor y corrección con cada estado oficial. Al rival se le interpola con un búfer de 50 ms para que se vea fluido.", con: ["Predicción", "Interpolación"] },
        { problema: "Solo pueden jugar dos personas", solucion: "La sala tiene dos lugares: un tercero ve “duelo lleno”. Si alguien recarga, vuelve a su lugar con un id guardado, y se expulsa a quien queda inactivo.", con: ["Socket.IO", "Salas"] },
        { problema: "Que los golpes se sientan justos", solucion: "Cajas de colisión para espadazo, pisotón y shuriken, choque de espadas, parry con ventana de tiempo y un búfer de 0.15 s para no perder teclas.", con: ["Canvas", "Colisiones"] },
        { problema: "No romper nada al hacer cambios", solucion: "Pruebas automáticas de la física, el duelo, el catálogo, la predicción y una prueba de integración con dos clientes reales.", con: ["node:test", "socket.io-client"] }
      ]
    },
    en: {
      tipo: "Online game",
      descripcion: [
        "A real-time 1 vs 1 fighting game played in the browser. Each player picks a character and a stage; the ninjas move across platforms and fight with sword slashes, shurikens, stomps and parries.",
        "It's played in rounds with a rematch at the end and is deployed on Render. I keep adding characters and stages and tuning the balance."
      ],
      retos: [
        { problema: "Preventing cheating and players seeing different things", solucion: "Authoritative server: the server runs all the physics and sends the official state 60 times per second; the browser only sends which keys are pressed.", con: ["Node.js", "Socket.IO"] },
        { problema: "Movement felt laggy", solucion: "Client-side prediction using the same physics code as the server, corrected with each official state. The opponent is interpolated with a 50 ms buffer so it looks smooth.", con: ["Prediction", "Interpolation"] },
        { problema: "Only two people can play", solucion: "The room has two slots: a third person sees “duel full”. If someone reloads they get their slot back through a saved id, and idle players are kicked.", con: ["Socket.IO", "Rooms"] },
        { problema: "Making hits feel fair", solucion: "Hitboxes for slashes, stomps and shurikens, sword clashes, a timed parry window and a 0.15 s input buffer so key presses aren't lost.", con: ["Canvas", "Collisions"] },
        { problema: "Not breaking things when making changes", solucion: "Automated tests for the physics, the duel, the catalog, prediction and an integration test with two real clients.", con: ["node:test", "socket.io-client"] }
      ]
    }
  },

  pibblepong: {
    titulo: "PibblePong",
    codigo: "https://github.com/Emimarti123/pibblepong",
    etiquetas: ["JavaScript", "Canvas", "Express", "MySQL", "Web Audio"],
    imagenes: [
      { src: "img/proyectos/galeria/pibblepong-1.webp", es: "Menú principal", en: "Main menu" },
      { src: "img/proyectos/galeria/pibblepong-2.webp", es: "Partida en curso", en: "Game in progress" },
      { src: "img/proyectos/galeria/pibblepong-3.webp", es: "Ajustes: controles, volumen, modos y temas", en: "Settings: controls, volume, modes and themes" }
    ],
    es: {
      tipo: "Juego arcade",
      descripcion: [
        "Juego arcade de “Pong contra la pared” protagonizado por pibbles. Tiene 5 modos de dificultad, de Pup a Nightmare, y temas con su propia música y arte que se desbloquean al conseguir buenas puntuaciones.",
        "Los controles se pueden cambiar, hay control de volumen y una tabla de récords en línea para cada modo. Empezó como un Pong básico y lo fui convirtiendo en un juego completo."
      ],
      retos: [
        { problema: "Que el rebote se sienta arcade", solucion: "El ángulo de salida depende de en qué parte de la paleta golpea la pelota (hasta 55°); en los modos difíciles se le suma un poco de azar.", con: ["Canvas", "JavaScript"] },
        { problema: "Guardar récords en línea", solucion: "Una API en Express guarda cada partida en MySQL; el jugador se crea o se reutiliza en una sola consulta con ON DUPLICATE KEY UPDATE.", con: ["Express", "MySQL"] },
        { problema: "Que nadie mande puntuaciones inválidas", solucion: "Las mismas reglas en el cliente y en el servidor: tag de 3 a 12 caracteres con expresión regular, modo del 1 al 5, puntos enteros con tope y un límite de 10 kb por petición.", con: ["Regex", "Validación"] },
        { problema: "Proteger la base de datos", solucion: "Consultas con parámetros, un usuario de MySQL que solo puede leer e insertar y las credenciales fuera del código, en un archivo .env.", con: ["mysql2", "dotenv"] },
        { problema: "Que el juego no se caiga si falla la base", solucion: "Si MySQL no responde, la API contesta 503 y el juego sigue funcionando sin la tabla de récords.", con: ["Express", "Manejo de errores"] },
        { problema: "Música y efectos sin bloqueos del navegador", solucion: "El audio se activa con el primer clic o tecla, como exigen los navegadores, y los golpes suenan con Web Audio API.", con: ["Web Audio API"] }
      ]
    },
    en: {
      tipo: "Arcade game",
      descripcion: [
        "An arcade “Pong against the wall” game starring pibbles. It has 5 difficulty modes, from Pup to Nightmare, and themes with their own music and art that unlock when you get high scores.",
        "Controls can be remapped, there's a volume control and an online leaderboard for each mode. It started as a basic Pong and I kept turning it into a full game."
      ],
      retos: [
        { problema: "Making the bounce feel arcade-like", solucion: "The bounce angle depends on where the ball hits the paddle (up to 55°); harder modes add a bit of randomness.", con: ["Canvas", "JavaScript"] },
        { problema: "Saving scores online", solucion: "An Express API saves every game in MySQL; the player is created or reused in a single query with ON DUPLICATE KEY UPDATE.", con: ["Express", "MySQL"] },
        { problema: "Stopping invalid scores", solucion: "The same rules on client and server: a 3 to 12 character tag checked with a regex, mode 1 to 5, capped integer points and a 10 kb request limit.", con: ["Regex", "Validation"] },
        { problema: "Protecting the database", solucion: "Parameterized queries, a MySQL user that can only read and insert, and credentials kept out of the code in a .env file.", con: ["mysql2", "dotenv"] },
        { problema: "Keeping the game up if the database fails", solucion: "If MySQL doesn't respond, the API returns 503 and the game keeps working without the leaderboard.", con: ["Express", "Error handling"] },
        { problema: "Music and effects without browser blocks", solucion: "Audio starts on the first click or key press, as browsers require, and hits are played with the Web Audio API.", con: ["Web Audio API"] }
      ]
    }
  }
};
