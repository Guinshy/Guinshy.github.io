// Configuración y contenido editable del portafolio.
/* ===== EDITA TU CONTENIDO AQUÍ ===== n=título, t=páginas de texto, u=enlace (opcional) */
const B=[
{id:'museo',n:'PROYECTOS',r:'PROYECTOS',k:'proj',x:3,y:3,c:'#d64545',d:'#a23030',items:[
 {n:'Proyecto 1',t:['Describe aquí tu proyecto.','Stack: React, Node, etc.'],u:'https://github.com/'},
 {n:'Proyecto 2',t:['Otro proyecto destacado.'],u:'https://github.com/'},
 {n:'Proyecto 3',t:['Y uno más.'],u:'https://github.com/'},
 {n:'Proyecto 4',t:['Descripción del proyecto 4.'],u:'https://github.com/'},
 {n:'Proyecto 5',t:['Descripción del proyecto 5.'],u:'https://github.com/'}],
 decor:[
 {x:2,y:2,g:'srv',n:'Servidor',t:['Aquí corren mis proyectos 24/7.','Reiniciar todo: prohibido.']},
 {x:4,y:2,g:'kb',n:'Tablero Kanban',t:['To do, doing, done...','Siempre hay algo en "doing".']},
 {x:6,y:2,g:'rb',n:'Robot',t:['Bip bop. Mi primer bot.','Todavía no domina el mundo.']},
 {x:8,y:2,g:'tr',n:'Trofeo',t:['Premio de una hackathon.','Cámbialo por tu logro real.']},
 {x:2,y:4,g:'bb',n:'Mesa de pruebas',t:['Cables, LEDs y prototipos por todos lados.']},
 {x:8,y:4,g:'imp',n:'Impresora 3D',t:['Imprimiendo un prototipo...','Faltan solo 14 horas.']}],
 more:{n:'Más proyectos',t:['¡Hay muchos más en mi perfil de GitHub!'],u:'https://github.com/tuusuario'}},
{id:'correo',n:'REDES SOCIALES',r:'REDES',k:'soc',x:10,y:3,c:'#3d7de0',d:'#2a5aa8',items:[
 {n:'TikTok',g:'tt',col:'#161823',t:['Videos cortos y contenido dev.'],u:'https://tiktok.com/'},
 {n:'YouTube',g:'yt',col:'#e62117',t:['Mi canal de YouTube.'],u:'https://www.youtube.com/@Guinshy'},
 {n:'Instagram',g:'ig',col:'#c13584',t:['Sígueme en Instagram.'],u:'https://instagram.com/'},
 {n:'LinkedIn',g:'in',col:'#0a66c2',t:['Conectemos profesionalmente.'],u:'https://linkedin.com/'}],
 decor:[
 {x:1,y:3,g:'sl',n:'Luz softbox',t:['Iluminación de estudio. Cero ojeras en cámara.']},
 {x:1,y:5,g:'tp',n:'Cámara',t:['Grabando... ¡sonríe!']},
 {x:7,y:4,g:'mx',n:'Mesa de audio',t:['Interfaz de audio, mezcladora y edición de video.']},
 {x:9,y:3,g:'sp',n:'Monitor de audio',t:['Para escuchar cada detalle del audio.']},
 {x:8,y:5,g:'mc',n:'Micrófono',t:['Probando, probando... 1, 2, 3.']}],
 more:{n:'Contacto',t:['¿Hablamos? Mándame un correo.'],u:'mailto:tucorreo@ejemplo.com'}},
{id:'oficina',n:'TRABAJO Y CV',r:'CV',k:'job',x:17,y:3,c:'#4a9d7a',d:'#337559',items:[
 {n:'Mi CV',cv:1,t:['Aquí puedes ver mi currículum.'],u:'https://example.com/cv.pdf'}],
 decor:[
 {x:1,y:2,g:'wc',n:'Dispensador',t:['Hidratación primero, bugs después.']},
 {x:2,y:2,g:'pl',n:'Planta',t:['Está más viva que mi último proyecto.']},
 {x:7,y:2,g:'cm',n:'Cafetera',t:['¡Huele a café recién hecho!','Aquí se convierte café en código.']},
 {x:8,y:2,g:'cs',n:'Zona de café',t:['Tazas, azúcar y galletas para todo el equipo.']},
 {x:9,y:2,g:'pl',n:'Planta',t:['Se riega todos los lunes. Casi siempre.']}],
 npcs:[
 {x:2,y:4,sex:0,skin:'#e8b48a',hair:'#2b1b12',shirt:'#d64545',t:['Shh... estoy compilando.']},
 {x:8,y:4,sex:1,skin:'#f8d5b8',hair:'#c1432e',shirt:'#8a5cc7',t:['¡Un café más y sigo con el deploy!']},
 {x:4,y:3,sex:0,skin:'#8d5a3b',hair:'#2b1b12',shirt:'#e0b23a',t:['Revisando pull requests...','Son 47. Voy por el 3.']},
 {x:6,y:3,sex:1,skin:'#c68a5c',hair:'#6b3f1d',shirt:'#3d7de0',t:['Estoy en una reunión... conmigo misma.']},
 {x:9,y:3,desk:false,n:'Barista dev',sex:0,skin:'#f8d5b8',hair:'#d9a441',shirt:'#4a9d7a',t:['Mi cuarto café de hoy. No juzgues.']}]},
{id:'escuela',n:'ESTUDIOS',r:'ESTUDIOS',k:'edu',x:5,y:10,c:'#e0b23a',d:'#a8851f',items:[
 {n:'Bachillerato',t:['Pon aquí tu información de bachillerato.']},
 {n:'Licenciatura',t:['Pon aquí tu información de licenciatura.']}],
 decor:[
 {x:1,y:2,g:'bk',n:'Librero',t:['Libros de programación, algoritmos y más.']},
 {x:9,y:2,g:'bk',n:'Librero',t:['Aquí guardo mis apuntes favoritos.']},
 {x:4,y:2,g:'gb',n:'Globo terráqueo',t:['Aprender no tiene fronteras.']},
 {x:2,y:4,g:'sd',n:'Pupitre',t:['Apuntes de Estructuras de Datos.']},
 {x:8,y:4,g:'sd',n:'Pupitre',t:['Una tarea para mañana... que se hace hoy en la noche.']},
 {x:2,y:6,g:'sd',n:'Pupitre',t:['No debiste hacer sonar ese telefono kike ... :c.']},
 {x:8,y:6,g:'sd',n:'Pupitre',t:['Examen anulado por plagio JAfksf que recuerdos.']}]},
{id:'cursos',n:'CURSOS',r:'CURSOS',k:'cert',x:15,y:10,c:'#8a5cc7',d:'#63408f',
 items:Array.from({length:8},(_,i)=>({n:'Certificado '+(i+1),t:['Nombre del curso, institución y año.'],u:'https://example.com'})),
 decor:[
 {x:2,y:5,g:'ug',n:'Monitor ultrawide',t:['Ultrawide curvo de 49 pulgadas.','Sí, es para estudiar. Más o menos.']},
 {x:3,y:5,g:'u0',n:'Teclado RGB',t:['Teclado mecánico con luces. Escribe 20% más rápido (mentira).']},
 {x:4,y:5,g:'u0',n:'Mouse gamer',t:['16,000 DPI. Para hacer clic en botones.']},
 {x:1,y:5,g:'pc',n:'PC gamer',t:['Compila rápido... y también corre juegos.']},
 {x:3,y:6,g:'ch',n:'Silla gamer',t:['La mejor inversión para estudiar por horas.']},
 {x:7,y:5,g:'dr',n:'Cajones',t:['Aquí guardo diplomas, cables y snacks.']},
 {x:8,y:5,g:'dr',n:'Cajones',t:['Cajón secreto: contiene más cables.']},
 {x:9,y:3,g:'bn',n:'Puff',t:['Zona de descanso entre cursos.']},
 {x:9,y:2,g:'tr',n:'Trofeo',t:['Logro desbloqueado: aprender algo nuevo.']}]},
{id:'bunker',n:'BÚNKER TESIS',r:'TESIS',k:'tesis',ext:'bunker',sk:['#4a5262','#343b4a','#6b7384','#5f687a','#d9a441','#ffd54a'],x:38,y:3,c:'#4a5262',d:'#343b4a',items:[
 {n:'Pantalla de tesis',g:'scr',t:['PROYECTO: Desarrollo de un sistema inteligente para la identificación de patrones asociados a patologías pulmonares en radiografías torácicas como apoyo en el diagnóstico médico','ESTADO: EN PROCESO. ','Tecnologías: Python & Datasets.','Esta pantalla se actualiza conforme avanza la investigación.']},
 {n:'Repositorio de tesis',g:'repo',t:['Repositorio de GitHub de mi tesis.','Código, documentación y avances en tiempo real.'],u:'https://github.com/tuusuario/tu-tesis'}],
 decor:[
 {x:1,y:2,g:'sh',n:'Estante de víveres',t:['Latas, fideos instantáneos y café.','Provisiones para sobrevivir a la redacción de la tesis.']},
 {x:5,y:2,g:'rd',n:'Radio',t:['Solo capta estática... y una estación de lo-fi.']},
 {x:9,y:2,g:'lk',n:'Casillero',t:['Un casco, un chaleco y 3 cables sin identificar.']},
 {x:1,y:4,g:'bd',n:'Litera',t:['Dormir es opcional cuando hay deadline.']},
 {x:1,y:5,g:'cr',n:'Cajas de suministros',t:['Etiqueta: "No abrir hasta la defensa de tesis".']},
 {x:9,y:4,g:'bl',n:'Barriles de agua',t:['Agua potable. El café está en otro lado.']},
 {x:9,y:5,g:'gn',n:'Generador',t:['Mantiene las luces del búnker encendidas.']},
 {x:5,y:4,g:'tb',n:'Mesa de trabajo',t:['Tazas, apuntes y un mapa lleno de tachones.']},
 {x:8,y:6,g:'bb',n:'Banco de pruebas',t:['Aquí se prueban los prototipos de la tesis.']},
 {x:2,y:6,g:'md',n:'Botiquín',t:['Curitas para los bugs... y para los dedos.']}]}
];
const INTRO={n:'GUÍA',t:['¡Bienvenido/a a mi portafolio! Muévete con flechas o WASD.','Entra a las casas por la puerta. Adentro, párate frente a una mesa y presiona Enter o A.']};
/* Anuncio del punto de inicio: edítalo con tu información */
const ANUNCIO={n:'ANUNCIO',t:['¡Hola! Mi nombre es Salvador (Guinshy) y soy desarrollador de software y creador de contenido.','Mi interes va por el desarrollo web, PHP, SQL y MVC, siempre explorando nuevas tecnologías y llevando mis habilidades al siguiente nivel.','Explora las casas para conocer mis proyectos, redes, estudios y más.']};
/* Textos del ala este (pasillo, letreros y mecha) */
const PELIGRO={n:'PELIGRO',t:['ÁREA RESTRINGIDA. Solo personal autorizado.','El pasillo está en mal estado: la malla lleva meses rota. Avance bajo su propio riesgo.']};
const ALERTA={n:'AVISO',t:['PRECAUCIÓN: proyecto en construcción más adelante.','Se aceptan sugerencias. No se aceptan bugs.']};
const MECHA={n:'MECHA MK-0',t:['Mecha en construcción. Falta terminar una pierna, instalar el brazo derecho y ponerle la cabeza (está en el suelo).','Igual que mi tesis: avanza todos los días, pero todavía no está terminado.']};
const CHICA_MONTAÑA={n:'Meducita (Biologa)',t:['¡Hola! Qué bueno que hayas llegado hasta aquí.','Estoy disfrutando de la vista desde esta montaña mientras estudio Honguitos y a las mariposas :D','Sigue explorando, todavía hay muchos secretos por descubrir!!!.']};
/* ==================================== */
