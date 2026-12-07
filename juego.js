

/* ==========================================
   AQUASPLIT 2.0
   ========================================== */

/* CONFIGURACIÓN */

const ANCHO = 900;
const ALTO = 550;

const MUNDOS = {
    1: {
        nombre: "EL BOSQUE PERDIDO",
        color: 0x72bd79,
        puerta: 0x4caa68,
        plataformas: [
            [100, 535], [300, 535], [500, 535],
            [700, 535], [850, 535],
            [200, 420], [450, 350], [700, 420],
            [300, 250], [600, 200]
        ],
        gotas: [
            [200, 375], [450, 305],
            [300, 210], [600, 160]
        ]
    },

    2: {
        nombre: "EL OCÉANO CONTAMINADO",
        color: 0x6576bd,
        puerta: 0x299fc1,
        plataformas: [
            [100, 535], [350, 535],
            [650, 535], [850, 535],
            [220, 440], [500, 390], [780, 440],
            [120, 300], [400, 250], [680, 290]
        ],
        gotas: [
            [220, 395], [500, 345],
            [400, 205], [680, 245]
        ]
    },

    3: {
        nombre: "EL JARDÍN FLOTANTE",
        color: 0xc58be8,
        puerta: 0x9e8bff,
        plataformas: [
            [100, 535],
            [300, 420],
            [500, 310],
            [700, 200],
            [830, 120]
        ],
        gotas: [
            [300, 385],
            [500, 275],
            [700, 165],
            [830, 85]
        ]
    }
};


/* VARIABLES */
let musicaFondo = null;
let aqua;
let teclas;
let plataformas;
let gotas;
let puerta;
let monedas;
let obstaculos;
let escena;

let nivel = 1;
let recolectadas = 0;
let vidas = 3;
let puntos = 0;

let invulnerable = false;
let juegoActivo = false;
let puertaDesbloqueada = false;
let cambiandoNivel = false;
// CONTROLES PARA CELULAR
let moverIzquierda = false;
let moverDerecha = false;
let saltoMovil = false;


/* ELEMENTOS HTML */

const contenedor = document.getElementById("juego");
const nombreMundo = document.getElementById("nombreMundo");
const contador = document.getElementById("contador");
const mensaje = document.getElementById("mensaje");

const pantallaInicio = document.getElementById("pantallaInicio");
const pantallaVictoria = document.getElementById("pantallaVictoria");
const pantallaGameOver = document.getElementById("pantallaGameOver");

const textoVidas = document.getElementById("vidas");
const textoPuntos = document.getElementById("puntos");


/* CONFIGURACIÓN PHASER */

