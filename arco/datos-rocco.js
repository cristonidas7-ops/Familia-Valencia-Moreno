// Camino de Rocco. Cada nivel: d = dónde, e = lugar y objetos del dibujo, p = pasos [texto, perro persona extras, lo que se dice].
// Sube con 8 de 10 en dos sesiones seguidas. u:1 = se hace una sola vez y no diez. No cambiar los id: con ellos queda guardado el avance.
const ROCCO=[
{id:'nombre',n:'Responder a su nombre',g:'Primero',meta:'Que te mire apenas digas «Rocco».',ojo:'No uses su nombre para regañarlo.',no:'No repitas el nombre. Acércate un paso y prueba otra vez.',niv:[
 {d:'En casa, sin ruido',e:'casa',p:[['Espera a que mire para otro lado.','pie lejos vuelta'],['Di su nombre una sola vez.','pie mano vuelta','Rocco'],['Cuando te mire, di «¡sí!» y dale un premio.','pie mano premio','¡Sí!']]},
 {d:'En casa, con gente o televisor',e:'casa visita',p:[['Espera a que mire a la otra persona.','pie mano'],['Di su nombre una sola vez.','pie mano vuelta','Rocco'],['Cuando te mire, premio.','pie mano premio','¡Sí!']]},
 {d:'En una calle tranquila',e:'calle correa',p:[['Párate y deja que huela.','pie lejos vuelta'],['Di su nombre una sola vez.','pie mano vuelta','Rocco'],['Cuando voltee, premio.','pie mano premio','¡Sí!']]},
 {d:'En el parque, lejos de la gente',e:'parque correa visita',p:[['Párate lejos de la gente.','pie mano vuelta'],['Di su nombre una sola vez.','pie mano vuelta','Rocco'],['Cuando voltee, premio.','pie mano premio','¡Sí!']]}]},
{id:'ven',n:'Venir cuando lo llamas',g:'Primero',req:{nombre:1},meta:'Que corra hacia ti cuando digas «ven».',ojo:'Nunca lo llames para regañarlo. En la calle, siempre con correa.',no:'No lo persigas. Aléjate unos pasos para que él te siga.',niv:[
 {d:'En casa, a 2 metros',e:'casa',p:[['Aléjate 2 metros y agáchate.','pie agachado'],['Llámalo una sola vez.','corre agachado','Rocco, ¡ven!'],['Cuando llegue, tócale el collar y dale 3 premios.','pie agachado premio','¡Sí!']]},
 {d:'En casa, desde otro cuarto',e:'casa',p:[['Vete a otro cuarto, donde no te vea.','pie no'],['Llámalo una sola vez.','corre agachado','Rocco, ¡ven!'],['Cuando llegue, dale 3 premios.','pie agachado premio','¡Sí!']]},
 {d:'En una calle quieta, con correa de 5 metros',e:'calle correa',p:[['Deja que huela algo.','pie lejos vuelta'],['Llámalo una vez y camina hacia atrás.','corre agachado','Rocco, ¡ven!'],['Cuando llegue, dale 3 premios.','pie agachado premio','¡Sí!']]},
 {d:'En el parque, con correa de 10 metros',e:'parque correa',p:[['Deja que se aleje y huela.','pie lejos vuelta'],['Llámalo una sola vez.','corre agachado','Rocco, ¡ven!'],['Dale premio y déjalo ir a oler otra vez.','pie agachado premio','¡Sí!']]},
 {d:'En el parque, con gente a 20 metros',e:'parque correa visita',p:[['Párate lejos de la gente.','pie mano vuelta'],['Llámalo una sola vez.','corre agachado','Rocco, ¡ven!'],['Cuando llegue, dale 3 premios.','pie agachado premio','¡Sí!']]}]},
{id:'saludo',n:'Saludar sin saltar',g:'Primero',meta:'Que salude a la gente con las 4 patas en el piso.',ojo:'Si salta, nadie lo toca ni le habla. Tampoco lo empujen.',no:'Que la persona se voltee y espere a que baje. Luego prueben otra vez.',niv:[
 {d:'En casa, con alguien de la familia',e:'casa',p:[['Alguien entra y se acerca a Rocco.','pie lejos'],['Si salta, esa persona se voltea y no lo mira.','salta mano espalda'],['Si se queda abajo, lo saluda y le da premio.','pie agachado premio','¡Muy bien!']]},
 {d:'En casa, sentado',e:'casa visita',p:[['Antes del saludo, pídele que se siente.','sentado mano','Sit'],['La persona se acerca despacio.','sentado mano'],['Si sigue sentado, saludo y premio.','sentado mano premio','¡Sí!']]},
 {d:'En la calle, viendo pasar gente',e:'calle correa visita',p:[['Párate a 5 metros de donde pasa gente.','pie mano vuelta'],['Espera a que vea a alguien.','sentado mano'],['Si sigue tranquilo, premio.','sentado mano premio','¡Sí!']]},
 {d:'En la calle, alguien se acerca',e:'calle correa visita',p:[['Pídele que se siente.','sentado mano','Sit'],['La persona se acerca. Si él se para, ella se devuelve.','sentado mano'],['Si sigue sentado, saludo y premio.','sentado mano premio','¡Sí!']]},
 {d:'En la calle, con gente al lado',e:'calle correa visita',p:[['Camina con él a tu lado.','pie lado'],['Pasa cerca de una persona sin parar.','pie lado'],['Si te mira a ti, premio.','pie lado premio','¡Sí!']]}]},
{id:'correa',n:'Caminar sin jalar',g:'Primero',req:{nombre:1},meta:'Que camine a tu lado con la correa floja.',ojo:'Usa arnés de pecho, sin jalones. Si se queda mirando carros o bicicletas para perseguirlos, aléjalo.',no:'Si jala, quédate quieto. Sigue cuando la correa se afloje.',vez:'Cada 10 pasos cuentan como una vez.',niv:[
 {d:'En casa o en un pasillo',e:'casa correa',p:[['Ponlo a tu lado.','pie lado'],['Da 3 pasos con él.','pie lado'],['Dale un premio junto a tu pierna. Sigue así.','pie lado premio','¡Sí!']]},
 {d:'En una calle quieta',e:'calle correa',p:[['Camina con la correa floja.','pie lado'],['Si jala, quédate quieto como un árbol.','corre lejos'],['Cuando se afloje, premio y siguen.','pie lado premio','¡Sí!']]},
 {d:'En una cuadra completa',e:'calle correa',p:[['Camina 10 pasos.','pie lado'],['Cambia de dirección sin avisar.','pie lado vuelta'],['Si te sigue, premio.','pie lado premio','¡Sí!']]},
 {d:'En una calle con gente',e:'calle correa visita',p:[['Camina con la correa floja.','pie lado'],['Pasa cerca de la gente sin parar.','pie lado'],['Si no jala, premio.','pie lado premio','¡Sí!']]}]},
{id:'sit',n:'Sentarse',g:'Base',meta:'Que se siente a la primera cuando digas «sit».',no:'No repitas la palabra. Espera 3 segundos y empieza de nuevo.',niv:[
 {d:'En casa',e:'casa',p:[['Párate frente a él.','pie mano'],['Dilo una sola vez.','pie mano','Sit'],['Si se sienta a la primera, premio.','sentado mano premio','¡Sí!']]},
 {d:'En casa, a 2 metros',e:'casa',p:[['Aléjate 2 metros.','pie lejos'],['Dilo una sola vez.','pie lejos','Sit'],['Si se sienta, ve y dale el premio.','sentado mano premio','¡Sí!']]},
 {d:'En la calle, en cada esquina',e:'calle correa',p:[['Párate antes de cruzar.','pie mano'],['Dilo una sola vez.','pie mano','Sit'],['Si se sienta, premio y cruzan.','sentado mano premio','¡Sí!']]}]},
{id:'suelta',n:'Soltar lo que tiene',g:'Base',meta:'Que abra la boca cuando digas «suelta».',ojo:'No le abras la boca a la fuerza ni jales.',no:'Ofrécele un premio más rico. No le quites el juguete.',niv:[
 {d:'En casa, con un juguete',e:'casa',p:[['Deja que muerda el juguete.','pie mano juguete'],['Ponle un premio en la nariz y dilo.','pie mano juguete premio','Suelta'],['Cuando suelte, premio y le devuelves el juguete.','pie mano premio','¡Sí!']]},
 {d:'En casa, con su juguete favorito',e:'casa',p:[['Deja que muerda el juguete.','pie mano juguete'],['Dilo sin mostrarle el premio.','pie mano juguete','Suelta'],['Cuando suelte, saca el premio y dáselo.','pie mano premio','¡Sí!']]},
 {d:'En la calle',e:'calle correa',p:[['Dale un juguete o un palo.','pie mano juguete'],['Dilo una sola vez.','pie mano juguete','Suelta'],['Cuando suelte, premio.','pie mano premio','¡Sí!']]}]},
{id:'dejalo',n:'No coger cosas del piso',g:'Base',req:{suelta:1},meta:'Que no toque algo cuando digas «déjalo».',ojo:'El premio nunca es la cosa prohibida.',no:'Tapa la comida con la mano y espera a que se aparte.',niv:[
 {d:'En casa, con la mano cerrada',e:'casa',p:[['Esconde un premio en el puño y muéstraselo.','sentado mano','Déjalo'],['Espera a que deje de insistir.','sentado mano'],['Cuando se aparte, dale otro premio con la otra mano.','sentado mano premio','¡Sí!']]},
 {d:'En casa, con comida en el piso',e:'casa',p:[['Pon comida en el piso, tapada con tu mano.','sentado agachado comida'],['Quita la mano y dilo.','sentado mano comida','Déjalo'],['Si no la toca, dale otro premio.','sentado mano premio comida','¡Sí!']]},
 {d:'En la calle, caminando',e:'calle correa',p:[['Pon comida en el camino.','pie lado comida'],['Pasa al lado y dilo.','pie lado comida','Déjalo'],['Si sigue derecho, premio.','pie lado premio','¡Sí!']]}]},
{id:'echado',n:'Echarse',g:'Base',req:{sit:1},meta:'Que se acueste cuando digas «abajo».',ojo:'No lo empujes hacia abajo.',no:'Baja el premio más despacio, pegado a su nariz.',niv:[
 {d:'En casa, guiándolo con un premio',e:'casa',p:[['Pídele que se siente.','sentado mano','Sit'],['Baja un premio desde su nariz hasta el piso.','sentado agachado premio'],['Cuando se acueste, dale el premio.','echado agachado premio','¡Sí!']]},
 {d:'En casa, solo con la palabra',e:'casa',p:[['Pídele que se siente.','sentado mano','Sit'],['Dilo y baja la mano vacía.','sentado mano','Abajo'],['Cuando se acueste, premio.','echado agachado premio','¡Sí!']]},
 {d:'En una calle tranquila',e:'calle correa',p:[['Pídele que se siente.','sentado mano','Sit'],['Dilo una sola vez.','sentado mano','Abajo'],['Cuando se acueste, premio.','echado agachado premio','¡Sí!']]}]},
{id:'quieto',n:'Quedarse quieto',g:'Control',req:{sit:1},meta:'Que no se mueva hasta que vuelvas.',ojo:'Ve tú a darle el premio. No lo llames.',no:'Fue mucho tiempo. Hazlo más corto.',niv:[
 {d:'En casa, de 3 a 10 segundos',e:'casa',p:[['Pídele que se siente.','sentado mano','Sit'],['Muéstrale la palma y cuenta hasta 3.','sentado mano','Quieto'],['Si no se movió, premio.','sentado mano premio','¡Sí!']]},
 {d:'En casa, alejándote',e:'casa',p:[['Sentado, dile que se quede.','sentado mano','Quieto'],['Da un paso atrás. Luego 3 y luego 5.','sentado lejos'],['Vuelve y dale el premio.','sentado mano premio','¡Sí!']]},
 {d:'En casa, 30 segundos con ruido',e:'casa',p:[['Sentado, dile que se quede.','sentado mano','Quieto'],['Camina y aplaude durante 30 segundos.','sentado lejos'],['Vuelve y dale el premio.','sentado mano premio','¡Sí!']]},
 {d:'En la calle, 15 segundos',e:'calle correa',p:[['Sentado, dile que se quede.','sentado mano','Quieto'],['Aléjate 5 pasos y cuenta 15.','sentado lejos'],['Vuelve y dale el premio.','sentado mano premio','¡Sí!']]}]},
{id:'puerta',n:'Esperar en la puerta',g:'Control',req:{quieto:1},meta:'Que no salga hasta que digas «libre».',ojo:'En la puerta de la calle, siempre con correa.',no:'Cierra la puerta y pídele otra vez que se siente.',niv:[
 {d:'En la puerta de un cuarto',e:'casa puerta',p:[['Pídele que se siente frente a la puerta.','sentado mano','Sit'],['Abre. Si se para, cierras.','sentado mano'],['Si espera, déjalo pasar.','pie mano','¡Libre!']]},
 {d:'En la puerta de la calle',e:'casa puerta correa',p:[['Pídele que se siente frente a la puerta.','sentado mano','Sit'],['Abre y cuenta hasta 10.','sentado mano'],['Si espera, salen juntos.','pie mano','¡Libre!']]}]},
{id:'cama',n:'Ir a su cama',g:'Control',req:{echado:1},meta:'Que vaya a su cama cuando digas «cama».',ojo:'La cama nunca es castigo.',no:'Acércate más a la cama y prueba otra vez.',niv:[
 {d:'A un paso de la cama',e:'casa',p:[['Tira un premio encima de la cama.','pie mano cama premio'],['Cuando suba, dilo.','pie mano cama','Cama'],['Dale otro premio ahí mismo.','echado agachado cama premio','¡Sí!']]},
 {d:'A 4 metros de la cama',e:'casa',p:[['Aléjate de la cama con él.','pie mano'],['Señálala y dilo.','corre lejos cama','Cama'],['Cuando se eche, ve y dale el premio.','echado agachado cama premio','¡Sí!']]},
 {d:'Con visita, 3 minutos',e:'casa',u:1,p:[['Mándalo a la cama.','pie mano cama','Cama'],['Dale un premio cada 20 segundos.','echado agachado cama premio'],['A los 3 minutos, déjalo ir.','echado mano cama','¡Libre!']]}]},
{id:'junto',n:'Caminar pegado a ti',g:'Control',req:{correa:2},meta:'Que vaya junto a tu pierna cuando digas «junto».',no:'Haz menos pasos y premia más seguido.',niv:[
 {d:'En casa, 10 pasos',e:'casa correa',p:[['Pon un premio en tu pierna izquierda.','pie lado premio'],['Dilo y camina 10 pasos.','pie lado','Junto'],['Si no se separó, premio.','pie lado premio','¡Sí!']]},
 {d:'En la calle, 30 pasos con giros',e:'calle correa',p:[['Dilo y camina 30 pasos.','pie lado','Junto'],['Gira a un lado y al otro.','pie lado vuelta'],['Para. Si se sienta, premio.','sentado mano premio','¡Sí!']]},
 {d:'En la calle, pasando cerca de gente',e:'calle correa visita',p:[['Dilo 5 pasos antes de la persona.','pie lado','Junto'],['Pasa derecho, sin parar.','pie lado'],['Premio, y déjalo oler.','pie lado premio','¡Libre!']]}]},
{id:'revisar',n:'Dejarse revisar',g:'Crianza',meta:'Que se deje tocar patas, orejas y dientes.',ojo:'Si gruñe, para. No lo regañes y consulta a un veterinario.',no:'Toca más corto y más suave. Premia más.',niv:[
 {d:'En casa, patas y orejas',e:'casa',p:[['Siéntate con él, sin afán.','sentado agachado'],['Tócale una pata o una oreja un segundo.','sentado agachado'],['Si se queda tranquilo, premio.','sentado agachado premio','¡Sí!']]},
 {d:'En casa, dientes y cepillo',e:'casa',p:[['Levántale el labio un segundo. Premio.','sentado agachado premio'],['Pásale el cepillo 3 veces.','sentado agachado'],['Si se queda tranquilo, premio.','sentado agachado premio','¡Sí!']]},
 {d:'En casa, lo revisa otra persona',e:'casa visita',p:[['Pídele que se siente.','sentado mano','Sit'],['Alguien conocido le toca las patas.','sentado mano'],['Tú le das premios mientras tanto.','sentado mano premio','¡Sí!']]}]},
{id:'solo',n:'Quedarse solo tranquilo',g:'Crianza',meta:'Que descanse mientras no estás.',ojo:'Sal y entra sin despedidas ni fiesta.',no:'Fue mucho tiempo. Mañana, menos.',niv:[
 {d:'De 1 a 5 minutos',e:'casa',u:1,p:[['Déjale un juguete con comida en su cama.','echado mano cama juguete'],['Sal sin despedirte.','echado no cama'],['Vuelve en 1 a 5 minutos, antes de que llore.','echado lejos cama']]},
 {d:'De 15 a 30 minutos',e:'casa',u:1,p:[['Primero sácalo a pasear.','pie lado correa'],['Déjalo en su cama y sal.','echado no cama'],['Vuelve en 15 a 30 minutos.','echado lejos cama']]},
 {d:'De 1 a 2 horas',e:'casa',u:1,p:[['Primero sácalo a pasear.','pie lado correa'],['Deja un celular grabando y sal.','echado no cama'],['Vuelve y mira en el video si descansó.','echado lejos cama']]}]},
{id:'pata',n:'Dar la pata',g:'Trucos',meta:'Que te dé la pata que le pides.',no:'No le agarres la pata. Espera a que él la ofrezca.',niv:[
 {d:'En casa, una pata',e:'casa',p:[['Pídele que se siente.','sentado mano','Sit'],['Abre la mano y pídela una vez.','sentado mano','La pata'],['Cuando la dé, premio.','pata mano premio','¡Sí!']]},
 {d:'En casa, la otra pata',e:'casa',p:[['Pídele que se siente.','sentado mano','Sit'],['Pon la mano del otro lado y pídela.','sentado agachado','La otra'],['Cuando la dé, premio.','pata agachado premio','¡Sí!']]}]},
{id:'toca',n:'Tocar tu mano',g:'Trucos',meta:'Que toque tu mano con la nariz.',no:'Acerca más la mano, pero déjala quieta.',niv:[
 {d:'En casa, muy cerca',e:'casa',p:[['Pon la mano cerca de su nariz.','pie mano'],['Espera quieto a que la toque.','pie mano'],['Cuando la toque, premio.','pie mano premio','¡Sí!']]},
 {d:'En casa, a 3 metros',e:'casa',p:[['Aléjate 3 metros.','pie lejos'],['Muestra la mano y dilo.','corre mano','Toca'],['Cuando la toque, premio.','pie mano premio','¡Sí!']]},
 {d:'En la calle, con gente',e:'calle correa visita',p:[['Espera a que mire a alguien.','pie mano vuelta'],['Muestra la mano y dilo.','pie mano','Toca'],['Cuando la toque, premio.','pie mano premio','¡Sí!']]}]},
{id:'trae',n:'Traer la pelota',g:'Trucos',req:{suelta:2,ven:2},meta:'Que vaya por la pelota y te la traiga.',ojo:'Lanza bajito y cerca, para cuidar sus huesos.',no:'No lo persigas. Corre hacia atrás y llámalo.',niv:[
 {d:'En casa, a 2 metros',e:'casa',p:[['Lanza la pelota cerca.','corre lejos juguete'],['Cuando la coja, llámalo.','corre agachado juguete','¡Ven!'],['Pídele que la suelte y dale premio.','pie mano premio juguete','Suelta']]},
 {d:'En el parque, a 5 metros',e:'parque correa',p:[['Lanza la pelota a 5 metros.','corre lejos juguete'],['Cuando la coja, llámalo.','corre agachado juguete','¡Ven!'],['Pídele que la suelte y dale premio.','pie mano premio juguete','Suelta']]},
 {d:'En el parque, hasta tu mano',e:'parque correa',p:[['Lanza la pelota.','corre lejos juguete'],['Abre la mano y espera.','pie mano juguete'],['Premio solo si la pone en tu mano.','sentado mano premio','¡Sí!']]}]},
{id:'gira',n:'Dar una vuelta',g:'Trucos',req:{echado:1},meta:'Que gire cuando digas «gira».',no:'Haz el círculo más despacio y más cerca de su nariz.',niv:[
 {d:'En casa, guiándolo con un premio',e:'casa',p:[['Pon un premio en su nariz.','pie mano premio'],['Haz un círculo para que lo siga.','pie mano vuelta premio'],['Cuando dé la vuelta, dale el premio.','pie mano premio','¡Sí!']]},
 {d:'En casa, solo con la palabra',e:'casa',p:[['Dilo y haz un círculo con el dedo.','pie mano','Gira'],['Espera a que dé la vuelta.','pie mano vuelta'],['Premio.','pie mano premio','¡Sí!']]}]},
{id:'busca',n:'Buscar con la nariz',g:'Trabajo',req:{quieto:2},meta:'Que encuentre algo escondido.',no:'Escóndelo más cerca, donde casi lo vea.',niv:[
 {d:'En casa, premio a la vista',e:'casa',p:[['Dile que se quede quieto.','sentado mano','Quieto'],['Pon un premio a 3 metros.','sentado lejos comida'],['Mándalo a buscar.','corre lejos comida','¡Busca!']]},
 {d:'En casa, premio escondido',e:'casa',p:[['Dile que se quede quieto.','sentado mano','Quieto'],['Esconde el premio detrás de una silla.','sentado no'],['Mándalo a buscar.','corre lejos','¡Busca!']]},
 {d:'En casa, encontrar a tu hija',e:'casa',p:[['Mi hija se esconde con un premio.','sentado mano','Quieto'],['Mándalo a buscarla. Quédate con ellos.','corre lejos','¡Busca!'],['Cuando la encuentre, ella le da el premio.','pie agachado premio','¡Sí!']]}]},
{id:'distancia',n:'Obedecer de lejos',g:'Trabajo',req:{quieto:3,echado:2,ven:3},meta:'Que te haga caso aunque estés lejos.',ojo:'Afuera, siempre con correa larga.',no:'Acércate unos pasos y prueba otra vez.',niv:[
 {d:'En casa, a 3 metros',e:'casa',p:[['Aléjate 3 metros y pídelo.','sentado lejos','Sit'],['Ahora pídele que se acueste.','echado lejos','Abajo'],['Llámalo y dale el premio.','corre agachado premio','¡Ven!']]},
 {d:'En el parque, a 10 metros',e:'parque correa',p:[['Aléjate 10 metros y pídelo.','sentado lejos','Sit'],['Ahora pídele que se acueste.','echado lejos','Abajo'],['Llámalo y dale el premio.','corre agachado premio','¡Ven!']]}]}
];
const CRIANZA=[['comida','Comió y tiene agua limpia'],['paseo','Salió a pasear'],['juego','Jugó 10 minutos'],['calma','Descansó sin que lo molesten'],['cepillo','Cepillado o dientes']];
// Dibujo de un paso: ex = extras, dice = globo con lo que se dice
const dibPaso=(v,i)=>{const [t,q,dice]=v.p[i],[p,h,...x]=q.split(' '),[lugar,...y]=v.e.split(' ');return escena([p,h,lugar,[...x,...y].join(' '),dice]);};

