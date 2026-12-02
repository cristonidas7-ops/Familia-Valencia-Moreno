// Rutina de ejercicio progresiva de 12 semanas, en casa y en el parque.
// Fotos: free-exercise-db (dominio público, licencia Unlicense) — github.com/yuhonas/free-exercise-db

export const INICIO_RUTINA = '2026-12-07'; // lunes de la semana 1

// ---------- Biblioteca de ejercicios ----------
export const EJ = {
  sentadilla:{n:'Sentadilla',img:'Bodyweight_Squat',m:'Piernas y glúteos',t:'Pies al ancho de los hombros, puntas un poco hacia afuera. Lleva la cadera hacia atrás como si te fueras a sentar, rodillas en la misma dirección de los pies, espalda recta y talones pegados al piso. Baja hasta que los muslos queden paralelos al piso y sube empujando con los talones.'},
  sentadillaSalto:{n:'Sentadilla con salto',img:'Freehand_Jump_Squat',m:'Piernas, potencia y quema',t:'Haz una sentadilla y sube con un salto fuerte. Cae suave, con las rodillas dobladas, y encadena la siguiente. Si te duelen las rodillas, cámbiala por sentadilla rápida sin salto.'},
  bulgara:{n:'Sentadilla búlgara',img:'Split_Squats',m:'Piernas y glúteos (una pierna)',t:'Empeine del pie de atrás apoyado en una silla o banco; el pie de adelante, a un paso largo. Baja recto hasta que la rodilla de atrás casi toque el piso, con el tronco un poco inclinado hacia adelante. Sube empujando con el talón de adelante. Haz todas las de una pierna y luego la otra.'},
  zancada:{n:'Zancada caminando',img:'Bodyweight_Walking_Lunge',m:'Piernas y glúteos',t:'Da un paso largo y baja hasta que las dos rodillas formen un ángulo recto (la de atrás casi toca el piso). Sube y avanza con la otra pierna. Tronco derecho. Las repeticiones se cuentan por pierna.'},
  zancadaSalto:{n:'Zancada con salto',img:'Split_Jump',m:'Piernas, potencia y quema',t:'Desde la posición de zancada, salta y cambia de pierna en el aire. Cae suave y baja de una vez a la siguiente. Si pierdes el equilibrio o te molesta la rodilla, vuelve a la zancada normal.'},
  escalon:{n:'Subida al escalón',img:'Step-up_with_Knee_Raise',m:'Piernas y glúteos',t:'Sube a una silla firme, banco o escalón alto con todo el pie apoyado. Empuja con la pierna de arriba (no te impulses con la de abajo) y sube la otra rodilla. Baja despacio. Todas de una pierna y luego la otra.'},
  puente:{n:'Puente de glúteo',img:'Butt_Lift_Bridge',m:'Glúteos y espalda baja',t:'Boca arriba, rodillas dobladas y pies en el piso. Aprieta los glúteos y sube la cadera hasta que rodillas, cadera y hombros queden en línea. Aguanta 1 segundo arriba y baja despacio.'},
  puente1:{n:'Puente de glúteo a una pierna',img:'Single_Leg_Glute_Bridge',m:'Glúteos (una pierna)',t:'Igual que el puente, pero con una pierna estirada en el aire. Sube con la pierna apoyada, sin arquear la espalda. Todas de un lado y luego del otro.'},
  nordico:{n:'Curl nórdico (solo la bajada)',img:'Natural_Glute_Ham_Raise',m:'Parte de atrás del muslo',t:'De rodillas sobre un cojín, con los tobillos sujetos (alguien te los agarra o los metes debajo de un sofá pesado). Cuerpo recto: déjate ir hacia adelante lo más despacio que puedas, frenando con la parte de atrás de los muslos. Recíbete con las manos y empújate para volver arriba. Lo que cuenta es la bajada lenta.'},
  flexInc:{n:'Flexión inclinada',img:'Incline_Push-Up',m:'Pecho, hombros y tríceps',t:'Manos en el borde de una mesa firme, mesón o banco, un poco más abiertas que los hombros. Cuerpo recto como una tabla (aprieta abdomen y glúteos). Baja el pecho hasta el borde con los codos a unos 45° del cuerpo y empuja. Entre más bajo el apoyo, más difícil.'},
  flexIncCerr:{n:'Flexión inclinada cerrada',img:'Incline_Push-Up_Close-Grip',m:'Tríceps y pecho',t:'Como la flexión inclinada, pero con las manos debajo de los hombros y los codos rozando el cuerpo al bajar.'},
  flex:{n:'Flexión de pecho',img:'Pushups',m:'Pecho, hombros y tríceps',t:'Manos un poco más abiertas que los hombros, cuerpo recto de la cabeza a los talones. Baja hasta que el pecho casi toque el piso, codos a 45°, y empuja. Si no completas la serie, termina las que faltan con las rodillas apoyadas.'},
  flexAbiertas:{n:'Flexión abierta',img:'Push-Up_Wide',m:'Pecho',t:'Manos más abiertas que en la flexión normal. Baja controlado hasta casi tocar el piso con el pecho y empuja.'},
  flexPies:{n:'Flexión con pies elevados',img:'Push-Ups_With_Feet_Elevated',m:'Pecho alto y hombros',t:'Pies sobre una silla o escalón, manos en el piso. Cuerpo recto: baja el pecho controlado y empuja. Es más difícil que la normal.'},
  flexDiamante:{n:'Flexión cerrada (tríceps)',img:'Push-Ups_-_Close_Triceps_Position',m:'Tríceps y pecho',t:'Manos juntas debajo del pecho (o al ancho de los hombros) y codos rozando las costillas. Baja controlado y empuja. Si no salen completas, hazlas inclinadas en una mesa.'},
  flexPlio:{n:'Flexión explosiva',img:'Plyo_Push-up',m:'Pecho y potencia',t:'Baja como en una flexión normal y empuja tan fuerte que las manos se despeguen del piso. Cae con los codos un poco doblados. Si todavía no despegas, empuja lo más rápido que puedas.'},
  fondosSilla:{n:'Fondos en silla',img:'Bench_Dips',m:'Tríceps y hombros',t:'Manos en el borde de una silla firme (pegada a la pared) o de un banco, dedos hacia adelante, piernas al frente. Baja doblando los codos hasta unos 90° y sube. Hombros lejos de las orejas. Más fácil: rodillas dobladas. Más difícil: piernas estiradas o pies sobre otra silla.'},
  fondosBarra:{n:'Fondos en paralelas',img:'Dips_-_Triceps_Version',m:'Pecho, tríceps y hombros',t:'En las barras paralelas del parque, con los brazos estirados. Baja doblando los codos hasta unos 90°, con el tronco un poco inclinado hacia adelante, y sube. Si no salen, sube de un salto y haz solo la bajada en 4 segundos.'},
  remo:{n:'Remo invertido',img:'Inverted_Row',m:'Espalda y bíceps',t:'Debajo de una barra baja del parque (o de una mesa muy firme). Agárrate, cuerpo recto y talones en el piso. Lleva el pecho a la barra juntando los omóplatos y baja controlado. Más fácil: rodillas dobladas. Más difícil: piernas estiradas o pies elevados.'},
  escapular:{n:'Dominada escapular',img:'Scapular_Pull-Up',m:'Espalda (prepara para dominadas)',t:'Cuélgate de la barra con los brazos estirados. Sin doblar los codos, baja los hombros alejándolos de las orejas (el cuerpo sube unos centímetros) y vuelve. Sin barra: de pie frente a la pared, lleva los omóplatos hacia atrás y abajo.'},
  chinNeg:{n:'Dominada supina (bajadas lentas)',img:'Chin-Up',m:'Espalda y bíceps',t:'Agarre con las palmas hacia ti. Si aún no subes solo: salta o súbete a algo hasta tener el mentón sobre la barra y baja en 5 segundos; eso es 1 repetición. Cuando hagas 5 bajadas lentas con control, intenta subir de verdad.'},
  dominada:{n:'Dominada',img:'Pullups',m:'Espalda y bíceps',t:'Palmas hacia afuera, un poco más abierto que los hombros. Desde los brazos estirados, sube hasta pasar el mentón sobre la barra, sin balancearte, y baja completo. Las que no salgan, complétalas con bajadas lentas.'},
  plancha:{n:'Plancha',img:'Plank',m:'Abdomen y zona media',t:'Antebrazos en el piso, codos debajo de los hombros, cuerpo recto de la cabeza a los talones. Aprieta abdomen y glúteos, no dejes caer la cadera y respira normal.'},
  planchaLat:{n:'Plancha lateral',img:'Side_Bridge',m:'Oblicuos (costados)',t:'De lado, apoyado en un antebrazo (codo debajo del hombro) y en el borde del pie. Sube la cadera hasta quedar recto y sostén. Más fácil: con las rodillas dobladas apoyadas. El tiempo es por cada lado.'},
  deadbug:{n:'Bicho muerto',img:'Dead_Bug',m:'Abdomen profundo',t:'Boca arriba, brazos hacia el techo y rodillas dobladas a 90° en el aire. Pega la espalda baja al piso y estira despacio un brazo hacia atrás y la pierna contraria hacia adelante, sin despegar la espalda. Vuelve y cambia de lado.'},
  superman:{n:'Superman',img:'Superman',m:'Espalda baja y glúteos',t:'Boca abajo, brazos estirados al frente. Sube a la vez brazos, pecho y piernas unos centímetros, aguanta 2 segundos y baja. Mira al piso para no forzar el cuello.'},
  crunchInv:{n:'Encogimiento invertido',img:'Reverse_Crunch',m:'Abdomen bajo',t:'Boca arriba, manos al lado del cuerpo, rodillas dobladas en el aire. Lleva las rodillas al pecho despegando la cadera del piso con el abdomen (sin impulso) y baja despacio.'},
  escalador:{n:'Escalador',img:'Mountain_Climbers',m:'Abdomen y quema de calorías',t:'En posición de flexión con los brazos estirados, lleva una rodilla al pecho y cámbiala rápido por la otra, como si corrieras. Cadera baja y abdomen apretado.'},
  twist:{n:'Giro ruso',img:'Russian_Twist',m:'Oblicuos',t:'Sentado, rodillas dobladas y tronco inclinado hacia atrás con la espalda recta. Gira el tronco a un lado y al otro tocando el piso con las manos. Más difícil: pies en el aire o con una botella de agua en las manos. Cuenta cada lado.'},
  rodillasBarra:{n:'Rodillas al pecho en barra',img:'Knee_Hip_Raise_On_Parallel_Bars',m:'Abdomen',t:'Apoyado en las paralelas con los brazos estirados (o colgado de la barra), sube las rodillas al pecho sin balancearte y bájalas despacio.'},
  piernasColgado:{n:'Elevación de piernas colgado',img:'Hanging_Leg_Raise',m:'Abdomen',t:'Colgado de la barra, sube las piernas lo más estiradas que puedas hasta la altura de la cadera, sin balancearte, y bájalas en 2–3 segundos. Si todavía no salen, hazlo con las rodillas dobladas.'},
  tuckJump:{n:'Salto con rodillas al pecho',img:'Knee_Tuck_Jump',m:'Potencia y quema de calorías',t:'De pie, salta lo más alto que puedas llevando las rodillas al pecho. Cae suave en la punta de los pies con las rodillas dobladas.'},
  cardio:{n:'Caminata / trote',img:'Trail_Running_Walking',m:'Corazón y quema de grasa',t:'Caminata rápida: puedes hablar pero no cantar. Trote suave: hablas con frases cortas. Cuesta o escaleras «rápido»: das casi todo durante esos segundos.'},
  caderaCirc:{n:'Círculos de cadera',img:'Standing_Hip_Circles',m:'Calentamiento',t:'Manos en la cintura, haz círculos grandes con la cadera hacia un lado y luego hacia el otro.'},
  estrella:{n:'Saltos de estrella',img:'Star_Jump',m:'Calentamiento',t:'Desde medio agachado, salta abriendo brazos y piernas como una estrella y cae suave juntándolos.'},
  estirFlexor:{n:'Estiramiento de cadera',img:'Kneeling_Hip_Flexor',m:'Estiramiento',t:'Rodilla de atrás en el piso (sobre un cojín) y el pie de adelante plantado. Empuja la cadera hacia adelante hasta sentir que estira el frente del muslo de atrás.'},
  estirIsquio:{n:'Estiramiento de corredor',img:'Runners_Stretch',m:'Estiramiento',t:'Una pierna adelante estirada y la de atrás doblada; inclínate hacia la pierna estirada con la espalda recta.'},
  estirPantorrilla:{n:'Estiramiento de pantorrilla',img:'Calf_Stretch_Hands_Against_Wall',m:'Estiramiento',t:'Manos en la pared, una pierna atrás estirada con el talón en el piso. Inclínate hacia la pared.'},
  rodillasPecho:{n:'Rodillas al pecho',img:'Hug_Knees_To_Chest',m:'Estiramiento',t:'Boca arriba, abraza las rodillas contra el pecho y respira profundo.'},
};

