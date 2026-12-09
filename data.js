/* Datos de todos los proyectos, en ES/EN. Edita aquí para actualizar tarjetas + páginas de detalle.
 *
 * gallery: lista de imágenes (string) o vídeos ({ video, poster }). Vacía o ausente = sin galería.
 * featured: true = se muestra como tarjeta grande arriba del todo en Juegos (solo uno).
 * video: vídeo que sustituye a la portada en la página de detalle.
 * stars / cast / menu: adornos de la ficha (estrellas, personajes y platos con su imagen); ver app.js → renderDetail.
 */

const PROJECTS = {

  games: [
    {
      slug: 'tourist-trap',
      font: 'Chewy',
      featured: true,
      cover: { type: 'image', src: 'assets/img/tourist-trap/keyart.jpg' },
      ticket: 'assets/img/entradas/tourist-trap.webp',
      logo: 'assets/img/tourist-trap/logo.png',
      external: { url: 'https://yalosegames.github.io/' },
      video: { src: 'assets/video/tourist-trap-gameplay-hito-05-11.mp4', poster: 'assets/img/tourist-trap/gameplay-hito-05-11-poster.jpg' },
      stars: 5,
      cast: [
        { img: 'assets/img/tourist-trap/deco/personaje-curro.webp', es: { name: 'Curro', alt: 'Curro, el cocinero' }, en: { name: 'Curro', alt: 'Curro, the cook' } },
        { img: 'assets/img/tourist-trap/deco/personaje-rogelio.webp', es: { name: 'Rogelio', alt: 'Rogelio, con su bastón' }, en: { name: 'Rogelio', alt: 'Rogelio, with his walking stick' } }
      ],
      menu: [
        { img: 'assets/img/tourist-trap/deco/plato-boquerones.webp', es: 'Boquerones', en: 'Fried anchovies' },
        { img: 'assets/img/tourist-trap/deco/plato-calamares.webp', es: 'Calamares', en: 'Calamari' },
        { img: 'assets/img/tourist-trap/deco/plato-paella.webp', es: 'Paella', en: 'Paella' },
        { img: 'assets/img/tourist-trap/deco/plato-gazpacho.webp', es: 'Gazpacho', en: 'Gazpacho' },
        { img: 'assets/img/tourist-trap/deco/plato-patatas-bravas.webp', es: 'Patatas bravas', en: 'Patatas bravas' },
        { img: 'assets/img/tourist-trap/deco/plato-pinchitos.webp', es: 'Pinchitos', en: 'Pinchitos' },
        { img: 'assets/img/tourist-trap/deco/plato-tomate.webp', es: 'Tomate aliñado', en: 'Tomato salad' },
        { img: 'assets/img/tourist-trap/deco/plato-berenjenas.webp', es: 'Berenjenas', en: 'Fried aubergine' },
        { img: 'assets/img/tourist-trap/deco/plato-chanquetes.webp', es: 'Chanquetes', en: 'Fried whitebait' },
        { img: 'assets/img/tourist-trap/deco/plato-ensalada.webp', es: 'Ensalada', en: 'Salad' },
        { img: 'assets/img/tourist-trap/deco/plato-lenguado.webp', es: 'Lenguado', en: 'Sole' },
        { img: 'assets/img/tourist-trap/deco/plato-lubina.webp', es: 'Lubina', en: 'Sea bass' }
      ],
      gallery: [
        { video: 'assets/video/tourist-trap-trailer.mp4', poster: 'assets/img/tourist-trap/title-screen.jpg' },
        { video: 'assets/video/tourist-trap-gameplay-hito-05-11.mp4', poster: 'assets/img/tourist-trap/gameplay-hito-05-11-poster.jpg' },
        { video: 'assets/video/tourist-trap-gameplay-vertical.mp4', poster: 'assets/img/tourist-trap/gameplay-vertical-poster.jpg' },
        'assets/img/tourist-trap/beach-aerial.jpg',
        'assets/img/tourist-trap/chiringuito.jpg',
        'assets/img/tourist-trap/prep-phase.jpg',
        'assets/img/tourist-trap/service.jpg',
        'assets/img/tourist-trap/anim-servicio-en-sala.webp',
        'assets/img/tourist-trap/anim-horno.webp',
        'assets/img/tourist-trap/anim-minijuego-sarten.webp',
        'assets/img/tourist-trap/anim-minijuego-tomate.webp',
        'assets/img/tourist-trap/anim-espetos.webp',
        { video: 'assets/video/tourist-trap-results.mp4', poster: 'assets/img/tourist-trap/results-anim-poster.jpg' },
        'assets/img/tourist-trap/results.jpg',
        'assets/img/tourist-trap/beach-characters.jpg',
        'assets/img/tourist-trap/kitchen-character.jpg',
        'assets/img/tourist-trap/chiringuito-2.jpg',
        'assets/img/tourist-trap/concept-characters-1.jpg',
        'assets/img/tourist-trap/concept-characters-2.jpg',
        'assets/img/tourist-trap/dishes.jpg'
      ],
      credits: [
        { name: 'Pepe Arenas Venegas', role: 'Game design · Unity' },
        { name: 'Sebastian Olaechea Gazzo', role: 'Unity' },
        { name: 'Amanda Cascales Valentín', role: 'Unity' },
        { name: 'David Olofsson', role: '3D · Rigging · Animación' },
        { name: 'David Moreno Atienza', role: '3D' },
        { name: 'Amir Daniel Domínguez El Qamch', role: '2D' },
        { name: 'Ernesto Miranda Ramos', role: '2D' }
      ],
      es: {
        title: 'Tourist Trap',
        external: { label: 'Web de YaloséGames' },
        alt: 'Arte principal de Tourist Trap',
        summary: 'Simulador de Cocina Tycoon: lleva tu propio chiringuito andaluz, cocina a base de minijuegos y sobrevive a los clientes hambrientos.',
        highlights: [
          'Gestión y cocina en tiempo real',
          'Minijuegos de cocina variados',
          'Eventos caóticos: gaviotas, incendios, tsunamis…'
        ],
        description: [
          'Te toca un chiringuito en un «Rasca y gana»… con deuda incluida. Tu misión: levantarlo hasta las 5 estrellas.',
          'Cada día preparas el local, cocinas en tiempo real con minijuegos (sartén, horno, tabla de cortar y espetos) y sobrevives a gaviotas, incendios y clientes imposibles. Al cierre, una nota sube o baja tu reputación.',
          'Trabajo Fin de Máster del estudio YaloséGames. MVP presentado en septiembre de 2026.'
        ],
        role: [
          'Game design y programación de gameplay en Unity',
          'Minijuegos de cocina, clientes y eventos',
          'Diseño de nivel, iluminación y sonido'
        ],
        tags: ['Unity', 'Management', 'Cooking', 'TFM'],
        meta: [
          { label: 'Estudio', value: 'YaloséGames' },
          { label: 'Tipo', value: 'Trabajo Fin de Máster' },
          { label: 'Género', value: 'Management · Cocina · Arcade' },
          { label: 'Plataforma', value: 'PC' },
          { label: 'Estado', value: 'MVP · septiembre 2026' },
          { label: 'Motor', value: 'Unity' }
        ],
      },
      en: {
        title: 'Tourist Trap',
        external: { label: 'YaloséGames website' },
        alt: 'Tourist Trap key art',
        summary: 'Cooking Tycoon sim: run your own Andalusian beach bar, cook through minigames and survive the hungry customers.',
        highlights: [
          'Management and real-time cooking',
          'Varied cooking minigames',
          'Chaotic events: seagulls, fires, tsunamis…'
        ],
        description: [
          'You win a beach bar on a scratch card… debt included. Your mission: take it all the way to 5 stars.',
          'Each day you set up the bar, cook in real time through minigames (frying pan, oven, chopping board and espetos) and survive seagulls, fires and impossible customers. At closing, a grade raises or lowers your reputation.',
          'Master’s thesis project of the YaloséGames studio. MVP presented in September 2026.'
        ],
        role: [
          'Game design and gameplay programming in Unity',
          'Cooking minigames, customers and events',
          'Level design, lighting and sound'
        ],
        tags: ['Unity', 'Management', 'Cooking', 'Master’s thesis'],
        meta: [
          { label: 'Studio', value: 'YaloséGames' },
          { label: 'Type', value: 'Master’s thesis' },
          { label: 'Genre', value: 'Management · Cooking · Arcade' },
          { label: 'Platform', value: 'PC' },
          { label: 'Status', value: 'MVP · September 2026' },
          { label: 'Engine', value: 'Unity' }
        ],
      }
    },
    {
      slug: 'pizza-kaisen',
      skin: 'manga',
      font: 'Bangers',
      cover: { type: 'image', src: 'assets/img/pizza-kaisen.png' },
      banner: { wide: 'assets/img/banners/pk-ancho-2.webp', narrow: 'assets/img/banners/pk-movil-2.webp' },
      gallery: [
        { video: 'assets/video/pizza-kaisen-comic.mp4', poster: 'assets/img/gallery/pizza-kaisen-comic-poster.jpg' },
        'assets/img/gallery/pizza-kaisen-1.jpg',
        'assets/img/gallery/pizza-kaisen-2.jpg',
        'assets/img/gallery/pizza-kaisen-3.jpg'
      ],
      external: { url: 'https://woliblue.itch.io/pizza-kaisen' },
      credits: [
        { name: 'Amir Daniel Domínguez El Qamch', role: '2D' },
        { name: 'Alfonso Sanches de la Mota', role: '2D' },
        { name: 'David Moreno Atienza', role: '3D' },
        { name: 'Marina Rios Corzo', role: '3D' },
        { name: 'Pepe Arenas Venegas', role: 'Unity' },
        { name: 'Sebastian Olaechea Gazzo', role: 'Unity' },
        { name: 'Miguel Barbero', role: 'Unity' }
      ],
      es: {
        title: 'Pizza Kaisen',
        badge: 'Ganador · Global Jam 2026',
        alt: 'Portada de Pizza Kaisen',
        summary: 'Empujones, máscaras y pizza. Echa de la arena a los clanes del maíz, la cebolla y la piña, y ¡sé el último ingrediente en pie!',
        description: [
          'Un juego de empujones, máscaras y pizza sobre la lucha de cuál es el mejor topping. Ganador del premio a Juego Más Original en la Global Jam 2026.',
          'Eres del Clan del Pepperoni y acabas de recibir tu máscara, pero antes tienes que pasar el ritual de iniciación: sacar de una arena circular a los clanes rivales (maíz, cebolla y el Gran Jefe Piña). Mantén espacio para cargar el empujón, apunta con el ratón, usa la Q para multiplicarte y rebota entre los Pepperonis del escenario.'
        ],
        role: [
          'Movimiento del jugador',
          'IA de los enemigos',
          'Menús principal, de victoria y de pausa',
          'La habilidad definitiva de Roni: multiplicarse con la Q'
        ],
        tags: ['Unity', 'Action', 'Game Jam'],
        meta: [
          { label: 'Evento', value: 'Global Jam 2026' },
          { label: 'Premio', value: 'Juego Más Original' },
          { label: 'Motor', value: 'Unity' }
        ],
        external: { label: 'Jugar en itch.io' }
      },
      en: {
        title: 'Pizza Kaisen',
        badge: 'Winner · Global Jam 2026',
        alt: 'Pizza Kaisen cover art',
        summary: 'Shoves, masks and pizza. Knock the corn, onion and pineapple clans out of the arena and be the last topping standing!',
        description: [
          'A game of shoving, masks and pizza about the fight over the best topping. Winner of the Most Original Game award at Global Jam 2026.',
          'You belong to the Pepperoni Clan and just got your mask, but first you must pass the initiation ritual: knock the rival clans (corn, onion and the Great Pineapple Boss) out of a circular arena. Hold space to charge your push, aim with the mouse, press Q to multiply and bounce off the Pepperonis on the stage.'
        ],
        role: [
          'Player movement',
          'Enemy AI',
          'Main, victory and pause menus',
          'Roni’s ultimate ability: multiplying with Q'
        ],
        tags: ['Unity', 'Action', 'Game Jam'],
        meta: [
          { label: 'Event', value: 'Global Jam 2026' },
          { label: 'Award', value: 'Most Original Game' },
          { label: 'Engine', value: 'Unity' }
        ],
        external: { label: 'Play on itch.io' }
      }
    },
    {
      slug: 'figurines-please',
      skin: 'papeleo',
      font: 'Silkscreen',
      cover: { type: 'image', src: 'assets/img/figurines-please.png' },
      ticket: 'assets/img/entradas/figurines-please.webp',
      banner: { wide: 'assets/img/banners/fp-ancho.webp', narrow: 'assets/img/banners/fp-movil.webp' },
      gallery: [
        'assets/img/gallery/figurines-please-1.jpg',
        'assets/img/gallery/figurines-please-2.jpg',
        'assets/img/gallery/figurines-please-3.jpg',
        'assets/img/gallery/figurines-please-4.jpg',
        'assets/img/gallery/figurines-please-good-ending.jpg',
        'assets/img/gallery/figurines-please-bad-ending.jpg'
      ],
      external: { url: 'https://woliblue.itch.io/figurines-please' },
      repo: 'https://github.com/WoliBlue/NiideaJamNavidad',
      credits: [
        { name: 'Daniel Amir Domínguez el Qamch', role: '2D' },
        { name: 'Ernesto Miranda Ramos', role: '2D' },
        { name: 'Antonio Díaz Luján', role: '3D' },
        { name: 'Pedro Hernández Alcón', role: '3D' },
        { name: 'Luis Francisco Macías Sáez', role: '3D' },
        { name: 'Pepe Arenas Venegas', role: 'Unity' },
        { name: 'Sebastian Olaechea Gazzo', role: 'Unity' },
        { name: 'Jonathan Ramírez Honrado', role: 'Unity' }
      ],
      es: {
        title: 'Figurines Please',
        badge: 'Ganador Narrativa<br>Jam Navideña 2025',
        alt: 'Portada de Figurines Please',
        summary: 'Heredas el puesto de figuras del Belén de tu padre. Véndelo todo camelándote a los clientes antes de que acabe la semana.',
        description: [
          'Ganador del premio a Mejor Narrativa en la Jam Navideña 2025. Heredas el puesto de figuras del Belén de tu padre y solo hay una salida: venderlo todo esa semana o quedarte con el puesto para siempre.',
          'Cada cliente es una conversación: tus respuestas le caen mejor o peor, y solo te compran si terminas en positivo. Después toca girarte, elegir la figura que quiere y ponerla en el mantel. Si no llegas a la cuota, el periódico anuncia que el puesto tiene nuevo dueño permanente.'
        ],
        role: [
          'Sistema de diálogos con opciones que suben o bajan la afinidad del cliente',
          'Menús',
          'Game feel'
        ],
        tags: ['Unity', 'Jam Navideña 2025'],
        meta: [
          { label: 'Evento', value: 'Jam Navideña 2025' },
          { label: 'Premio', value: 'Mejor Narrativa' },
          { label: 'Motor', value: 'Unity' }
        ],
        external: { label: 'Jugar en itch.io' }
      },
      en: {
        title: 'Figurines Please',
        badge: 'Narrative Award<br>Christmas Jam 2025',
        alt: 'Figurines Please cover art',
        summary: 'You inherit your father’s nativity figurine stall. Sell everything by charming your customers before the week is over.',
        description: [
          'Winner of the Best Narrative award at the 2025 Christmas Jam. You inherit your father’s nativity-figurine stall and there’s only one way out: sell everything this week or be stuck with the stall forever.',
          'Every customer is a conversation: your answers make them like you more or less, and they only buy if you end up in the positive. Then you turn around, pick the figurine they want and place it on the cloth. Miss your quota and the newspaper announces the stall has a new permanent owner.'
        ],
        role: [
          'Dialogue system with choices that raise or lower customer affinity',
          'Menus',
          'Game feel'
        ],
        tags: ['Unity', 'Christmas Jam 2025'],
        meta: [
          { label: 'Event', value: 'Christmas Jam 2025' },
          { label: 'Award', value: 'Best Narrative' },
          { label: 'Engine', value: 'Unity' }
        ],
        external: { label: 'Play on itch.io' }
      }
    },
    {
      slug: 'evad-tale',
      skin: 'rpg',
      font: 'Pixelify Sans',
      cover: { type: 'image', src: 'assets/img/evad-tale.png' },
      banner: { wide: 'assets/img/banners/et-ancho.webp', narrow: 'assets/img/banners/et-movil.webp' },
      gallery: [
        'assets/img/gallery/evad-tale-1.jpg',
        'assets/img/gallery/evad-tale-2.jpg'
      ],
      external: { url: 'https://mariams998.itch.io/evad-tale' },
      es: {
        title: 'EVAD TALE',
        alt: 'Portada de EVAD TALE',
        summary: 'Averigua qué esconde la sala de profesores de la EVAD tras quedarte encerrado en una Jam. Inspirado en Undertale.',
        description: [
          'No te lo vas a creer... te quedas encerrado en la EVAD después de una Jam y para salir tienes que descubrir qué se esconde tras la puerta de la sala de profesores.'
        ],
        role: [
          'Parte del equipo de desarrollo',
          'Proyecto coral de Jam con más de una decena de colaboradores'
        ],
        tags: ['Unity', 'Role Playing', 'Fangame'],
        meta: [
          { label: 'Género', value: 'Role Playing' },
          { label: 'Plataforma', value: 'Windows' },
          { label: 'Motor', value: 'Unity' }
        ],
        controls: [
          'WASD / Flechas / Joystick izquierdo — movimiento',
          'Z / Enter / A (Xbox) — interactuar',
          'X / R-Shift / B — cancelar',
          'C / Y (Xbox) — inventario'
        ],
        external: { label: 'Jugar en itch.io' }
      },
      en: {
        title: 'EVAD TALE',
        alt: 'EVAD TALE cover art',
        summary: "Find out what's hidden behind the EVAD teachers' lounge door after getting locked in during a Jam. Inspired by Undertale.",
        description: [
          "You won't believe it... you get locked inside EVAD after a Jam, and to get out you have to find out what's hidden behind the teachers' lounge door."
        ],
        role: [
          'Part of the development team',
          'Large group Jam project with more than a dozen collaborators'
        ],
        tags: ['Unity', 'Role Playing', 'Fangame'],
        meta: [
          { label: 'Genre', value: 'Role Playing' },
          { label: 'Platform', value: 'Windows' },
          { label: 'Engine', value: 'Unity' }
        ],
        controls: [
          'WASD / Arrows / Left joystick — move',
          'Z / Enter / A (Xbox) — interact',
          'X / R-Shift / B — cancel',
          'C / Y (Xbox) — inventory'
        ],
        external: { label: 'Play on itch.io' }
      }
    },
    {
      slug: 'offline-working-sheep',
      os: 'win8',
      font: 'Space Grotesk',
      cover: { type: 'image', src: 'assets/img/ows/cover.jpg' },
      ticket: 'assets/img/entradas/offline-working-sheep.webp',
      banner: { wide: 'assets/img/banners/ows-ancho.webp', narrow: 'assets/img/banners/ows-movil.webp', wideDark: 'assets/img/banners/ows-oscuro-ancho.webp', narrowDark: 'assets/img/banners/ows-oscuro-movil.webp' },
      video: { src: 'assets/video/ows-trailer.mp4', poster: 'assets/img/ows/trailer-poster.jpg', label: { es: '▶ Ver tráiler', en: '▶ Watch trailer' } },
      gallery: [
        { video: 'assets/video/ows-trailer.mp4', poster: 'assets/img/ows/trailer-poster.jpg' },
        { video: 'assets/video/ows-gameplay.mp4', poster: 'assets/img/ows/gameplay-poster.jpg' },
        'assets/img/ows/menu.webp',
        'assets/img/ows/intro-pc.webp',
        'assets/img/ows/tazas.webp',
        'assets/img/ows/tarjeta-azul.webp',
        'assets/img/ows/robot-esquina.webp',
        'assets/img/ows/correr-estamina.webp',
        'assets/img/ows/lanzar-taza.webp',
        'assets/img/ows/aturdir-logro.webp',
        'assets/img/ows/cafeteria.webp',
        'assets/img/ows/puzle-1.webp',
        'assets/img/ows/robot-amigo.webp',
        'assets/img/ows/rincon-ows.webp',
        'assets/img/ows/logro-pulsador.webp',
        'assets/img/ows/rincon-secreto.webp',
        'assets/img/ows/puzle-2.webp',
        'assets/img/ows/final-pasillo.webp',
        'assets/img/ows/final-oficina.webp',
        'assets/img/ows/final-robot.webp',
        'assets/img/ows/opciones-audio.webp'
      ],
      es: {
        title: 'Offline Working Sheep',
        alt: 'Portada de Offline Working Sheep, con los iconos del pollo y la cabra de las aplicaciones del juego',
        summary: 'Te echas una siesta en el trabajo y, al despertar, las ovejas-robot de tu empresa se han rebelado. Eres el único en la oficina, así que te toca escapar.',
        description: [
          'Te echas una siesta en el descanso del almuerzo y, al despertar, tu ordenador está lleno de notificaciones: las Ovejabots que fabrica tu empresa se han sublevado. Eres el único que sigue trabajando en presencial (por vivir lo bastante cerca), así que te toca escapar.',
          'Te guía la voz de tu Superior, que te llama por teléfono y comenta con humor la empresa mientras te ayuda a escapar. El juego son cinco bloques con la misma estructura (respiro, sigilo y puzle): esconderte en los cubículos, estudiar las rondas de los robots y resolver puzles de trayectoria con los GOAT para conseguir las tres keycards. Solo tienes una carga de pistola aturdidora (4 segundos), y solo se recarga en las cajas de fusibles.',
          'Los enemigos (RAN, LAMB, GOAT…) funcionan con una máquina de estados: patrulla, sospecha, persecución, búsqueda, investigar y aturdido. Ven hasta 9 m y sospechan a 14 m, oyen tus pasos y las tazas que lanzas para distraerlos, y un aviso en el HUD te dice si te han visto aunque no los tengas delante.',
          'El sigilo se apoya en correr (con estamina), agacharse y el ruido de los pasos; hay puntos de control antes de cada reto, menús con ratón y mando, ajustes de audio, 16 logros, el objetivo siempre en pantalla y rincones extra como una cafetería, un robot amigo y un rincón secreto. Inspirado en The Stanley Parable, Severance y The Beginner’s Guide.'
        ],
        role: [
          'Proyecto individual',
          'Game design completo: high concept, GDD (con oposiciones, tutorial y diseño de niveles) y biblia narrativa',
          'Sigilo: estamina, ruido, oído y conos de visión',
          'Máquinas de estado de la IA de los Ovejabots',
          'Diseño de niveles con camino crítico',
          'Menús, HUD, logros y puntos de control',
          'Desarrollo en Unity'
        ],
        tags: ['Unity', 'Sigilo', 'Puzles', 'Proyecto individual'],
        meta: [
          { label: 'Tipo', value: 'Proyecto individual' },
          { label: 'Género', value: 'Aventura en primera persona' },
          { label: 'Plataforma', value: 'PC' },
          { label: 'Referentes', value: 'The Stanley Parable · Severance' },
          { label: 'Motor', value: 'Unity' }
        ],
        controls: [
          'WASD / Stick — moverse',
          'E / Y — interactuar',
          'Shift / L3 — correr (gasta estamina)',
          'Ctrl o C / R3 — agacharse',
          'Espacio / A — saltar',
          'Click izquierdo / Gatillo derecho — pistola aturdidora',
          'Click derecho, R / Gatillo izquierdo — rotar objeto o pieza del puzle'
        ]
      },
      en: {
        title: 'Offline Working Sheep',
        alt: 'Offline Working Sheep cover, with the chicken and goat app icons from the game',
        summary: 'You nap through your lunch break and wake up to find your company’s robot sheep have rebelled. You’re the only one in the office, so it’s on you to escape.',
        description: [
          'You take a nap during your lunch break and wake up to a computer full of notifications: the Sheepbots your company builds have risen up. You’re the only one still working on-site (because you live close enough), so it’s on you to escape.',
          'The voice of your Superior guides you: they call you on the phone and make jokes about the company while helping you escape. The game is five blocks with the same structure (breather, stealth and puzzle): hide in the cubicles, study the robots’ rounds and solve trajectory puzzles with the GOATs to get all three keycards. You only get one stun-gun charge (4 seconds), and it only recharges at the fuse boxes.',
          'The enemies (RAN, LAMB, GOAT…) run on a state machine: patrol, suspicious, chase, search, investigate and stunned. They see up to 9 m and get suspicious at 14 m, hear your footsteps and the mugs you throw to distract them, and a HUD warning tells you whether they’ve spotted you even when they’re out of view.',
          'Stealth relies on running (with stamina), crouching and footstep noise; there are checkpoints before every challenge, mouse and gamepad menus, audio settings, 16 achievements, an always-visible objective and extra corners like a cafeteria, a friendly robot and a secret nook. Inspired by The Stanley Parable, Severance and The Beginner’s Guide.'
        ],
        role: [
          'Solo project',
          'Full game design: high concept, GDD (with opposition, tutorial and level design) and narrative bible',
          'Stealth: stamina, noise, hearing and vision cones',
          'State machines for the Sheepbots’ AI',
          'Level design with a critical path',
          'Menus, HUD, achievements and checkpoints',
          'Development in Unity'
        ],
        tags: ['Unity', 'Stealth', 'Puzzles', 'Solo project'],
        meta: [
          { label: 'Type', value: 'Solo project' },
          { label: 'Genre', value: 'First-person adventure' },
          { label: 'Platform', value: 'PC' },
          { label: 'References', value: 'The Stanley Parable · Severance' },
          { label: 'Engine', value: 'Unity' }
        ],
        controls: [
          'WASD / Stick — move',
          'E / Y — interact',
          'Shift / L3 — run (uses stamina)',
          'Ctrl or C / R3 — crouch',
          'Space / A — jump',
          'Left click / Right trigger — stun gun',
          'Right click, R / Left trigger — rotate item or puzzle piece'
        ]
      }
    },
    {
      slug: 'chatdefenderxp',
      os: 'xp',
      font: 'Courier Prime',
      cover: { type: 'image', src: 'assets/img/chatdefenderxp/cover.jpg' },
      ticket: 'assets/img/entradas/chatdefenderxp.webp',
      banner: { wide: 'assets/img/banners/cdxp-ancho.webp', narrow: 'assets/img/banners/cdxp-movil.webp' },
      gallery: [
        'assets/img/chatdefenderxp/menu.jpg',
        'assets/img/chatdefenderxp/wave-hud.jpg',
        'assets/img/chatdefenderxp/map.jpg',
        'assets/img/chatdefenderxp/tutorial.jpg',
        'assets/img/chatdefenderxp/tutorial-belt.jpg',
        'assets/img/chatdefenderxp/enemies-1.jpg',
        'assets/img/chatdefenderxp/enemies-2.jpg',
        'assets/img/chatdefenderxp/achievements.jpg',
        'assets/img/chatdefenderxp/pause.jpg'
      ],
      es: {
        title: 'ChatDefender XP',
        alt: 'Portada de ChatDefender XP: un troll enorme hecho de bloques rojos avanza por la cinta transportadora',
        summary: 'Tu blog de gatitos está siendo atacado por trolls. Defiéndelo de todo lo que no sea un gato en un internet con estética de Windows XP.',
        description: [
          'WordPressing regala a sus blogueros una herramienta de defensa y tú eres ella: ChatJanitor, la conserje de BlogGatitosLuna2004.wordpressing.blog. El escenario es un trozo de internet de la era dorada, con estética de Windows XP y del Buscaminas.',
          'Aguanta 7 oleadas (7 días) con solo 5 segundos de respiro entre ellas. Por dos cintas transportadoras llegan fotos al ChatRoom: los gatos lo curan, los «NoGatos» lo dañan, así que tienes que disparar a los perros sin darle a ningún gatito mientras frenas a los trolls.',
          'Hay cuatro tipos de troll: el normal que va a por ti, el suicida que se lanza contra el ChatRoom, el Slippery que se esconde y contamina las cintas, y el Troll Torre, el jefe que genera esbirros hasta que lo tumbas. Cada ronda se activa una de tres máquinas arcade con un minijuego que da munición o vida. Y Clippy te lo explica todo en el tutorial.'
        ],
        role: [
          'Proyecto individual',
          'Game design completo: high concept, GDD, oleadas y balance',
          'Desarrollo en Unity'
        ],
        tags: ['Unity', 'Twin-stick shooter', 'Proyecto individual'],
        meta: [
          { label: 'Tipo', value: 'Proyecto individual' },
          { label: 'Género', value: 'Twin-stick shooter' },
          { label: 'Plataforma', value: 'PC (teclado y ratón)' },
          { label: 'Motor', value: 'Unity' }
        ],
        controls: [
          'WASD — moverse · Ratón — apuntar',
          'Click izquierdo — disparo · Click derecho — ráfaga / bala perforante',
          '1 / 2 — cambiar de arma · R — recargar',
          'Shift — deslizarse · Q — empujón · E — jugar a la arcade'
        ]
      },
      en: {
        title: 'ChatDefenderXP',
        alt: 'ChatDefender XP cover: a huge troll made of red blocks advances along the conveyor belt',
        summary: 'Your kitten blog is under troll attack. Defend it from everything that isn’t a cat, in a Windows XP–era internet.',
        description: [
          'WordPressing gives its bloggers a free defense tool, and you are it: ChatJanitor, the caretaker of BlogGatitosLuna2004.wordpressing.blog. The stage is a chunk of golden-age internet, styled after Windows XP and Minesweeper.',
          'Survive 7 waves (7 days) with only 5 seconds of breathing room between them. Photos travel to the ChatRoom on two conveyor belts: cats heal it, “NotCats” damage it, so you have to shoot the dogs without hitting any kittens while holding off the trolls.',
          'There are four troll types: the regular one that comes for you, the suicide one that rams the ChatRoom, the Slippery one that hides and pollutes the belts, and the Tower Troll, a boss that keeps spawning minions until you take it down. Each round one of three arcade machines activates with a minigame that rewards ammo or health. And Clippy explains it all in the tutorial.'
        ],
        role: [
          'Solo project',
          'Full game design: high concept, GDD, waves and balancing',
          'Development in Unity'
        ],
        tags: ['Unity', 'Twin-stick shooter', 'Solo project'],
        meta: [
          { label: 'Type', value: 'Solo project' },
          { label: 'Genre', value: 'Twin-stick shooter' },
          { label: 'Platform', value: 'PC (keyboard & mouse)' },
          { label: 'Engine', value: 'Unity' }
        ],
        controls: [
          'WASD — move · Mouse — aim',
          'Left click — shoot · Right click — burst / piercing shot',
          '1 / 2 — switch weapon · R — reload',
          'Shift — slide · Q — push · E — play the arcade'
        ]
      }
    },
    {
      slug: 'dig-me-out',
      os: 'w95',
      font: 'Press Start 2P',
      cover: { type: 'image', src: 'assets/img/dig-me-out/cover.jpg' },
      ticket: 'assets/img/entradas/dig-me-out.webp',
      banner: { wide: 'assets/img/banners/dmo-ancho-2.webp', narrow: 'assets/img/banners/dmo-movil-2.webp' },
      gallery: [
        'assets/img/dig-me-out/hub.jpg',
        'assets/img/dig-me-out/menu.jpg',
        'assets/img/dig-me-out/shop.jpg',
        'assets/img/dig-me-out/boss-dialogue.jpg',
        'assets/img/dig-me-out/exit-dialogue.jpg',
        'assets/img/dig-me-out/screen-flow.jpg'
      ],
      credits: [
        { name: 'Pepe Arenas Venegas', role: 'Diseño y desarrollo' },
        { name: 'Alba Valero', role: 'Pixel art (tileset)' }
      ],
      es: {
        title: 'Dig Me Out!',
        alt: 'Logo de Dig Me Out! y la minera protagonista saltando sobre el suelo del juego',
        summary: 'Una minera atrapada bajo tierra. Corre, salta y haz parry para pagar tu deuda… que no para de crecer.',
        description: [
          'La protagonista solo picaba minerales fáciles cerca de la superficie, hasta que un derrumbe la deja muy bajo tierra. Xeferías, un jefazo con un corazón aún más grande, le ofrece ayuda para volver arriba… a cambio de trabajar para él y pagar el billete de vuelta.',
          'Corres de forma automática y cada vez más rápido. Saltas una vez, y en el aire haces un parry que te impulsa al golpear a un enemigo, así que el combate y el plataformeo son la misma mecánica. Recoges monedas de 1, 10, 20 y 50, power-ups que se usan solos y esquivas pinchos y plataformas que se caen. Tres golpes y se acabó la run.',
          'Con lo recaudado compras mejoras permanentes en la tienda de Bichoso o pagas la deuda de 1500 monedas. Pero cuando la pagas, el jefe descubre los intereses: 3000, 4500… Y si la run dura demasiado, aparece él con una ruleta de efectos que cambia las reglas durante un rato.'
        ],
        role: [
          'Proyecto individual',
          'Game design completo: GDD, flujo de pantallas y balance',
          'Desarrollo en Unity'
        ],
        tags: ['Unity', 'Infinite runner', 'Pixel art', 'Proyecto individual'],
        meta: [
          { label: 'Tipo', value: 'Proyecto individual' },
          { label: 'Género', value: 'Infinite runner' },
          { label: 'Plataforma', value: 'PC (teclado)' },
          { label: 'GDD', value: 'Diciembre 2025' },
          { label: 'Motor', value: 'Unity' }
        ]
      },
      en: {
        title: 'Dig Me Out!',
        alt: 'Dig Me Out! logo and the miner protagonist jumping over the game ground',
        summary: 'A miner trapped underground. Run, jump and parry to pay off your debt… which keeps growing.',
        description: [
          'The protagonist only ever mined the easy stuff near the surface, until a cave-in leaves her deep underground. Xeferías, a big boss with an even bigger heart, offers to help her get back up… in exchange for working for him and paying for the ticket out.',
          'You run automatically and faster and faster. You jump once, and in mid-air you parry, which launches you forward when it hits an enemy — so combat and platforming are the same mechanic. You collect coins worth 1, 10, 20 and 50, auto-used power-ups, and dodge spikes and collapsing platforms. Three hits and the run is over.',
          'With your earnings you buy permanent upgrades in Bichoso’s shop or pay off the 1,500-coin debt. But once you do, the boss discovers interest: 3,000, 4,500… And if a run lasts too long, he shows up with a roulette of effects that changes the rules for a while.'
        ],
        role: [
          'Solo project',
          'Full game design: GDD, screen flow and balancing',
          'Development in Unity'
        ],
        tags: ['Unity', 'Infinite runner', 'Pixel art', 'Solo project'],
        meta: [
          { label: 'Type', value: 'Solo project' },
          { label: 'Genre', value: 'Infinite runner' },
          { label: 'Platform', value: 'PC (keyboard)' },
          { label: 'GDD', value: 'December 2025' },
          { label: 'Engine', value: 'Unity' }
        ]
      }
    }
  ],

  other: [
    {
      slug: 'figcraft-to-unity',
      font: 'Archivo Black',
      cover: { type: 'image', src: 'assets/img/figcraft-unity/portada.webp' },
      external: { url: 'https://github.com/WoliBlue/FigCraft-to-Unity' },
      es: {
        title: 'FigCraft to Unity',
        alt: 'Portada de FigCraft to Unity: las palabras FigCraft y Unity en letras recortadas de colores',
        summary: 'Paquete de Unity de código abierto que une FigCraft y Unity: captura la UI del juego en capas editables y devuelve los cambios del diseño a la escena.',
        description: [
          'Retocar una interfaz de Unity suele ser ir y venir entre la herramienta de diseño y el editor, copiando posiciones, tamaños y colores a mano. FigCraft to Unity acorta ese camino.',
          'Con el juego en marcha, Ctrl+Shift+Alt+F captura la pantalla de uGUI y la convierte en capas editables de FigCraft. Al volver a Unity, la ventana Design Changes enseña lo que ha cambiado en el diseño (posición, tamaño, texto, tamaño de fuente, alineación, color e imagen) y lo aplica a la escena.',
          'Incluye además un conversor de línea de comandos que pasa un diseño de FigCraft a UI Toolkit (.uxml y .uss). Funciona con Unity 6, uGUI y TextMeshPro, se instala desde el Package Manager con la URL del repositorio y tiene licencia MIT.'
        ],
        role: [
          'Diseño y programación del paquete en C#',
          'Captura de uGUI a capas de FigCraft y aplicación de los cambios a la escena',
          'Conversor de FigCraft a UI Toolkit (.uxml y .uss)',
          'Documentación y publicación como paquete de Unity de código abierto'
        ],
        tags: ['Unity', 'C#', 'Herramientas', 'uGUI', 'TextMeshPro', 'UI Toolkit', 'FigCraft', 'Código abierto'],
        meta: [
          { label: 'Fecha', value: 'Noviembre 2026' },
          { label: 'Versión', value: '0.1.0-preview.1' },
          { label: 'Motor', value: 'Unity 6' },
          { label: 'Licencia', value: 'MIT' }
        ],
        external: { label: 'Ver el repositorio en GitHub' }
      },
      en: {
        title: 'FigCraft to Unity',
        alt: 'FigCraft to Unity cover: the words FigCraft and Unity in colourful cut-out letters',
        summary: 'Open-source Unity package that links FigCraft and Unity: it captures the game UI as editable layers and brings design changes back into the scene.',
        description: [
          'Tweaking a Unity interface usually means going back and forth between the design tool and the editor, copying positions, sizes and colours by hand. FigCraft to Unity shortens that loop.',
          'In Play Mode, Ctrl+Shift+Alt+F captures the uGUI screen and turns it into editable FigCraft layers. Back in Unity, the Design Changes window lists what changed in the design (position, size, text, font size, alignment, colour and image) and applies it to the scene.',
          'It also ships a command-line converter that turns a FigCraft design into UI Toolkit (.uxml and .uss). It works with Unity 6, uGUI and TextMeshPro, installs from the Package Manager with the repository URL and is MIT licensed.'
        ],
        role: [
          'Design and programming of the package in C#',
          'Capturing uGUI into FigCraft layers and applying changes back to the scene',
          'FigCraft to UI Toolkit converter (.uxml and .uss)',
          'Documentation and release as an open-source Unity package'
        ],
        tags: ['Unity', 'C#', 'Tools', 'uGUI', 'TextMeshPro', 'UI Toolkit', 'FigCraft', 'Open source'],
        meta: [
          { label: 'Date', value: 'November 2026' },
          { label: 'Version', value: '0.1.0-preview.1' },
          { label: 'Engine', value: 'Unity 6' },
          { label: 'License', value: 'MIT' }
        ],
        external: { label: 'View the repository on GitHub' }
      }
    },
    {
      slug: 'marbellatrad',
      font: 'Source Serif 4',
      cover: { type: 'image', src: 'assets/img/marbellatrad/portada-logo.png' },
      gallery: [
        'assets/img/marbellatrad/card.jpg',
        'assets/img/marbellatrad/inicio-pasos.jpg',
        'assets/img/marbellatrad/inicio-validez.jpg',
        'assets/img/marbellatrad/servicios.jpg',
        'assets/img/marbellatrad/quienes-somos.jpg',
        'assets/img/marbellatrad/contacto.jpg',
        'assets/img/marbellatrad/blog.jpg',
        'assets/img/marbellatrad/movil.jpg'
      ],
      external: { url: 'https://www.marbellatrad.es/' },
      es: {
        title: 'MarbellaTrad',
        alt: 'Portada del rediseño de la web de MarbellaTrad, traducciones juradas inglés-español en Marbella',
        summary: 'Rediseño de la web de una traductora-intérprete jurada de Marbella: más clara, con los pasos del trámite a la vista y pensada para el móvil.',
        description: [
          'MarbellaTrad es el despacho de una traductora-intérprete jurada de inglés y español en Marbella. Su web necesitaba explicar con claridad qué es una traducción jurada, cómo se pide y cuánto se tarda, y facilitar el contacto por WhatsApp o en la oficina.',
          'Rediseñé la web completa: portada con los cuatro pasos del trámite, qué documentos se traducen, qué incluye una traducción jurada, preguntas frecuentes, servicios, quiénes somos, contacto y blog, con versión de escritorio y de móvil. Elegí una paleta azul marino y papel cálido, tipografía Source Serif 4 con Inter, y bordes y sombras finos para que transmita seriedad sin frialdad.',
          'El diseño está hecho en FigCraft y está aplicado en la web de WordPress (tema Astra y editor de bloques). Además dejé revisados los textos en español e inglés.'
        ],
        role: [
          'Diseño UI de la web: 7 maquetas (inicio en escritorio y móvil, servicios, contacto, quiénes somos, blog y artículo)',
          'Sistema visual: paleta, tipografía, componentes y rejilla',
          'Revisión de los textos de la web en español e inglés, a partir de los de 2024',
          'Bloques y hoja de estilos para WordPress.'
        ],
        tags: ['Diseño web', 'UI/UX', 'WordPress', 'FigCraft', 'Bilingüe'],
        meta: [
          { label: 'Fecha', value: 'Octubre 2026' },
          { label: 'Para', value: 'MarbellaTrad, Marbella' },
          { label: 'Plataforma', value: 'WordPress · Astra' },
          { label: 'Estado', value: 'Publicada' }
        ],
        external: { label: 'Ver la web de MarbellaTrad' }
      },
      en: {
        title: 'MarbellaTrad',
        alt: 'Home page of the MarbellaTrad website redesign, English-Spanish sworn translations in Marbella',
        summary: 'Redesign of the website of a sworn translator-interpreter in Marbella: clearer, with the steps of the process in plain view and built for mobile.',
        description: [
          'MarbellaTrad is the office of a sworn English–Spanish translator-interpreter in Marbella. Its website needed to explain clearly what a sworn translation is, how to request one and how long it takes, and to make contact easy by WhatsApp or in person.',
          'I redesigned the whole site: a home page with the four steps of the process, the documents they translate, what a sworn translation includes, FAQs, services, about, contact and a blog, in desktop and mobile versions. I chose a navy and warm paper palette, Source Serif 4 with Inter, and thin borders and shadows so it feels serious without feeling cold.',
          'The design is built in FigCraft and applied on top of the existing WordPress site (Astra theme and block editor). I also revised the copy in Spanish and English and wrote a step-by-step guide to build the pages.'
        ],
        role: [
          'Web UI design: 7 mockups (home on desktop and mobile, services, contact, about, blog and article)',
          'Visual system: palette, typography, components and grid',
          'Revising the site copy in Spanish and English, from the 2024 texts',
          'WordPress blocks and stylesheet, plus a guide to apply them'
        ],
        tags: ['Web design', 'UI/UX', 'WordPress', 'FigCraft', 'Bilingual'],
        meta: [
          { label: 'Date', value: 'October 2026' },
          { label: 'For', value: 'MarbellaTrad, Marbella' },
          { label: 'Platform', value: 'WordPress · Astra' },
          { label: 'Status', value: 'Live' }
        ],
        external: { label: 'Visit the MarbellaTrad website' }
      }
    },
    {
      slug: 'yalosegames-web',
      font: 'Lilita One',
      cover: { type: 'image', src: 'assets/img/yalosegames/portada-logo.png' },
      external: { url: 'https://yalosegames.github.io/' },
      repo: 'https://github.com/YaloseGames/yalosegames.github.io',
      gallery: [
        'assets/img/yalosegames/card.jpg',
        'assets/img/yalosegames/tourist-trap.jpg',
        'assets/img/yalosegames/historia-personajes.jpg',
        'assets/img/yalosegames/quienes-somos.jpg',
        'assets/img/yalosegames/contacto.jpg',
        'assets/img/yalosegames/ingles.jpg'
      ],
      es: {
        title: 'Web de YaloséGames',
        alt: 'Portada de la web de YaloséGames: logo del estudio y una imagen de Tourist Trap',
        summary: 'La web del estudio indie YaloséGames y de Tourist Trap: un chiringuito dibujado a mano, en HTML y CSS, bilingüe y con modo noche.',
        description: [
          'Web del estudio indie YaloséGames (Málaga) y de su primer juego, Tourist Trap. Tiene portada, página del juego con la historia y los personajes, quiénes somos, contacto con kit de prensa, blog y una página 404 con el Capitán Guirilencia.',
          'El diseño sale de los propios assets del juego: toldo de rayas, azulejo andaluz, nubes y un sol que cambia a luna. Todo lleva contorno grueso chocolate y sombra dura, como las letras del logo.',
          'Es HTML y CSS, sin JavaScript (salvo el visor del libro de arte): el modo día/noche funciona con un truco de CSS, y un script de Python genera la versión en inglés a partir de las páginas en español. Se publica con GitHub Pages, que también construye el blog (Jekyll). Los logos e ilustraciones son del equipo de arte del estudio.'
        ],
        role: [
          'Diseño y maquetación de la web (HTML y CSS)',
          'Sistema de diseño: paleta, tipografía y componentes, con su documentación',
          'Modo día/noche solo con CSS',
          'Versión en español e inglés con un script de traducción de páginas',
          'Blog con GitHub Pages y visor «flipbook» del libro de arte de Tourist Trap'
        ],
        tags: ['Diseño web', 'HTML', 'CSS', 'GitHub Pages', 'Bilingüe'],
        meta: [
          { label: 'Fecha', value: 'Septiembre-octubre 2026' },
          { label: 'Estudio', value: 'YaloséGames, Málaga' },
          { label: 'Tecnología', value: 'HTML · CSS · GitHub Pages' },
          { label: 'Estado', value: 'Publicada' }
        ],
        external: { label: 'Ver la web' }
      },
      en: {
        title: 'YaloséGames website',
        alt: 'Home page of the YaloséGames website: the studio logo and an image from Tourist Trap',
        summary: 'The website of the indie studio YaloséGames and of Tourist Trap: a hand-drawn beach bar in plain HTML and CSS, bilingual and with a night mode.',
        description: [
          'Website of the indie studio YaloséGames (Málaga) and its first game, Tourist Trap. It has a home page, a game page with the story and characters, an about page, a contact page with a press kit, a blog and a 404 page with Captain Guirilencia.',
          'The design comes from the game itself: striped awning, Andalusian tiles, clouds and a sun that turns into a moon. Everything has a thick chocolate outline and a hard shadow, like the logo lettering. It is documented in a design system sheet (palette as variables, Lilita One and Inter typefaces, component rules).',
          'It is plain HTML and CSS with no JavaScript (except the art-book viewer): day/night mode works with a CSS trick, and a Python script generates the English version from the Spanish pages. It is published with GitHub Pages, which also builds the blog (Jekyll). The logos and illustrations are by the studio’s art team.'
        ],
        role: [
          'Design and layout of the website (HTML and CSS)',
          'Design system: palette, typography and components, with its documentation',
          'Day/night mode with CSS only',
          'Spanish and English versions with a page-translation script',
          'Blog on GitHub Pages and a “flipbook” viewer for the Tourist Trap art book (29 pages)'
        ],
        tags: ['Web design', 'HTML', 'CSS', 'GitHub Pages', 'Bilingual'],
        meta: [
          { label: 'Date', value: 'September–October 2026' },
          { label: 'Studio', value: 'YaloséGames, Málaga' },
          { label: 'Tech', value: 'HTML · CSS · GitHub Pages' },
          { label: 'Status', value: 'Live' }
        ],
        external: { label: 'Visit the website' }
      }
    },
    {
      slug: 'restaurantos',
      wide: true,
      font: 'Nunito',
      cover: { type: 'image', src: 'assets/img/restaurantos-cover.svg' },
      external: { url: 'https://www.figma.com/slides/7IyBX59VYXxiaZ1q9LT5nX/RestaurantOS--Presentaci%C3%B3n-TFG-?node-id=1-266' },
      repo: 'https://github.com/imadhanaty/TFG_restaurantOS',
      credits: [
        { name: 'José Arenas', role: 'UI/UX · Android' },
        { name: 'Imad Hanaty', role: 'Business logic' },
        { name: 'Sergio Suárez', role: 'Database' },
        { name: 'Luis Herencia', role: 'Lead & programming' }
      ],
      es: {
        title: 'RestaurantOS',
        alt: 'Logo de RestaurantOS',
        summary: 'App Android de pedidos y reservas para restaurantes, sin comisiones ni dependencia de plataformas de terceros.',
        description: [
          'Muchos restaurantes dependen de plataformas de reparto de terceros para recibir pedidos, lo que implica comisiones altas y poca personalización. Eso reduce sus beneficios y limita su relación directa con el cliente.',
          'RestaurantOS ofrece una aplicación propia para cada restaurante: sin comisiones, fácil de usar y personalizable. El cliente navega el menú, guarda favoritos, gestiona el carrito y paga; el restaurante tiene un panel de administración con los pedidos pendientes y completados.',
          'Es una app Android nativa en Java, con Firebase para autenticación y base de datos y Stripe para los pagos.'
        ],
        role: [
          'Diseño UI/UX de toda la app',
          'Implementación en Android (Java) de login, registro y recuperar contraseña',
          'Pantallas de inicio, menú, carrito, favoritos, perfil y compra',
          'Navegación principal'
        ],
        tags: ['Android', 'Java', 'Firebase', 'UI/UX', 'TFG'],
        meta: [
          { label: 'Entrega', value: 'Junio 2025' },
          { label: 'Plataforma', value: 'Android' },
          { label: 'Tecnología', value: 'Java · Firebase · Stripe' }
        ],
        external: { label: 'Ver presentación en Figma' }
      },
      en: {
        title: 'RestaurantOS',
        alt: 'RestaurantOS logo',
        summary: 'An Android ordering and booking app for restaurants, with no commissions and no dependency on third-party platforms.',
        description: [
          'Many restaurants depend on third-party delivery platforms to receive orders, which means high commissions and little room for personalization. That cuts into their margins and limits their direct relationship with customers.',
          'RestaurantOS gives each restaurant its own app: no commissions, easy to use and customizable. Customers browse the menu, save favorites, manage their cart and pay; the restaurant gets an admin panel with pending and completed orders.',
          'It’s a native Android app in Java, using Firebase for authentication and data and Stripe for payments.'
        ],
        role: [
          'UI/UX design of the whole app',
          'Android (Java) implementation of login, sign-up and password recovery',
          'Home, menu, cart, favorites, profile and checkout screens',
          'Main navigation'
        ],
        tags: ['Android', 'Java', 'Firebase', 'UI/UX', 'Capstone'],
        meta: [
          { label: 'Delivered', value: 'June 2025' },
          { label: 'Platform', value: 'Android' },
          { label: 'Tech', value: 'Java · Firebase · Stripe' }
        ],
        external: { label: 'View presentation on Figma' }
      }
    },
    {
      slug: 'memorias-de-un-maestro',
      font: 'Playfair Display',
      cover: { type: 'image', src: 'assets/img/book/card.jpg' },
      gallery: [
        'assets/img/book/cover-page.jpg',
        'assets/img/book/spread-index.jpg',
        'assets/img/book/spread-chapter-1.jpg',
        'assets/img/book/spread-escudo.jpg',
        'assets/img/book/spread-legends.jpg',
        'assets/img/book/spread-romance.jpg',
        'assets/img/book/spread-photos.jpg'
      ],
      credits: [
        { name: 'José Arenas Ropero', role: 'Autor' },
        { name: 'Pepe Arenas Venegas', role: 'Maquetación y limpieza' },
        { name: 'Alejandra García Arenas', role: 'Ilustraciones y cubierta' }
      ],
      es: {
        title: 'Memorias de un Maestro',
        alt: 'Cubierta de Memorias de un Maestro. Crónicas y leyendas de Loja',
        summary: 'Maquetación y limpieza del libro de José Arenas Ropero, cronista oficial de Loja.<br>Memorias, crónicas, leyendas y poesía.',
        description: [
          '«Memorias de un Maestro. Crónicas y leyendas de Loja» es el libro de José Arenas Ropero, maestro y cronista oficial de Loja: los recuerdos de toda una vida dedicada a la enseñanza, junto a crónicas históricas, leyendas, romances y poesía de la ciudad.',
          'Mi trabajo fue llevar un material muy heterogéneo a un libro coherente: limpiar y unificar el texto, montar la estructura de capítulos y el índice, componer las secciones de poesía y colocar las fotografías históricas con sus pies.',
          'Las ilustraciones y la cubierta son de Alejandra García Arenas.'
        ],
        role: [
          'Maquetación y limpieza del texto',
          'Estructura de capítulos e índice',
          'Unificación de estilos',
          'Composición de las secciones de poesía',
          'Colocación de fotografías e ilustraciones'
        ],
        tags: ['Maquetación', 'Edición', 'Word'],
        meta: [
          { label: 'Autor', value: 'José Arenas Ropero' },
          { label: 'Edición', value: 'Fundación «Ibn-al-Jatib», Loja' },
          { label: 'Extensión', value: '205 páginas' },
          { label: 'Año', value: '2026' }
        ]
      },
      en: {
        title: 'Memorias de un Maestro',
        alt: 'Cover of Memorias de un Maestro. Crónicas y leyendas de Loja',
        summary: 'Layout and text cleanup for the book by José Arenas Ropero, official chronicler of Loja.<br>Memoirs, chronicles, legends and poetry.',
        description: [
          '“Memorias de un Maestro. Crónicas y leyendas de Loja” (Memoirs of a Teacher: Chronicles and Legends of Loja) is the book by José Arenas Ropero. A teacher and Loja’s official chronicler, he collects memories of a life devoted to teaching alongside historical chronicles, legends, ballads and poetry about the town.',
          'My job was to turn very mixed material into a coherent book: clean up and unify the text, build the chapter structure and index, typeset the poetry sections, and place the historical photos with their captions.',
          'The illustrations and cover are by Alejandra García Arenas.'
        ],
        role: [
          'Layout and text cleanup',
          'Chapter structure and index',
          'Style unification',
          'Typesetting of the poetry sections',
          'Placement of photos and illustrations'
        ],
        tags: ['Layout', 'Editing', 'Word'],
        meta: [
          { label: 'Author', value: 'José Arenas Ropero' },
          { label: 'Publisher', value: 'Fundación «Ibn-al-Jatib», Loja' },
          { label: 'Length', value: '205 pages' },
          { label: 'Year', value: '2026' }
        ]
      }
    },
    {
      slug: 'playdate-music-player',
      wideMd: true,
      font: 'Space Mono',
      cover: { type: 'image', src: 'assets/img/playdate/card-cover.png' },
      gallery: [
        'assets/img/playdate/card-cover.png',
        'assets/img/playdate/song-list.jpg',
        'assets/img/playdate/now-playing.jpg',
        'assets/img/playdate/system-menu.jpg',
        'assets/img/playdate/vis-radial.jpg',
        'assets/img/playdate/vis-particles.jpg',
        'assets/img/playdate/vis-rain.jpg',
        'assets/img/playdate/vis-bugs.jpg',
        'assets/img/playdate/vis-wave.jpg'
      ],
      es: {
        title: 'Playdate Music Player',
        alt: 'Tarjeta de inicio del Playdate MP3 Player',
        summary: 'Reproductor de MP3 para la consola Playdate.<br>11 visualizadores en 1-bit, ambiente de lluvia y control con la manivela.',
        description: [
          'Un reproductor de música para la Playdate, la portátil de pantalla 1-bit con manivela. Metes tus MP3 en la carpeta de la app por USB (como las ROMs en un emulador) y aparecen en una lista con reproducción automática y modo aleatorio.',
          'Tiene 11 visualizadores (casete con bobinas que giran, sunburst, ecualizador, bichos, partículas, lluvia, péndulo, arena, vórtice…), modo oscuro, modo zen sin interfaz, estelas y cambio automático de tema. La manivela controla el volumen o avanza por la canción, y la cruceta se puede configurar desde el menú.',
          'Incluye un ambiente de lluvia opcional con volumen ondulante para escuchar música con fondo, y guarda todos los ajustes entre sesiones.'
        ],
        role: [
          'Proyecto personal',
          'Diseño y desarrollo en Lua con el SDK de Playdate',
          'Los 11 visualizadores',
          'Arte del lanzador'
        ],
        tags: ['Playdate', 'Lua', 'Proyecto personal'],
        meta: [
          { label: 'Plataforma', value: 'Playdate' },
          { label: 'Lenguaje', value: 'Lua (Playdate SDK)' },
          { label: 'Versión', value: '1.01' }
        ],
        controls: [
          'Cruceta — navegar la lista / canción anterior y siguiente',
          'A — reproducir o pausar · B — volver a la lista',
          'Manivela — volumen o avance por la canción',
          'Menú — aleatorio, visualizador y acción de la cruceta'
        ]
      },
      en: {
        title: 'Playdate Music Player',
        alt: 'Playdate MP3 Player launcher card',
        summary: 'MP3 player for the Playdate console.<br>11 1-bit visualizers, rain ambience and crank controls.',
        description: [
          'A music player for the Playdate, the handheld with a 1-bit screen and a crank. You drop your MP3s into the app’s folder over USB (like ROMs in an emulator) and they show up in a list with autoplay and shuffle.',
          'It has 11 visualizers (cassette with spinning reels, sunburst, EQ, bugs, particles, rain, pendulum, sand, vortex…), dark mode, a HUD-free zen mode, trails and automatic theme cycling. The crank controls volume or scrubs through the song, and the D-pad action can be set from the menu.',
          'It includes an optional rain ambience with a gently swelling volume to listen with some background, and it saves every setting between sessions.'
        ],
        role: [
          'Personal project',
          'Design and development in Lua with the Playdate SDK',
          'All 11 visualizers',
          'Launcher art'
        ],
        tags: ['Playdate', 'Lua', 'Personal project'],
        meta: [
          { label: 'Platform', value: 'Playdate' },
          { label: 'Language', value: 'Lua (Playdate SDK)' },
          { label: 'Version', value: '1.01' }
        ],
        controls: [
          'D-pad — browse the list / previous and next song',
          'A — play or pause · B — back to the list',
          'Crank — volume or scrub through the song',
          'Menu — shuffle, visualizer and D-pad action'
        ]
      }
    }
  ]
};

/* Repos de GitHub — tarjeta simple sin página de detalle */
const GITHUB_CARD = {
  tags: ['Java', 'Python', 'Kotlin', 'Android Studio', 'PHP'],
  url: 'repos.html',   // antes iba directo a GitHub; ahora pasa por la página en collage que lo explica
  es: { title: 'Repositorios en GitHub', desc: 'Prácticas, proyectos del ciclo DAM y experimentos que voy subiendo.' },
  en: { title: 'GitHub repositories', desc: 'Coursework, DAM projects and experiments I keep uploading.' }
};
