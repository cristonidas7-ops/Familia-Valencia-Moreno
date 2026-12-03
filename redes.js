// Calendario semanal de redes sociales: 5 canales, cada uno con horario según su tipo de contenido.
// Horas en hora de Colombia. Días: 0 = lunes … 6 = domingo.
// Cada video del Estudio trae 1 video largo + 5 Shorts + 10 publicaciones → eso se reparte en la semana.

export const REDES = {
  yt: { n: 'YouTube', e: '▶️', c: '#e53935' },
  tt: { n: 'TikTok', e: '🎵', c: '#222222' },
  ig: { n: 'Instagram', e: '📸', c: '#c13584' },
  fb: { n: 'Facebook', e: '👍', c: '#1877f2' },
};
export const QUE = {
  largo: '🎬 Subir video largo',
  short: '📱 Subir Short',
  reel: '📱 Subir Reel',
  tiktok: '📱 Subir video corto',
  post: '📝 Publicación',
  historia: '⭕ Historia / estado',
  comunidad: '💬 Publicación en Comunidad',
};

// Por qué cada tipo tiene esos horarios (se muestra en la app).
export const TIPOS_CANAL = {
  educativo: {
    n: '📚 Educativo (clases, tareas)',
    porque: 'Su público son estudiantes: buscan videos para hacer tareas y estudiar de lunes a jueves por la tarde y noche, y el domingo en la noche preparan la semana. El video largo sale el martes a las 3 pm para que YouTube lo tenga listo antes de la franja fuerte de 6 a 9 pm. El viernes y sábado en la noche casi no estudian, por eso esos días no hay Shorts en la noche.',
  },
  historias: {
    n: '🔥 Historias, leyendas, misterio',
    porque: 'Las historias de miedo y leyendas se ven de noche y el fin de semana, con calma. El video largo sale el viernes a las 3 pm para que esté listo para el viernes en la noche y todo el fin de semana. Los Shorts van de 7 a 9 pm, la hora del «cuento antes de dormir». El jueves en la noche se calienta el estreno con un adelanto.',
  },
  general: {
    n: '🎯 Otro tema (general)',
    porque: 'Para un tema que aún no está definido se usan los horarios que mejor salen en los estudios grandes: el video largo el domingo a las 10 am (el mejor horario de la semana en el estudio de Buffer con 1,8 millones de videos), Shorts entre semana por la tarde (el viernes de 4 a 7 pm es la franja más fuerte para Shorts) y TikTok fuerte el fin de semana en la mañana. Cuando le ponga nombre y tema al canal, cambie el tipo para que el horario se ajuste.',
  },
};