// e(ej, series, reps, descanso en segundos, nota opcional)
const e=(ej,s,r,d,nota='')=>({ej,s,r,d,nota});

export const CALENTAMIENTO=[e('caderaCirc',1,'10 por lado',0),e('sentadilla',1,'10 lentas',0),e('escalador',1,'20 s suave',0),e('escapular',1,'8',0),e('estrella',1,'10',0)];
export const ESTIRAMIENTO=[e('estirFlexor',1,'30 s por lado',0),e('estirIsquio',1,'30 s por lado',0),e('estirPantorrilla',1,'30 s por lado',0),e('rodillasPecho',1,'30 s',0)];

export const FASES=[
 {num:1,semanas:[1,4],nombre:'Fase 1 · Base',meta:'Aprender la técnica y acostumbrar el cuerpo. 3 días de fuerza (lunes, miércoles, viernes) + caminatas con el perro.',
  dias:{0:'A',2:'B',4:'C'},
  rutinas:{
   A:{titulo:'Día A · Cuerpo completo',lista:[e('sentadilla',3,'12–15',60),e('flexInc',3,'8–12',75),e('remo',3,'8–12',75,'Con las rodillas dobladas si no te salen 8.'),e('puente',3,'15',45),e('plancha',3,'20–30 s',45),e('deadbug',2,'8 por lado',45)]},
   B:{titulo:'Día B · Cuerpo completo',lista:[e('zancada',3,'8–10 por pierna',75),e('flex',3,'5–10',75,'Las que no salgan, con las rodillas apoyadas.'),e('escapular',3,'8',60),e('fondosSilla',3,'8–12',75,'Con las rodillas dobladas.'),e('superman',3,'12',45),e('planchaLat',2,'20 s por lado',45)]},
   C:{titulo:'Día C · Cuerpo completo',lista:[e('escalon',3,'10 por pierna',75),e('flexIncCerr',3,'8–12',75),e('remo',3,'8–12',75),e('puente1',3,'10 por pierna',60),e('crunchInv',3,'10–12',45),e('escalador',3,'30 s',45)]},
  },
  cardio:{1:'Caminata larga con el perro: 40 min a paso normal.',3:'Caminata larga con el perro: 40 min a paso normal.',5:'Paseo largo con el perro en el parque. Si hay barra, 3 series de dominada escapular (opcional).'}},
 {num:2,semanas:[5,8],nombre:'Fase 2 · Fuerza',meta:'Versiones más difíciles de cada ejercicio, una serie más en los principales y un 4.º día en el parque los sábados.',
  dias:{0:'A',2:'B',4:'C',5:'D'},
  rutinas:{
   A:{titulo:'Día A · Pierna y empuje',lista:[e('bulgara',3,'8–10 por pierna',90),e('flex',4,'8–15',75),e('remo',4,'8–12',75,'Piernas más estiradas que en la fase 1.'),e('puente1',3,'12 por pierna',60),e('plancha',3,'40 s',45),e('deadbug',3,'10 por lado',45)]},
   B:{titulo:'Día B · Tirón y tríceps',lista:[e('zancada',3,'10–12 por pierna',75,'Con una mochila con libros o botellas de agua si ya es fácil.'),e('flexAbiertas',3,'10–15',75),e('chinNeg',4,'3–5 bajadas de 5 s',90),e('fondosSilla',3,'12–15',75,'Con las piernas estiradas.'),e('superman',3,'15',45),e('planchaLat',3,'30 s por lado',45)]},
   C:{titulo:'Día C · Cuerpo completo',lista:[e('escalon',3,'12 por pierna',75,'Con la mochila con peso.'),e('flexPies',3,'6–10',90),e('remo',3,'10–12',75),e('nordico',3,'3–5 bajadas',90),e('twist',3,'20 (10 por lado)',45),e('escalador',3,'40 s',45)]},
   D:{titulo:'Día D · Parque (sábado)',lista:[e('dominada',5,'lo máximo (mín. 3)',120,'Si no llegas a 3, completa con bajadas lentas.'),e('fondosBarra',4,'5–10',90,'Si no salen, solo bajadas de 4 s.'),e('rodillasBarra',3,'8–12',60),e('sentadillaSalto',4,'10',60),e('cardio',6,'20 s cuesta o escaleras rápido + 60 s bajando caminando',0,'Esto es 1 ronda; haz 6.')]},
  },
  cardio:{1:'Caminata rápida 45 min (con el perro a su ritmo).',3:'Caminata rápida 45 min (con el perro a su ritmo).'}},
 {num:3,semanas:[9,12],nombre:'Fase 3 · Intensidad',meta:'Más series y menos descanso, con un remate al final para quemar más grasa. Mismos 4 días.',
  dias:{0:'A',2:'B',4:'C',5:'D'},
  rutinas:{
   A:{titulo:'Día A · Pierna y empuje',lista:[e('bulgara',4,'8–12 por pierna',90,'Con la mochila con peso.'),e('flexPies',4,'8–12',75),e('remo',4,'8–12',75,'Aguanta 2 s arriba en cada una.'),e('puente1',3,'15 por pierna',60,'Pausa de 2 s arriba.'),e('plancha',3,'45–60 s',45),e('escalador',8,'20 s fuerte + 10 s descanso',0,'Remate: 8 rondas seguidas (4 minutos).')]},
   B:{titulo:'Día B · Tirón y tríceps',lista:[e('zancadaSalto',4,'8 por pierna',90),e('flexDiamante',4,'8–12',75),e('dominada',5,'lo máximo',120,'Si aún no sale ninguna, sigue con bajadas lentas.'),e('fondosSilla',4,'12–15',60,'Con los pies sobre otra silla.'),e('superman',3,'15',45),e('planchaLat',3,'45 s por lado',45)]},
   C:{titulo:'Día C · Cuerpo completo',lista:[e('escalon',4,'10–12 por pierna',75,'Escalón alto + mochila con peso.'),e('flexPlio',4,'6–8',90),e('remo',4,'12',60),e('nordico',3,'5–6 bajadas',90),e('crunchInv',3,'15',45),e('tuckJump',5,'20 s saltando + 40 s descanso',0,'Remate: 5 rondas.')]},
   D:{titulo:'Día D · Parque (sábado)',lista:[e('dominada',5,'lo máximo (meta: 8)',120),e('fondosBarra',4,'8–12',90),e('piernasColgado',3,'8–12',60),e('sentadillaSalto',4,'12',60),e('cardio',8,'20 s cuesta o escaleras rápido + 60 s bajando caminando',0,'Esto es 1 ronda; haz 8.')]},
  },
  cardio:{1:'Caminata 45 min con 6 tramos de 1 min de trote suave. El trote, sin el perro hasta que cumpla 1 año (correr seguido le hace daño a las articulaciones de un cachorro).',3:'Caminata 45 min con 6 tramos de 1 min de trote suave (sin el perro).'}},
];

