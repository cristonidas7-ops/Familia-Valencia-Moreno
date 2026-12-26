// Camino de Rocco. Nivel: [dónde, qué hacer, dibujo]. Se sube con 8 de 10 en dos sesiones seguidas.
// Dibujo: pose del perro, pose de la persona, lugar, extras.
const ROCCO=[
{id:'nombre',n:'Responder a su nombre',g:'Primero',pq:'Sin esto no hay llamado. Su nombre significa «mírame, viene algo bueno».',
 ojo:'No repitas el nombre. Si no mira, acércate o haz un ruido con la boca. No uses su nombre para regañarlo.',niv:[
 ['Casa, sin distracciones','Espera a que mire a otro lado. Di «Rocco» una sola vez. Apenas te mire, di «¡sí!» y dale un premio pequeño.',['pie','mano','casa']],
 ['Casa, con gente y ruido','Lo mismo con el televisor prendido o alguien caminando cerca.',['pie','mano','casa','visita']],
 ['Calle tranquila, con correa','A dos pasos de ti, dilo una vez. Premia apenas voltee la cabeza, aunque haya olores.',['pie','mano','calle','correa']],
 ['Parque o calle con movimiento','Empieza lejos de la gente. Si no responde, aléjate más y repite.',['pie','mano','parque','correa visita']]]},
{id:'ven',n:'Venir cuando lo llamas',g:'Primero',req:{nombre:1},pq:'Es el comando que lo protege de un carro. Se gana con premios muy buenos.',
 ojo:'Nunca lo llames para regañarlo, bañarlo o acabar el juego: ve tú por él. No lo sueltes en la calle mientras aprende. No lo persigas; corre en la otra dirección para que te siga.',niv:[
 ['Casa, a 2 metros','Agáchate, abre los brazos y di «Rocco, ¡ven!» una vez. Al llegar, tócale el collar y dale 3 premios seguidos, uno por uno.',['corre','agachado','casa']],
 ['Casa, desde otro cuarto','Llámalo sin que te vea. Si dos personas ayudan, llámenlo por turnos.',['corre','agachado','casa']],
 ['Lugar cerrado o calle quieta, correa larga de 5 metros','Deja que huela algo, llama una vez y retrocede unos pasos. Si no viene, encoge la correa con suavidad y premia igual al llegar.',['corre','agachado','calle','correa']],
 ['Parque, correa larga de 10 metros','Llámalo cuando esté distraído con un olor. Premia y suéltalo otra vez a oler: así aprende que venir no acaba la diversión.',['corre','agachado','parque','correa']],
 ['Parque con gente y perros lejos, correa larga','Empieza a 20 metros de la gente. Acércate solo si acierta 8 de 10.',['corre','agachado','parque','correa visita']]]},
{id:'saludo',n:'Saludar sin lanzarse',g:'Primero',pq:'Le encanta la gente. Va a aprender que quedarse abajo es lo que le consigue el saludo.',
 ojo:'Si salta, la persona se voltea y nadie lo toca ni le habla. No le des rodillazos ni jalones. Pide a la gente que solo lo salude con las cuatro patas en el piso.',niv:[
 ['Casa, con la familia','Entra alguien. Si Rocco tiene las 4 patas en el piso, lo saluda con calma. Si salta, se voltea y espera. Repite entrando 10 veces.',['pie','lejos','casa','visita']],
 ['Casa, con sit','Pide sit antes de cada saludo. Premia abajo, a la altura del pecho, para que no suba.',['sentado','mano','casa','visita']],
 ['Calle, viendo pasar gente','Párate a 5 metros o más de donde pasa gente. Cada vez que vea a alguien y siga tranquilo, premio. Si jala o llora, estás muy cerca: aléjate.',['sentado','mano','calle','correa visita']],
 ['Calle, alguien se acerca','Correa corta y floja. La persona se acerca solo mientras Rocco esté sentado. Si se para a lanzarse, la persona retrocede.',['sentado','mano','calle','correa visita']],
 ['Calle, gente que pasa al lado','Camina derecho mientras pasa la gente. Premio cada dos pasos si te mira a ti.',['pie','lado','calle','correa visita']]]},
{id:'correa',n:'Caminar sin halar',g:'Primero',req:{nombre:1},pq:'Un pastor alemán adulto tiene mucha fuerza. Es más fácil enseñarle ahora.',
 ojo:'Usa arnés de pecho. Nada de collar de púas ni jalones. Si la correa se tensa, no avanzas: esa es toda la regla.',niv:[
 ['Casa o pasillo','Camina con él a tu lado y dale un premio junto a tu pierna cada 3 pasos.',['pie','lado','casa','correa']],
 ['Calle quieta','Cuando la correa se tense, te quedas como un árbol. Al aflojarse, sigues. 5 minutos.',['pie','lado','calle','correa']],
 ['Una cuadra completa','Cambia de dirección sin avisar cada 10 pasos y premia cuando te siga.',['pie','lado','calle','correa']],
 ['Calle con gente','Una cuadra con la correa floja. Los 10 intentos son 10 tramos de 10 pasos.',['pie','lado','calle','correa visita']]]},
{id:'sit',n:'Sit, siempre',g:'Base',pq:'Ya lo sabe. Falta que lo haga siempre, a la primera y en cualquier lugar.',
 ojo:'Dilo una sola vez y espera 3 segundos. Si repites «sit, sit, sit», aprende que la primera no cuenta.',niv:[
 ['Casa','Di «sit» una vez. Premia solo si se sienta a la primera. Pídelo también antes de la comida.',['sentado','mano','casa']],
 ['Casa, desde lejos','Pídelo estando a 2 metros y luego a 4.',['sentado','lejos','casa']],
 ['En la calle','Pídelo en cada esquina antes de cruzar.',['sentado','mano','calle','correa']]]},
{id:'suelta',n:'Suelta, siempre',g:'Base',pq:'Ya la entiende. Hay que lograr que soltar siempre le convenga.',
 ojo:'No le abras la boca a la fuerza ni jales. Eso enseña a proteger lo que tiene. Si es algo peligroso, cambia por comida muy rica.',niv:[
 ['Con un juguete','Mientras lo muerde, di «suelta» y pon un premio en su nariz. Al soltar, premio y le devuelves el juguete.',['pie','mano','casa','juguete']],
 ['Con un juguete que le encanta','Di «suelta» sin mostrar el premio. Premia después de que suelte.',['pie','mano','casa','juguete']],
 ['En la calle','Lleva un juguete y practica con correa. Luego con palos u hojas.',['pie','mano','calle','correa juguete']]]},
{id:'dejalo',n:'Déjalo (no lo cojas)',g:'Base',req:{suelta:1},pq:'Suelta es para lo que ya tiene. Déjalo evita que coja basura o comida del piso.',
 ojo:'El premio nunca es la cosa prohibida. Dale otro mejor desde tu mano.',niv:[
 ['Con la mano cerrada','Muestra un premio en el puño. Cuando deje de insistir y se aparte, di «¡sí!» y dale uno de la otra mano.',['sentado','mano','casa']],
 ['En el piso','Pon comida en el piso, tapada con tu mano. Di «déjalo». Luego sin tapar.',['sentado','mano','casa','comida']],
 ['Caminando','Pon comida en el camino. Pasa con correa, di «déjalo» y premia si sigue derecho.',['pie','lado','calle','correa comida']]]},
{id:'echado',n:'Echarse',g:'Base',req:{sit:1},pq:'Un perro echado se calma. Es la base de quieto y de ir a su cama.',ojo:'No lo empujes hacia abajo.',niv:[
 ['Con premio de guía','Sentado, baja un premio de la nariz al piso y luego hacia ti. Al tocar el piso con los codos, premio.',['echado','agachado','casa','premio']],
 ['Con la palabra','Di «abajo» y haz la seña sin comida en la mano.',['echado','mano','casa']],
 ['Fuera de casa','Lo mismo en una calle tranquila, con correa.',['echado','mano','calle','correa']]]},
{id:'quieto',n:'Quieto',g:'Control',req:{sit:1},pq:'Le enseña a esperar aunque tenga ganas.',ojo:'Vuelve tú a donde está él para premiarlo. Si se levanta, pediste mucho: baja el tiempo.',niv:[
 ['3 a 10 segundos','Sentado, muestra la palma, di «quieto», cuenta 3 y premia. Sube poco a poco hasta 10.',['sentado','mano','casa']],
 ['Con distancia','Da 1 paso atrás y vuelve. Luego 3 y 5 pasos.',['sentado','lejos','casa']],
 ['30 segundos con distracciones','Camina alrededor, aplaude, deja caer algo.',['sentado','lejos','casa','visita']],
 ['En la calle','Con correa larga, 5 pasos y 15 segundos.',['sentado','lejos','calle','correa']]]},
{id:'puerta',n:'Esperar en la puerta',g:'Control',req:{quieto:1},pq:'Evita que salga corriendo a la calle.',ojo:'Siempre con correa puesta al practicar en la puerta de la calle.',niv:[
 ['Puerta de un cuarto','Sentado. Si se levanta al abrir, cierras. Sale solo cuando dices «libre».',['sentado','mano','casa','puerta']],
 ['Puerta de la calle','Lo mismo con correa, abierta del todo por 10 segundos.',['sentado','mano','casa','puerta correa']]]},
{id:'cama',n:'A tu cama',g:'Control',req:{echado:1},pq:'Sirve cuando llega visita o están comiendo.',ojo:'La cama nunca es castigo.',niv:[
 ['A un paso','Señala la cama y tira un premio encima. Cuando suba, di «cama» y premia allá.',['pie','mano','casa','cama']],
 ['Desde el otro lado del cuarto','Mándalo desde 4 metros y que se eche.',['echado','lejos','casa','cama']],
 ['Con visita o comida','Que se quede 3 minutos con premios cada 20 segundos.',['echado','lejos','casa','cama visita']]]},
{id:'junto',n:'Junto, pegado a la pierna',g:'Control',req:{correa:2},pq:'Para pasar cerca de niños, perros o carros.',ojo:'Es exigente: tramos cortos y luego lo dejas oler.',niv:[
 ['10 pasos','Premio en la pierna izquierda, di «junto» y avanza 10 pasos mirándolo.',['pie','lado','casa','correa']],
 ['30 pasos y girar','Con giros a los dos lados. Al parar, que se siente.',['pie','lado','calle','correa']],
 ['Pasar cerca de gente','Pide «junto» 5 pasos antes y suéltalo de la orden 5 pasos después.',['pie','lado','calle','correa visita']]]},
{id:'revisar',n:'Dejarse revisar',g:'Crianza',pq:'Facilita el veterinario, el cepillo y las uñas.',ojo:'Si se aparta o se pone tieso, para y ve más despacio. Si gruñe, no lo regañes: consulta a un profesional.',niv:[
 ['Patas y orejas','Toca una pata un segundo, premio. Una oreja, premio. Diez toques.',['sentado','agachado','casa']],
 ['Dientes y cepillo','Levanta el labio, premio. Tres pasadas de cepillo, premio.',['sentado','agachado','casa']],
 ['Otra persona lo revisa','Que lo haga alguien conocido mientras tú das premios.',['sentado','mano','casa','visita']]]},
{id:'solo',n:'Quedarse solo tranquilo',g:'Crianza',pq:'Los pastores se apegan mucho. Esto previene llanto y daños.',ojo:'Sal y entra sin despedidas ni fiesta. Si llora, el tiempo fue muy largo.',niv:[
 ['1 a 5 minutos','Déjale un juguete con comida, sal y vuelve antes de que se inquiete.',['echado','no','casa','cama']],
 ['15 a 30 minutos','Después de un paseo, cuando ya está cansado.',['echado','no','casa','cama']],
 ['1 a 2 horas','Grábalo con un celular para ver si de verdad descansa.',['echado','no','casa','cama']]]},
{id:'pata',n:'La pata y la otra pata',g:'Trucos',pq:'Ya da la pata. Ahora diferencia las dos.',ojo:'No le agarres la pata: espera a que la ofrezca.',niv:[
 ['La pata, a la primera','Pídela una vez con la mano abierta.',['pata','mano','casa']],
 ['La otra','Ofrece la mano del otro lado y di «la otra».',['pata','agachado','casa']]]},
{id:'toca',n:'Toca mi mano',g:'Trucos',pq:'Es un truco y además ayuda a que venga hacia ti en la calle.',ojo:'La mano queda quieta. Es él quien la toca.',niv:[
 ['A un palmo','Muestra la palma cerca de su nariz. Al tocarla, «¡sí!» y premio.',['pie','mano','casa']],
 ['A 3 metros','Que camine hasta la mano. Di «toca».',['corre','mano','casa']],
 ['En la calle','Úsalo para que deje de mirar a la gente.',['pie','mano','calle','correa visita']]]},
{id:'trae',n:'Traer la pelota',g:'Trucos',req:{suelta:2,ven:2},pq:'Lo cansa jugando contigo y refuerza venir y soltar.',ojo:'Lanza bajito y corto. A esta edad evita saltos y frenadas bruscas.',niv:[
 ['A 2 metros, en casa','Lanza, y cuando la coja corre hacia atrás llamándolo. Al llegar, «suelta» y premio.',['corre','agachado','casa','juguete']],
 ['A 5 metros','Ocho lances y se acaba el juego antes de que se aburra.',['corre','agachado','parque','correa juguete']],
 ['Que la ponga en tu mano','Premia solo si llega a la mano.',['sentado','mano','parque','correa juguete']]]},
{id:'gira',n:'Girar',g:'Trucos',req:{echado:1},pq:'Fácil y divertido. Bueno para que tu hija participe contigo al lado.',ojo:'Pocas vueltas para no marearlo.',niv:[
 ['Con premio de guía','Dibuja un círculo con el premio delante de su nariz.',['pie','mano','casa','premio']],
 ['Con la palabra','Solo con «gira» y un dedo.',['pie','mano','casa']]]},
{id:'busca',n:'Buscar con la nariz',g:'Trabajo',req:{quieto:2},pq:'Trabajo de verdad para un pastor: 10 minutos lo cansan mucho.',ojo:'Empieza muy fácil para que siempre gane.',niv:[
 ['Premio a la vista','Quieto, pon el premio a 3 metros y di «busca».',['pie','lejos','casa','comida']],
 ['Escondido en un cuarto','Detrás de una silla o bajo una toalla.',['pie','lejos','casa','comida']],
 ['Encontrar a Mi hija','Ella se esconde con un premio y tú le dices «busca». Siempre contigo presente.',['corre','agachado','casa']]]},
{id:'distancia',n:'Obedecer de lejos',g:'Trabajo',req:{quieto:3,echado:2,ven:3},pq:'Junta todo: sit, abajo y ven a distancia.',ojo:'Siempre en lugar cerrado o con correa larga.',niv:[
 ['A 3 metros','Pide sit, luego abajo y luego ven. Premia al final.',['echado','lejos','casa']],
 ['A 10 metros, afuera','Con correa larga.',['sentado','lejos','parque','correa']]]}
];
const CRIANZA=[['comida','Comió sus porciones y tenía agua limpia'],['paseo','Paseo para oler y hacer del cuerpo (2 o 3)'],['juego','Juego contigo, 10 minutos'],['calma','Rato de descanso sin que lo molesten'],['cepillo','Cepillado o dientes']];