// ---- plantillas ----
// shorts: [día, horaYouTube, horaTikTok, horaInstagram, horaFacebook]
// posts: [día, hora, red, tipo, idea]
const P = {
  educativo: {
    largo: [1, '15:00', 'Prográmalo para esta hora. Título con el tema exacto (como lo buscaría un estudiante).'],
    shorts: [[0, '17:00', '19:00', '18:00', '12:00'], [2, '17:00', '19:00', '18:00', '12:00'], [3, '17:00', '19:00', '18:00', '12:00'], [5, '10:00', '11:00', '10:00', '10:00'], [6, '17:00', '09:00', '18:00', '17:00']],
    posts: [
      [1, '18:00', 'yt', 'comunidad', '¿Ya viste el video nuevo? Deja un ejercicio para que lo resuelvan.'],
      [3, '16:00', 'yt', 'comunidad', 'Ejercicio tipo examen: «la respuesta mañana».'],
      [6, '19:00', 'yt', 'comunidad', 'Encuesta: ¿qué tema les cuesta más esta semana?'],
      [0, '12:00', 'fb', 'post', 'Dato o fórmula útil del tema de la semana.'],
      [2, '12:00', 'fb', 'post', 'Pregunta rápida: «¿cuánto da…?» y que respondan en comentarios.'],
      [4, '12:00', 'fb', 'post', 'Recordatorio del video de la semana con enlace.'],
      [5, '09:00', 'fb', 'post', '«Etiqueta a quien necesita este truco para el examen».'],
      [1, '18:00', 'ig', 'historia', 'Historia: «video nuevo» con enlace.'],
      [3, '09:00', 'ig', 'post', 'Carrusel con los pasos resumidos del tema.'],
      [6, '19:00', 'ig', 'historia', 'Historia con encuesta: ¿qué tema quieren?'],
    ],
  },
  historias: {
    largo: [4, '15:00', 'Prográmalo para esta hora. Miniatura oscura con 2–4 palabras que den intriga.'],
    shorts: [[0, '20:00', '21:00', '19:00', '20:00'], [1, '20:00', '21:00', '19:00', '20:00'], [2, '20:00', '21:00', '19:00', '20:00'], [5, '19:00', '20:00', '19:00', '19:00'], [6, '19:00', '09:00', '19:00', '19:00']],
    posts: [
      [2, '19:00', 'yt', 'comunidad', 'Adelanto: imagen de la leyenda del viernes sin decir cuál es.'],
      [3, '19:00', 'yt', 'comunidad', '«Mañana sale…» con la miniatura.'],
      [6, '12:00', 'yt', 'comunidad', 'Encuesta: ¿qué leyenda cuento la otra semana?'],
      [0, '12:00', 'fb', 'post', '«¿En tu pueblo cómo la cuentan?» — que cuenten su versión.'],
      [2, '12:00', 'fb', 'post', 'Dato curioso de la leyenda de la semana.'],
      [4, '21:00', 'fb', 'post', '«Ya salió» con enlace al video.'],
      [5, '20:00', 'fb', 'post', '«Etiqueta a quien le daría miedo esto».'],
      [3, '20:00', 'ig', 'historia', 'Historia con cuenta regresiva para el estreno.'],
      [4, '21:00', 'ig', 'historia', 'Historia: «ya salió» con enlace.'],
      [6, '11:00', 'ig', 'post', 'Imagen de la criatura con la frase más fuerte del video.'],
    ],
  },
  general: {
    largo: [6, '10:00', 'Prográmalo para esta hora.'],
    shorts: [[1, '16:00', '18:00', '18:00', '12:00'], [2, '16:00', '18:00', '18:00', '12:00'], [3, '16:00', '18:00', '18:00', '12:00'], [4, '16:00', '18:00', '18:00', '12:00'], [5, '10:00', '10:00', '10:00', '10:00']],
    posts: [
      [0, '12:00', 'yt', 'comunidad', 'Pregunta a la comunidad sobre el tema del canal.'],
      [2, '12:00', 'yt', 'comunidad', 'Encuesta.'],
      [5, '17:00', 'yt', 'comunidad', '«Mañana sale video» con la miniatura.'],
      [1, '09:00', 'fb', 'post', 'Publicación con pregunta.'],
      [2, '12:00', 'fb', 'post', 'Dato o imagen del tema.'],
      [3, '09:00', 'fb', 'post', '«Etiqueta a…».'],
      [4, '12:00', 'fb', 'post', '«Cuéntanos…».'],
      [0, '09:00', 'ig', 'post', 'Imagen o carrusel.'],
      [3, '18:00', 'ig', 'historia', 'Historia con encuesta.'],
      [6, '18:00', 'ig', 'historia', 'Historia: «video nuevo» con enlace.'],
    ],
  },
};

export function horarioDe(tipo) {
  const p = P[tipo] || P.general, L = [];
  let i = 0; const id = () => 's' + (i++);
  L.push({ id: id(), d: p.largo[0], h: p.largo[1], red: 'yt', que: 'largo', nota: p.largo[2] });
  p.shorts.forEach((s, k) => {
    const n = 'Short ' + (k + 1) + ' de 5 del paquete (el mismo en las 4 redes).';
    L.push({ id: id(), d: s[0], h: s[1], red: 'yt', que: 'short', nota: n });
    L.push({ id: id(), d: s[0], h: s[2], red: 'tt', que: 'tiktok', nota: n });
    L.push({ id: id(), d: s[0], h: s[3], red: 'ig', que: 'reel', nota: n });
    L.push({ id: id(), d: s[0], h: s[4], red: 'fb', que: 'reel', nota: n });
  });
  p.posts.forEach((x, k) => L.push({ id: id(), d: x[0], h: x[1], red: x[2], que: x[3], nota: 'Publicación ' + (k + 1) + ' de 10: ' + x[4] }));
  return L;
}

export function canalesIniciales() {
  return [
    { id: 'c1', nombre: 'Profe Valencia', tipo: 'educativo', color: '#1D3557' },
    { id: 'c2', nombre: 'Bestiario del Arriero', tipo: 'historias', color: '#8a5a2b' },
    { id: 'c3', nombre: 'Canal 3', tipo: 'general', color: '#2f6f62' },
    { id: 'c4', nombre: 'Canal 4', tipo: 'general', color: '#8d7cc4' },
    { id: 'c5', nombre: 'Canal 5', tipo: 'general', color: '#e3a857' },
  ].map(c => ({ ...c, horario: horarioDe(c.tipo) }));
}
