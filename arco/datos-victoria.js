// Plan de lectura y números. Una "unidad" es una consonante con sus vocales.
const UNIDADES = [
 ['V','Vocales',['a','e','i','o','u'],'Cada vocal con su sonido, sin el nombre de nada más.','Abre la boca grande con la A, sonríe con la I, haz un beso con la U.'],
 ['m','M',['ma','me','mi','mo','mu'],'Alarga el sonido: «mmmm», con la boca cerrada. No digas «eme».','Sobarse la barriga, como cuando algo está rico.'],
 ['p','P',['pa','pe','pi','po','pu'],'Un soplido corto: «p». No digas «pe».','Soplar la palma de la mano.'],
 ['s','S',['sa','se','si','so','su'],'«Ssss», largo.','Mover el brazo como una culebra.'],
 ['l','L',['la','le','li','lo','lu'],'«Llll», con la lengua arriba.','Tocarse la punta de la lengua y cantar «la la la».'],
 ['t','T',['ta','te','ti','to','tu'],'Golpecito corto: «t».','Golpear la mesa con un dedo.'],
 ['n','N',['na','ne','ni','no','nu'],'«Nnnn», por la nariz.','Tocarse la nariz.'],
 ['d','D',['da','de','di','do','du'],'Suave, con la lengua en los dientes.','Mostrar un dedo.'],
 ['b','B',['ba','be','bi','bo','bu'],'Labios juntos y suelta: «b».','Hacer rebotar un balón imaginario.'],
 ['r','R',['ra','re','ri','ro','ru'],'Fuerte al empezar palabra, como una moto. En medio de la palabra es suave: «pera».','Acelerar una moto con las manos.'],
 ['f','F',['fa','fe','fi','fo','fu'],'«Ffff», como apagando una vela.','Soplar una vela.'],
 ['c','C con a, o, u',['ca','co','cu'],'Sonido fuerte en la garganta: «k».','Tocarse la garganta.'],
 ['inv','Sílabas al revés',['al','es','un','or','en'],'Primero la vocal y después la consonante: «a… l, al».','Señalar primero la izquierda y luego la derecha.'],
 ['j','J',['ja','je','ji','jo','ju'],'Como una risa: «ja, ja».','Reírse.'],
 ['g','G con a, o, u',['ga','go','gu'],'Suave, en la garganta, como en «gato».','Maullar como un gato.'],
 ['v','V',['va','ve','vi','vo','vu'],'Suena igual que la B.','Hacer la V con dos dedos.'],
 ['ch','CH',['cha','che','chi','cho','chu'],'Dos letras, un solo sonido, como un tren: «ch, ch».','Mover los brazos como un tren.'],
 ['ñ','Ñ',['ña','ñe','ñi','ño','ñu'],'Como en «niña». La rayita de arriba cambia el sonido de la N.','Dibujar la rayita en el aire.'],
 ['ll','LL',['lla','lle','lli','llo','llu'],'Dos eles juntas suenan «ya».','Hacer que llueve con los dedos.'],
 ['q','QUE, QUI',['que','qui'],'La U no suena: «ke, ki».','Dedo en la boca: la U se queda callada.'],
 ['z','Z y CE, CI',['za','zo','zu','ce','ci'],'En Colombia suena igual que la S.','Dibujar una Z en el aire.'],
 ['h','H',['ha','he','hi','ho','hu'],'La H no suena. Se lee solo la vocal.','Dedo en la boca: silencio.'],
 ['dip','Vocales juntas',['ia','ue','ie','ua','io'],'Dos vocales que se leen seguidas, en un solo golpe.','Un solo aplauso.'],
 ['y','Y',['ya','ye','yo','yu'],'Como en «yo».','Señalarse a sí misma.'],
 ['gu','GUE, GUI y GE, GI',['gue','gui','ge','gi'],'En «gue, gui» la U no suena. «Ge, gi» suenan como la J.','Rasguear una guitarra.'],
 ['trab','Dos consonantes juntas',['pla','bra','tre','flo','cru'],'Lee las dos consonantes pegadas: «p-l-a, pla».','Juntar las manos.']
].map(([id,n,sil,dice,gesto])=>({id,n,sil,dice,gesto}));

