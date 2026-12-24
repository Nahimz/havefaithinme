// FAVS: edita solo esta lista.
// en: nombre en inglés · es: nombre en español (quítalo si es el mismo) · autor · anio
// porque: por qué es tu favorito (los de ahora son borradores, cámbialos por los tuyos)
// img: archivo dentro de images/favs/ (si falta, sale una tapa con el nombre)
// top:true lo muestra grande y primero
// atras: contraportada; convierte el disco en vinilo que gira y se da vuelta
// spotify: enlace que se abre al hacer clic en el disco (solo los que tienen atras)
// portada: animación de la portada grande: "corte" (espadazo), "abrir" (se abre en dos) o "muerte" (死)
// extra: más imágenes, solo para el grande: [archivo, descripción, animación]. La primera va junto al texto
//   animaciones: bambu, luz, tinta, lentes, siluetas, luna, peligro
const FAVS={
  cine:[
    {top:true,portada:"abrir",en:"Kill Bill: The Whole Bloody Affair",es:"Kill Bill: Todo el sangriento asunto",autor:"Quentin Tarantino",anio:2004,img:"killbill.jpg",
      extra:[["killbill-2.jpg","Primer plano de la Novia con lentes de sol dorados","lentes"],["killbill-3.jpg","Siluetas peleando con katanas contra una pared amarilla cuadriculada","siluetas"]],
      porque:"Mi película favorita de todos los tiempos. Hermosa en todos los sentidos. Me cambió completamente la forma de ver la cinematografía. Esta versión, en particular, reúne las dos partes y dios, es hermosa."},
    {en:"La Haine",es:"El odio",autor:"Mathieu Kassovitz",anio:1995,img:"lahaine.jpg",
      porque:"Uno de los mejores plot twists que he visto. Me encanta el blanco y negro de la película y la ambientación de la cultura hip-hop. Simplemente, me marcó."},
    {en:"Heat",es:"Fuego contra fuego",autor:"Michael Mann",anio:1995,img:"heat.jpg",
      porque:"Fotografia hermosa, trama demasiado piola y intensa, y el tercer acto de la pelicula es demasiado."},
    {en:"The Prestige",es:"El gran truco",autor:"Christopher Nolan",anio:2006,img:"prestige.jpg",
      porque:"El mejor plot twist que he visto, trama excepcional y Christian Bale es demasiado, de mis actores favs."},
  ],
  musica:[
    {top:true,en:"Changes",autor:"Lil Peep y Meeting by Chance",anio:2016,img:"changes.jpg",atras:"changes-atras.jpg",spotify:"https://open.spotify.com/album/3PE5Orjcbkojb1KuTs33nX",
      porque:"Simplemente perfecto. Un álbum sin skips. Es demasiado profundo lo que significa Lil Pepiño para mí y para mi historia como persona. Este álbum, concretamente, fue uno de los últimos que escuché a profundidad. Básicamente, me identifiqué mucho con el significado de las canciones. Realmente, cada canción representa una parte de mí, una parte específica de lo que siento."},
    {top:true,en:"Siempre es hoy",autor:"Gustavo Cerati",anio:2002,img:"siempreeshoy.jpg",atras:"siempreeshoy-atras.jpg",spotify:"https://open.spotify.com/album/46Yq9oqsaZJb9ahoMk9iVd",
      porque:"El amor plasmado en un álbum. Es simplemente hermoso e inexplicable cómo Cerati logra transmitir el amor en sus distintas formas y matices. Es uno de mis álbumes favoritos porque, mientras lo escuchaba, estaba experimentando por primera vez el amor en su estado más genuino y puro. Es inevitable escuchar sus canciones y no volver a aquellos momentos. Quizás por eso lo he dejado de escuchar, cada melodía me transporta a una etapa de mi vida que guardo con mucho cariño. Es como ver un álbum de fotografías, lleno de emociones, experiencias y recuerdos. A pesar de la nostalgia que me genera, le tengo un aprecio enorme a esta etapa y a todo lo que significó para mí."},
    {top:true,en:"Diamond Eyes",autor:"Deftones",anio:2010,img:"diamondeyes.jpg",atras:"diamondeyes-atras.jpg",spotify:"https://open.spotify.com/album/4RQnFSkkZlA65Xxchhnaha",
      porque:"Pesado y hermoso al mismo tiempo. Otro álbum increíble de una de mis bandas favoritas. Le tengo un cariño especial por la nostalgia que me genera, ya que fue uno de los primeros que escuché de la banda y porque me hacia expresar sentimientos fuertes y profundos que simplemente no podía expresar. Es un álbum que explora el amor, la intimidad y las emociones más intensas de una conexión humana. Tiene una sensibilidad particular, capaz de transmitir tanto la vulnerabilidad como la intensidad de esos sentimientos."},
    {en:"Koi No Yokan",autor:"Deftones",anio:2012,img:"koinoyokan.jpg",
      porque:"Por Entombed. Suena a quedarse quieto al lado de alguien y no necesitar nada más."},
    {en:"Lateralus",autor:"Tool",anio:2001,img:"lateralus.jpg",
      porque:"Meta puro, metal progresivo demasiado hermoso."},
    {en:"Círculo Vicioso",autor:"Granuja",anio:2017,img:"circulovicioso.jpg",
      porque:"Rap de Medellín, crudo y sin maquillaje, importante para mi desarrollo de mi gusto del hiphop."},
    {en:"Samurai Champloo Music Record: Impression",autor:"Force of Nature, Nujabes y Fat Jon",anio:2004,img:"impression.jpg",
      porque:"La colaboracion de Nujabes simplemente hermoso, y todos los artistas represantan tan bien la cultura japonesa hiphop."},
    {en:"Samurai Champloo Music Record: Departure",autor:"Nujabes y Fat Jon",anio:2004,img:"departure.jpg",
      porque:"Igual con el album anterior, hip hop de Nujabes puro, Force of Nature lo hace tan bien, me hacer recordar mucho a Vagabond."},
  ],
  mangas:[
    {top:true,portada:"corte",en:"Vagabond",autor:"Takehiko Inoue",anio:1998,img:"vagabond.jpg",
      extra:[["vagabond-3.jpg","Musashi de perfil entre cañas de bambú","bambu"],["vagabond-4.jpg","Retrato en tinta, mitad de la cara, mirada fija y pelo blanco sobre negro","tinta"],["vagabond-2.jpg","Mural del rostro de Musashi con manchas de sol encima","luz"]],
      porque:"Probablemente, gracias a este manga sigo aquí. El desarrollo del protagonista y la metáfora de la búsqueda de la invencibilidad me marcaron profundamente. Llegó a mi vida durante una de las etapas más nubladas y pesimistas que he atravesado, y se sintió como un rayo de sol en medio de todo. Gracias a esta obra, encontré una nueva perspectiva sobre la fortaleza, aprendí a ser más fuerte espiritualmente y crecí como persona. Es una historia que dejó una huella en mí ser."},
    {en:"Homunculus",autor:"Hideo Yamamoto",anio:2003,img:"homunculus.jpg",
      porque:"Un plot twist increíble y una obra igual de significativa para mí. Me hizo reflexionar sobre la superficialidad del mundo y, al mismo tiempo, conecté profundamente con su representación de la soledad y el pesimismo. Es una historia que me hizo cuestionar muchas cosas y con la que llegué a identificarme en distintos aspectos. Una obra hermosa que dejó una huella importante en mí."},
    {en:"Goodnight Punpun",es:"Buenas noches, Punpun",autor:"Inio Asano",anio:2007,img:"punpun.jpg",
      porque:"Qué decir. Es prácticamente el reflejo del pesimismo que marcó mi adolescencia. No podría decir que fue un error leerlo en aquella época, porque, dejando de lado los aspectos negativos, realmente me enseñó mucho sobre la conexión humana, la soledad, el egoísmo y la importancia de redimirse como persona. Una obra que me dejó muchas enseñanzas y cuyo final me parece simplemente hermoso."},
    {en:"A Girl on the Shore",es:"La chica a la orilla del mar",autor:"Inio Asano",anio:2009,img:"girlontheshore.jpg",
      porque:"Una obra realmente importante para mí. El desarrollo de la relación entre los personajes principales es complejo y, en muchos aspectos, bastante realista. La releí varias veces durante aquella etapa y, en cada ocasión, me llevó a reflexionar y a sentirme identificado con lo que transmite. También me genera mucha nostalgia, porque me recuerda a una época en la que descubrí la belleza de la intimidad, la complicidad y la conexión genuina con otra persona. Más allá de sus aspectos dolorosos, es una obra que me hace recordar lo bonito que puede ser compartir sentimientos y experiencias con alguien."},
  ],
  juegos:[
    {top:true,portada:"muerte",en:"Sekiro: Shadows Die Twice",autor:"FromSoftware",anio:2019,img:"sekiro.jpg",
      extra:[["sekiro-2.jpg","Lobo de espaldas en un campo de pasto blanco, bajo la luna llena","luna"],["sekiro-3.jpg","Lobo levanta una espada roja frente a un enemigo envuelto en un rayo","peligro"]],
      porque:"Un juego hermoso, con un diseño espectacular y una banda sonora simplemente perfecta. Sus mecánicas y la fluidez del combate hacen que uno llegue a sentirse completamente conectado con el personaje, como si ambos fueran uno solo."},
    {en:"Grand Theft Auto V",autor:"Rockstar North",anio:2013,img:"gtav.jpg",
      porque:"Historia perfecta, mucha nostalgia, si fuera una pelicula seria de igual manera seria de mis favs."},
    {en:"Resident Evil 4 Remake",autor:"Capcom",anio:2023,img:"re4.jpg",
      porque:"Papa LeonGOD, un chad, el juego que me hizo amar el terror, a pesar de que me daba miedo, historia increible."},
    {en:"Call of Duty 4: Modern Warfare",autor:"Infinity Ward",anio:2007,img:"cod4.jpg",
      porque:"Uno de mis primeros juegos que termine y senti profundamente, historia increible, mecanica de igual forma, y la nostalgia que me genera es demasiado."},
    {en:"Call of Duty: Modern Warfare 2",autor:"Infinity Ward",anio:2009,img:"mw2.jpg",
      porque:"El clásico, el de 2009. Ghost, Soap y Price, y una traición que todavía duele."},
  ],
  series:[
    {en:"Neon Genesis Evangelion",autor:"Hideaki Anno",anio:1995,img:"evangelion.jpg",
      porque:"El significado profundo de este anime es simplemente hermoso, de igual manera una de las piezas de arte mas importantes para mi desarrollo como persona desde la adolescencia."},
    {en:"One Piece",autor:"Eiichiro Oda",anio:1999,img:"onepiece.jpg",
      porque:"Uno de mis favoritos desde niño, gracias a mi padre, Luffy como protagonista simplemente hermoso."},
    {en:"Tengen Toppa Gurren Lagann",autor:"Hiroyuki Imaishi",anio:2007,img:"gurrenlagann.jpg",
      porque:"Significado que me gusta y disfrute mucho el anime, historia hermosa y personajes increibles."},
    {en:"Samurai Champloo",autor:"Shinichirō Watanabe",anio:2004,img:"samuraichamploo.jpg",
      porque:"Samuráis con hip hop, y la música de Nujabes encima. Una mezcla que no debería funcionar y es perfecta."},
    {en:"Mr. Robot",autor:"Sam Esmail",anio:2015,img:"mrrobot.jpg",
      porque:"La soledad, paranoia y desconfianza en una serie, muy piola el uso de la tecnologia y el significado de la serie."},
    {en:"The Office",autor:"Greg Daniels",anio:2005,img:"theoffice.jpg",
      porque:"Entre por la conexion de Jim y Pam, al final sali con ganas de luchar por amor y cagandome de risa."},
  ],
};