// Dibujos
function perro(p){
 const c='#c98a4b',o='#2b211c',cl='#e3b27a',pt=(a,b,q=8,k=c)=>`<path d="M${a} L${b}" stroke="${k}" stroke-width="${q}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
 const cab=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-3-13L-1-35 10-15Z" fill="#1c1512"/><path d="M-15 6Q-17-17 2-18 15-18 19-8L33-3Q38 1 33 6L15 10Q0 16-15 6Z" fill="${c}"/><path d="M17-9L33-3Q38 1 33 6L16 8Q12 0 17-9Z" fill="${o}"/><path d="M-13-12L-10-37 5-17Z" fill="${o}"/><circle cx="8" cy="-7" r="2.4" fill="#120d0b"/><circle cx="35" cy="-1" r="2.8" fill="#000"/></g>`;
 const lomo='M18 54Q17 40 40 39L76 34Q92 38 91 54 88 68 70 66L36 65Q19 68 18 54Z',silla='M18 52Q18 40 40 39L74 34Q84 38 80 50 56 58 40 56 24 58 18 52Z';
 if(p==='sentado'||p==='pata')return pt('24 86','2 92',9,o)+pt('62 60','62 92',8,cl)+`<path d="M22 92Q10 74 26 58 42 40 62 28L82 40Q86 58 74 70L58 92Z" fill="${c}"/><path d="M20 76Q26 58 42 46L62 28 68 32Q62 56 40 72Z" fill="${o}"/><ellipse cx="36" cy="82" rx="19" ry="12" fill="${cl}"/>`+pt('40 92','54 92',7,cl)+(p==='pata'?pt('74 58','92 60 104 50',8):pt('74 58','74 92'))+cab(80,24);
 if(p==='echado')return pt('16 84','-6 90',9,o)+`<path d="M10 92Q8 68 38 66L74 56Q92 60 90 84L84 92Z" fill="${c}"/><path d="M12 78Q18 66 40 65L70 58Q80 64 72 74 40 82 12 78Z" fill="${o}"/><ellipse cx="32" cy="85" rx="18" ry="9" fill="${cl}"/>`+pt('78 88','106 91',8,cl)+`<path d="M66 66L80 40 96 52 88 76Z" fill="${c}"/>`+cab(92,42);
 const pat=p==='corre'?pt('30 58','12 76 2 84',8,cl)+pt('38 60','26 78 14 90')+pt('76 60','96 74 106 70',8,cl)+pt('82 58','102 64 114 58'):pt('34 60','36 76 34 93',8,cl)+pt('80 60','80 93',8,cl)+pt('26 58','20 76 24 93')+pt('72 60','70 93');
 return pt(p==='corre'?'20 46 0 38':'20 48 4 66','' ||(p==='corre'?'-12 40':'0 80'),9,o)+pat+`<path d="${lomo}" fill="${c}"/><path d="${silla}" fill="${o}"/><path d="M68 40L84 16 102 28 90 58Z" fill="${c}"/><path d="M66 38L82 14 90 20 78 46Z" fill="${o}"/>`+cab(98,20);
}
function persona(p,ropa){
 const l=(d,k,w=10)=>`<path d="${d}" stroke="${k}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,pi='#d9a27c',j='#2f3b52';
 if(p==='agachado')return l('M22 66L-2 72 4 96',j,13)+l('M24 66L10 80 22 96',j,13)+`<path d="M12 32Q22 24 34 34L36 70 14 72Z" fill="${ropa}"/>`+l('M18 40L-8 50 -24 44',ropa)+l('M-24 44L-29 41',pi,9)+l('M24 42L0 60 -14 60',ropa)+l('M-14 60L-19 59',pi,9)+`<circle cx="16" cy="16" r="13" fill="${pi}"/><path d="M4 12Q8-2 22 3 32 8 28 22 20 8 4 12Z" fill="#2a1c14"/>`;
 return l('M14 52L12 96',j,13)+l('M24 52L28 96',j,13)+`<path d="M6 4Q18-4 32 4L32 56 8 56Z" fill="${ropa}"/>`+(p==='mano'?l('M12 12L-4 28 -20 26',ropa)+l('M-20 26L-27 23',pi,9):l('M10 12L4 32 4 46',ropa)+l('M4 46L4 50',pi,9))+l('M29 12L34 32 32 46',ropa)+`<circle cx="18" cy="-18" r="13" fill="${pi}"/><path d="M6-22Q10-36 24-31 34-26 30-12 22-26 6-22Z" fill="#2a1c14"/>`;
}
function escena([p,h,lugar,ex='']){
 const L={casa:['#f3e3cf','#c9a27c'],calle:['#cfe4f2','#a9b0b6'],parque:['#cfe9f5','#8bbf6a']}[lugar],x=e=>ex.includes(e);let s=`<rect width="320" height="170" fill="${L[0]}"/><rect y="132" width="320" height="38" fill="${L[1]}"/>`;
 if(lugar==='casa')s+='<rect x="24" y="22" width="52" height="48" fill="#fff"/><path d="M28 26h20v18H28zM52 26h20v18H52zM28 48h20v18H28zM52 48h20v18H52z" fill="#a9d3ea"/><rect y="126" width="320" height="6" fill="#fff" opacity=".7"/>';
 if(lugar==='calle')s+='<path d="M0 60h70v72H0zM76 40h60v92H76zM250 50h70v82h-70z" fill="#e9dccb"/><path d="M12 74h16v18H12zM42 74h16v18H42zM90 56h14v18H90zM112 56h14v18h-14zM268 66h16v18h-16zM296 66h16v18h-16z" fill="#7d93a5"/><path d="M0 150h40M70 150h40M140 150h40M210 150h40M280 150h40" stroke="#fff" stroke-width="4"/>';
 if(lugar==='parque')s+='<path d="M50 132V84" stroke="#7a5230" stroke-width="10"/><circle cx="50" cy="62" r="34" fill="#4f9552"/><circle cx="34" cy="74" r="20" fill="#5fa85f"/><path d="M200 132q50-34 120-10v10z" fill="#a5d081"/>';
 if(x('puerta'))s+='<rect x="262" y="22" width="50" height="110" fill="#8b5a34"/><rect x="250" y="22" width="12" height="110" fill="#bfe0f2"/><circle cx="270" cy="82" r="3" fill="#f2d28b"/>';
 if(x('cama'))s+='<ellipse cx="112" cy="146" rx="78" ry="12" fill="#3e6d9c"/><ellipse cx="112" cy="142" rx="66" ry="8" fill="#6b9bc9"/>';
 const lado=h==='lado',px=lado?178:h==='lejos'?262:210,dx=lado?52:h==='lejos'?40:58,dy=x('cama')?46:50;
 if(x('visita'))s+=`<g transform="translate(${h==='lejos'||lado?(lado?272:186):276} 58) scale(.86)">${persona('pie','#d6246e')}</g>`;
 s+=`<ellipse cx="${dx+50}" cy="146" rx="52" ry="5" opacity=".16"/>`;
 if(h!=='no')s+=`<ellipse cx="${px+18}" cy="150" rx="26" ry="5" opacity=".16"/><g transform="translate(${px} 50)">${persona(h==='lado'||h==='lejos'?'pie':h,'#1f6feb')}</g>`;
 s+=`<g transform="translate(${dx} ${dy})">${perro(p)}</g>`;
 const cue=p==='echado'?[dx+82,dy+62]:p==='sentado'||p==='pata'?[dx+72,dy+40]:[dx+88,dy+38],man=h==='agachado'?[px-16,108]:h==='mano'?[px+32,96]:[px+4,100];
 if(x('correa')&&h!=='no')s+=`<path d="M${cue} Q${(cue[0]+man[0])/2} ${Math.max(cue[1],man[1])+34} ${man}" fill="none" stroke="#e0402a" stroke-width="3"/>`;
 if(x('juguete'))s+=`<circle cx="${p==='corre'||p==='pie'?dx+136:dx+128}" cy="${dy+(p==='sentado'?90:28)}" r="8" fill="#ffcf33"/>`;
 if(x('comida'))s+=`<path d="M${dx+132} 142q12-14 24 0z" fill="#8a4b22"/>`;
 return `<svg viewBox="0 0 320 170" role="img" aria-label="Dibujo del ejercicio">${s}</svg>`;
}
