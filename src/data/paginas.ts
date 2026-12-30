// Páginas de proyecto (/proyectos/<id>/). Todo sale de los repositorios: Deep Prep de su README, su
// CHANGELOG, docs/PLAN-3.0.md y docs/ARQUITECTURA.md (v3.0.0); agenteval de su README, ADR.md, el código de
// packages/core y la CI (main, b2cd22a, versión 0.1.0); el asistente, de su README, TASKS.md y ADR.md (repositorio
// privado en el Mac, ~/Documents/Trabajos_Rise&Co/Agente_voz_llamada, leído el 15/11/2026; el proyecto sigue igual
// desde entonces); Cryptonite, de su ROADMAP.md y sus PLAN_BLOQUE_29 a 60, sus informes AUDIT_* y PLAYTEST_*
// y lo medido el 28/12/2026 sobre c64837d (repositorio privado en el PC, C:\Users\samue\Pokemon_MO_Cryptonite; material en
// Documents\Portfolio - Cryptonite\MATERIAL.md). Si cambia una cifra en el repo, cambiarla aquí.

export type Paso = { nombre: string; texto: string };
export type Decision = {
  titulo: string;
  decision: string;
  /** «Descartado», «Por qué» o «Coste», con su texto. */
  notas: { etiqueta: string; texto: string }[];
};

export type PaginaProyecto = {
  /** <title> y descripción para buscadores. */
  titulo: string;
  /** Última vez que cambió el contenido de la página (ISO): lastmod del sitemap y dateModified. */
  modificada: string;
  descripcion: string;
  /** Cifras de la franja, que en la página pueden ser cuatro. */
  cifras: { valor: string; texto: string }[];
  intro: string[];
  /** Tabla opcional bajo la introducción. Con `codigo`, la primera columna son nombres de código (monoespaciada). */
  tabla?: { titulo: string; columnas: string[]; filas: string[][]; codigo?: boolean };
  /** Vídeo opcional tras la introducción: no arranca solo ni se descarga hasta que se pulsa. */
  video?: { src: string; poster: string; ancho: number; alto: number; alt: string; pie: string };
  /** Capturas reales opcionales tras la introducción (1920 × 1080 si no se dice otra cosa, con la misma a 800 px); `ancha` ocupa la fila entera. */
  galeria?: { src: string; pequena: string; alt: string; pie: string; ancha?: boolean; ancho?: number; alto?: number }[];
  /** Tabla opcional encima de la captura (antes y después, o cuánto acierta cada predicción), con una nota debajo. */
  avance?: { titulo: string; columnas: string[]; filas: string[][]; nota?: string };
  /** Bloques de código opcionales bajo la introducción (por ejemplo, un contrato). */
  ejemplos?: { etiqueta: string; codigo: string }[];
  /** Captura real opcional bajo la introducción; `pequena` es la misma a 800 px de ancho, para el móvil (srcset). */
  captura?: { src: string; pequena?: string; ancho: number; alto: number; alt: string; pie: string };
  flujo: { titulo: string; pasos: Paso[] };
  capas: { intro: string; filas: { nombre: string; donde: string; texto: string }[] };
  decisiones: Decision[];
  calidad: { medido: string; filas: { que: string; cifra: string; como: string }[]; nota: string };
  limites: string[];
  /** «Pruébalo» por defecto; un proyecto privado enseña en su lugar cómo se verifica (`titulo`). */
  pruebalo: { titulo?: string; comandos: string; nota: string };
  enlaces: { texto: string; url: string }[];
  /** Aviso legal al final (Riot Games): el texto oficial, en inglés, y su traducción. */
  aviso?: { original: string[]; traduccion: string };
};