// Palabras partidas en sílabas
const PALABRAS = `ma-má pa-pá me-mo mi-mo a-mo ma-pa pu-ma mo-mo pi-pa pe-pa po-mo u-ña so-pa me-sa sa-po pe-so ma-sa mi-sa o-so pa-so ma-sa pi-so su-ma a-sa
la-na lu-na lo-ma pa-lo pe-lo sa-la ma-lo mu-la li-ma pi-la o-la li-so mo-le so-lo ma-le-ta pe-lo-ta to-ma ta-pa pa-ta pa-to ma-ta mo-to te-la ti-to pi-to lo-te to-ma-te ga-lle-ta
no-ta ne-na na-ta mo-no ma-no pi-no pe-na u-no te-ne ni-do de-do da-do du-na so-da la-do to-do mo-ne-da dá-ti-l sa-la-do me-di-da bo-ta be-bé bo-la lo-bo tu-bo bo-te bu-ta-ca a-bu-e-lo nu-be sa-be sá-ba-do
ra-na ro-sa ri-sa ra-ta ro-pa ra-mo ru-e-da pe-ra to-ro ca-ra lo-ro mo-ra o-ro a-ro mu-ro pe-rro to-rre ba-rro ca-rro bu-rro ca-ma-ro-te fo-ca fi-la fa-ro so-fá fo-to ca-fé fa-ma te-lé-fo-no de-ma-sia-do
ca-sa ca-ma co-pa co-co cu-na bo-ca va-ca sa-co ta-co pe-ca mo-co pi-co mu-ñe-ca ca-mi-sa co-mi-da co-ne-jo ca-be-za
sol pan mar sal ma-ma-ás pe-lo-tas gol lá-piz del-fín li-món ra-tón ma-nos pa-tos un al el es ár-bol tam-bor sar-tén pas-to pis-ta cam-po ban-co ven-ta-na
jo-ya o-jo ca-ja hi-jo a-jo ju-go pi-ja-ma a-ba-jo te-ja jo-ven ga-to go-ma go-ta a-mi-go a-mi-ga ga-fas la-go gu-sa-no ga-na-do
va-so u-va a-ve vi-no pa-vo vi-da no-ve-la vo-lar no-che le-che co-che mu-cho-a chi-vo cho-co-la-te te-cho cu-cha-ra ni-ña ni-ño ba-ño pi-ña mo-ño a-ño ma-ña-na a-ra-ña mon-ta-ña
lla-ve llu-via si-lla po-llo ga-lli-na ca-lle ca-ba-llo a-ma-ri-llo que-so ra-que-ta pe-que-ño pa-que-te quí-mi-ca má-qui-na mos-qui-to
za-pa-to ta-za co-ci-na ce-bo-lla ci-ne po-zo ce-na ha-da hi-lo ho-ja he-la-do hi-po hu-mo hue-vo pie nie-ve no-via pia-no a-gua sue-lo cie-lo Ma-nue-la
yo-yo ya-te yo-gur pa-ya-so gui-ta-rra ju-gue-te hor-mi-ga gi-ra-sol pla-to bra-zo tres flor cruz li-bro glo-bo pro-fe-sor tren fru-ta es-tre-lla ti-gre tra-je Vic-to-ria`
 .split(/\s+/).filter(p=>!['a-bu-e-lo','ru-e-da','dá-ti-l','ma-ma-ás','mu-cho-a','quí-mi-ca','te-ne'].includes(p)).filter((p,i,a)=>a.indexOf(p)===i).map(p=>p.split('-'));

// Frases. Las palabras de AYUDA (el, un, y...) se las lee el adulto mientras no las sepa.
const AYUDA=['el','un','en','es','y','con','los','las','la','una','al','del'];
const FRASES = `Ma-má me a-ma|A-mo a pa-pá|Me-mo me mi-ma|Pa-pá to-ma so-pa|E-se o-so se a-so-ma|La lu-na se a-so-ma|Pe-pe to-ma la pe-lo-ta|Mi pe-lo es li-so|El pa-to no to-ma so-pa|La mo-to es de pa-pá|El mo-no me da la ma-no|Me du-e-le el de-do|El be-bé to-ma so-pa|Mi bo-ta es de la-na|La ra-na sa-le del la-go|El pe-rro ti-ra la pe-lo-ta|Mi pe-rro co-rre a la ca-sa|La va-ca se co-me el pas-to|El sol sa-le de dí-a|El co-ne-jo ba-ja de la lo-ma|El ga-to to-ma ju-go de u-va|Me co-mo la u-va|La ni-ña to-ma le-che|Ma-ña-na co-mo pi-ña|La ga-lli-na a-ma a su po-llo|Qui-e-ro que-so y le-che|Mi za-pa-to es ro-jo|La ho-ja se ca-e|Yo jue-go con mi a-mi-ga|El cie-lo es a-zul|Vic-to-ria lee un li-bro|El tren va por la mon-ta-ña`
 .split('|').filter(f=>!/du-e-le|Qui-e-ro/.test(f)).map(f=>f.split(' ').map(p=>p.split('-')));

