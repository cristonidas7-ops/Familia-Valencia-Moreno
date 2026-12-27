// Plan de la semana. Son valores de fábrica: lo que se marque, edite o quite en la app se guarda aparte (tareas/<id>) y manda.
// Para otra semana: agregar tareas con id nuevo. No cambiar los id ya usados. La página es pública: sin datos personales.
const PLAN = Object.fromEntries([
 ['p1228a','2026-12-28','Publicar: Profe Valencia y 2 clips','Carpeta «2026-12-28 lunes». Clips: Vive Bonito, que termina el 31.'],
 ['p1228b','2026-12-28','Tema: Facebook de Profe Valencia','Crear la página y poner sus enlaces de YouTube y TikTok.'],
 ['p1229a','2026-12-29','Publicar: Bestiario y 2 clips','Carpeta «2026-12-29 martes». Clips: los otros 2 de Vive Bonito.'],
 ['p1229b','2026-12-29','Tema: cuentas de Con amor, Tu Padre','Facebook primero; después YouTube y TikTok.'],
 ['p1230a','2026-12-30','Publicar: Señor Blake y 1 o 2 clips','Carpeta «2026-12-30 miércoles».'],
 ['p1230b','2026-12-30','Tema: juegos','Jugar uno solo y anotar qué cambiar.'],
 ['p1231a','2026-12-31','Publicar: Profe Valencia y 1 o 2 clips','Carpeta «2026-12-31 jueves».'],
 ['p1231b','2026-12-31','Tema: canal de 30 días','Preparar el primer reto y grabar el comienzo.'],
 ['p0101a','2027-01-01','Publicar: 1 o 2 clips','Hoy no hay carpeta de canales.'],
 ['p0101b','2027-01-01','Tema: canal de skills','Probar limpiar Excel y actas en una cuenta gratis.'],
 ['p0102a','2027-01-02','Publicar: Bestiario y 1 o 2 clips','Carpeta «2027-01-02 sábado».'],
 ['p0102b','2027-01-02','Tema: grabar Pokémon','El video largo y los 9 Shorts en una sola grabación.'],
 ['p0103a','2027-01-03','Publicar: Señor Blake y 1 o 2 clips','Carpeta «2027-01-03 domingo».'],
 ['p0103b','2027-01-03','Tema: mirar números y planear','Escoger los temas de la semana que sigue.']
].map(([id, dia, t, nota], i) => [id, { f: 'fecha', dia, t, nota, orden: (i + 1) / 100 }]));
PLAN.pcerrar = { f: 'diaria', t: 'Cerrar el día', nota: 'Anotar qué quedó pendiente y las ideas nuevas.', orden: 9e15 };