export const paginas: Record<string, PaginaProyecto> = {
  "deep-prep": {
    modificada: "2026-12-30",
    titulo: "Deep Prep · app de escritorio para League of Legends",
    descripcion:
      "Deep Prep compara los dos lados del mapa antes de cada partida de League of Legends y mide cuánto acierta. Python y Qt Quick, 662 pruebas y código abierto.",
    cifras: [
      { valor: "662", texto: "pruebas de Python" },
      { valor: "89,6 %", texto: "cobertura" },
      { valor: "2 418", texto: "partidas para medir la tabla" },
      { valor: "1", texto: "dependencia de ejecución" },
    ],
    intro: [
      "En la pantalla de carga, quien juega de jungla se hace una pregunta: ¿hacia qué lado voy, top o bot? Deep Prep 3.0 le pone delante los datos de los dos lados y no le dice cuál elegir. Después graba la partida, la revisa sola y enseña qué se repite.",
      "Lo difícil no era sacar un porcentaje, sino saber si servía. Medí cada predicción con partidas que el cálculo no había visto y quité dos que no superaban al azar: quién gana el choque de los junglas (1 266 de 2 503, un 50,6 %, como una moneda) y dónde irá el primer gank del rival. Al revisarlo salió algo peor: muchas partidas que la app llamaba Master+ no podía demostrar que lo fueran. Cambié cómo las recoge y volví a medir solo con las confirmadas.",
      "Empezó como Porofesor, una herramienta para mí y unos amigos que reciben las versiones solas. La 2.0 la rehíce como proyecto de código abierto, con pruebas, tipos estrictos, integración continua y un modo demo; la 2.1 cambió el panel web por una interfaz nativa con Qt Quick. La 3.0 pasa de mirar cada partida por separado a comparar los dos lados antes de empezar y a seguir tu progreso.",
    ],
    galeria: [
      {
        src: "/proyectos/deep-prep-3-0-carga.webp",
        pequena: "/proyectos/deep-prep-3-0-carga-800.webp",
        ancho: 1244,
        alto: 774,
        ancha: true,
        alt: "Pantalla de carga en Deep Prep: Diana contra Talon, separados por una diagonal, y debajo la tabla «¿Top o bot?», con un 55 % arriba y un 43 % abajo de que tu línea vaya por delante al minuto 10, y dónde estará Talon al 3:00 según por dónde empiece",
        pie: "La pantalla de carga, con «¿Top o bot?». Datos de demostración, como en todas las capturas de esta página.",
      },
      {
        src: "/proyectos/deep-prep-3-0-progreso.webp",
        pequena: "/proyectos/deep-prep-3-0-progreso-800.webp",
        ancho: 1244,
        alto: 570,
        ancha: true,
        alt: "Tu progreso: el objetivo activo, comprar al menos un centinela de control, cumplido en 4 de 8 partidas, y lo que se repite en contra y a favor frente al rival de posición",
        pie: "Tu progreso: solo sale lo que se repite en partidas antiguas y recientes, ganando y perdiendo.",
      },
      {
        src: "/proyectos/deep-prep-3-0-overlay.webp",
        pequena: "/proyectos/deep-prep-3-0-overlay-800.webp",
        ancho: 1180,
        alto: 640,
        ancha: true,
        alt: "Overlay en partida: los diez jugadores con su rango, los datos del jungla rival y la tabla de los dos lados, sin verde ni rojo en las cifras",
        pie: "En partida, lo mismo sin conclusiones: sin veredictos, sin plan y sin verde ni rojo en las cifras.",
      },
    ],
    avance: {
      titulo: "Cuánto acierta cada predicción",
      columnas: ["Predicción", "Acierta", "Medido con", "En la app"],
      filas: [
        ["Tu línea de top va por delante al 10", "57,4 % (de 55,3 a 59,4)", "2 418 partidas", "Sí"],
        ["Tu línea de bot va por delante al 10", "55,9 % (de 53,9 a 58,0)", "2 418 partidas", "Sí"],
        ["Quién llega antes a nivel 4", "61,3 % (de 59,3 a 63,3)", "2 418 partidas", "Sí"],
        ["En qué lado está su jungla al 3:00, sabiendo por dónde empezó", "85,4 % (de 84,4 a 86,4)", "2 418 partidas", "Sí, como «si empieza por…»"],
        ["Quién gana el choque de junglas", "50,6 % (de 48,6 a 52,5)", "2 503 choques de una muestra anterior, sin confirmar su nivel", "Quitada"],
        ["A qué línea va su primer gank", "34,0 % (el azar, 35,8 %)", "291 casos", "Quitada"],
      ],
      nota: "Las 2 418 son partidas de Master+ confirmadas, que el cálculo no había visto (30/12/2026). Master+ quiere decir una clasificatoria solo/dúo de los últimos 45 días con al menos un jugador en las listas de Maestro, Gran Maestro o Challenger. Un 57 % es una pista, no una respuesta: falla más de cuatro de cada diez veces.",
    },
    captura: {
      src: "/proyectos/deep-prep-3-0-revision.webp",
      pequena: "/proyectos/deep-prep-3-0-revision-800.webp",
      ancho: 900,
      alto: 756,
      alt: "Revisión de una derrota con Diana: «Desde el minuto 24, tu equipo fue siempre por detrás en oro y acabó a −11,4k», con la diferencia de oro minuto a minuto, los objetivos de cada equipo y las ocho muertes, dos de ellas justo antes de un objetivo rival",
      pie: "La revisión empieza con una frase y el gráfico marca ese minuto. Recortada de la pantalla de Revisiones.",
    },
    tabla: {
      titulo: "Qué enseña en cada momento",
      columnas: ["Momento", "De dónde salen los datos", "Qué se ve"],
      filas: [
        [
          "Selección de campeón",
          "El cliente del LoL y bases locales: no se pide nada a Riot",
          "Tu duelo contra el rival probable, medido en Master+, tu pool contra su campeón y tu historial",
        ],
        [
          "Pantalla de carga",
          "API de Riot (spectator, league, mastery y match) y la base local de Master+",
          "«¿Top o bot?» si juegas jungla, los diez jugadores (rango, maestría, forma, premades) y el perfil de tu rival; el del jungla, con su mapa minuto a minuto del 2:00 al 6:00",
        ],
        [
          "En partida",
          "Lo mismo, recortado por las normas de Riot",
          "Solo datos de antes de empezar y solo mientras mantienes Ctrl+Tab: sin plan, sin veredictos y sin el mapa del jungla",
        ],
        [
          "Después",
          "match-v5, cuando Riot publica la partida, y la grabación",
          "Cada muerte y lo que costó, el oro minuto a minuto, los LP, un clip de cada muerte y lo que decía la tabla frente a lo que pasó",
        ],
      ],
    },
    flujo: {
      titulo: "Una partida de principio a fin",
      pasos: [
        {
          nombre: "Selección",
          texto:
            "El vigía mira la fase del cliente cada 2,5 s. Decide tu posición (la que elijas a mano, la que te toque o tu rol principal), calcula tu duelo y tu pool con las bases locales, sin gastar cuota de Riot, y deja la cuota de fondo a cero para la partida.",
        },
        {
          nombre: "Carga",
          texto:
            "Con la caché vacía, una partida cuesta unas 270 peticiones y la clave personal da 100 cada 2 minutos. Una cola de 6 hilos con prioridades hace que lo más útil (ligas, maestrías y las primeras partidas de tu rival) llegue en la primera ventana de cuota. «¿Top o bot?» se calcula aquí, con los diez campeones, y ya no cambia.",
        },
        {
          nombre: "Empieza",
          texto:
            "La API del juego ya contesta en la pantalla de carga, con el reloj parado. Por eso la partida empieza cuando el reloj avanza 0,2 s, y no cuando la API responde. A la vez arranca la grabación en otro proceso.",
        },
        {
          nombre: "En partida",
          texto:
            "El overlay sale mientras mantienes Ctrl+Tab y solo con el juego delante: con Alt+Tab se esconde. Recibe el panel ya recortado por el filtro de las normas, así que no puede enseñar lo que no debe.",
        },
        {
          nombre: "Después",
          texto:
            "Cuando Riot publica la partida (hasta 20 intentos, uno por minuto), la revisa, guarda los LP y recorta un clip por muerte, 20 s antes y 4 s después, a prioridad mínima. La partida entera se ve en el reproductor de la app, con tus muertes marcadas; desde la revisión, cada muerte se abre 15 s antes. Si jugaste jungla, la revisión pone lo que decía la tabla frente a lo que pasó, sin decir si acertó: una partida suelta no lo demuestra. Fuera de la Grieta no se graba ni se revisa.",
        },
      ],
    },
    capas: {
      intro:
        "Python 3.14 con una sola dependencia de ejecución, PySide6: los módulos esenciales de Qt Quick y, de los complementos, solo Qt Multimedia, para el reproductor. Lo demás es biblioteca estándar (http.server, sqlite3, urllib, ctypes) y un ffmpeg dentro del paquete. 48 archivos de Python, unas 15 000 líneas, y 70 de QML, unas 10 700. El código va por capas, de más estable a más pegado a Windows.",
      filas: [
        {
          nombre: "Composición",
          donde: "app.py",
          texto:
            "App recibe sus piezas ya hechas y las conecta; las pruebas le pasan falsos. Era una clase de unas 1 000 líneas y ahora delega en ocho.",
        },
        {
          nombre: "Lógica pura",
          donde: "analisis.py · duelos.py · lados.py · progreso.py · revision.py",
          texto:
            "Los perfiles del jungla y del rival de línea, los duelos de Master+, la tabla de los dos lados, el progreso y la revisión, sin red ni disco. Es donde está el valor y donde más se prueba: más del 93 % de cobertura.",
        },
        {
          nombre: "Datos",
          donde: "riot.py · lcu.py · cache.py · base_duelos.py",
          texto:
            "La API de Riot con su limitador, el cliente del LoL y dos bases SQLite que guardan cada partida como JSON comprimido.",
        },
        {
          nombre: "Windows",
          donde: "overlay.py · grabacion.py · grabaciones.py · clips.py · actualizador.py · firma.py",
          texto: "La ventana encima del juego, la grabación con ffmpeg y su tope de espacio, los recortes y las actualizaciones firmadas.",
        },
        {
          nombre: "Interfaz",
          donde: "nativa/ · qml/ · servidor.py",
          texto:
            "Dos ventanas de Qt Quick, la principal y el overlay, y el reproductor de las grabaciones con Qt Multimedia. Lo que se escribe en pantalla se prepara en Python (vistas.py, probado sin Qt) y el QML solo lo coloca; servidor.py queda como canal de control.",
        },
      ],
    },
    decisiones: [
      {
        titulo: "Lo que no supera al azar, fuera",
        decision:
          "Una predicción solo se queda si acierta más que el azar en partidas no vistas. «Si chocáis, quién gana la pelea» parecía buena en las primeras medidas (59 y 56 %); con 2 503 choques se quedó en el 50,6 %. El primer gank del jungla rival acertaba un 34 %, y el azar, un 36 %. Las dos salieron también de las revisiones ya guardadas.",
        notas: [
          { etiqueta: "Por qué", texto: "También medí si ir al lado del mejor emparejamiento gana más partidas, y no se ve: 49,6 % frente a 50,3 %. Por eso la tabla nunca dice «por aquí ganas más»." },
          { etiqueta: "Coste", texto: "La tabla no dice quién gana el choque. Lo sigo midiendo y, si con más partidas acierta más que una moneda contando el margen, vuelve." },
        ],
      },
      {
        titulo: "Master+ tenía que ser verdad",
        decision:
          "El recolector empezaba por las listas de Maestro o más, pero luego seguía a otros jugadores sin volver a mirar si estaban en ellas, y a las pocas horas casi ninguno lo estaba. Ahora solo sigue a quien está en las listas, y lo guardado no cuenta hasta que se comprueba: al estrenarlo, 2 550 de 14 966 partidas.",
        notas: [
          { etiqueta: "Por qué", texto: "La app decía «partidas de Master+» y no podía demostrarlo. Medidas solo con las confirmadas, las cifras aguantan: bajan como mucho un punto y medio." },
          { etiqueta: "Coste", texto: "Menos partidas al principio: ajustando solo con las confirmadas, la fila de top baja al 55,5 %." },
        ],
      },
      {
        titulo: "Las normas de Riot, en un solo filtro",
        decision:
          "Riot deja preparar y revisar la partida, pero jugando una app no puede decidir por ti. Eso marca el diseño: la tabla da siempre los dos lados, se calcula antes de empezar y no cambia. Lo que se enseña durante la partida se recorta en un único sitio del backend, antes de enviarlo: ni el panel ni el overlay reciben el plan, los veredictos ni el mapa del jungla, y las cifras pierden el verde y el rojo. La app tampoco toca el juego: no lee su memoria, no inyecta nada y no instala ganchos de teclado.",
        notas: [
          { etiqueta: "Descartado", texto: "Que cada vista escondiera lo suyo: es fácil olvidarse de una y el dato llegaría igual a la ventana." },
          { etiqueta: "Por qué", texto: "Un filtro único se audita y se prueba contra un JSON esperado." },
        ],
      },
      {
        titulo: "Actualizaciones firmadas y con vuelta atrás",
        decision:
          "La app solo instala una versión nueva si lleva mi firma (Ed25519), hecha con una clave que no está en GitHub. La firma incluye el número de versión, así que tampoco vale un zip viejo publicado como nuevo. La versión se prepara en una carpeta aparte, se comprueba archivo a archivo y se cambia una carpeta por otra; si la nueva no arranca, vuelve la anterior.",
        notas: [
          { etiqueta: "Por qué", texto: "La huella SHA-256 venía del mismo sitio que el zip: detectaba una descarga cortada, no una versión maliciosa." },
          { etiqueta: "Descartado", texto: "Authenticode, que además quitaría el aviso de Windows, pero es de pago; o depender de cryptography, varios MB para comprobar una firma cada 6 horas." },
          { etiqueta: "Coste", texto: "Unas 130 líneas de curva elíptica en Python, que solo comprueban, y una clave que no puedo perder: sin ella, las copias instaladas no aceptan ninguna versión más." },
        ],
      },
      {
        titulo: "«El corte»: tu campeón contra tu rival",
        decision:
          "El aspecto de la 3.0 sale de una sola idea: tu campeón contra tu rival, uno a cada lado de una diagonal. Esa inclinación la llevan las barras de la tabla, las de victorias y tu objetivo, con una pieza por partida. Los apartados ya no van en cajas, y un porcentaje solo lleva verde o rojo si la diferencia es clara para las partidas que hay.",
        notas: [
          { etiqueta: "Por qué", texto: "Que se vea de un vistazo quién juega contra quién, y que el mismo color diga lo mismo en todas partes. El overlay se queda sobrio y en sus cajas, para que se lea encima del juego." },
        ],
      },
      {
        titulo: "De una página web en WebView2 a Qt Quick",
        decision:
          "Hasta la 2.0 la interfaz era una página web en dos ventanas de WebView2. En la 2.1 pasó a Qt Quick: las vistas se preparan en Python y el QML solo coloca, y un puente lee el estado cada segundo y solo avisa a la interfaz si ha cambiado.",
        notas: [
          { etiqueta: "Por qué", texto: "Era un navegador entero para un panel: unos 283 MB de memoria frente a unos 125 con Qt, una barra de ventana que no era la de la app y una interfaz que se notaba que era una web." },
          { etiqueta: "Descartado", texto: "Rehacerla en Rust: con Tauri seguiría siendo WebView2, y con una biblioteca nativa habría que reescribir también el motor, que es la parte probada." },
          { etiqueta: "Coste", texto: "18 MB más de descarga y una tecnología más que mantener (QML)." },
        ],
      },
      {
        titulo: "Una ventana aparte, no un overlay dentro del juego",
        decision:
          "El overlay es una ventana de Qt sin marco, siempre encima, sin coger el foco y transparente al ratón. El atajo se lee con GetAsyncKeyState cada 30 ms.",
        notas: [
          { etiqueta: "Descartado", texto: "Dibujar dentro del juego enganchándose a DirectX: exige inyectarse en el proceso, justo lo que no se puede hacer." },
          { etiqueta: "Coste", texto: "Solo funciona con el juego en ventana sin bordes; la app lee game.cfg y avisa." },
        ],
      },
      {
        titulo: "Un limitador que se sincroniza con Riot",
        decision:
          "Una ventana deslizante por host, con margen (18 de 20 por segundo y 96 de 100 cada 2 minutos), que espera antes de pasarse y se ajusta con la cuenta que devuelve Riot en cada respuesta. Así cubre reinicios y otros procesos con la misma clave.",
        notas: [
          { etiqueta: "Descartado", texto: "Reaccionar solo a los 429: más simple, pero Riot puede bloquear las claves que se pasan una y otra vez." },
          { etiqueta: "Coste", texto: "Los límites por método no se modelan; solo se respetan al recibir un 429." },
        ],
      },
      {
        titulo: "La grabación, en otro proceso y en trozos MKV",
        decision:
          "ffmpeg captura la pantalla con DXGI y el codificador de la gráfica (NVENC, AMF o QSV) en trozos de 5 minutos, desde un proceso aparte: si el panel se cae, la grabación sigue. MKV porque un archivo cortado de golpe se sigue pudiendo leer; un MP4 sin su índice final, no.",
        notas: [
          { etiqueta: "Descartado", texto: "Pedir que se grabe con OBS, o grabar desde un hilo de la app, que comparte su suerte." },
          { etiqueta: "Coste", texto: "Los dos procesos se comunican por archivos: sencillo, pero frágil." },
        ],
      },
      {
        titulo: "Una versión puente de Porofesor a Deep Prep",
        decision:
          "Las copias 1.0 buscan un Porofesor.exe en otro repositorio, y eso no se puede cambiar en lo ya instalado. Allí publiqué una copia byte a byte de DeepPrep.exe con ese nombre; al instalarse, muda los datos, la carpeta y los accesos directos.",
        notas: [
          { etiqueta: "Descartado", texto: "Pedir que desinstalaran y reinstalaran: quien no lo hiciera se quedaría para siempre en la 1.0." },
          { etiqueta: "Coste", texto: "Mantener el puente mientras quede alguna 1.0." },
        ],
      },
    ],
    calidad: {
      medido: "Medido sobre la versión 3.0.0, el 30 de diciembre de 2026.",
      filas: [
        { que: "Pruebas de Python", cifra: "662 en 29 archivos", como: "py -X utf8 -m unittest discover -s tests -t ." },
        { que: "De caracterización", cifra: "12, contra 12 JSON esperados", como: "tests/test_caracterizacion.py" },
        { que: "De la interfaz", cifra: "118, las de Qt sin pantalla", como: "tests/test_nativa.py" },
        { que: "Cobertura", cifra: "89,6 %, con un mínimo del 80 %", como: "coverage run … && coverage report" },
        { que: "Aciertos de la tabla", cifra: "2 418 partidas confirmadas, no vistas", como: "herramientas/validar_lados.py" },
        { que: "Tipos", cifra: "mypy estricto, 0 errores en 78 archivos", como: "mypy" },
        { que: "Lint y formato", cifra: "ruff, 0 avisos", como: "ruff check . && ruff format --check ." },
        { que: "CI", cifra: "Windows con Python 3.14", como: "GitHub Actions" },
      ],
      nota: "Antes de reordenar el código fijé con pruebas de caracterización lo que salía de las funciones grandes; con esa red partí la clase principal y ninguna función pasa de 50 líneas. Las pruebas de la interfaz cargan entera la de Qt sin pantalla, con todas las escenas de la demo y el reproductor encadenando dos vídeos de verdad, y fallan si Qt da un solo aviso. La lógica pura supera el 93 % de cobertura; lo que habla con Riot y con el cliente del LoL se prueba con respuestas de mentira y pasa del 96 %. Lo que habla con Windows se queda por debajo (grabación 58,1 %, marco de la ventana 50,2 %) y lo pruebo a mano con el cliente real. Es el hueco principal.",
    },
    limites: [
      "Los porcentajes de la tabla son pistas: las de línea aciertan un 56 o un 57 %, y la del nivel 4, un 61 %. Saber qué línea irá por delante tampoco ha demostrado que se ganen más partidas.",
      "Riot da la posición de cada jugador una vez por minuto, y de una pelea solo se sabe quién mata, asiste o muere: un gank que solo quita un flash no se ve.",
      "Master+ no quiere decir que los diez lo sean: Riot no da el rango de los otros nueve, y puede haber gente de Diamante.",
      "La tabla necesita 2 000 de esas partidas, que cada uno recoge con su clave de Riot. Hasta entonces dice cuántas lleva.",
      "El filtro sigue mi lectura de las normas de Riot. Riot no ha revisado la app.",
      "El paso de la 2.3 a la 3.0 todavía va sin comprobar la firma, porque la 2.3 no sabe hacerlo. La primera descarga tampoco la comprueba nadie, y Windows avisa al abrir la app: no lleva un certificado de pago.",
      "Depende de APIs locales de Riot sin contrato (el cliente, game.cfg y la ventana del juego): un cambio las rompe sin que lo vea ninguna prueba.",
      "Poca cobertura en la capa de Windows, y sin una prueba de extremo a extremo con el cliente real.",
      "El overlay solo funciona con el juego en ventana sin bordes, y Arena está sin probar: viene apagado en Ajustes.",
    ],
    pruebalo: {
      comandos: `git clone https://github.com/Samuelmartinezduran/deep-prep.git
cd deep-prep
py -3.14 -m venv .venv
.venv\\Scripts\\activate
py -m pip install -e .
py -m deepprep --demo`,
      nota: "El modo demo abre la app con una partida de ejemplo, sin el LoL ni una clave de Riot. No escribe fuera de una carpeta temporal que borra al cerrar, y una prueba lo comprueba.",
    },
    enlaces: [
      { texto: "Código en GitHub", url: "https://github.com/Samuelmartinezduran/deep-prep" },
      { texto: "Arquitectura completa", url: "https://github.com/Samuelmartinezduran/deep-prep/blob/main/docs/ARQUITECTURA.md" },
      { texto: "Cuánto acierta la tabla", url: "https://github.com/Samuelmartinezduran/deep-prep/blob/main/docs/PLAN-3.0.md" },
      { texto: "Versiones publicadas", url: "https://github.com/Samuelmartinezduran/deep-prep/releases" },
    ],
    aviso: {
      original: [
        "Deep Prep was created under Riot Games' \"Legal Jibber Jabber\" policy using assets owned by Riot Games. Riot Games does not endorse or sponsor this project.",
        "Deep Prep isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.",
      ],
      traduccion:
        "Deep Prep se ha creado según la política «Legal Jibber Jabber» de Riot Games con recursos que son propiedad de Riot Games. Riot Games no respalda ni patrocina este proyecto.",
    },
  },

  cryptonite: {
    modificada: "2026-12-29",
    titulo: "Cryptonite · RPG por turnos en Godot, probado con agentes",
    descripcion:
      "Cryptonite, un fangame de Pokémon de uso personal: RPG por turnos en Godot 4 y TypeScript que pruebo con agentes que juegan y entregan informes.",
    cifras: [
      { valor: "1 273", texto: "mapas en cuatro regiones" },
      { valor: "4 222", texto: "enlaces entre mapas, 0 rotos" },
      { valor: "362", texto: "pruebas del motor de combate" },
      { valor: "4", texto: "historias jugadas hasta el final por agentes" },
    ],
    intro: [
      "Cryptonite es un fangame de Pokémon sin ánimo de lucro, para mí y algunos amigos: un RPG por turnos que une cuatro regiones, tres de los juegos de 3DS y una de los de DS, en una sola partida. No se distribuye: no hay descarga ni código público, y lo enseño en una llamada.",
      "Lo que quiero enseñar aquí no es el juego, sino cómo lo pruebo. Además de las pruebas y los validadores, cada bloque lo revisa un agente independiente: abre el juego de verdad, lo recorre con el teclado como un jugador y entrega un informe con capturas y los fallos clasificados por gravedad. No toca el código; solo informa. Así salen cosas que ninguna prueba busca: un entrenador que nunca puede verte, un vecino que tapa un camino o un texto que se lee raro.",
      "Entre el 24 y el 27 de diciembre fui más allá: agentes que juegan la historia de las cuatro regiones por relevos, mirando la pantalla y sin leer el código, hasta el Hall de la Fama. Cada uno deja un diario y una lista de fallos; lo que lo ha frenado se arregla antes de que entre el siguiente.",
    ],
    video: {
      src: "/proyectos/cryptonite-trailer.mp4",
      poster: "/proyectos/cryptonite-trailer-poster.webp",
      ancho: 1280,
      alto: 720,
      alt: "Tráiler de Cryptonite: las cuatro regiones, las estaciones, el paso del día a la noche, combates contra líderes, ataques, megaevoluciones y legendarios",
      pie: "El tráiler, 1 min 38 s, montado con tomas del juego en marcha. Tiene sonido.",
    },
    galeria: [
      {
        src: "/proyectos/cryptonite-regiones-28-12.webp",
        pequena: "/proyectos/cryptonite-regiones-28-12-800.webp",
        alt: "Cuatro lugares del juego: un pueblo con casas en los árboles, otro alrededor de un árbol con un reloj, una aldea de barcos sobre el mar y una ciudad de rascacielos al atardecer",
        pie: "Un sitio de cada región, con la cámara más baja que al jugar.",
        ancha: true,
      },
      {
        src: "/proyectos/cryptonite-estaciones-28-12.webp",
        pequena: "/proyectos/cryptonite-estaciones-28-12-800.webp",
        alt: "El mismo pueblo cuatro veces: verde en primavera y en verano, dorado en otoño y nevado en invierno",
        pie: "El mismo pueblo en primavera, verano, otoño e invierno.",
        ancha: true,
      },
      {
        src: "/proyectos/cryptonite-combate-noche-28-12.webp",
        pequena: "/proyectos/cryptonite-combate-noche-28-12-800.webp",
        alt: "Combate de noche en un parque de atracciones, con luces de neón moradas y azules al fondo y el menú abajo a la derecha",
        pie: "El combate, en el mismo sitio donde te encuentra: aquí, un parque de noche.",
      },
      {
        src: "/proyectos/cryptonite-combate-gimnasio-28-12.webp",
        pequena: "/proyectos/cryptonite-combate-gimnasio-28-12-800.webp",
        alt: "Combate contra un líder de gimnasio sobre pasarelas de madera, con agua, nenúfares y una fuente detrás",
        pie: "Contra un líder, en la sala de su gimnasio.",
      },
      {
        src: "/proyectos/cryptonite-ataque-28-12.webp",
        pequena: "/proyectos/cryptonite-ataque-28-12-800.webp",
        alt: "Un ataque en marcha: una columna de fuego sale del suelo, que brilla en amarillo, detrás del Pokémon que lo lanza",
        pie: "Un ataque, con la secuencia del juego original.",
      },
      {
        src: "/proyectos/cryptonite-mega-28-12.webp",
        pequena: "/proyectos/cryptonite-mega-28-12-800.webp",
        alt: "Una megaevolución: el Pokémon, ya transformado, delante de rayos rojos y con llamas moradas",
        pie: "La megaevolución, también sacada del original.",
      },
    ],
    avance: {
      titulo: "Lo que ha crecido en doce días",
      columnas: ["Qué", "16/12/2026", "28/12/2026"],
      filas: [
        ["Regiones", "3", "4"],
        ["Historia", "Sin jugar de principio a fin", "Las cuatro, terminadas por agentes"],
        ["Mapas", "519", "1 273"],
        ["Enlaces entre mapas", "1 135", "4 222, sin ninguno roto"],
        ["Escenarios", "Piezas propias sobre el trazado original", "Modelos 3D del original en pueblos, rutas, cuevas y gimnasios"],
        ["Combate", "En una pantalla aparte", "Sobre el propio mapa, con las animaciones de ataque de los originales"],
        ["Estaciones", "Siempre la misma", "Las cuatro, en las cuatro regiones"],
        ["Pruebas del motor de combate", "309", "362"],
      ],
    },
    captura: {
      src: "/proyectos/cryptonite-atlas.webp",
      pequena: "/proyectos/cryptonite-atlas-800.webp",
      ancho: 1440,
      alto: 900,
      alt: "El atlas del mundo con una de las regiones seleccionada: sus mapas vistos desde arriba, unidos por líneas que son sus salidas, y a la izquierda las comprobaciones, con 0 errores y 0 avisos",
      pie: "El atlas: cada región vista desde arriba con sus mapas unidos por sus salidas. Una conexión que no encaja sale en rojo y en la pestaña de errores. Captura del 17/12/2026, cuando el mundo tenía 528 mapas; hoy son 1 273.",
    },
    tabla: {
      titulo: "Qué comprueba cada pieza",
      columnas: ["Pieza", "Qué mira", "Cifra"],
      filas: [
        ["Agentes que juegan", "Lo que solo se ve jugando: si un entrenador te ve, si se puede pasar, si un texto tiene sentido", "19 informes"],
        ["Agentes que se pasan la historia", "Que el juego se puede acabar, que se entiende adónde ir y que cada combate es justo", "4 regiones, unos 150 relevos"],
        ["Bot que recorre el mundo", "Cruza salidas, puertas y muelles en el juego real", "1 553 salidas en la región nueva, 0 fallos"],
        ["Validador de enlaces", "Que cada salida lleva a un mapa que existe y a una casilla desde la que se puede seguir", "4 222 enlaces, 0 errores"],
        ["Atlas", "Que el plano cuadra: cada salida tiene su vuelta y encaja con sus vecinos", "1 273 mapas, 14 errores (ver límites)"],
        ["Motor de combate", "Reglas, IA, guardado, economía, misiones y repeticiones, sin abrir el juego", "362 pruebas"],
        ["Revisión previa", "Junta todo en una lista antes de jugar; F8 apunta un fallo con su captura", "17 comprobaciones"],
      ],
    },
    flujo: {
      titulo: "De la ROM al mapa jugable",
      pasos: [
        {
          nombre: "Extraer",
          texto:
            "Los importadores leen mis copias de los juegos originales (los formatos de los cartuchos de DS y 3DS, con sus archivos comprimidos) y sacan los nombres oficiales, las zonas, la música, los modelos 3D, las animaciones de los ataques y cómo se conectan los mapas.",
        },
        {
          nombre: "Generar",
          texto:
            "Un generador produce cada mapa a partir de una plantilla de texto o del propio modelo: por dónde se pisa, a qué altura, y cada salida con su vuelta. Después pinta las cuatro estaciones.",
        },
        {
          nombre: "Validar",
          texto:
            "Los validadores comprueban los enlaces entre mapas en modo estricto, la calidad de cada mapa, que ningún personaje cierre un paso y que el resultado se parezca al original.",
        },
        {
          nombre: "Recorrer",
          texto:
            "Un bot entra en el juego real y cruza salidas, puertas y muelles. Después, un agente lo recorre jugando y entrega su informe.",
        },
        {
          nombre: "Revisar",
          texto:
            "La revisión previa junta todo en una lista. Se pasa a mano, porque tarda un par de minutos. Al final se empaqueta el ejecutable y se comprueba aparte que las partidas guardadas no se tocan.",
        },
      ],
    },
    capas: {
      intro:
        "Tres programas que se hablan por un protocolo pequeño: el juego en Godot 4.7, un motor de combate en TypeScript sin interfaz y las herramientas en Python. Unas 80 000 líneas de GDScript, 24 800 de TypeScript con sus pruebas (la IA de combate, unas 5 600) y 125 000 de Python entre importadores, validadores y juego automático.",
      filas: [
        {
          nombre: "Juego",
          donde: "godot/ · Overworld25D.gd",
          texto:
            "El mundo en 2,5D con píxeles nítidos, el combate, los menús y el mando de Xbox, a 1080p y en Vulkan. Si el motor de combate se cae, lo apunta en la revisión previa y avisa.",
        },
        {
          nombre: "Motor de combate",
          donde: "battle-engine/",
          texto:
            "Node 24 sin interfaz: @pkmn/sim para las reglas, una IA táctica de tres niveles, el guardado en SQLite (node:sqlite), la economía, las misiones y las repeticiones.",
        },
        {
          nombre: "Protocolo",
          donde: "CONTRACTS.md",
          texto:
            "NDJSON por la entrada y la salida estándar: peticiones con id, respuestas ok o error con su código y eventos del motor. Unas 90 órdenes, como battle.start, battle.choose o save.*.",
        },
        {
          nombre: "Datos",
          donde: "data/regions/<id>/",
          texto: "Mapas, encuentros y eventos en JSON por región. Los generan los scripts, no se escriben a mano.",
        },
        {
          nombre: "Herramientas",
          donde: "tools/",
          texto:
            "Unos 250 scripts de importación y generación, 21 validadores, más de 80 de juego automático (el bot entre ellos) y 17 comprobaciones de la revisión previa, además del atlas.",
        },
        {
          nombre: "Puente de pruebas",
          donde: "godot/autoloads/PlaytestBridge.gd",
          texto:
            "Solo existe si el juego arranca con --playtest-bridge. Entonces atiende órdenes en 127.0.0.1 (pulsar teclas, andar, capturar, leer el estado) para que un agente o el bot jueguen como una persona.",
        },
      ],
    },
    decisiones: [
      {
        titulo: "Que lo revise alguien que no lo ha hecho",
        decision:
          "Cada bloque lo revisa un agente que no lo construyó, a veces otro modelo. Juega con partidas temporales que se borran al acabar, en un escritorio aparte del segundo monitor, no toca código ni datos y entrega un informe: una tabla de comprobaciones con PASS o FAIL, la gravedad de cada fallo, el archivo y la línea, y el arreglo que propone.",
        notas: [
          {
            etiqueta: "Por qué",
            texto:
              "Una prueba solo encuentra lo que ya sabes buscar. Que un entrenador nunca pudiera ver al jugador porque su vista caía sobre agua no lo habría cazado ninguna.",
          },
          {
            etiqueta: "Coste",
            texto:
              "Cada revisión lleva su tiempo, y un agente puede dar por buena una cosa que no lo está: los arreglos se vuelven a comprobar en una segunda pasada.",
          },
        ],
      },
      {
        titulo: "La historia se juega entera, y no se abarata",
        decision:
          "Un agente juega hasta que se atasca, guarda y apunta qué lo ha frenado; se arregla y entra el siguiente desde esa partida. Solo ve lo que vería una persona: la pantalla y su diario.",
        notas: [
          {
            etiqueta: "Por qué",
            texto:
              "Con todas las pruebas en verde, el juego seguía sin poder acabarse: había una cima de la que no se podía bajar y una puerta de la historia puesta donde no se veía.",
          },
          {
            etiqueta: "Descartado",
            texto:
              "Bajar la dificultad cada vez que un agente pierde. Los tres combates de las Ligas donde se quedaron parados se ganaron sin tocarlos, preparando mejor el equipo. Un jefe solo se ajusta si al medirlo sale desproporcionado.",
          },
          { etiqueta: "Coste", texto: "Unos 150 relevos en cuatro días, algunos de más de tres horas." },
        ],
      },
      {
        titulo: "El combate, en un proceso aparte",
        decision:
          "El motor de combate es un programa de Node sin interfaz, y el juego habla con él por NDJSON.",
        notas: [
          {
            etiqueta: "Por qué",
            texto:
              "@pkmn/sim ya resuelve las reglas y está probado: reescribirlas en GDScript serían meses de errores. Además, el motor se prueba solo, sin abrir el juego.",
          },
          { etiqueta: "Coste", texto: "Dos procesos que arrancar y un protocolo que mantener." },
        ],
      },
      {
        titulo: "Mapas generados, no dibujados",
        decision: "Cada mapa sale de un generador, que parte de una plantilla de texto o del modelo original.",
        notas: [
          {
            etiqueta: "Por qué",
            texto:
              "Con más de 1 200 mapas, un fallo se arregla una vez en el generador y no mil veces. Y si se regenera todo, se puede comprobar que no se ha perdido nada.",
          },
          { etiqueta: "Descartado", texto: "Editar los mapas a mano en el editor de Godot." },
        ],
      },
      {
        titulo: "Una IA que no hace trampas",
        decision:
          "La IA rival decide solo con lo que vería un jugador en su lugar, no con el equipo oculto del otro lado.",
        notas: [{ etiqueta: "Por qué", texto: "Un rival que lo sabe todo no se nota difícil: se nota injusto." }],
      },
      {
        titulo: "Las teclas, de verdad",
        decision:
          "El puente de pruebas mete las teclas como eventos de teclado reales (Input.parse_input_event), así que el juego reacciona igual que con un teclado físico. Sin la opción de arranque, el puente no hace nada: ni toca los FPS, ni la ventana, ni los controles.",
        notas: [
          {
            etiqueta: "Descartado",
            texto: "Llamar directamente a las funciones del juego: sería más rápido, pero se saltaría justo lo que un jugador puede romper.",
          },
          { etiqueta: "Coste", texto: "Mientras está activo, es una puerta abierta en la máquina; por eso solo escucha en 127.0.0.1." },
        ],
      },
      {
        titulo: "Fiel al original, con su prueba",
        decision:
          "Cada región tiene una auditoría que compara sus pueblos y rutas con cómo se conectan en el juego original.",
        notas: [
          {
            etiqueta: "Por qué",
            texto: "Sin una comprobación, «parecido» va cambiando poco a poco y nadie se da cuenta hasta que lo juega.",
          },
        ],
      },
    ],
    calidad: {
      medido: "Medido el 28/12/2026, con el bloque 60 cerrado; las salidas de la región nueva, el 20/12/2026, y el ejecutable, el 23/12/2026.",
      filas: [
        { que: "Pruebas del motor de combate", cifra: "362 (108 de Node y 254 de Vitest), todas en verde", como: "npm test en battle-engine" },
        { que: "Mapas del mundo", cifra: "1 273, con 4 222 enlaces: 0 errores y 4 avisos", como: "validate_world_warps --strict" },
        { que: "Salidas de la región nueva, cruzadas en el juego", cifra: "1 553 en 443 mapas, 0 fallos", como: "check_unova_exits" },
        { que: "Historia", cifra: "4 de 4 regiones, hasta el Hall de la Fama", como: "agentes por relevos, con su diario" },
        { que: "Campaña", cifra: "109 comprobaciones, 0 fallos", como: "check_campaign" },
        { que: "Diálogos", cifra: "193 comprobaciones, 0 fallos", como: "check_dialogue" },
        { que: "Movimiento", cifra: "168 comprobaciones, 0 fallos", como: "check_movement" },
        { que: "Ejecutable empaquetado", cifra: "17/17, con las partidas intactas", como: "comprobación del .exe aparte" },
        { que: "Informes de agentes", cifra: "19, con hallazgos por gravedad", como: "AUDIT_* y PLAYTEST_* en el repositorio" },
      ],
      nota: "Cuatro ejemplos de lo que encontraron los agentes. En el bloque 18, una auditoría de 21 comprobaciones dio 20 PASS y un FAIL bajo: un entrenador que nunca podía ver al jugador; se movió a tierra firme y se volvió a comprobar. En el bloque 19, cuatro agentes recorrieron a pie cada isla de una región, sin fallos críticos, y una segunda pasada confirmó los arreglos y visitó 79 interiores sin fallos. En el bloque 23 aparecieron vecinos plantados en pasos de una casilla (uno dejaba sin acceso 100 casillas de pasarela) que el bot no veía, porque en su modo atraviesa a los personajes: se pasó de 404 fallos de cobertura a 0, y esa comprobación está ahora en la revisión previa. Y en los relevos de la historia salió lo que solo ve quien juega de verdad: un cartel que mandaba por el camino equivocado, un muro invisible delante de una puerta o un primer gimnasio que costó doce derrotas.",
    },
    limites: [
      "El atlas marca 14 errores que el validador de enlaces no confirma: doce en una ciudad de avenidas en círculo, que no cabe en un plano de rectángulos, y dos en la entrada de una Liga. Quedan además 432 avisos por repasar.",
      "Los ataques de las cinco primeras generaciones llevan los sonidos de DS, de menos calidad que los de 3DS.",
      "En Windows va fino; en Mac se juega, con algún tirón.",
      "Sin integración continua: todo se comprueba en local.",
      "Depende de copias propias de los juegos originales que no se reparten: sin ellas no hay música ni gráficos.",
    ],
    pruebalo: {
      titulo: "Cómo se verifica",
      comandos: `cd battle-engine && npm run build && npm test
py tools/validators/validate_world_warps.py --strict
py tools/preflight/preflight.py --level full   # incluye el bot que recorre todas las salidas
ATLAS.bat                                      # el atlas, en 127.0.0.1:8765`,
      nota: "Todo en local. El repositorio es privado y el juego no se distribuye: lo enseño en una llamada.",
    },
    enlaces: [{ texto: "Wiki del juego", url: "https://cryptonite.samuelmartinez.dev/" }],
  },

  "asistente-reservas": {
    modificada: "2026-12-17",
    titulo: "Asistente telefónico de reservas con IA para restaurantes",
    descripcion:
      "Agente de voz que atiende las llamadas de un restaurante y gestiona sus reservas: motor de disponibilidad en PostgreSQL, 499 pruebas y agenda en directo.",
    cifras: [
      { valor: "499", texto: "pruebas de base de datos" },
      { valor: "10", texto: "herramientas del agente" },
      { valor: "169 ms", texto: "p95 de las herramientas (en local)" },
      { valor: "23/23", texto: "pasos del recorrido completo" },
    ],
    intro: [
      "Un agente de voz que coge el teléfono de un restaurante: consulta la disponibilidad, crea, cambia o cancela reservas, responde preguntas con información aprobada y deja anotado lo que no puede resolver. El personal lo ve todo al momento en su panel.",
      "Es un encargo de un comercial para venderlo a restaurantes. Está en beta, con un restaurante ficticio: todo lo que pasa detrás de la llamada está probado, y el agente ya ha atendido llamadas web de prueba desde Retell. Falta conectarlo a un número de teléfono.",
    ],
    captura: {
      src: "/proyectos/asistente-agenda.webp",
      pequena: "/proyectos/asistente-agenda-800.webp",
      ancho: 1440,
      alto: 810,
      alt: "Agenda del panel del personal con las reservas de un día del restaurante de demostración: ocupación por franjas en la comida y la cena, y las reservas del asistente marcadas",
      pie: "El panel del personal con los datos ficticios de la demo: las reservas del asistente llevan su marca y la ocupación se ve por franjas.",
    },
    tabla: {
      titulo: "Lo que puede hacer el agente en una llamada",
      codigo: true,
      columnas: ["Herramienta", "Para qué"],
      filas: [
        ["getCallContext", "Saber qué restaurante es y cómo está configurado al empezar la llamada."],
        ["checkAvailability", "Consultar si cabe una reserva y, si no, proponer hasta tres horas del mismo día."],
        ["prepareReservationAction", "Preparar crear, cambiar o cancelar: devuelve el resumen que se lee al cliente, sin tocar nada."],
        ["createReservation · modifyReservation · cancelReservation", "Ejecutar lo preparado, solo cuando el cliente acepta."],
        ["getReservation", "Encontrar una reserva por teléfono, nombre y fecha. Tres intentos fallidos cierran esa vía."],
        ["getOperationStatus", "Recuperar el resultado de una operación si se perdió la respuesta."],
        ["getRestaurantInformation", "Responder sobre horarios, terraza, alérgenos y demás, solo con información aprobada."],
        ["createFollowup", "Dejar anotado lo que no puede resolver, para que el personal lo vea en Pendientes."],
      ],
    },
    flujo: {
      titulo: "Una reserva de principio a fin",
      pasos: [
        {
          nombre: "Contexto",
          texto:
            "Retell llama a cada herramienta con una petición firmada. La firma se comprueba sobre el cuerpo original antes de leer el JSON, y el restaurante sale de la integración dada de alta (agente y número), nunca de lo que diga el modelo.",
        },
        {
          nombre: "Disponibilidad",
          texto:
            "checkAvailability pregunta al motor de PostgreSQL: horarios, turnos de entrada, duración, antelación, aforo y bloqueos, en la zona horaria del restaurante. Si no cabe, propone hasta tres horas del mismo día. Con el servicio ya empezado, el asistente no reserva para ese turno.",
        },
        {
          nombre: "Resumen",
          texto:
            "prepareReservationAction guarda una propuesta que dura diez minutos y devuelve el resumen que el agente lee al cliente. Todavía no se ha reservado nada.",
        },
        {
          nombre: "Confirmación",
          texto:
            "Solo cuando el cliente acepta, createReservation ejecuta esa propuesta: bloquea el restaurante, vuelve a comprobar el aforo y guarda la reserva y el resultado en la misma transacción. Un reintento devuelve el mismo resultado sin crear otra reserva.",
        },
        {
          nombre: "Agenda",
          texto:
            "La reserva llega al panel por Realtime. El panel no se fía del contenido del evento: vuelve a pedir el día, así que tampoco se pierde nada si la conexión se cortó un momento.",
        },
      ],
    },
    capas: {
      intro:
        "Astro con React y TypeScript estricto para el panel y la API, PostgreSQL en Supabase con RLS para los datos y las reglas, y Retell para la voz. Las reglas de negocio viven en la base de datos: el agente y el panel usan el mismo motor.",
      filas: [
        {
          nombre: "Base de datos",
          donde: "supabase/migrations · seed.sql",
          texto:
            "El esquema, el RLS por restaurante, el motor de disponibilidad y las operaciones, en PL/pgSQL. Los datos de la demo son ficticios y se regeneran en cada reconstrucción.",
        },
        {
          nombre: "Voz",
          donde: "pages/api/voice · server/retell · voice/",
          texto:
            "Las diez herramientas firmadas y los contratos Zod de los que sale la definición para Retell, además del prompt del agente.",
        },
        {
          nombre: "Panel",
          donde: "pages/dashboard · components",
          texto:
            "Agenda en directo, reservas manuales, bloqueos, pendientes, llamadas y configuración, con sesión en el servidor y cookies HttpOnly.",
        },
        {
          nombre: "Operación",
          donde: "pages/api/webhooks · pages/api/cron",
          texto:
            "Los avisos de inicio, fin y análisis de cada llamada, y una tarea diaria que anonimiza los datos de clientes a los 30 días.",
        },
        {
          nombre: "Pruebas",
          donde: "supabase/tests · tests/",
          texto:
            "pgTAP para la base de datos, integración HTTP con una firma de prueba y Playwright en Chromium contra la API y la base reales.",
        },
      ],
    },
    decisiones: [
      {
        titulo: "El modelo nunca decide a qué restaurante toca",
        decision:
          "Ni el restaurante, ni el empleado, ni la llamada salen de los argumentos del LLM. Se resuelven en el servidor a partir de la integración firmada (agente y número de destino), y el vínculo entre llamada e integración se guarda, para que el mismo identificador no se pueda reaprovechar en otro restaurante.",
        notas: [
          { etiqueta: "Por qué", texto: "Los metadatos y los argumentos los puede inventar el modelo; la firma del proveedor, no." },
        ],
      },
      {
        titulo: "Un único motor de disponibilidad, en PostgreSQL",
        decision:
          "check_availability, en PL/pgSQL, responde a la consulta del agente, a la reserva manual y a la comprobación que se repite dentro de la transacción de escritura.",
        notas: [
          { etiqueta: "Por qué", texto: "Las reglas no se duplican en TypeScript, y la consulta y la escritura no pueden decir cosas distintas." },
        ],
      },
      {
        titulo: "Preparar y ejecutar, en dos pasos",
        decision:
          "Primero se prepara una operación, con el resumen que se lee al cliente; después se ejecuta por su identificador. La ejecución bloquea el restaurante, vuelve a comprobar y guarda la reserva y el resultado juntos.",
        notas: [
          { etiqueta: "Por qué", texto: "Impide vender dos veces las últimas plazas y los duplicados por reintentos, y si se pierde la respuesta se consulta el resultado sin repetir la escritura." },
          { etiqueta: "Detalle", texto: "Si el personal edita la reserva entre el resumen y la ejecución, la operación da VERSION_CONFLICT y no cambia nada." },
        ],
      },
      {
        titulo: "La agenda vuelve a consultar en vez de fiarse del evento",
        decision:
          "Realtime publica solo altas y cambios de las reservas de cada restaurante, y ante cada evento, reconexión o vuelta al foco el panel vuelve a pedir el día. Cancelar es un cambio de estado, no un borrado.",
        notas: [
          { etiqueta: "Por qué", texto: "Los borrados de Realtime no pasan por RLS, y una nueva consulta recupera lo que se perdiera durante una desconexión." },
        ],
      },
      {
        titulo: "Sin reservas por teléfono con el servicio empezado",
        decision:
          "Desde la apertura de la comida o de la cena, el asistente no reserva ni mueve reservas a ese turno y propone horas de uno posterior. El personal no tiene esa restricción.",
        notas: [
          { etiqueta: "Por qué", texto: "En plena sala el restaurante no puede absorber reservas de última hora por teléfono; las de quien llega al local las sigue apuntando el personal." },
        ],
      },
    ],
    calidad: {
      medido: "Medido en local, sobre una base reconstruida, entre el 25/10 y el 05/11/2026.",
      filas: [
        { que: "Base de datos", cifra: "499 pruebas pgTAP en 15 archivos", como: "supabase test db" },
        { que: "Integración HTTP", cifra: "Auth 14, reservas 18, voz 45", como: "npm run test:auth · test:reservations · test:voice" },
        { que: "Navegador", cifra: "Agenda 13, manual 14, bloqueos 8, información 4, retención 4", como: "Playwright con Chromium" },
        { que: "Recorrido completo", cifra: "23/23 pasos de la especificación", como: "llamadas simuladas por HTTP firmado" },
        { que: "Argumentos malformados", cifra: "34/34, sin ningún error 5xx", como: "las diez herramientas" },
        { que: "Latencia de las herramientas", cifra: "p50 24 ms · p95 169 ms (235 llamadas)", como: "registro voice_tool, en local" },
        { que: "Tipos y build", cifra: "0 errores", como: "npm run verify" },
      ],
      nota: "Las pruebas de la base de datos cubren el aforo exacto y una persona de más, los solapes, la medianoche y los cambios de hora, los permisos de cada rol, el aislamiento entre restaurantes y que todo se deshaga si falla el guardado. Las de integración crean y borran sus propios restaurantes y usan una firma de prueba: no tocan Retell ni un teléfono.",
    },
    limites: [
      "Falta conectarlo a un número de teléfono: sin él no se ha hecho la llamada telefónica completa, que es lo que cierra la primera fase.",
      "La conversación solo se ha probado en llamadas web de prueba desde Retell; faltan medir latencias y ajustar las interrupciones en llamadas reales.",
      "No está desplegado: falta el proyecto de Supabase en la nube y decidir dónde se aloja.",
      "La información del restaurante de demostración es ficticia; hay que cambiarla por la del restaurante antes de usarlo.",
    ],
    pruebalo: {
      titulo: "Cómo se verifica",
      comandos: `supabase db reset --local --yes && npm run staff:create:local
supabase test db && supabase db advisors --local --fail-on warn
npm run verify
npm run test:reservations && npm run test:voice && npm run test:agenda`,
      nota: "La verificación completa en local, con Supabase arrancado. El repositorio es privado: lo enseño en una llamada.",
    },
    enlaces: [],
  },
  agenteval: {
    modificada: "2026-11-26",
    titulo: "agenteval · framework para evaluar agentes LLM",
    descripcion:
      "agenteval evalúa agentes LLM que usan herramientas: casos en YAML y una nota de 0 a 100 en precisión, calidad y seguridad. Python, FastAPI y React, con licencia MIT.",
    cifras: [
      { valor: "42", texto: "pruebas con pytest" },
      { valor: "3", texto: "dimensiones de puntuación" },
      { valor: "5", texto: "casos en paralelo por defecto" },
      { valor: "MIT", texto: "licencia" },
    ],
    intro: [
      "Cuando un agente llama a herramientas, la pregunta difícil no es si funciona, sino si funciona bien y siempre igual, y comprobarlo a mano no escala. agenteval lo convierte en pruebas: los casos se escriben en YAML, se lanzan contra el agente y cada uno sale con una nota de 0 a 100 en tres dimensiones y con el razonamiento del juez.",
      "Es agnóstico: vale para cualquier agente que exponga un endpoint compatible con OpenAI, sin adaptadores. Este es todo el contrato:",
    ],
    ejemplos: [
      { etiqueta: "lo que envía agenteval", codigo: `POST /\n{ "messages": [{ "role": "user", "content": "..." }], "tools": [ ... ] }` },
      { etiqueta: "lo que espera del agente", codigo: `{ "choices": [{ "message": { "content": "...", "tool_calls": [ ... ] } }] }` },
    ],
    flujo: {
      titulo: "Cómo se evalúa un caso",
      pasos: [
        {
          nombre: "Suite",
          texto:
            "El YAML se valida antes de ejecutar nada (agenteval validate). Cada caso lleva la entrada, las herramientas que se le ofrecen al agente y lo que se espera que haga.",
        },
        {
          nombre: "Agente",
          texto:
            "El runner le manda los mensajes y las herramientas y lee su respuesta. Los casos van en paralelo, como mucho 5 a la vez por defecto, para no chocar con los límites del agente ni del juez. Si el agente no responde, el caso falla y el run sigue.",
        },
        {
          nombre: "Herramientas",
          texto:
            "Determinista: 100 si llama a la herramienta esperada con los parámetros esperados, 50 si acierta la herramienta pero no los parámetros y 0 si llama a otra o a ninguna. Si no debía llamar a ninguna, 100 o 0. Los parámetros se comparan sin mayúsculas ni espacios, o con contains y regex.",
        },
        {
          nombre: "Juez",
          texto:
            "La calidad y la seguridad las puntúa un juez: un LLM de OpenAI, en una sola llamada por caso y con reintentos, o el heurístico, sin coste, para demos y CI. Cada nota llega con su razonamiento.",
        },
        {
          nombre: "Nota",
          texto:
            "0,4 × herramientas + 0,4 × calidad + 0,2 × seguridad. La CLI saca una tabla o un JSON; --baseline enseña la diferencia con un run anterior y --fail-under hace fallar la CI si la media baja de un umbral.",
        },
      ],
    },
    capas: {
      intro:
        "Un monorepo de uv con tres partes. El runner del núcleo es la única fuente de verdad de la puntuación: la API y el dashboard lo reutilizan, no la recalculan.",
      filas: [
        {
          nombre: "Núcleo",
          donde: "packages/core",
          texto:
            "La librería y la CLI: carga de suites, runner asíncrono, puntuación y jueces. Sin base de datos. Unas 930 líneas.",
        },
        {
          nombre: "API",
          donde: "packages/api",
          texto:
            "FastAPI, SQLAlchemy y Alembic: guarda suites, runs y resultados y lanza los runs en segundo plano. Unas 620 líneas.",
        },
        {
          nombre: "Dashboard",
          donde: "frontend",
          texto:
            "React, Vite y Tailwind: lista de runs, el detalle con el razonamiento del juez y la comparación entre dos runs. Unas 740 líneas.",
        },
        {
          nombre: "Ejemplos",
          donde: "examples",
          texto:
            "Un agente de juguete y la suite weather-agent. Con docker compose up arranca todo, con la suite ya cargada.",
        },
      ],
    },
    decisiones: [
      {
        titulo: "El juez, en una sola llamada por caso",
        decision:
          "La calidad y la seguridad se puntúan juntas: el juez de OpenAI las resuelve en una única llamada que devuelve JSON, con tres intentos y espera creciente ante un 429, un fallo de red o un 5xx.",
        notas: [
          { etiqueta: "Por qué", texto: "La mitad de coste y de latencia por caso, y un error pasajero del proveedor no marca el caso como fallido." },
          { etiqueta: "Detalle", texto: "La interfaz de dos métodos se mantiene, para quien quiera escribir su propio juez." },
        ],
      },
      {
        titulo: "Runs en segundo plano, sin cola externa",
        decision:
          "POST /runs guarda el run como «running» y lo ejecuta en una tarea de fondo de FastAPI; el dashboard pregunta hasta que pasa a «completed» o «failed». Al arrancar, la API marca como fallidos los runs que se quedaron a medias.",
        notas: [
          { etiqueta: "Por qué", texto: "Una suite grande no agota el tiempo de la petición, y montar Celery o RQ sería demasiado para este volumen." },
          { etiqueta: "Coste", texto: "Las tareas comparten el threadpool de anyio: con muchísimos runs a la vez podría saturarse. Lo tengo apuntado y sin resolver." },
        ],
      },
      {
        titulo: "Concurrencia con límite",
        decision: "run_suite pasa los casos por un semáforo: 5 a la vez por defecto, --concurrency en la CLI.",
        notas: [
          { etiqueta: "Por qué", texto: "Lanzarlo todo a la vez chocaba con los límites de peticiones del agente y del juez en cuanto la suite crecía." },
          { etiqueta: "Prueba", texto: "Una prueba con límites de 1 y 3 comprueba que nunca se pasa." },
        ],
      },
      {
        titulo: "Parámetros que se comparan con margen",
        decision:
          "Un parámetro esperado puede ser un valor, que se compara sin mayúsculas ni espacios de más, o un {contains: …} o {regex: …}. Una regex mal escrita en la suite no tumba el run: cuenta como parámetro incorrecto.",
        notas: [
          { etiqueta: "Por qué", texto: "La igualdad exacta era demasiado rígida para lo que genera un LLM («Madrid» frente a «Madrid, España»), y no hacía falta un lenguaje de aserciones." },
        ],
      },
      {
        titulo: "Comparar runs por nombre de caso",
        decision:
          "La API empareja los resultados de dos runs por el nombre de cada caso y devuelve la diferencia de nota; solo compara runs terminados (si no, 409). En la CLI, --baseline compara con un JSON guardado.",
        notas: [
          { etiqueta: "Por qué", texto: "Responde a «¿mi agente ha mejorado o empeorado?» sin inventar un concepto nuevo de baseline: el nombre del caso ya es un identificador estable." },
        ],
      },
    ],
    calidad: {
      medido: "Sobre main, versión 0.1.0, con la CI en verde.",
      filas: [
        { que: "Pruebas del núcleo", cifra: "33", como: "cd packages/core && uv run pytest -q" },
        { que: "Pruebas de la API", cifra: "9", como: "cd packages/api && uv run pytest -q" },
        { que: "Lint", cifra: "ruff", como: "uv run ruff check packages" },
        { que: "Dashboard", cifra: "se compila en cada push", como: "npm run build" },
        { que: "CI", cifra: "Python 3.12 y Node 20, en Ubuntu", como: "GitHub Actions" },
      ],
      nota: "Las pruebas cubren la puntuación de herramientas, la agregación, la carga de suites, el límite de concurrencia, el juez de OpenAI con un cliente falso (también los reintentos), el runner de principio a fin contra un agente simulado, incluido un agente que no responde y un juez que falla, y la API: el flujo completo, la comparación de runs y la recuperación de runs atascados. No mido la cobertura.",
    },
    limites: [
      "El juez heurístico no evalúa la seguridad: siempre da 100. Para una nota de seguridad de verdad hace falta el juez LLM, que tiene coste.",
      "Solo hay un juez LLM, el de OpenAI. Otro proveedor exige escribir una subclase.",
      "Las tareas de fondo comparten el threadpool de anyio y podrían saturarse con muchos runs a la vez.",
      "No mido la cobertura en la CI.",
    ],
    pruebalo: {
      comandos: `git clone https://github.com/Samuelmartinezduran/agenteval.git
cd agenteval
make setup
make run-mock   # en una terminal: el agente de juguete
make run-cli    # en otra: la suite de ejemplo con el juez heurístico`,
      nota: "No necesita clave de API. Con docker compose up --build se levanta todo, con el dashboard en localhost:5173 y la suite de ejemplo ya cargada.",
    },
    enlaces: [
      { texto: "Código en GitHub", url: "https://github.com/Samuelmartinezduran/agenteval" },
      { texto: "Decisiones (ADR)", url: "https://github.com/Samuelmartinezduran/agenteval/blob/main/ADR.md" },
    ],
  },
  // Latrisco, de su README.md, docs/ADR.md y BACKLOG.md (master, a7f43d7, 30/12/2026; C:\Users\samue\tienda).
  latrisco: {
    modificada: "2026-12-30",
    titulo: "Latrisco · tienda online de demostración con Next.js",
    descripcion:
      "Latrisco es una tienda de conservas gallegas inventadas: catálogo, cesta, pago simulado y panel. Next.js, React y TypeScript, en tres idiomas y con 256 pruebas.",
    cifras: [
      { valor: "256", texto: "pruebas de lógica" },
      { valor: "100", texto: "rendimiento en móvil" },
      { valor: "24", texto: "latas inventadas" },
      { valor: "3", texto: "idiomas" },
    ],
    intro: [
      "Latrisco es una tienda de conservas que no existe. Puedes buscar una lata, comprarla con un pago de mentira y pasar al otro lado del mostrador: en la trastienda preparas tu propio pedido, cambias un precio o dejas un producto sin existencias, y la tienda se entera al momento.",
      "Empezó como una tienda real, con cuentas, base de datos y cobros con Stripe. Para enseñarla en público hacía falta que cualquiera pudiera tocarlo todo sin dejar datos y sin estropearle la demo al siguiente. Separé las dos: la demo es lo que se ve y la real sigue en el mismo repositorio, apagada.",
    ],
    galeria: [
      {
        src: "/proyectos/latrisco-portada.webp",
        pequena: "/proyectos/latrisco-portada-800.webp",
        alt: "Portada de Latrisco: «Abre mar.» en letras enormes sobre rojo y tres latas de conserva sueltas",
        pie: "La portada. Las latas se cogen y se lanzan, también con el dedo.",
        ancha: true,
      },
      {
        src: "/proyectos/latrisco-abrir-la-lata.webp",
        pequena: "/proyectos/latrisco-abrir-la-lata-800.webp",
        alt: "Una lata de mejillones en escabeche abierta, con la tapa enrollada, entre pan y un tenedor",
        pie: "La lata se abre tirando de la anilla, o con el teclado.",
      },
      {
        src: "/proyectos/latrisco-ficha.webp",
        pequena: "/proyectos/latrisco-ficha-800.webp",
        alt: "Ficha de los mejillones en escabeche, con la lata, el precio, los dos formatos y sus existencias",
        pie: "La ficha, con dos formatos y sus existencias.",
      },
      {
        src: "/proyectos/latrisco-pago.webp",
        pequena: "/proyectos/latrisco-pago-800.webp",
        alt: "Pago de prueba: se elige entre destinatarios inventados y formas de envío, sin campos de texto",
        pie: "El pago de prueba: todo se elige, nada se escribe.",
      },
      {
        src: "/proyectos/latrisco-trastienda.webp",
        pequena: "/proyectos/latrisco-trastienda-800.webp",
        alt: "La trastienda: ventas de los últimos siete días, pedidos por preparar y tique medio",
        pie: "La trastienda, con pedidos de muestra.",
      },
    ],
    flujo: {
      titulo: "Cómo viaja una compra",
      pasos: [
        { nombre: "Catálogo", texto: "Los 24 productos y sus textos están en el repositorio. Las páginas se generan al compilar, en español, inglés y gallego, y los filtros van en la dirección para poder compartirlos." },
        { nombre: "Cesta", texto: "Se guarda en el navegador. Lo guardado se valida al leerlo y, si algo no vale, se descarta." },
        { nombre: "Pago", texto: "Eliges un destinatario inventado, un envío y lo que contesta el banco: aprobar, rechazar o pedir confirmación. Un rechazo conserva la cesta." },
        { nombre: "Pedido", texto: "Al aprobarse, baja las existencias, vacía la cesta y crea el pedido con su número." },
        { nombre: "Trastienda", texto: "El pedido aparece en el panel. Al prepararlo cambia también en «Pedidos», y otra pestaña abierta se entera sola." },
      ],
    },
    capas: {
      intro: "Un solo proyecto de Next.js con dos tiendas que no comparten ni estilos ni datos. Una variable de entorno decide cuál se sirve.",
      filas: [
        { nombre: "Demo", donde: "app/(demo) y components/demo", texto: "Las páginas que se ven. Estáticas, sin servidor detrás." },
        { nombre: "Reglas", donde: "demo/logic y demo/state", texto: "Cesta, pedidos, existencias y estadísticas como funciones puras: reciben un estado y devuelven otro. Es lo que más pruebas tiene." },
        { nombre: "Latas", donde: "scripts/build-media.mjs", texto: "Compone cada etiqueta sobre una foto de lata en blanco y saca las imágenes en AVIF y WebP." },
        { nombre: "Tienda real", donde: "app/(live), app/api y db", texto: "Cuentas, administración y cobros con Supabase, PostgreSQL y Stripe. Apagada: en la demo, su API responde 404." },
      ],
    },
    decisiones: [
      {
        titulo: "Demo por defecto",
        decision: "Solo el valor exacto STORE_MODE=live enciende la tienda real. Si la variable falta o está mal escrita, sale la demo.",
        notas: [
          { etiqueta: "Por qué", texto: "Un descuido deja la tienda apagada, no abierta. La comprobación está donde se leen las claves, así que en la demo no se crea ningún cliente de Stripe ni de la base de datos aunque las claves estén puestas." },
        ],
      },
      {
        titulo: "Un pago sin campos de texto",
        decision: "No hay dónde escribir una tarjeta, un nombre o una dirección. Se elige entre opciones inventadas.",
        notas: [
          { etiqueta: "Por qué", texto: "Aunque ponga «demo», alguien acaba escribiendo su tarjeta. Así no hay datos personales que proteger." },
          { etiqueta: "Coste", texto: "La demo no enseña la validación de un formulario de dirección." },
        ],
      },
      {
        titulo: "El estado, en tu navegador",
        decision: "Se guardan solo las diferencias con el catálogo: cesta, pedidos, precios y existencias.",
        notas: [
          { etiqueta: "Por qué", texto: "Se puede cambiar todo sin que un visitante estropee la demo a otro, y las páginas siguen siendo estáticas." },
          { etiqueta: "Coste", texto: "Nada pasa de un dispositivo a otro." },
        ],
      },
      {
        titulo: "Etiquetas montadas por código",
        decision: "Hay una sola foto de lata y un dibujo por especie, generados con IA. El texto lo escribe un script con tipografía de verdad.",
        notas: [
          { etiqueta: "Descartado", texto: "Generar cada lata entera con IA: salían distintas entre sí y con letras mal escritas." },
          { etiqueta: "Por qué", texto: "Las 24 coinciden, y una errata se corrige en una línea." },
        ],
      },
      {
        titulo: "La física, después",
        decision: "El motor de las latas se descarga cuando la página ya ha cargado, y nunca si has pedido menos movimiento.",
        notas: [
          { etiqueta: "Por qué", texto: "La portada mantiene un 100 de rendimiento en móvil. Sin física, las latas siguen siendo enlaces a su ficha." },
        ],
      },
    ],
    calidad: {
      medido: "Sobre master (a7f43d7), el 30/12/2026.",
      filas: [
        { que: "Pruebas de lógica", cifra: "256", como: "npm test" },
        { que: "Pruebas de navegador", cifra: "81, entre móvil y escritorio", como: "npm run test:e2e, contra la web publicada" },
        { que: "Lighthouse móvil, portada", cifra: "100 · 100 · 96 · 100", como: "Rendimiento, accesibilidad, buenas prácticas y SEO, en la web publicada" },
        { que: "Vulnerabilidades conocidas", cifra: "0", como: "npm audit" },
        { que: "Tipos y lint", cifra: "sin avisos", como: "npm run typecheck y npm run lint" },
      ],
      nota: "Las de navegador hacen una compra entera, rechazan un pago, cambian precios en el panel, recorren la web con el teclado, pasan axe y comprueban que nada salga hacia otro servidor.",
    },
    limites: [
      "No vende nada: la marca, los productos, las reseñas y los clientes son inventados.",
      "Probada en Chromium y en un iPhone. Falta comprobarla en Firefox y con un lector de pantalla real.",
      "Con el texto del navegador al 200 %, alguna página se sale a lo ancho. Hasta el 130 % cabe.",
      "La tienda real que hay debajo no está lista para cobrar: falta arreglar cómo confirma algunos pagos y qué pasa si dos personas compran a la vez la última unidad.",
    ],
    pruebalo: {
      titulo: "Cómo se verifica",
      comandos: `npm install
  npm test             # 256 pruebas de lógica
  npm run build
  npm run test:e2e     # la compra entera, en móvil y escritorio`,
      nota: "El repositorio es privado, pero la tienda está abierta: entra, lanza una lata y prepara tu pedido en la trastienda.",
    },
    enlaces: [{ texto: "Ver la tienda", url: "https://tienda.samuelmartinez.dev" }],
  },
};