const config = {
    type: Phaser.AUTO,
    parent: "juegoPhaser",
    width: ANCHO,
    height: ALTO,
    transparent: true,

    physics: {
        default: "arcade",
        arcade: {
            gravity: {
                y: 900
            },
            debug: false
        }
    },

    scene: {
        preload,
        create,
        update
    },

    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

const juego = new Phaser.Game(config);


/* ==========================================
   CARGAR IMÁGENES
   ========================================== */


function preload() {

    this.load.image("aqua", "imagen/aqua.png");
    this.load.image("medusa", "imagen/medusa.png");
    this.load.image("foca", "imagen/foca.png");

    // NUEVOS DISEÑOS
    this.load.image("gota", "imagen/gota.png");
    this.load.image("estrella", "imagen/estrella.png");
    this.load.image("moneda", "imagen/moneda.png");

    // DECORACIÓN Y OBSTÁCULOS
    this.load.image("flor", "imagen/flor.png");
    this.load.image("nube", "imagen/nube.png");

    // FONDOS
    this.load.image("fondo1", "imagen/fondo1.jpg");
    this.load.image("fondo2", "imagen/fondo2.jpg");
    this.load.image("fondo3", "imagen/fondo3.jpg");

    // PLATAFORMAS
    this.load.image("plataforma1", "imagen/plataforma1.png");
    this.load.image("plataforma2", "imagen/plataforma2.png");
    this.load.image("plataforma3", "imagen/plataforma3.png");

    // PORTALES
    this.load.image("portal1", "imagen/portal1.png");
    this.load.image("portal2", "imagen/portal2.png");
    this.load.image("portal3", "imagen/portal3.png");

       // SONIDOS
this.load.audio("victoria", "sonidos/victoria.mp3");
this.load.audio("derrota", "sonidos/derrota.mp3");
this.load.audio("moneda", "sonidos/recogermonedas.mp3");
this.load.audio("portal", "sonidos/portal.mp3");

this.load.audio("musica1", "sonidos/fondomundo1.mp3");
this.load.audio("musica2", "sonidos/fondomundo2.mp3");
this.load.audio("musica3", "sonidos/fondomundo3.mp3");
this.load.audio("burbuja", "sonidos/burbuja.mp3");
}


/* ==========================================
   CREAR TEXTURAS DE RESPALDO
   ========================================== */

function crearTexturas() {

    const grafico = this.make.graphics({
        add: false
    });

    // PLATAFORMA

    if (!this.textures.exists("plataforma")) {
        grafico.fillStyle(0xffffff);
        grafico.fillRoundedRect(0, 0, 200, 25, 10);
        grafico.generateTexture("plataforma", 200, 25);
        grafico.clear();
    }

    // GOTA DE RESPALDO

    if (!this.textures.exists("gota")) {
        grafico.fillStyle(0x35d5f4);
        grafico.fillCircle(15, 15, 13);
        grafico.lineStyle(3, 0xffffff);
        grafico.strokeCircle(15, 15, 13);
        grafico.generateTexture("gota", 30, 30);
        grafico.clear();
    }

    // ESTRELLA DE RESPALDO

    if (!this.textures.exists("estrella")) {
        grafico.fillStyle(0xffdf58);
        grafico.fillPoints([
            { x: 20, y: 0 },
            { x: 25, y: 14 },
            { x: 40, y: 15 },
            { x: 28, y: 25 },
            { x: 32, y: 40 },
            { x: 20, y: 31 },
            { x: 8, y: 40 },
            { x: 12, y: 25 },
            { x: 0, y: 15 },
            { x: 15, y: 14 }
        ], true);

        grafico.generateTexture("estrella", 40, 40);
        grafico.clear();
    }

    // MONEDA DE RESPALDO

    if (!this.textures.exists("moneda")) {
        grafico.fillStyle(0xc58a13);
        grafico.fillCircle(16, 16, 15);

        grafico.fillStyle(0xffd84d);
        grafico.fillCircle(16, 16, 12);

        grafico.lineStyle(3, 0xffef9c);
        grafico.strokeCircle(16, 16, 9);

        grafico.generateTexture("moneda", 32, 32);
        grafico.clear();
    }

    // TRONCO

    if (!this.textures.exists("tronco")) {
        grafico.fillStyle(0x925b35);
        grafico.fillRoundedRect(0, 5, 100, 30, 12);
        grafico.lineStyle(3, 0xc28b58);
        grafico.lineBetween(15, 13, 85, 13);
        grafico.generateTexture("tronco", 100, 40);
        grafico.clear();
    }

    // ROCA

    if (!this.textures.exists("roca")) {
        grafico.fillStyle(0x858e98);
        grafico.fillCircle(22, 20, 19);
        grafico.lineStyle(3, 0xb9c2ca);
        grafico.strokeCircle(22, 20, 19);
        grafico.generateTexture("roca", 44, 40);
        grafico.clear();
    }

    // BOTELLA

    if (!this.textures.exists("botella")) {
        grafico.fillStyle(0x39c8df);
        grafico.fillRoundedRect(10, 12, 20, 32, 5);
        grafico.fillRoundedRect(14, 5, 12, 10, 3);

        grafico.fillStyle(0xd9fbff);
        grafico.fillRect(14, 18, 4, 17);

        grafico.generateTexture("botella", 40, 50);
        grafico.clear();
    }

    // BOLSA

    if (!this.textures.exists("bolsa")) {
        grafico.fillStyle(0xf4e6a8);
        grafico.fillRoundedRect(5, 12, 30, 30, 5);
        grafico.lineStyle(3, 0xc4a95c);
        grafico.lineBetween(12, 13, 15, 5);
        grafico.lineBetween(28, 13, 25, 5);
        grafico.generateTexture("bolsa", 40, 50);
        grafico.clear();
    }

    // LATA

    if (!this.textures.exists("lata")) {
        grafico.fillStyle(0xe5a34d);
        grafico.fillRoundedRect(9, 5, 22, 40, 5);
        grafico.lineStyle(3, 0xffe2a5);
        grafico.lineBetween(12, 14, 28, 14);
        grafico.lineBetween(12, 36, 28, 36);
        grafico.generateTexture("lata", 40, 50);
        grafico.clear();
    }

    // MEDUSA DE RESPALDO

    if (!this.textures.exists("medusa")) {
        grafico.fillStyle(0x398bd5);
        grafico.fillCircle(22, 18, 16);

        grafico.fillStyle(0xffffff);
        grafico.fillCircle(17, 14, 4);
        grafico.fillCircle(27, 14, 4);

        grafico.lineStyle(4, 0x2872ae);
        grafico.lineBetween(12, 30, 8, 44);
        grafico.lineBetween(20, 32, 20, 45);
        grafico.lineBetween(29, 30, 35, 44);

        grafico.generateTexture("medusa", 44, 48);
        grafico.clear();
    }

    // FOCA DE RESPALDO

    if (!this.textures.exists("foca")) {
        grafico.fillStyle(0xb4c5d3);
        grafico.fillEllipse(30, 30, 45, 35);
        grafico.fillCircle(48, 20, 15);

        grafico.fillStyle(0xffffff);
        grafico.fillCircle(43, 17, 5);
        grafico.fillCircle(53, 17, 5);

        grafico.fillStyle(0x263d50);
        grafico.fillCircle(44, 17, 2);
        grafico.fillCircle(54, 17, 2);
        grafico.fillCircle(50, 25, 4);

        grafico.generateTexture("foca", 65, 55);
        grafico.clear();
    }

    // FLOR DE RESPALDO

    if (!this.textures.exists("flor")) {
        grafico.lineStyle(4, 0x398a58);
        grafico.lineBetween(20, 25, 20, 45);

        grafico.fillStyle(0x58b86b);
        grafico.fillCircle(11, 37, 6);

        grafico.fillStyle(0xf47cbd);
        grafico.fillCircle(20, 8, 8);
        grafico.fillCircle(10, 17, 8);
        grafico.fillCircle(30, 17, 8);
        grafico.fillCircle(20, 26, 8);

        grafico.fillStyle(0xffdf58);
        grafico.fillCircle(20, 17, 7);

        grafico.generateTexture("flor", 40, 50);
        grafico.clear();
    }

    // NUBE CONTAMINANTE

    if (!this.textures.exists("nube")) {
        grafico.fillStyle(0x62617f);
        grafico.fillCircle(17, 27, 13);
        grafico.fillCircle(32, 17, 16);
        grafico.fillCircle(48, 27, 13);
        grafico.fillRoundedRect(12, 24, 44, 18, 8);

        grafico.lineStyle(4, 0xb5a6e8);
        grafico.lineBetween(34, 25, 27, 35);
        grafico.lineBetween(27, 35, 36, 35);

        grafico.generateTexture("nube", 64, 50);
        grafico.clear();
    }

    // AQUA DE RESPALDO

    if (!this.textures.exists("aqua")) {
        grafico.fillStyle(0x52c9ed);
        grafico.fillCircle(32, 32, 28);

        grafico.fillStyle(0xffffff);
        grafico.fillCircle(23, 27, 5);
        grafico.fillCircle(41, 27, 5);

        grafico.fillStyle(0x287b9c);
        grafico.fillCircle(24, 28, 2);
        grafico.fillCircle(42, 28, 2);

        grafico.generateTexture("aqua", 64, 64);
        grafico.clear();
    }

    grafico.destroy();
}

function reproducirEfecto(nombre, volumen = 0.7) {

    if (!escena || !escena.sound) return;

    if (!escena.cache.audio.exists(nombre)) {
        console.warn("Sonido no disponible:", nombre);
        return;
    }

    try {
        escena.sound.play(nombre, {
            volume: volumen
        });
    } catch (error) {
        console.warn("No se pudo reproducir:", nombre, error);
    }
}


function detenerMusica() {

    if (musicaFondo) {
        try {
            musicaFondo.stop();
            musicaFondo.destroy();
        } catch (error) {
            console.warn("No se pudo detener la música:", error);
        }

        musicaFondo = null;
    }
}


function reproducirMusica() {
    detenerMusica();

    if (!escena || !escena.sound) return;

    const canciones = {
        1: "musica1",
        2: null,
        3: "musica3"
    };

    const clave = canciones[nivel];

    if (!clave) {
        console.log("Música desactivada en el nivel 2");
        return;
    }

    if (!escena.cache.audio.exists(clave)) {
        console.warn("Música no disponible:", clave);
        return;
    }

    try {
        musicaFondo = escena.sound.add(clave, {
            loop: true,
            volume: 0.35
        });

        musicaFondo.play();

    } catch (error) {
        console.warn("Error al reproducir música:", error);
        musicaFondo = null;
    }
}

    const clave = canciones[nivel];

    // COMPROBAR ANTES DE CREAR EL SONIDO
    if (!clave || !escena.cache.audio.exists(clave)) {
        console.warn("Música no disponible:", clave);
        return;
    }

    try {
        musicaFondo = escena.sound.add(clave, {
            loop: true,
            volume: 0.35
        });

        musicaFondo.play();

    } catch (error) {
        console.warn("No se pudo iniciar la música:", error);
        musicaFondo = null;
    }



/* ==========================================
   INICIAR ESCENA
   ========================================== */

function create(data) {

    escena = this;
    nivel = data?.nivel || 1;

    crearTexturas.call(this);

    contenedor.className = "mundo" + nivel;
    nombreMundo.textContent = MUNDOS[nivel].nombre;

    pantallaVictoria.classList.add("oculto");
    pantallaGameOver.classList.add("oculto");

    actualizarHUD();

    this.physics.world.setBounds(0, 0, ANCHO, ALTO);

    crearNivel.call(this);

    if (data?.comenzar) {

        this.physics.world.resume();
        this.input.keyboard.enabled = true;
        juegoActivo = true;

        // INICIAR MÚSICA DEL NIVEL
        reproducirMusica();

    } else {

        juegoActivo = false;
        this.physics.world.pause();
    }
}



/* ==========================================
   FLORES DECORATIVAS
   ========================================== */

function colocarFloresDecorativas() {

    const decoraciones = {
        1: [
            [70, 495, 34],
            [260, 390, 30],
            [520, 495, 38],
            [735, 390, 32],
            [850, 495, 30]
        ],

        2: [
            [70, 495, 34],
            [300, 495, 38],
            [720, 495, 32],
            [150, 270, 30],
            [610, 260, 36]
        ],

        3: [
            [130, 495, 34],
            [390, 385, 30],
            [590, 275, 36],
            [790, 165, 32]
        ]
    };

    decoraciones[nivel].forEach(([x, y, tamaño]) => {

        const flor = this.add.image(x, y, "flor");

        flor.setDisplaySize(tamaño, tamaño);
        flor.setDepth(0);
        flor.setAlpha(0.95);
    });
}


/* ==========================================
   CREAR NIVEL
   ========================================== */

function crearNivel() {
    // FONDO PERSONALIZADO DE CADA NIVEL
if (this.fondo) {
    this.fondo.destroy();
}

this.fondo = this.add.image(
    450,
    275,
    "fondo" + nivel
);

this.fondo.setDisplaySize(900, 550);
this.fondo.setDepth(-10);
    const mundo = MUNDOS[nivel];

    recolectadas = 0;
    puertaDesbloqueada = false;
    cambiandoNivel = false;

    mostrarMensaje("");

    

    // PLATAFORMAS PERSONALIZADAS

    plataformas = this.physics.add.staticGroup();

    const texturaPlataforma = "plataforma" + nivel;

   mundo.plataformas.forEach(([x, y]) => {

    const plataforma = plataformas.create(
        x, y, texturaPlataforma
    );

    plataforma.setDisplaySize(160, 32);

    if (nivel === 3) {
        plataforma.setDisplaySize(125, 32);
    }

    plataforma.refreshBody();

});

    // FLORES PEQUEÑAS EN LOS TRES NIVELES

    colocarFloresDecorativas.call(this);


    // AQUA

    aqua = this.physics.add.sprite(75, 460, "aqua");
    aqua.setDisplaySize(58, 65);
    aqua.setCollideWorldBounds(true);
    aqua.setBounce(0);
    aqua.body.setSize(
        aqua.width * 0.75,
        aqua.height * 0.88,
        true
    );

    aqua.setDepth(2);

    this.physics.add.collider(aqua, plataformas);


    // CONTROLES

    teclas = this.input.keyboard.addKeys({
        izquierda: Phaser.Input.Keyboard.KeyCodes.LEFT,
        derecha: Phaser.Input.Keyboard.KeyCodes.RIGHT,
        saltar: Phaser.Input.Keyboard.KeyCodes.SPACE,
        arriba: Phaser.Input.Keyboard.KeyCodes.UP,
        a: Phaser.Input.Keyboard.KeyCodes.A,
        d: Phaser.Input.Keyboard.KeyCodes.D,
        w: Phaser.Input.Keyboard.KeyCodes.W
    });

    this.input.keyboard.enabled = true;


    // COLECCIONABLES

    gotas = this.physics.add.group();
    monedas = this.physics.add.group();
    mundo.gotas.forEach(([x, y], indice) => {
        let textura;
        if (nivel === 1) {

            textura = "gota";

        } else if (nivel === 2) {

            const basura = [
                "botella",
                "bolsa",
                "lata",
                "botella"
            ];

            textura = basura[indice];

        } else {

            textura = "estrella";

        }

        const objeto = gotas.create(x, y, textura);

        objeto.body.setAllowGravity(false);
        objeto.setDepth(1);

        // TAMAÑOS DE LOS COLECCIONABLES

        if (nivel === 1) {
            objeto.setDisplaySize(30, 48);
            objeto.body.setSize(28, 32, true);

        } else if (nivel === 2) {
            objeto.setDisplaySize(36, 44);

        } else {
            objeto.setDisplaySize(38, 38);
            objeto.body.setSize(28, 28, true);
        }

        this.tweens.add({
            targets: objeto,
            y: y - 10,
            duration: 750,
            yoyo: true,
            repeat: -1
        });
    });

    this.physics.add.overlap(
        aqua,
        gotas,
        recogerColeccionable,
        null,
        this
    );


    // OBSTÁCULOS

    obstaculos = this.physics.add.group();


    // NIVEL 1: BOSQUE

    if (nivel === 1) {

        crearObstaculo.call(this, 390, 502, "tronco");

        // MONEDAS DEL BOSQUE

        const posicionesMonedas = [
            [120, 490],
            [580, 490],
            [750, 380],
            [350, 225]
        ];

        posicionesMonedas.forEach(([x, y]) => {

            const moneda = monedas.create(x, y, "moneda");

            moneda.setDisplaySize(36, 36);
            moneda.body.setAllowGravity(false);
            moneda.setDepth(1);

            this.tweens.add({
                targets: moneda,
                y: y - 8,
                duration: 700,
                yoyo: true,
                repeat: -1
            });
        });

        this.physics.add.overlap(
            aqua,
            monedas,
            recogerMoneda,
            null,
            this
        );
    }


    // NIVEL 2: OCÉANO CONTAMINADO

    else if (nivel === 2) {

        const medusas = [
            [340, 495],
            [620, 495],
            [560, 350]
        ];

        medusas.forEach(([x, y], indice) => {

            const medusa = crearObstaculo.call(
                this, x, y, "medusa"
            );

            this.tweens.add({
                targets: medusa,
                y: y - 18,
                duration: 900 + indice * 150,
                yoyo: true,
                repeat: -1
            });
        });


        // FOCA QUE AQUA DEBE RESCATAR

        const foca = this.physics.add.staticImage(
            780, 395, "foca"
        );

        foca.setDisplaySize(90, 90);
        foca.refreshBody();
        foca.setDepth(2);

        this.physics.add.overlap(
            aqua,
            foca,
            ayudarFoca,
            null,
            this
        );
    }


    // NIVEL 3: JARDÍN FLOTANTE

    else if (nivel === 3) {

        const nubes = [
            [210, 480],
            [400, 370],
            [590, 260],
            [760, 150]
        ];

        nubes.forEach(([x, y], indice) => {

            const nube = crearObstaculo.call(
                this, x, y, "nube"
            );

            nube.setDisplaySize(65, 50);

            this.tweens.add({
                targets: nube,
                x: x + (indice % 2 === 0 ? 38 : -38),
                y: y - 15,
                duration: 750 + indice * 120,
                yoyo: true,
                repeat: -1,
                ease: "Sine.easeInOut"
            });
        });
    }


    // DETECTAR OBSTÁCULOS

    this.physics.add.overlap(
        aqua,
        obstaculos,
        tocarObstaculo,
        null,
        this
    );


   
// PORTAL MÁGICO DE CADA NIVEL

const texturaPortal = "portal" + nivel;

puerta = this.physics.add.staticImage(
    850,
    nivel === 3 ? 60 : 470,
    texturaPortal
);

// Tamaño del portal
puerta.setDisplaySize(100, 115);

// Mantenerlo visible
puerta.setDepth(1);

// Actualizar el área de colisión
puerta.refreshBody();

// Detectar cuando Aqua entra al portal
this.physics.add.overlap(
    aqua,
    puerta,
    entrarPuerta,
    null,
    this
);



    // CONTADOR

    contador.textContent =
        nivel === 1 ? "💧 0/4" :
        nivel === 2 ? "♻️ 0/4" :
        "⭐ 0/4";
}


/* ==========================================
   CREAR OBSTÁCULOS
   ========================================== */

function crearObstaculo(x, y, textura) {

    const obstaculo = obstaculos.create(x, y, textura);

    obstaculo.body.setAllowGravity(false);
    obstaculo.body.setImmovable(true);
    obstaculo.setDepth(1);

    if (textura === "medusa") {
        obstaculo.setDisplaySize(65, 65);
    }

    return obstaculo;
}


/* ==========================================
   ACTUALIZAR VIDAS Y PUNTOS
   ========================================== */

function actualizarHUD() {

    textoVidas.textContent = "❤️ " + vidas;
    textoPuntos.textContent = "⭐ " + puntos;
}


/* ==========================================
   RECOGER OBJETOS
   ========================================== */

function recogerColeccionable(personaje, objeto) {

    if (!objeto.active || !juegoActivo) return;

    // SONIDO SEGÚN EL NIVEL
    if (nivel === 1) {
  reproducirEfecto("burbuja", 0.5);
    } else if (nivel === 3) {
       reproducirEfecto("moneda", 0.5);

    }

    objeto.destroy();

    recolectadas++;

    let premio;

    if (nivel === 1) {
        premio = 25;
    } else if (nivel === 2) {
        premio = 20;
    } else {
        premio = 30;
    }

    puntos += premio;

    actualizarHUD();

    const icono =
        nivel === 1 ? "💧" :
        nivel === 2 ? "♻️" :
        "⭐";

    contador.textContent =
        icono + " " + recolectadas + "/4";

    const nombreObjeto =
        nivel === 1 ? "¡Gota mágica recolectada!" :
        nivel === 2 ? "¡Basura recolectada!" :
        "¡Estrella recolectada!";

    mostrarMensaje(nombreObjeto + " +" + premio + " puntos");

    if (recolectadas === 4) {

        puertaDesbloqueada = true;

        const textoSalida =
            nivel === 1 ? "¡SALIDA DESBLOQUEADA!" :
            nivel === 2 ? "¡OCÉANO LIMPIO! ¡PUERTA ABIERTA!" :
            "¡JARDÍN RESTAURADO! ¡PUERTA ABIERTA!";

        mostrarMensaje(textoSalida);
    }
}

/* ==========================================
   RECOGER MONEDAS
   ========================================== */

function recogerMoneda(personaje, moneda) {

    if (!moneda.active || !juegoActivo) return;

    moneda.destroy();
    reproducirEfecto("moneda");
    puntos += 10;

    actualizarHUD();

    mostrarMensaje(
        "¡Moneda recolectada! +10 puntos 🪙"
    );
}


/* ==========================================
   RESCATAR FOCA
   ========================================== */

function ayudarFoca(personaje, foca) {

    if (!foca.active || !juegoActivo) return;

    foca.destroy();

    puntos += 50;

    actualizarHUD();

    mostrarMensaje(
        "¡Foca rescatada! +50 puntos 🦭"
    );
}


/* ==========================================
   TOCAR OBSTÁCULOS
   ========================================== */

function tocarObstaculo(personaje, obstaculo) {

    if (
        invulnerable ||
        !juegoActivo ||
        !obstaculo.active
    ) {
        return;
    }

    invulnerable = true;
    vidas--;

    actualizarHUD();

    personaje.setVelocityY(-300);

    personaje.setVelocityX(
        personaje.x < obstaculo.x ? -220 : 220
    );

  if (vidas <= 0) {

    juegoActivo = false;

    detenerMusica();
    reproducirEfecto("derrota");

    escena.physics.pause();

        personaje.setVelocity(0, 0);

        pantallaGameOver.classList.remove("oculto");

        return;
    }

    mostrarMensaje("¡Cuidado! Perdiste una vida");

    escena.tweens.add({
        targets: personaje,
        alpha: 0.3,
        duration: 100,
        yoyo: true,
        repeat: 5,
        onComplete: () => {
            personaje.alpha = 1;
        }
    });

    escena.time.delayedCall(1200, () => {
        invulnerable = false;
    });
}


/* ==========================================
   COMENZAR AVENTURA
   ========================================== */

function comenzarAventura(numero = 1) {

    if (!escena) return;

    pantallaInicio.classList.add("oculto");
    pantallaVictoria.classList.add("oculto");
    pantallaGameOver.classList.add("oculto");

    if (numero === 1) {
        vidas = 3;
        puntos = 0;
    }

    invulnerable = false;
    juegoActivo = false;

    actualizarHUD();

    escena.scene.restart({
        nivel: numero,
        comenzar: true
    });
}


/* ==========================================
   MENSAJES
   ========================================== */

function mostrarMensaje(texto) {

    mensaje.textContent = texto;

    mensaje.classList.toggle(
        "visible",
        texto !== ""
    );
}


/* ==========================================
   CAMBIAR DE NIVEL
   ========================================== */

function entrarPuerta() {
    if (cambiandoNivel || !juegoActivo) return;
    if (!puertaDesbloqueada) {
        mostrarMensaje(
            "¡Recolecta los 4 objetos primero!"
        );
        return;
    }
    cambiandoNivel = true;
    juegoActivo = false;
    reproducirEfecto("portal");
    detenerMusica();
    // BONUS POR LIMPIAR EL OCÉANO

    if (nivel === 2) {

        puntos += 100;

        actualizarHUD();

        mostrarMensaje(
            "¡Océano limpio! ¡Bonus de 100 puntos!"
        );
    }

    // SIGUIENTE NIVEL

    if (nivel < 3) {

        if (nivel !== 2) {
            mostrarMensaje("¡Nivel " + nivel + " completado!");
        }

        this.physics.world.pause();

        this.time.delayedCall(1500, () => {
            comenzarAventura(nivel + 1);
        });
    }

    // FINAL DEL JUEGO

    else {

    puntos += 150;

    actualizarHUD();

    detenerMusica();
    reproducirEfecto("victoria");

    this.physics.pause();
        mostrarMensaje(
            "¡El jardín ha vuelto a florecer!"
        );

        pantallaVictoria.classList.remove("oculto");
    }
}


/* ==========================================
   MOVIMIENTO Y SALTOS
   ========================================== */

function update() {

    if (
        !juegoActivo ||
        !aqua ||
        !aqua.body ||
        !teclas
    ) {
        return;
    }

    // TECLADO Y CELULAR

    const izquierda =
        teclas.izquierda.isDown ||
        teclas.a.isDown ||
        moverIzquierda;

    const derecha =
        teclas.derecha.isDown ||
        teclas.d.isDown ||
        moverDerecha;

    // MOVIMIENTO

    if (izquierda && !derecha) {

        aqua.setVelocityX(-230);
        aqua.setFlipX(true);

    } else if (derecha && !izquierda) {

        aqua.setVelocityX(230);
        aqua.setFlipX(false);

    } else {

        aqua.setVelocityX(0);

    }
    // SALTO
    const saltar =
        Phaser.Input.Keyboard.JustDown(teclas.saltar) ||
        Phaser.Input.Keyboard.JustDown(teclas.arriba) ||
        Phaser.Input.Keyboard.JustDown(teclas.w) ||
        saltoMovil;
    saltoMovil = false;
    if (saltar && aqua.body.onFloor()) {
    aqua.setVelocityY(-520);
reproducirEfecto("burbuja", 0.5);
}
}
/* ==========================================
   CONTROLES TÁCTILES PARA CELULAR
   ========================================== */

const btnIzquierda = document.getElementById("btnIzquierda");
const btnDerecha = document.getElementById("btnDerecha");
const btnSaltar = document.getElementById("btnSaltar");

function configurarBoton(boton, presionar, soltar) {

    if (!boton) return;

    boton.addEventListener("pointerdown", (evento) => {
        evento.preventDefault();
        boton.setPointerCapture(evento.pointerId);
        presionar();
    });

    boton.addEventListener("pointerup", (evento) => {
        evento.preventDefault();
        soltar();
    });

    boton.addEventListener("pointercancel", soltar);
}

configurarBoton(
    btnIzquierda,
    () => moverIzquierda = true,
    () => moverIzquierda = false
);

configurarBoton(
    btnDerecha,
    () => moverDerecha = true,
    () => moverDerecha = false
);

if (btnSaltar) {
    btnSaltar.addEventListener("pointerdown", (evento) => {
        evento.preventDefault();
        saltoMovil = true;
    });
}
/*BOTONES HTML*/
document
    .getElementById("btnJugar")
    .addEventListener("click", () => {
        comenzarAventura(1);
    });

document
    .getElementById("btnReiniciar")
    .addEventListener("click", () => {
        comenzarAventura(1);
    });