const limpia = s => s.toLowerCase().replace(/[áéíóúü]/g,c=>'aeiouu'['áéíóúü'.indexOf(c)]);
function unidadesDe(silaba){
  let s=limpia(silaba); const r=['V']; let m;
  if(/^[bcdfgpt][lr]/.test(s)&&s.length>2){r.push('trab');s=s.slice(2)}
  else if(m=/^(ch|ll|rr)/.exec(s)){r.push(m[0]==='rr'?'r':m[0]);s=s.slice(2)}
  else if(/^qu/.test(s)){r.push('q');s=s.slice(2)}
  else if(/^gu[ei]/.test(s)){r.push('gu');s=s.slice(2)}
  else if(/^g[ei]/.test(s)){r.push('gu');s=s.slice(1)}
  else if(/^c[ei]/.test(s)||s[0]==='z'){r.push('z');s=s.slice(1)}
  else if(/^[^aeiou]/.test(s)&&s!=='y'){r.push(s[0]);s=s.slice(1)}
  const v=/^[aeiou]*/.exec(s)[0]; if(v.length>1)r.push('dip'); if(s.slice(v.length))r.push('inv');
  return r;
}
const puedeLeer=(partes,sabe)=>partes.every(x=>unidadesDe(x).every(u=>sabe.has(u)));
const leeFrase=(f,sabe)=>f.every(p=>AYUDA.includes(p.join('').toLowerCase())||puedeLeer(p,sabe));