function nodo(tag,clase,...hijos){
  const n=document.createElement(tag);if(clase)n.className=clase;
  n.append(...hijos);return n;
}
// Tapa: el nombre hasta que carga la imagen
function tapa(nombre,archivo){
  const t=nodo("div","tapa",nombre);t.setAttribute("aria-hidden","true");
  if(archivo){
    const img=new Image();img.alt="";
    img.onload=()=>t.replaceChildren(img);
    img.src="images/favs/"+archivo;
  }
  return t;
}
function foto(archivo,alt="",clase=""){
  const i=new Image();i.src="images/favs/"+archivo;i.alt=alt;i.className=clase;return i;
}
// Portada animada: "corte" y "abrir" son dos mitades y un filo; "muerte" tapa la portada con el 死 de Sekiro
function portada(f){
  const b=nodo("button",f.portada+" escena",foto(f.img,"","m1"),foto(f.img,"","m2"),nodo("span","filo"));
  if(f.portada==="muerte")b.replaceChildren(foto(f.img),kanji("死"));
  b.type="button";b.setAttribute("aria-label","Animar la portada de "+f.en);return b;
}
function kanji(k){
  const s=nodo("span","kanji",k);s.lang="ja";s.setAttribute("aria-hidden","true");return s;
}
// Discos: funda con portada y contraportada, y el vinilo asomando; el clic abre Spotify
function disco(f){
  const vinilo=nodo("span","vinilo",foto(f.img)),b=nodo("a","disco",vinilo,nodo("span","funda",foto(f.img),foto(f.atras,"","atras")));
  if(f.spotify){b.href=f.spotify;b.target="_blank";b.rel="noopener"}
  b.title="Escuchar en Spotify";b.setAttribute("aria-label",`Escuchar ${f.en} en Spotify`);
  return b;
}
// Sin mouse no hay hover: este botón da vuelta la funda (el CSS lo muestra solo en pantallas táctiles)
function voltear(f){
  const v=nodo("button","voltear","ver atrás");v.type="button";v.setAttribute("aria-label","Ver la contraportada de "+f.en);
  v.onclick=()=>{v.textContent=v.closest(".obra").querySelector(".disco").classList.toggle("vuelta")?"ver portada":"ver atrás"};
  return v;
}
const PARTICULAS={bambu:9,luna:9,peligro:9};
function extra([archivo,alt,tipo]){
  const d=nodo("div","cuadro escena "+tipo,foto(archivo,alt));
  for(let i=0;i<(PARTICULAS[tipo]||0);i++)d.append(nodo("i",""));
  if(tipo==="peligro")d.append(kanji("危"));
  return d;
}
for(const [k,items] of Object.entries(FAVS)){
  // puerta en la portada de Favs
  const puerta=document.querySelector(`.puertas a[href="#${k}"]`),nombre=puerta.textContent;
  puerta.replaceChildren(tapa("",items[0]?.img),nombre);
  // contenido
  const box=document.querySelector(`#f-${k} .lista`);
  if(!items.length)box.replaceWith(nodo("p","","Pronto."));
  for(const f of items){
    const info=nodo("div","info",nodo("h3","",f.en));
    if(f.es)info.append(nodo("p","es",f.es));
    info.append(nodo("p","autor",`${f.autor}, ${f.anio}`),...(f.atras?[voltear(f)]:[]),nodo("p","",f.porque));
    const obra=nodo("article","obra"+(f.top?" top":"")+(f.atras?" con-disco":""),f.portada?portada(f):f.atras?disco(f):tapa(f.en,f.img),info);
    if(f.extra){
      const [primera,...resto]=f.extra.map(extra);
      info.append(primera);obra.append(nodo("div","extra",...resto));
    }
    if(f.atras){                                    // los discos grandes van juntos, en fila
      let fila=box.querySelector(".discos");
      if(!fila)box.append(fila=nodo("div","discos"));
      fila.append(obra);
    }else box.append(obra);
  }
}
// Las escenas arrancan al verse y se repiten al pasar el mouse o tocarlas
const verEscena=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("zas",e.isIntersecting)),{threshold:.35});
document.querySelectorAll(".escena").forEach(el=>{
  let ultima=0;
  const repetir=()=>{
    if(el.matches(".bambu,.luna,.luz")||performance.now()-ultima<1500)return;
    ultima=performance.now();
    el.classList.remove("zas");void el.offsetWidth;el.classList.add("zas");
  };
  el.addEventListener("pointerenter",repetir);
  el.addEventListener("click",repetir);
  verEscena.observe(el);
});