// Dibujos
function perro(p){
 const c='#262a33',o='#15181f',cl='#eef0f3',pt=(a,b,q=8,k=c)=>`<path d="M${a} L${b}" stroke="${k}" stroke-width="${q}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
 const pata=(a,b)=>{const q=(a+' '+b).split(' ').map(Number),n=q.length;return pt(a,b)+`<path d="M${(q[n-4]+q[n-2])/2} ${(q[n-3]+q[n-1])/2} L${q[n-2]} ${q[n-1]}" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;},cola=(a,b)=>{const q=b.split(' ').map(Number),n=q.length;return pt(a,b,12,o)+`<circle cx="${q[n-2]}" cy="${q[n-1]}" r="6.5" fill="#fff"/>`;};
 const cab=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-2-12L0-28Q8-30 14-22L10-12Z" fill="#0d0f14"/><path d="M-15 6Q-17-17 2-18 15-18 19-8L33-3Q38 1 33 6L15 10Q0 16-15 6Z" fill="${c}"/><path d="M9-17Q16-15 19-8L33-3Q38 1 33 6L15 10Q11 4 16-2 11-8 9-17Z" fill="#fff"/><path d="M-13-10L-12-28Q-4-32 1-24L-3-19 4-15Z" fill="${o}"/><circle cx="7" cy="-6" r="3.4" fill="#b8742c"/><circle cx="7.6" cy="-6" r="1.8" fill="#000"/><circle cx="35" cy="-1" r="2.8" fill="#000"/></g>`;
 const lomo='M18 54Q17 40 40 39L76 34Q92 38 91 54 88 68 70 66L36 65Q19 68 18 54Z',silla='M18 52Q18 40 40 39L74 34Q84 38 80 50 56 58 40 56 24 58 18 52Z';
 if(p==='sentado'||p==='pata')return cola('24 86','2 92')+pt('62 60','62 92',8,cl)+`<path d="M22 92Q10 74 26 58 42 40 62 28L82 40Q86 58 74 70L58 92Z" fill="${c}"/><path d="M20 76Q26 58 42 46L62 28 68 32Q62 56 40 72Z" fill="${o}"/><ellipse cx="36" cy="82" rx="19" ry="12" fill="${cl}"/>`+pt('40 92','54 92',7,cl)+(p==='pata'?pata('74 58','92 60 104 50'):pata('74 58','74 92'))+`<path d="M58 30Q72 44 90 36L86 56Q80 68 74 60 64 48 58 30Z" fill="#fff"/>`+cab(80,24);
 if(p==='echado')return cola('16 84','-6 90')+`<path d="M10 92Q8 68 38 66L74 56Q92 60 90 84L84 92Z" fill="${c}"/><path d="M12 78Q18 66 40 65L70 58Q80 64 72 74 40 82 12 78Z" fill="${o}"/><ellipse cx="32" cy="85" rx="18" ry="9" fill="${cl}"/>`+pt('78 88','106 91',8,cl)+`<path d="M66 66L80 40 96 52 88 76Z" fill="${c}"/><path d="M72 52Q84 62 98 52L92 76 80 80Z" fill="#fff"/>`+cab(92,42);
 const pat=p==='corre'?pt('30 58','12 76 2 84',8,cl)+pata('38 60','26 78 14 90')+pt('76 60','96 74 106 70',8,cl)+pata('82 58','102 64 114 58'):pt('34 60','36 76 34 93',8,cl)+pt('80 60','80 93',8,cl)+pata('26 58','20 76 24 93')+pata('72 60','70 93');
 return cola(p==='corre'?'20 46 0 38':'20 48 4 66',p==='corre'?'-12 40':'0 80')+pat+`<path d="${lomo}" fill="${c}"/><path d="${silla}" fill="${o}"/><path d="M68 40L84 16 102 28 90 58Z" fill="${c}"/><path d="M66 38L82 14 90 20 78 46Z" fill="${o}"/><path d="M80 26Q92 40 106 28L98 50Q94 66 82 66 88 48 80 26Z" fill="#fff"/>`+cab(98,20);
}
function persona(p,ropa){
 const l=(d,k,w=10)=>`<path d="${d}" stroke="${k}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,pi='#d9a27c',j='#2f3b52';
 if(p==='agachado')return l('M22 66L-2 72 4 96',j,13)+l('M24 66L10 80 22 96',j,13)+`<path d="M12 32Q22 24 34 34L36 70 14 72Z" fill="${ropa}"/>`+l('M18 40L-8 50 -24 44',ropa)+l('M-24 44L-29 41',pi,9)+l('M24 42L0 60 -14 60',ropa)+l('M-14 60L-19 59',pi,9)+`<circle cx="16" cy="16" r="13" fill="${pi}"/><path d="M4 12Q8-2 22 3 32 8 28 22 20 8 4 12Z" fill="#2a1c14"/>`;
 return l('M14 52L12 96',j,13)+l('M24 52L28 96',j,13)+`<path d="M6 4Q18-4 32 4L32 56 8 56Z" fill="${ropa}"/>`+(p==='mano'?l('M12 12L-4 28 -20 26',ropa)+l('M-20 26L-27 23',pi,9):l('M10 12L4 32 4 46',ropa)+l('M4 46L4 50',pi,9))+l('M29 12L34 32 32 46',ropa)+`<circle cx="18" cy="-18" r="13" fill="${pi}"/><path d="M6-22Q10-36 24-31 34-26 30-12 22-26 6-22Z" fill="#2a1c14"/>`;
}
function escena([p,h,lugar,ex='',dice]){const salta=p==='salta';if(salta)p='pie';
 const L={casa:['#f3e3cf','#c9a27c'],calle:['#cfe4f2','#a9b0b6'],parque:['#cfe9f5','#8bbf6a']}[lugar],x=e=>ex.includes(e);let s=`<rect width="320" height="170" fill="${L[0]}"/><rect y="132" width="320" height="38" fill="${L[1]}"/>`;
 if(lugar==='casa')s+='<rect x="24" y="22" width="52" height="48" fill="#fff"/><path d="M28 26h20v18H28zM52 26h20v18H52zM28 48h20v18H28zM52 48h20v18H52z" fill="#a9d3ea"/><rect y="126" width="320" height="6" fill="#fff" opacity=".7"/>';
 if(lugar==='calle')s+='<path d="M0 60h70v72H0zM76 40h60v92H76zM250 50h70v82h-70z" fill="#e9dccb"/><path d="M12 74h16v18H12zM42 74h16v18H42zM90 56h14v18H90zM112 56h14v18h-14zM268 66h16v18h-16zM296 66h16v18h-16z" fill="#7d93a5"/><path d="M0 150h40M70 150h40M140 150h40M210 150h40M280 150h40" stroke="#fff" stroke-width="4"/>';
 if(lugar==='parque')s+='<path d="M50 132V84" stroke="#7a5230" stroke-width="10"/><circle cx="50" cy="62" r="34" fill="#4f9552"/><circle cx="34" cy="74" r="20" fill="#5fa85f"/><path d="M200 132q50-34 120-10v10z" fill="#a5d081"/>';
 if(x('puerta'))s+='<rect x="262" y="22" width="50" height="110" fill="#8b5a34"/><rect x="250" y="22" width="12" height="110" fill="#bfe0f2"/><circle cx="270" cy="82" r="3" fill="#f2d28b"/>';
 if(x('cama'))s+='<ellipse cx="112" cy="146" rx="78" ry="12" fill="#3e6d9c"/><ellipse cx="112" cy="142" rx="66" ry="8" fill="#6b9bc9"/>';
 const lado=h==='lado',px=lado?178:h==='lejos'?262:210,dx=lado?52:h==='lejos'?40:58,dy=x('cama')?46:50;
 if(x('visita'))s+=`<g transform="translate(${h==='lejos'||lado?(lado?272:186):276} 58) scale(.86)">${persona('pie','#d6246e')}</g>`;
 s+=`<ellipse cx="${dx+50}" cy="146" rx="52" ry="5" opacity=".16"/>`;
 if(h!=='no')s+=`<ellipse cx="${px+18}" cy="150" rx="26" ry="5" opacity=".16"/><g transform="translate(${x('espalda')?px+36:px} 50)${x('espalda')?' scale(-1 1)':''}">${persona(h==='lado'||x('espalda')||h==='lejos'?'pie':h,'#1f6feb')}</g>`;
 const gira=x('vuelta');s+=`<g transform="translate(${gira?dx+120:dx} ${dy})${gira?' scale(-1 1)':salta?' rotate(-38 24 92)':''}">${perro(p)}</g>`;
 const cue=p==='echado'?[dx+82,dy+62]:p==='sentado'||p==='pata'?[dx+72,dy+40]:[dx+88,dy+38],man=h==='agachado'?[px-16,108]:h==='mano'?[px+32,96]:[px+4,100];
 if(gira)cue[0]=2*dx+120-cue[0];
 if(x('correa')&&h!=='no')s+=`<path d="M${cue} Q${(cue[0]+man[0])/2} ${Math.max(cue[1],man[1])+34} ${man}" fill="none" stroke="#e0402a" stroke-width="3"/>`;
 if(x('juguete'))s+=`<circle cx="${p==='corre'||p==='pie'?dx+136:dx+128}" cy="${dy+(p==='sentado'?90:28)}" r="8" fill="#ffcf33"/>`;
 if(x('comida'))s+=`<path d="M${dx+132} 142q12-14 24 0z" fill="#8a4b22"/>`;
 if(x('premio')){const [a,b]=h==='agachado'?[px-31,90]:h==='mano'?[px-29,71]:[px+3,102];s+=`<circle cx="${a}" cy="${b}" r="10" fill="#ffd84a"/><circle cx="${a}" cy="${b}" r="5.5" fill="#7a3f17"/>`;}
 if(dice){const w=dice.length*8.6+22,X=Math.max(4,px-2-w);s+=`<path d="M${X+w-22} 26L${px+4} ${h==='agachado'?52:36} ${X+w-8} 24Z" fill="#fff"/><rect x="${X}" y="3" width="${w}" height="27" rx="13" fill="#fff"/><text x="${X+w/2}" y="22" text-anchor="middle" font-size="16" font-weight="800" fill="#131a2b">${dice}</text>`;}
 return `<svg viewBox="0 0 320 170" role="img" aria-label="Dibujo del ejercicio">${s}</svg>`;
}