// Números. a(r) genera un ejercicio; ex son las dos preguntas del examen.
const ent=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const sum=(a,b)=>({q:a+' + '+b,r:a+b}), res=(a,b)=>({q:a+' − '+b,r:a-b});
const NUMEROS=[
 {id:'n10',t:'num',n:'Números del 1 al 10',ex:[3,8],a:r=>ent(r,1,10),como:['Pon 10 granos o fichas en fila. Cuéntenlos tocando uno por uno. Luego dile: «dame 4», «dame 7».','Escribe los números del 1 al 10 en papelitos. Revuélvelos y que los ponga en orden.']},
 {id:'s5',t:'sum',n:'Sumas hasta 5',ex:['2+1','3+2'],a:r=>{const a=ent(r,1,4);return sum(a,ent(r,1,5-a))},como:['Con fichas: «tengo 2, me llegan 1 más, ¿cuántas tengo?». Que junte los dos grupos y cuente todo.','Con los dedos: muestra 3 en una mano y 2 en la otra. Que cuente. Después que lo haga sola.']},
 {id:'r5',t:'res',n:'Restas hasta 5',ex:['3−1','5−2'],a:r=>{const a=ent(r,2,5);return res(a,ent(r,1,a-1))},como:['Pon 5 fichas. «Me como 2, ¿cuántas quedan?». Que las quite con la mano y cuente las que quedan.','Que dibuje bolitas y tache las que se van. Las que quedan sin tachar son la respuesta.']},
 {id:'n20',t:'num',n:'Números del 11 al 20',ex:[12,17],a:r=>ent(r,11,20),como:['Arma un grupo de 10 fichas y pon sueltas al lado. «Diez y tres, trece». Repite del 11 al 20.','Papelitos del 11 al 20 en el piso. Tú dices un número y salta encima.']},
 {id:'s10',t:'sum',n:'Sumas hasta 10',ex:['4+3','6+2'],a:r=>{const a=ent(r,2,8);return sum(a,ent(r,1,10-a))},como:['Enséñale a seguir contando: para 6 + 3 guarda el 6 en la cabeza y sigue «7, 8, 9» con los dedos.','Busca las parejas que dan 10 con diez fichas: 9 y 1, 8 y 2, 7 y 3, 6 y 4, 5 y 5.']},
 {id:'r10',t:'res',n:'Restas hasta 10',ex:['8−3','9−5'],a:r=>{const a=ent(r,5,10);return res(a,ent(r,1,a-1))},como:['Contar hacia atrás: para 8 − 3 empieza en 8 y baja tres pasos: «7, 6, 5».','Dibuja una fila de números del 0 al 10. Pone el dedo en 9 y salta hacia atrás.']},
 {id:'n50',t:'num',n:'Números hasta 50',ex:[26,41],a:r=>ent(r,21,50),como:['Montoncitos de 10 granos. Tres montones y 4 sueltos: «treinta y cuatro».','Dile un número y que diga cuál va antes y cuál va después.']},
 {id:'s20',t:'sum',n:'Sumas hasta 20',ex:['8+5','9+7'],a:r=>{const a=ent(r,5,9);return sum(a,ent(r,11-a,9))},como:['Completar 10: para 8 + 5, pasa 2 fichas al 8 para que sea 10 y suma las 3 que quedan: 13.','Guarda el número grande en la cabeza y cuenta el pequeño con los dedos.']},
 {id:'r20',t:'res',n:'Restas hasta 20',ex:['13−5','16−9'],a:r=>{const a=ent(r,11,18);return res(a,ent(r,a-9,9))},como:['Bajar primero a 10: para 13 − 5 quita 3 y queda 10; quita las 2 que faltan y queda 8.','Contar lo que falta: «de 9 a 16, ¿cuánto hay?». Va subiendo con los dedos.']},
 {id:'n100',t:'num',n:'Números hasta 100',ex:[68,93],a:r=>ent(r,51,100),como:['Cuenten de 10 en 10 hasta 100, un aplauso por cada decena.','Tú escribes el número y lee primero la decena y luego lo que sobra: 68, «sesenta y ocho».']},
 {id:'s2d',t:'sum',n:'Sumas de dos cifras',ex:['12+5','23+14'],a:r=>{const a=ent(r,1,4),b=ent(r,0,4);return sum(a*10+b,ent(r,1,4)*10+ent(r,0,9-b))},como:['Una debajo de la otra. Primero se suman las unidades (derecha) y luego las decenas (izquierda).','Con palitos: los atados de 10 a un lado, los sueltos al otro. Junta sueltos con sueltos y atados con atados.']},
 {id:'r2d',t:'res',n:'Restas de dos cifras',ex:['28−5','37−12'],a:r=>{const a=ent(r,2,5),b=ent(r,2,9);return res(a*10+b,ent(r,1,a-1)*10+ent(r,0,b))},como:['Una debajo de la otra, el grande arriba. Primero las unidades y luego las decenas.','Con palitos: quita primero los sueltos y después los atados de 10.']},
 {id:'s2l',t:'sum',n:'Sumas llevando',ex:['27+15','38+24'],a:r=>{const b=ent(r,3,9);return sum(ent(r,1,4)*10+b,ent(r,1,4)*10+ent(r,10-b,9))},como:['Con palitos: cuando hay 10 sueltos se amarran y pasan al grupo de los atados. Eso es «llevar 1».','En el cuaderno: escribe el 1 que se lleva encima de las decenas, con otro color.']},
 {id:'r2l',t:'res',n:'Restas prestando',ex:['32−15','41−18'],a:r=>{const b=ent(r,0,6);const a=ent(r,3,6);return res(a*10+b,ent(r,1,a-2)*10+ent(r,b+1,9))},como:['Con palitos: si no alcanzan los sueltos, se suelta un atado de 10. Eso es «prestar».','En el cuaderno: tacha la decena, escribe una menos, y suma 10 a las unidades.']}
];
const MUEVE=[
 ['Rayuela de sílabas','Escribe las sílabas de hoy en el piso con tiza o papelitos. Tú dices una y ella salta encima. Diez saltos y luego en un solo pie.'],
 ['Salta la respuesta','Tú dices una suma o resta fácil. Ella salta tantas veces como dé la respuesta. Ocho rondas.'],
 ['Carrera de tarjetas','Pega sílabas en una pared a 5 metros. Dices una, corre, la toca, la grita y vuelve. Diez viajes.'],
 ['Estatuas','Con música baila sin parar. Cuando se apaga, se congela en un pie y dice una palabra que empiece por el sonido de hoy.'],
 ['Camino de equilibrio','Cinta o cuerda en el piso. Camina encima de punta a talón, ida y vuelta cinco veces, contando los pasos.'],
 ['Lanza y lee','Pelota de media y tres baldes con una sílaba cada uno. Lanza y lee donde cayó. Quince lanzamientos.'],
 ['Animales','Dos minutos de cada uno: salto de rana, caminata de oso, caminata de cangrejo y saltos de conejo. Descansa un minuto entre cada uno.'],
 ['Circuito','Tres vueltas: 10 saltos abriendo brazos y piernas, 8 sentadillas, 10 segundos en un pie y correr hasta la pared y volver.'],
 ['Pelota y cuenta','Se lanzan la pelota y cuentan los lances seguidos sin que caiga. Anoten el récord e intenten pasarlo.'],
 ['Simón dice','«Simón dice: salta 6 veces, toca algo con la letra de hoy, gira 3 veces». Luego ella es Simón.']
];