export const REGLAS=[
 '<b>Cómo subir de nivel:</b> cuando hagas el número más alto de repeticiones en <b>todas</b> las series con buena técnica, la próxima vez usa la versión más difícil o agrega peso (mochila con libros o botellas). Si no llegas al número más bajo, quédate igual hasta lograrlo.',
 '<b>Semana 1:</b> una serie menos en cada ejercicio, para que el cuerpo se acostumbre. <b>Semana 8:</b> también una serie menos (semana suave) antes de la fase más dura.',
 '<b>Descanso</b> entre series: el que dice cada ejercicio. Usa el botón ⏱ para no pasarte.',
 '<b>Dolor:</b> el cansancio y el ardor en el músculo son normales. Si sientes dolor en una articulación (rodilla, hombro, codo, espalda), para ese ejercicio y cámbialo por la versión más fácil.',
 '<b>Lo que más importa para bajar grasa</b> es la comida del menú y dormir 7 horas. El ejercicio cuida el músculo mientras bajas.',
];

export function semanaDe(fecha){ // número de semana 1–12 (puede ser <1 o >12)
  const a=new Date(INICIO_RUTINA+'T00:00'), b=new Date(fecha+'T00:00');
  return Math.floor((b-a)/864e5/7)+1;
}
export function faseDe(sem){ const s=Math.min(12,Math.max(1,sem)); return FASES.find(f=>s>=f.semanas[0]&&s<=f.semanas[1]); }
export function seriesAjustadas(s,sem){ return (sem===1||sem===8)&&s>2?s-1:s; }
