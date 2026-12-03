import { crearDB, BORRAR } from './db.js';
import { REDES, QUE, TIPOS_CANAL, horarioDe, canalesIniciales } from './redes.js';
import { EJ, CALENTAMIENTO, ESTIRAMIENTO, FASES, REGLAS, INICIO_RUTINA, semanaDe, faseDe, seriesAjustadas } from './ejercicio.js';

// ================= utilidades =================
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const fstr=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const hoy=()=>fstr(new Date());
const addDias=(f,n)=>{const d=new Date(f+'T12:00');d.setDate(d.getDate()+n);return fstr(d)};
const diaSem=f=>(new Date(f+'T12:00').getDay()+6)%7; // 0 = lunes
const DIAS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const DCORTO=['L','Ma','Mi','J','V','S','D'];
const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const fLarga=f=>{const d=new Date(f+'T12:00');return DIAS[diaSem(f)].toLowerCase()+' '+d.getDate()+' de '+MESES[d.getMonth()]};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const fCorta=f=>{const d=new Date(f+'T12:00');return DCORTO[diaSem(f)]+' '+d.getDate()+' '+MESES[d.getMonth()].slice(0,3)};
const mins=t=>{const[h,m]=String(t).split(':').map(Number);return h*60+(m||0)};
const hhmm=t=>{const[h,m]=String(t).split(':').map(Number);return pad(h)+':'+pad(m||0)};
const fmt=t=>{if(!t)return'';let[h,m]=String(t).split(':').map(Number);const ap=h<12?'am':'pm';h=h>12?h-12:(h||12);return h+(m?':'+pad(m):'')+' '+ap};
const ahoraHM=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
const TIPOS={casa:'Casa',dig:'Proyectos digitales',emp:'Empresa de obras',hija:'Hija',perro:'Perro',yo:'Yo / ejercicio',comida:'Comida',dormir:'Dormir'};
const QUIEN={yo:'Yo',hija:'Hija',perro:'Perro'};
const COLORES=['#5fb38a','#6e9fc4','#8d7cc4','#ec8fb0','#e3a857','#e57373','#4db6ac','#9e9e9e'];
const CAT_DEF=[{e:'🏠',n:'Casa'},{e:'💼',n:'Trabajo'},{e:'💻',n:'Proyectos'},{e:'👧',n:'Hija'},{e:'🐶',n:'Perro'},{e:'❤️',n:'Salud'},{e:'💰',n:'Pagos'},{e:'📌',n:'Otros'}];

// ================= estado =================
let db;
const S={redes:undefined,general:undefined,plan:undefined,menu:undefined,plantilla:undefined,ejUlt:{},tareas:[],mercado:[],marcas:{},ej:{}};
const U={sec:localStorage.getItem('fvm_sec')||'crono',quien:'yo',vista:'hoy',fecha:hoy(),cat:'todas',verTerminadas:false,rCanal:localStorage.getItem('fvm_rcanal')||'todos',rVista:'hoy'};
const vigilados=new Set();
function vigilar(path,dest,key){ if(vigilados.has(path))return; vigilados.add(path); db.watchDoc(path,d=>{dest[key]=d||{};pintar();}); }
const yo=()=>db.usuario().nombre;
const marcaNueva=()=>({por:yo(),t:ahoraHM(),f:hoy()});
const categorias=()=>{const c=S.general?.categorias;return (Array.isArray(c)&&c.length===8)?c:CAT_DEF.map((x,i)=>({...x,c:COLORES[i]}));};

// ================= pintar =================
let pendientePintar=false, rafId=0;
function pintar(){
  const a=document.activeElement;
  if(a&&$('#main').contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&a.type!=='checkbox'){pendientePintar=true;return;}
  clearTimeout(rafId); rafId=setTimeout(pintarYa,0);
}
document.addEventListener('focusout',()=>{ if(pendientePintar){pendientePintar=false;setTimeout(pintar,50);} });
function pintarYa(){
  document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.s===U.sec));
  $('#subt').textContent=(db?.modo==='firebase'?'Hola, '+yo()+' · ':'')+fLarga(hoy());
  const f={crono:vCrono,menu:vMenu,mercado:vMercado,tareas:vTareas,ejercicio:vEjercicio,redes:vRedes}[U.sec]||vCrono;
  $('#main').innerHTML=f();
}
function navFecha(extra=''){
  const h=U.fecha===hoy();
  return `<div class="fechaNav"><button data-a="dia" data-n="-1">‹</button><div class="f">${h?'Hoy':esc(cap(fLarga(U.fecha)))}<small>${h?esc(fLarga(U.fecha)):'<a href="#" data-a="hoy">volver a hoy</a>'}${extra}</small></div><button data-a="dia" data-n="1">›</button></div>`;
}
const barra=(a,b)=>`<div class="muted">${a} de ${b} hechas</div><div class="barra"><i style="width:${b?Math.round(a/b*100):0}%"></i></div>`;
const porTxt=m=>m?`<div class="por">✓ ${esc(m.por)}${m.t?' · '+esc(m.t):''}</div>`:'';
function faltaPlan(){
  return `<div class="card"><h3>👋 Falta cargar el plan</h3><p class="muted">La primera vez hay que subir el archivo <b>semilla-privada.json</b> (está en la carpeta del proyecto en el computador). Se hace una sola vez y luego aparece en los dos celulares.</p><button class="btn full" data-a="importar">📂 Cargar plan inicial</button></div>`;
}

// ---------- CRONOGRAMA ----------
const modoNina=()=>S.general?.modo||'vac';
function bloquesDe(quien,d){
  const m=modoNina();
  return (S.plan?.bloques||[]).filter(b=>(quien==='todos'||b.quien===quien)&&b.dias.includes(d)&&(b.modo==='siempre'||b.modo===m)).sort((a,b)=>mins(a.ini)-mins(b.ini)||mins(a.fin)-mins(b.fin));
}
function vCrono(){
  if(S.plan===undefined)return '<div class="vacio">Cargando…</div>';
  if(!S.plan?.bloques)return faltaPlan();
  vigilar('marcas/'+U.fecha,S.marcas,U.fecha);
  const segQ=`<div class="seg">${['yo','hija','perro','todos'].map(q=>`<button class="${U.quien===q?'on':''}" data-a="quien" data-q="${q}">${{yo:'🧔 Yo',hija:'👧 Hija',perro:'🐶 Perro',todos:'👨‍👩‍👧 Todos'}[q]}</button>`).join('')}</div>`;
  const segV=`<div class="seg"><button class="${U.vista==='hoy'?'on':''}" data-a="vista" data-v="hoy">📋 Día</button><button class="${U.vista==='semana'?'on':''}" data-a="vista" data-v="semana">🗓️ Semana</button></div>`;
  const modo=`<div class="muted" style="margin:-4px 0 10px">La niña está en <b>${modoNina()==='vac'?'vacaciones':'colegio'}</b> · <a href="#" data-a="cambiarModo">cambiar</a></div>`;
  if(U.vista==='semana')return segV+segQ+modo+vSemana();
  const d=diaSem(U.fecha), L=bloquesDe(U.quien,d), mk=S.marcas[U.fecha]||{};
  const hechas=L.filter(b=>mk[b.id]).length;
  const ahora=mins(ahoraHM()), esHoy=U.fecha===hoy();
  return segV+segQ+navFecha()+modo+barra(hechas,L.length)+
    (L.length?L.map(b=>{const m=mk[b.id];const act=esHoy&&ahora>=mins(b.ini)&&ahora<mins(b.fin);
      return `<div class="item c-${b.tipo} ${m?'hecho':''}" ${act?'style="box-shadow:0 0 0 2px var(--verde)"':''}><input type="checkbox" class="chk" data-a="marcar" data-id="${b.id}" ${m?'checked':''}>
      <div class="cuerpo"><div class="hora">${act?'▶ AHORA · ':''}${fmt(b.ini)} – ${fmt(b.fin)}</div><div class="tx">${U.quien==='todos'?`<span class="badge b-${b.quien}">${QUIEN[b.quien]}</span>`:''}${esc(b.texto)}</div>${porTxt(m)}</div>
      <div class="acc"><button class="mini" data-a="editBloque" data-id="${b.id}">✏️</button></div></div>`}).join(''):'<div class="vacio">No hay actividades este día.</div>')+
    `<button class="btn sec full" data-a="editBloque" data-id="">＋ Agregar actividad</button>`;
}
function vSemana(){
  const q=U.quien==='todos'?'yo':U.quien;
  const lunes=addDias(U.fecha,-diaSem(U.fecha)), hd=diaSem(hoy()), estaSem=addDias(hoy(),-hd)===lunes;
  let h='<div class="hl" style="grid-row:1;border:0"></div>'+DIAS.map((x,i)=>`<div class="dh ${estaSem&&i===hd?'hoy':''}" style="grid-column:${i+2}">${x.slice(0,3)}</div>`).join('');
  for(let H=6;H<23;H++){const r=(H-6)*12+2;h+=`<div class="hl" style="grid-row:${r}/span 12">${fmt(H+':00')}</div><div class="ln" style="grid-row:${r}"></div>`;}
  for(let d=0;d<7;d++)bloquesDe(q,d).forEach(b=>{const r1=Math.max(2,(mins(b.ini)-360)/5+2),r2=Math.min(206,Math.max(r1+3,(mins(b.fin)-360)/5+2));
    h+=`<div class="b c-${b.tipo}" style="grid-column:${d+2};grid-row:${r1}/${r2}" data-a="editBloque" data-id="${b.id}"><small>${fmt(b.ini).replace(' ','')}</small>${esc(b.texto)}</div>`;});
  return `${U.quien==='todos'?'<div class="aviso">En la semana se ve una persona a la vez. Mostrando: <b>Yo</b>.</div>':''}<div class="gridWrap"><div class="grid">${h}</div></div><p class="muted">Toca un recuadro para verlo completo o cambiarlo. Desliza de lado para ver todos los días.</p><button class="btn sec full" data-a="editBloque" data-id="">＋ Agregar actividad</button>`;
}

// ---------- MENÚ ----------
function semanaMenu(f){const n=Math.floor((new Date(f+'T12:00')-new Date((S.menu?.inicio||'2026-12-07')+'T12:00'))/864e5/7);return ((n%2)+2)%2;}
function vMenu(){
  if(S.menu===undefined)return '<div class="vacio">Cargando…</div>';
  if(!S.menu?.semanas)return faltaPlan();
  vigilar('marcas/'+U.fecha,S.marcas,U.fecha);
  const w=semanaMenu(U.fecha), d=diaSem(U.fecha), dia=S.menu.semanas[w][d], mk=S.marcas[U.fecha]||{};
  const listas=S.menu.comidas.map((c,ci)=>{const x=dia[ci], m=mk['menu'+ci];const L=[...x.l];const tom=S.menu.tomar?.[ci];if(tom&&!L.some(y=>y.startsWith('Para tomar')))L.push(tom);
    return `<div class="card comida ${m?'hecho':''}"><div class="fila" style="justify-content:space-between;flex-wrap:nowrap;align-items:flex-start"><div><div class="hora muted"><b>${esc(c[0])}</b> · ${esc(c[1])}</div><h3>${esc(x.t)}</h3></div><button class="mini" data-a="editComida" data-w="${w}" data-d="${d}" data-c="${ci}">✏️</button></div>
    <ul>${L.map(y=>`<li>${y}</li>`).join('')}</ul><div class="srv">🍽️ <b>Cada uno:</b> ${x.s}</div>
    <div class="fila" style="margin-top:10px;justify-content:space-between"><label class="fila" style="cursor:pointer"><input type="checkbox" class="chk" data-a="marcar" data-id="menu${ci}" ${m?'checked':''}> <span>Ya está preparado</span></label>
    <button class="btn sec chico" data-a="comidaAlMercado" data-w="${w}" data-d="${d}" data-c="${ci}">🛒 Al mercado</button></div>${porTxt(m)}</div>`}).join('');
  return navFecha(` · menú semana ${w+1}`)+listas+
   `<div class="fila"><button class="btn sec" data-a="verSemanaMenu">📅 Ver la semana completa</button><button class="btn sec" data-a="verRecetas">📖 Recetas base</button></div>`;
}

// ---------- MERCADO ----------
function vMercado(){
  const L=[...S.mercado].sort((a,b)=>(a.cat||'').localeCompare(b.cat||'')||(a.creado||0)-(b.creado||0));
  const falta=L.filter(x=>!x.comprado).length;
  const grupos={};L.forEach(x=>{(grupos[x.cat||'Otros']??=[]).push(x)});
  return `<div class="card"><h3>🛒 Lista de mercado</h3><div class="muted">${L.length?`Faltan <b>${falta}</b> de ${L.length}. Lo que marques aparece marcado en el otro celular.`:'La lista está vacía.'}</div>
   <div class="fila" style="margin-top:10px"><input type="text" id="mNom" placeholder="¿Qué hace falta?" style="flex:2;min-width:150px"><input type="text" id="mCant" placeholder="Cantidad" style="flex:1;min-width:80px"><button class="btn" data-a="mAgregar">＋</button></div></div>`+
   Object.keys(grupos).map(g=>`<h4 class="sec">${esc(g)}</h4>`+grupos[g].map(x=>`<div class="item ${x.comprado?'hecho':''}" style="--c:${x.comprado?'#cfd6d3':'var(--verde)'}"><input type="checkbox" class="chk" data-a="mMarcar" data-id="${x.id}" ${x.comprado?'checked':''}><div class="cuerpo"><div class="tx"><b>${esc(x.nombre)}</b>${x.cant?' — '+esc(x.cant):''}</div>${porTxt(x.comprado)}</div><div class="acc"><button class="mini" data-a="mBorrar" data-id="${x.id}">🗑️</button></div></div>`).join('')).join('')+
   `<div class="card" style="margin-top:14px"><button class="btn sec full" data-a="mPlantilla">📋 Cargar la lista de la quincena</button><p class="muted" style="margin:6px 0 0">Agrega todo lo del menú de 15 días (3 adultos y 1 niña). Lo que ya esté en la lista no se repite.</p>
   <button class="btn sec full" data-a="mLimpiar">🧹 Quitar lo que ya se compró</button><button class="btn peligro full" data-a="mVaciar">Vaciar toda la lista</button></div>`;
}

// ---------- PENDIENTES ----------
const tocaHoy=(t,f)=>{ if(t.tipo!=='repite'||t.activa===false)return false; if(t.fecha&&f<t.fecha)return false; if(t.fin&&f>t.fin)return false;
  const r=t.rep||{f:'diaria'}; if(r.f==='diaria')return true; if(r.f==='semanal')return (r.dias||[]).includes(diaSem(f)); if(r.f==='mensual')return Number(f.slice(8))===Number((t.fecha||f).slice(8)); return false;};
const descRep=t=>{const r=t.rep||{};const h=t.hora?' a las '+fmt(t.hora):'';
  if(r.f==='diaria')return 'Todos los días'+h; if(r.f==='semanal')return (r.dias||[]).map(d=>DIAS[d].toLowerCase()).join(', ').replace(/^./,c=>c.toUpperCase())+h; if(r.f==='mensual')return 'Cada mes el día '+Number((t.fecha||'').slice(8))+h; return '';};
function tarjetaTarea(t,f){
  const cs=categorias(), c=cs[t.cat]||cs[7];
  const rep=t.tipo==='repite', m=rep?(t.hechos||{})[f]:t.hecha;
  const cuando=rep?'🔁 '+descRep(t):(t.fecha?(t.fecha===hoy()?'Hoy':fCorta(t.fecha))+(t.hora?' · '+fmt(t.hora):''):'');
  return `<div class="item ${m?'hecho':''}" style="--c:${c.c}"><input type="checkbox" class="chk" data-a="tMarcar" data-id="${t.id}" data-f="${f}" ${m?'checked':''}>
   <div class="cuerpo"><div class="tx"><b>${esc(t.titulo)}</b></div><div class="muted"><span class="badge" style="background:${c.c}33">${esc(c.e+' '+c.n)}</span>${esc(cuando)}</div>${t.nota?`<div class="muted">${esc(t.nota)}</div>`:''}${porTxt(m)}</div>
   <div class="acc"><button class="mini" data-a="tCal" data-id="${t.id}" title="Recordatorio">📅</button><button class="mini" data-a="tEditar" data-id="${t.id}">✏️</button></div></div>`;
}
function vTareas(){
  const cs=categorias(), h=hoy();
  const chips=`<div class="chips"><button class="cat ${U.cat==='todas'?'on':''}" data-a="tCat" data-c="todas">Todas</button>${cs.map((c,i)=>c.n?`<button class="cat ${String(U.cat)===String(i)?'on':''}" data-a="tCat" data-c="${i}"><span style="width:10px;height:10px;border-radius:5px;background:${c.c};display:inline-block"></span>${esc(c.e+' '+c.n)}</button>`:'').join('')}<button class="cat" data-a="editCats">✏️ Categorías</button></div>`;
  const T=S.tareas.filter(t=>U.cat==='todas'||String(t.cat)===String(U.cat));
  const unicas=T.filter(t=>t.tipo!=='repite'), reps=T.filter(t=>t.tipo==='repite');
  const ord=(a,b)=>(a.fecha||'').localeCompare(b.fecha||'')||(a.hora||'99').localeCompare(b.hora||'99');
  const atras=unicas.filter(t=>!t.hecha&&t.fecha&&t.fecha<h).sort(ord);
  const deHoy=[...unicas.filter(t=>t.fecha===h||(!t.fecha&&!t.hecha)||(t.hecha&&t.hecha.f===h&&t.fecha<h)),...reps.filter(t=>tocaHoy(t,h))].sort((a,b)=>(a.hora||'99').localeCompare(b.hora||'99'));
  const prox=unicas.filter(t=>!t.hecha&&t.fecha>h).sort(ord);
  const activas=reps.filter(t=>t.activa!==false), termin=[...unicas.filter(t=>t.hecha&&!(t.hecha.f===h)&&t.fecha!==h),...reps.filter(t=>t.activa===false)];
  const sec=(tit,L,f)=>L.length?`<h4 class="sec">${tit}</h4>`+L.map(t=>tarjetaTarea(t,f)).join(''):'';
  return chips+`<button class="btn full" data-a="tEditar" data-id="" style="margin:0 0 6px">＋ Nueva actividad pendiente</button>`+
    (atras.length?`<h4 class="sec" style="color:var(--rojo)">⚠️ Atrasadas</h4>`+atras.map(t=>tarjetaTarea(t,h)).join(''):'')+
    `<h4 class="sec">Hoy</h4>`+(deHoy.length?deHoy.map(t=>tarjetaTarea(t,h)).join(''):'<div class="vacio">Nada pendiente para hoy 🎉</div>')+
    sec('Próximas',prox,h)+
    (activas.length?`<h4 class="sec">🔁 Se repiten (hasta que digas)</h4>`+activas.map(t=>{const c=cs[t.cat]||cs[7];return `<div class="item" style="--c:${c.c}"><div class="cuerpo"><b>${esc(t.titulo)}</b><div class="muted">${esc(descRep(t))} · desde ${esc(fCorta(t.fecha||h))}</div></div><div class="acc"><button class="mini" data-a="tCal" data-id="${t.id}">📅</button><button class="mini" data-a="tTerminar" data-id="${t.id}">⏹️</button></div></div>`}).join(''):'')+
    (termin.length?`<h4 class="sec"><a href="#" data-a="tVerTerm">${U.verTerminadas?'▾':'▸'} Terminadas (${termin.length})</a></h4>`+(U.verTerminadas?termin.map(t=>`<div class="item hecho"><div class="cuerpo"><div class="tx">${esc(t.titulo)}</div><div class="muted">${t.tipo==='repite'?'Repetición terminada '+(t.fin?fCorta(t.fin):''):'Hecha por '+esc(t.hecha?.por||'')+' '+(t.hecha?.f?fCorta(t.hecha.f):'')}</div></div><div class="acc">${t.tipo==='repite'?`<button class="mini" data-a="tReactivar" data-id="${t.id}">↩️</button>`:''}<button class="mini" data-a="tBorrar" data-id="${t.id}">🗑️</button></div></div>`).join(''):''):'');
}

// ---------- EJERCICIO ----------
const img=(id,cls='')=>{const e=EJ[id];return `<div class="anim ${cls}" data-a="verEj" data-ej="${id}"><img src="img/ej/${e.img}-0.jpg" alt="${esc(e.n)}" loading="lazy"><img src="img/ej/${e.img}-1.jpg" alt="" loading="lazy"></div>`};
const video=id=>`https://www.youtube.com/results?search_query=${encodeURIComponent('cómo hacer '+EJ[id].n.replace(/\(.*\)/,'')+' técnica correcta')}`;
function vEjercicio(){
  const sem=semanaDe(U.fecha), semV=Math.min(12,Math.max(1,sem)), fase=faseDe(sem), d=diaSem(U.fecha);
  vigilar('ejercicio/'+U.fecha,S.ej,U.fecha);
  const log=S.ej[U.fecha]||{};
  let aviso='';
  if(sem<1)aviso=`<div class="aviso">La rutina empieza el <b>lunes ${esc(fLarga(INICIO_RUTINA).split(' ').slice(1).join(' '))}</b>. Aquí ves cómo será ese día en la semana 1.</div>`;
  if(sem>12)aviso=`<div class="aviso ok">🎉 Terminaste las 12 semanas. Sigue con la fase 3 subiendo la dificultad, y mídete para poner la nueva meta.</div>`;
  const cab=`<div class="fechaNav"><button data-a="dia" data-n="-7" title="Semana anterior">«</button><button data-a="dia" data-n="-1">‹</button><div class="f">${U.fecha===hoy()?'Hoy':esc(cap(fLarga(U.fecha)))}<small>Semana ${semV} de 12 · ${esc(fase.nombre)}${U.fecha!==hoy()?' · <a href="#" data-a="hoy">hoy</a>':''}</small></div><button data-a="dia" data-n="1">›</button><button data-a="dia" data-n="7" title="Semana siguiente">»</button></div>`;
  const reglas=`<details class="card"><summary><b>📈 Cómo funciona la rutina (léelo una vez)</b></summary><p class="muted">${esc(fase.meta)}</p><ul>${REGLAS.map(r=>`<li style="margin:6px 0">${r}</li>`).join('')}</ul>
   <p class="muted"><b>Las 3 fases:</b> ${FASES.map(f=>`semanas ${f.semanas[0]}–${f.semanas[1]}: ${esc(f.nombre.split('· ')[1])}`).join(' → ')}. Lo que necesitas: una silla firme, una mesa firme o barra baja, una mochila (para ponerle peso) y la barra del parque.</p></details>`;
  const rk=fase.dias[d];
  if(!rk){
    const txt=fase.cardio?.[d];
    return cab+aviso+(txt?`<div class="card"><h3>🚶 ${DIAS[d]}: cardio suave</h3>${img('cardio','grande')}<p>${esc(txt)}</p><label class="fila"><input type="checkbox" class="chk" data-a="ejHecho" ${log.hecho?'checked':''}> Hecho</label>${porTxt(log.hecho)}</div>`
      :`<div class="card"><h3>😴 ${DIAS[d]}: descanso</h3><p>Hoy el músculo crece. Si quieres, camina con la familia y haz los estiramientos de abajo.</p></div>`)+
      `<div class="card lista-mini"><h3>🧘 Estiramientos (5 min)</h3>${ESTIRAMIENTO.map(x=>`<div class="ej">${img(x.ej)}<div><b>${esc(EJ[x.ej].n)}</b> · ${esc(x.r)}</div></div>`).join('')}</div>`+reglas;
  }
  const R=fase.rutinas[rk];
  const ult=S.ejUlt||{};
  const items=R.lista.map((x,i)=>{const e=EJ[x.ej], key=rk+i+'_'+x.ej, s=seriesAjustadas(x.s,semV), val=(log[key]?.s)||[];
    const u=ult[x.ej], prev=u?(u.f===U.fecha?u.ant:u):null;
    return `<div class="card"><div class="ej">${img(x.ej)}<div><div class="muted">${i+1} de ${R.lista.length} · ${esc(e.m)}</div><h3 style="margin:0">${esc(e.n)}</h3>
      <div class="dosis">${s} ${x.ej==='cardio'||/ronda|Remate/.test(x.nota)?'rondas':'series'} × ${esc(x.r)}</div>${x.d?`<div class="muted">Descanso: ${x.d} s</div>`:''}</div></div>
      ${x.nota?`<div class="aviso" style="margin:8px 0 0">${esc(x.nota)}</div>`:''}
      <details><summary>¿Cómo se hace?</summary><p style="margin:6px 0">${esc(e.t)}</p><a class="btn sec chico" href="${video(x.ej)}" target="_blank" rel="noopener">▶️ Ver videos</a></details>
      <div class="muted" style="margin-top:8px">Anota cuántas hiciste en cada serie:</div>
      <div class="series">${Array.from({length:s},(_,k)=>`<input type="number" inputmode="numeric" min="0" placeholder="S${k+1}" value="${val[k]??''}" data-c="ejSerie" data-key="${key}" data-ej="${x.ej}" data-k="${k}" data-n="${s}">`).join('')}
      ${x.d?`<button class="btn sec chico" data-a="crono" data-s="${x.d}">⏱️ ${x.d} s</button>`:''}</div>
      ${prev?`<div class="muted" style="margin-top:6px">La vez pasada (${esc(fCorta(prev.f))}): <b>${prev.s.filter(v=>v!==null&&v!=='').join(' · ')||'—'}</b></div>`:''}</div>`}).join('');
  return cab+aviso+`<div class="card" style="background:var(--verde2)"><h3>💪 ${esc(R.titulo)}</h3><div class="muted">${esc(fase.nombre)} · unos 45 minutos con calentamiento</div></div>`+
   `<div class="card lista-mini"><h3>🔥 Calentamiento (5 min)</h3>${CALENTAMIENTO.map(x=>`<div class="ej">${img(x.ej)}<div><b>${esc(EJ[x.ej].n)}</b> · ${esc(x.r)}</div></div>`).join('')}</div>`+
   items+
   `<div class="card lista-mini"><h3>🧘 Al terminar: estiramientos (5 min)</h3>${ESTIRAMIENTO.map(x=>`<div class="ej">${img(x.ej)}<div><b>${esc(EJ[x.ej].n)}</b> · ${esc(x.r)}</div></div>`).join('')}</div>`+
   `<div class="card"><label class="fila" style="cursor:pointer"><input type="checkbox" class="chk" data-a="ejHecho" ${log.hecho?'checked':''}> <b>Terminé el entreno de hoy</b></label>${porTxt(log.hecho)}</div>`+reglas;
}

// ---------- REDES ----------
const canales=()=>S.redes?.canales||[];
const ICO={largo:'🎬',short:'📱',reel:'📱',tiktok:'📱',post:'📝',historia:'⭕',comunidad:'💬'};
const hCorta=t=>fmt(t).replace(':00','').replace(' ',' ');
let redesCreando=false;
function vRedes(){
  if(S.redes===undefined)return '<div class="vacio">Cargando…</div>';
  if(!S.redes?.canales){ if(!redesCreando){redesCreando=true;db.set('config/redes',{canales:canalesIniciales()},false);} return '<div class="vacio">Preparando el calendario…</div>'; }
  const C=canales(), sel=C.filter(c=>U.rCanal==='todos'||U.rCanal===c.id);
  const chips=`<div class="chips"><button class="cat ${U.rCanal==='todos'?'on':''}" data-a="rCanal" data-c="todos">Todos</button>${C.map(c=>`<button class="cat ${U.rCanal===c.id?'on':''}" data-a="rCanal" data-c="${c.id}"><span style="width:10px;height:10px;border-radius:5px;background:${c.color};display:inline-block"></span>${esc(c.nombre)}</button>`).join('')}</div>`;
  const segV=`<div class="seg"><button class="${U.rVista==='hoy'?'on':''}" data-a="rVista" data-v="hoy">📋 Día</button><button class="${U.rVista==='semana'?'on':''}" data-a="rVista" data-v="semana">🗓️ Semana</button></div>`;
  const pie=`<div class="card" style="margin-top:14px"><button class="btn sec full" data-a="rCanales">⚙️ Nombres y tipo de los 5 canales</button><button class="btn sec full" data-a="rRecord">🔔 Avisos en el celular (Google Calendar)</button></div>`+
    sel.map(c=>`<details class="card"><summary><b>💡 ¿Por qué estos días y horas? · ${esc(c.nombre)}</b></summary><p>${esc(TIPOS_CANAL[c.tipo]?.porque||'')}</p><p class="muted">Son horas de Colombia y un punto de partida. Después de un mes con videos, en <b>YouTube Studio → Estadísticas → Audiencia → «Cuándo están conectados tus espectadores»</b> se ve la hora real de su público: ahí se ajustan tocando cada hora.</p></details>`).join('');
  if(U.rVista==='semana'){
    const hd=diaSem(hoy());
    return segV+chips+sel.map(c=>{
      const H=c.horario||[];
      const celda=(d,r)=>H.filter(s=>s.d===d&&s.red===r).sort((a,b)=>mins(a.h)-mins(b.h)).map(s=>`<div class="rs" data-a="rEditar" data-c="${c.id}" data-id="${s.id}">${ICO[s.que]||'•'} ${hCorta(s.h)}</div>`).join('')||'<span class="muted">—</span>';
      return `<div class="card" style="border-left:6px solid ${c.color};padding:10px"><h3>${esc(c.nombre)} <small class="muted" style="font-weight:400">${esc(TIPOS_CANAL[c.tipo]?.n||'')}</small></h3>
       <div style="overflow-x:auto"><table class="sem rsem"><tr><th></th>${Object.values(REDES).map(r=>`<th>${r.e}<br>${r.n}</th>`).join('')}</tr>
       ${DIAS.map((x,d)=>`<tr${d===hd?' class="hoyF"':''}><th>${x.slice(0,3)}</th>${Object.keys(REDES).map(r=>`<td>${celda(d,r)}</td>`).join('')}</tr>`).join('')}</table></div>
       <div class="muted" style="margin-top:6px">🎬 video largo · 📱 Short/Reel · 📝 publicación · 💬 Comunidad · ⭕ historia. Toca una hora para verla o cambiarla.</div>
       <button class="btn sec chico" style="margin-top:6px" data-a="rEditar" data-c="${c.id}" data-id="">＋ Agregar</button></div>`;}).join('')+pie;
  }
  vigilar('marcas/'+U.fecha,S.marcas,U.fecha);
  const d=diaSem(U.fecha), mk=S.marcas[U.fecha]||{}, todos=U.rCanal==='todos';
  const L=sel.flatMap(c=>(c.horario||[]).filter(s=>s.d===d).map(s=>({...s,c}))).sort((a,b)=>mins(a.h)-mins(b.h)||a.c.id.localeCompare(b.c.id));
  const k=s=>'r_'+s.c.id+'_'+s.id, hechas=L.filter(s=>mk[k(s)]).length, ahora=mins(ahoraHM()), esHoy=U.fecha===hoy();
  let ya=false;
  return segV+chips+navFecha()+barra(hechas,L.length)+
    (L.length?L.map(s=>{const m=mk[k(s)], r=REDES[s.red]||{}; const sig=esHoy&&!m&&!ya&&mins(s.h)>=ahora-30; if(sig)ya=true;
      return `<div class="item ${m?'hecho':''}" style="--c:${s.c.color};${sig?'box-shadow:0 0 0 2px var(--verde)':''}"><input type="checkbox" class="chk" data-a="marcar" data-id="${k(s)}" ${m?'checked':''}>
       <div class="cuerpo"><div class="hora">${sig?'▶ SIGUE · ':''}${fmt(s.h)} · <span style="color:${r.c}">${r.e} ${r.n}</span></div><div class="tx"><b>${esc(QUE[s.que]||s.que)}</b>${todos?` <span class="badge" style="background:${s.c.color}26">${esc(s.c.nombre)}</span>`:''}</div>${s.nota?`<div class="muted">${esc(s.nota)}</div>`:''}${porTxt(m)}</div>
       <div class="acc"><button class="mini" data-a="rEditar" data-c="${s.c.id}" data-id="${s.id}">✏️</button></div></div>`}).join(''):'<div class="vacio">Nada que publicar este día.</div>')+pie;
}
function guardarCanales(L){ return db.set('config/redes',{canales:L},false); }
function icsRedes(lista){
  const z=(fe,m)=>{const d=new Date(fe+'T00:00:00-05:00');d.setMinutes(d.getMinutes()+m);return d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'};
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Familia Valencia Moreno//Redes//ES','X-WR-CALNAME:Redes sociales'];
  const st=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z', limpio=t=>String(t).replace(/[,;\\]/g,' ').replace(/\n/g,' ');
  lista.forEach(c=>(c.horario||[]).forEach(s=>{ let f=hoy(); for(let i=0;i<7&&diaSem(f)!==s.d;i++)f=addDias(f,1); const ini=mins(s.h), r=REDES[s.red]||{};
    L.push('BEGIN:VEVENT','UID:'+c.id+'-'+s.id+'-'+st+'@fvm','DTSTAMP:'+st,'SUMMARY:'+limpio(`${c.nombre}: ${(QUE[s.que]||s.que).replace(/^\S+\s/,'')} (${r.n})`),'DESCRIPTION:'+limpio(s.nota||''),
      'DTSTART:'+z(f,ini),'DTEND:'+z(f,ini+15),'RRULE:FREQ=WEEKLY;BYDAY='+BYDAY[s.d],'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+limpio(c.nombre),'TRIGGER:-PT10M','END:VALARM','END:VEVENT'); }));
  L.push('END:VCALENDAR');
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([L.join('\r\n')],{type:'text/calendar'})); a.download='redes-'+(lista.length===1?lista[0].nombre.replace(/\W+/g,'-').toLowerCase():'5-canales')+'.ics'; a.click();
}

// ================= modal =================
function abrir(html){ $('#modal').innerHTML=html; $('#velo').style.display='flex'; }
function cerrar(){ $('#velo').style.display='none'; $('#modal').innerHTML=''; }
$('#velo').addEventListener('click',e=>{ if(e.target.id==='velo')cerrar(); });
const diasPicker=(sel=[],name='dia')=>`<div class="dias">${DCORTO.map((x,i)=>`<label><input type="checkbox" name="${name}" value="${i}" ${sel.includes(i)?'checked':''}><span>${x}</span></label>`).join('')}</div>`;
const leerDias=(name='dia')=>[...document.querySelectorAll(`input[name=${name}]:checked`)].map(i=>+i.value);

// ================= recordatorios (calendario) =================
const BYDAY=['MO','TU','WE','TH','FR','SA','SU'];
function rrule(t){ if(t.tipo!=='repite')return ''; const r=t.rep||{}; if(r.f==='diaria')return 'RRULE:FREQ=DAILY'; if(r.f==='semanal')return 'RRULE:FREQ=WEEKLY;BYDAY='+(r.dias||[]).map(d=>BYDAY[d]).join(','); if(r.f==='mensual')return 'RRULE:FREQ=MONTHLY'; return ''; }
function primeraFecha(t){ let f=t.fecha||hoy(); if(t.tipo==='repite'&&t.rep?.f==='semanal'&&(t.rep.dias||[]).length){ for(let i=0;i<7&&!t.rep.dias.includes(diaSem(f));i++) f=addDias(f,1);} return f; }
function linkGoogle(t){
  const f=primeraFecha(t).replace(/-/g,''); let dates;
  if(t.hora){ const ini=mins(t.hora), fin=ini+(+t.dur||30); const hm=m=>pad(Math.floor(m/60)%24)+pad(m%60)+'00'; dates=`${f}T${hm(ini)}/${fin>=1440?addDias(primeraFecha(t),1).replace(/-/g,''):f}T${hm(fin)}`; }
  else dates=`${f}/${addDias(primeraFecha(t),1).replace(/-/g,'')}`;
  const c=categorias()[t.cat]||{}; const p=new URLSearchParams({action:'TEMPLATE',text:t.titulo,dates,details:`${c.e||''} ${c.n||''} · Familia Valencia Moreno${t.nota?'\n'+t.nota:''}`,ctz:'America/Bogota'});
  const r=rrule(t); if(r)p.set('recur',r);
  return 'https://calendar.google.com/calendar/render?'+p.toString();
}
function ics(t){
  const f=primeraFecha(t); const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Familia Valencia Moreno//ES','BEGIN:VEVENT','UID:'+t.id+'@fvm','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','SUMMARY:'+t.titulo.replace(/[,;]/g,' ')];
  if(t.hora){ const z=(fe,m)=>{const d=new Date(fe+'T00:00:00-05:00');d.setMinutes(d.getMinutes()+m);return d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'}; const ini=mins(t.hora); L.push('DTSTART:'+z(f,ini),'DTEND:'+z(f,ini+(+t.dur||30))); }
  else L.push('DTSTART;VALUE=DATE:'+f.replace(/-/g,''),'DTEND;VALUE=DATE:'+addDias(f,1).replace(/-/g,''));
  const r=rrule(t); if(r)L.push(r);
  L.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+t.titulo.replace(/[,;]/g,' '),t.hora?'TRIGGER:-PT10M':'TRIGGER:PT7H','END:VALARM','END:VEVENT','END:VCALENDAR');
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([L.join('\r\n')],{type:'text/calendar'})); a.download='recordatorio.ics'; a.click();
}
function modalCalendario(t,nueva){
  abrir(`<h2>${nueva?'✅ ¡Guardada!':'📅 Recordatorio'}</h2><p><b>${esc(t.titulo)}</b><br><span class="muted">${t.tipo==='repite'?esc(descRep(t))+' · hasta que digas':esc(fLarga(primeraFecha(t)))+(t.hora?' a las '+fmt(t.hora):' (todo el día)')}</span></p>
   <p>${nueva?'Ahora ponle el recordatorio en el calendario del celular:':'Agrégalo al calendario de este celular:'}</p>
   <a class="btn full" href="${linkGoogle(t)}" target="_blank" rel="noopener" data-a="calHecho" data-id="${t.id}">📅 Agregar a Google Calendar</a>
   <button class="btn sec full" data-a="calIcs" data-id="${t.id}">Otro calendario (iPhone): descargar archivo</button>
   <p class="muted">En Google Calendar revisa la hora y toca <b>Guardar</b>. El aviso llega al celular donde lo guardes: si tu esposa también lo quiere, que toque 📅 en su celular.${t.tipo==='repite'?' Cuando termines esta actividad aquí, bórrala también del calendario («todos los eventos»).':''}</p>
   <button class="btn sec full" data-a="cerrar">Listo</button>`);
}

// ================= acciones =================
const A={
  ir:e=>{U.sec=e.dataset.s;localStorage.setItem('fvm_sec',U.sec);window.scrollTo(0,0);pintar();},
  dia:e=>{U.fecha=addDias(U.fecha,+e.dataset.n);pintar();},
  hoy:()=>{U.fecha=hoy();pintar();},
  quien:e=>{U.quien=e.dataset.q;pintar();},
  vista:e=>{U.vista=e.dataset.v;pintar();},
  cerrar,
  cambiarModo:()=>abrir(`<h2>¿La niña está en…?</h2><p class="muted">Cambia el horario de la niña, el del perro y el tuyo en las mañanas. Se cambia en los dos celulares.</p><button class="btn full" data-a="setModo" data-m="vac">🏖️ Vacaciones</button><button class="btn full" data-a="setModo" data-m="col">🎒 Colegio</button>`),
  setModo:e=>{db.set('config/general',{modo:e.dataset.m});cerrar();},
  marcar:e=>{const v=e.checked?marcaNueva():BORRAR;db.set('marcas/'+U.fecha,{[e.dataset.id]:v});},
  editBloque:e=>{
    const b=(S.plan?.bloques||[]).find(x=>x.id===e.dataset.id)||{id:'',quien:U.quien==='todos'?'yo':U.quien,dias:[diaSem(U.fecha)],ini:'08:00',fin:'09:00',tipo:U.quien==='todos'?'yo':U.quien,texto:'',modo:'siempre'};
    abrir(`<h2>${b.id?'Actividad':'Nueva actividad'}</h2>
     <label class="campo">¿Qué se hace?</label><textarea id="bTx">${esc(b.texto)}</textarea>
     <div class="fila"><div style="flex:1"><label class="campo">Empieza</label><input type="time" id="bIni" value="${hhmm(b.ini)}"></div><div style="flex:1"><label class="campo">Termina</label><input type="time" id="bFin" value="${hhmm(b.fin)}"></div></div>
     <label class="campo">Días</label>${diasPicker(b.dias)}
     <div class="fila"><div style="flex:1"><label class="campo">De quién</label><select id="bQ">${Object.entries(QUIEN).map(([k,v])=>`<option value="${k}" ${b.quien===k?'selected':''}>${v}</option>`).join('')}</select></div>
     <div style="flex:1"><label class="campo">Color</label><select id="bT">${Object.entries(TIPOS).map(([k,v])=>`<option value="${k}" ${b.tipo===k?'selected':''}>${v}</option>`).join('')}</select></div></div>
     <label class="campo">¿Cuándo aplica?</label><select id="bM"><option value="siempre" ${b.modo==='siempre'?'selected':''}>Siempre</option><option value="vac" ${b.modo==='vac'?'selected':''}>Solo en vacaciones de la niña</option><option value="col" ${b.modo==='col'?'selected':''}>Solo en época de colegio</option></select>
     <button class="btn full" data-a="guardarBloque" data-id="${b.id}">Guardar</button>${b.id?`<button class="btn peligro full" data-a="borrarBloque" data-id="${b.id}">Borrar actividad</button>`:''}<button class="btn sec full" data-a="cerrar">Cancelar</button>`);
  },
  guardarBloque:e=>{
    const tx=$('#bTx').value.trim(), dias=leerDias(); if(!tx)return alert('Escribe qué se hace.'); if(!dias.length)return alert('Elige al menos un día.');
    if(mins($('#bFin').value)<=mins($('#bIni').value))return alert('La hora de terminar debe ser después de la de empezar.');
    const nb={id:e.dataset.id||'b'+db.nuevoId(),texto:tx,ini:$('#bIni').value,fin:$('#bFin').value,dias,quien:$('#bQ').value,tipo:$('#bT').value,modo:$('#bM').value};
    const L=[...(S.plan.bloques||[])]; const i=L.findIndex(x=>x.id===nb.id); if(i>=0)L[i]=nb; else L.push(nb);
    db.set('config/plan',{bloques:L}); cerrar();
  },
  borrarBloque:e=>{ if(!confirm('¿Borrar esta actividad de todos los días donde aparece?'))return; db.set('config/plan',{bloques:S.plan.bloques.filter(x=>x.id!==e.dataset.id)}); cerrar(); },
  editComida:e=>{const x=S.menu.semanas[e.dataset.w][e.dataset.d][e.dataset.c];
    abrir(`<h2>Cambiar comida</h2><p class="muted">${esc(S.menu.comidas[e.dataset.c][0])} del ${DIAS[e.dataset.d].toLowerCase()}, semana ${+e.dataset.w+1} del menú (se repite cada 2 semanas).</p>
     <label class="campo">Plato</label><input type="text" id="cT" value="${esc(x.t)}"><label class="campo">Ingredientes (uno por línea)</label><textarea id="cL" style="min-height:140px">${esc(x.l.join('\n'))}</textarea>
     <label class="campo">Cuánto le toca a cada uno</label><textarea id="cS">${esc(x.s)}</textarea>
     <button class="btn full" data-a="guardarComida" data-w="${e.dataset.w}" data-d="${e.dataset.d}" data-c="${e.dataset.c}">Guardar</button><button class="btn sec full" data-a="cerrar">Cancelar</button>`);},
  guardarComida:e=>{const sem=JSON.parse(JSON.stringify(S.menu.semanas));sem[e.dataset.w][e.dataset.d][e.dataset.c]={t:$('#cT').value.trim(),l:$('#cL').value.split('\n').map(s=>s.trim()).filter(Boolean),s:$('#cS').value.trim()};db.set('config/menu',{semanas:sem});cerrar();},
  comidaAlMercado:async e=>{const x=S.menu.semanas[e.dataset.w][e.dataset.d][e.dataset.c];
    if(!confirm('¿Agregar a la lista de mercado los ingredientes de «'+x.t+'»?'))return;
    for(const l of x.l){ await db.set('mercado/'+db.nuevoId(),{nombre:l.replace(/<[^>]+>/g,''),cant:'',cat:'Para: '+x.t,creado:Date.now(),comprado:null},false); }
    alert('Listo: '+x.l.length+' cosas agregadas a la lista de mercado.');},
  verSemanaMenu:()=>{const w=semanaMenu(U.fecha),W=S.menu.semanas[w];
    abrir(`<h2>Menú · semana ${w+1}</h2><p class="muted">Desliza de lado. Las semanas 1 y 2 se van turnando.</p><div style="overflow-x:auto"><table class="sem"><tr><th></th>${DIAS.map(d=>`<th>${d}</th>`).join('')}</tr>${S.menu.comidas.map((c,ci)=>`<tr><th>${esc(c[0])}<br><small>${esc(c[1])}</small></th>${W.map(dia=>`<td><b>${esc(dia[ci].t)}</b></td>`).join('')}</tr>`).join('')}</table></div><button class="btn sec full" data-a="cerrar">Cerrar</button>`);},
  verRecetas:()=>abrir(`<h2>📖 Recetas base</h2>${(S.menu.base||[]).map(x=>`<div class="card"><b>${esc(x[0])}</b><div>${x[1]}</div></div>`).join('')}<button class="btn sec full" data-a="cerrar">Cerrar</button>`),
  mAgregar:()=>{const n=$('#mNom').value.trim(); if(!n)return; db.set('mercado/'+db.nuevoId(),{nombre:n,cant:$('#mCant').value.trim(),cat:'Agregado a mano',creado:Date.now(),comprado:null},false); $('#mNom').value='';$('#mCant').value='';$('#mNom').focus();},
  mMarcar:e=>db.set('mercado/'+e.dataset.id,{comprado:e.checked?marcaNueva():null}),
  mBorrar:e=>db.del('mercado/'+e.dataset.id),
  mPlantilla:async()=>{const P=S.plantilla?.items||[]; if(!P.length)return alert('Primero carga el plan inicial (⚙️ Ajustes).');
    const ya=new Set(S.mercado.map(x=>x.nombre.toLowerCase())); const nuevos=P.filter(x=>!ya.has(x.nombre.toLowerCase()));
    if(!nuevos.length)return alert('Todo lo de la quincena ya está en la lista.');
    let t=Date.now(); for(const x of nuevos) await db.set('mercado/'+db.nuevoId(),{nombre:x.nombre,cant:x.cant+' '+x.unidad,cat:x.cat,creado:t++,comprado:null},false);},
  mLimpiar:async()=>{const L=S.mercado.filter(x=>x.comprado); if(!L.length)return alert('No hay nada marcado como comprado.'); if(!confirm('¿Quitar '+L.length+' cosas ya compradas?'))return; for(const x of L) await db.del('mercado/'+x.id);},
  mVaciar:async()=>{ if(!S.mercado.length)return; if(!confirm('¿Borrar TODA la lista de mercado ('+S.mercado.length+' cosas)? Se borra en los dos celulares.'))return; for(const x of S.mercado) await db.del('mercado/'+x.id);},
  tCat:e=>{U.cat=e.dataset.c;pintar();},
  tVerTerm:()=>{U.verTerminadas=!U.verTerminadas;pintar();},
  tMarcar:e=>{const t=S.tareas.find(x=>x.id===e.dataset.id); if(!t)return;
    if(t.tipo==='repite') db.set('tareas/'+t.id,{hechos:{[e.dataset.f]:e.checked?marcaNueva():BORRAR}}); else db.set('tareas/'+t.id,{hecha:e.checked?marcaNueva():null});},
  tEditar:e=>{const cs=categorias();const t=S.tareas.find(x=>x.id===e.dataset.id)||{id:'',titulo:'',cat:U.cat==='todas'?'':+U.cat,tipo:'unica',fecha:hoy(),hora:'',dur:30,rep:{f:'semanal',dias:[diaSem(hoy())]},nota:''};
    abrir(`<h2>${t.id?'Cambiar actividad':'Nueva actividad pendiente'}</h2>
     <label class="campo">¿Qué hay que hacer?</label><input type="text" id="tT" value="${esc(t.titulo)}" placeholder="Ej.: Pagar el internet">
     <label class="campo">Categoría</label><select id="tC"><option value="">— Elige una —</option>${cs.map((c,i)=>c.n?`<option value="${i}" ${t.cat===i?'selected':''}>${esc(c.e+' '+c.n)}</option>`:'').join('')}</select>
     <label class="campo">¿Se repite?</label><div class="seg" id="tTipo"><button class="${t.tipo!=='repite'?'on':''}" data-a="tTipo" data-v="unica">Una sola vez</button><button class="${t.tipo==='repite'?'on':''}" data-a="tTipo" data-v="repite">🔁 Se repite hasta que yo diga</button></div>
     <div id="tRep" style="display:${t.tipo==='repite'?'block':'none'}"><label class="campo">¿Cada cuánto?</label><select id="tF"><option value="diaria" ${t.rep?.f==='diaria'?'selected':''}>Todos los días</option><option value="semanal" ${t.rep?.f==='semanal'?'selected':''}>Algunos días de la semana</option><option value="mensual" ${t.rep?.f==='mensual'?'selected':''}>Una vez al mes (mismo día)</option></select>
       <div id="tDias" style="margin-top:8px">${diasPicker(t.rep?.dias||[])}</div></div>
     <div class="fila"><div style="flex:1"><label class="campo" id="tFL">${t.tipo==='repite'?'Desde':'Fecha'}</label><input type="date" id="tFe" value="${t.fecha||hoy()}"></div><div style="flex:1"><label class="campo">Hora del aviso</label><input type="time" id="tH" value="${t.hora||''}"></div></div>
     <label class="campo">Nota (opcional)</label><input type="text" id="tN" value="${esc(t.nota||'')}">
     <p class="muted">Siempre lleva recordatorio: al guardar te sale el botón para ponerlo en el calendario del celular. Sin hora, el aviso es de todo el día.</p>
     <button class="btn full" data-a="tGuardar" data-id="${t.id}">Guardar</button>${t.id?`<button class="btn peligro full" data-a="tBorrar" data-id="${t.id}">Borrar</button>`:''}<button class="btn sec full" data-a="cerrar">Cancelar</button>`);
    $('#tF').onchange=()=>{$('#tDias').style.display=$('#tF').value==='semanal'?'block':'none'}; $('#tF').onchange();},
  tTipo:e=>{document.querySelectorAll('#tTipo button').forEach(b=>b.classList.toggle('on',b===e));$('#tRep').style.display=e.dataset.v==='repite'?'block':'none';$('#tFL').textContent=e.dataset.v==='repite'?'Desde':'Fecha';},
  tGuardar:async e=>{
    const titulo=$('#tT').value.trim(), cat=$('#tC').value, tipo=document.querySelector('#tTipo .on').dataset.v;
    if(!titulo)return alert('Escribe qué hay que hacer.'); if(cat==='')return alert('Elige una categoría.');
    const rep={f:$('#tF').value,dias:leerDias()}; if(tipo==='repite'&&rep.f==='semanal'&&!rep.dias.length)return alert('Elige los días en que se repite.');
    const id=e.dataset.id||db.nuevoId(); const viejo=S.tareas.find(x=>x.id===id)||{};
    const t={titulo,cat:+cat,tipo,fecha:$('#tFe').value||hoy(),hora:$('#tH').value,dur:30,rep:tipo==='repite'?rep:null,nota:$('#tN').value.trim(),activa:viejo.activa??true,fin:viejo.fin??null,hecha:viejo.hecha??null,creadoPor:viejo.creadoPor||yo(),creado:viejo.creado||Date.now()};
    await db.set('tareas/'+id,t); modalCalendario({...t,id},!e.dataset.id);},
  tBorrar:e=>{ if(!confirm('¿Borrar esta actividad? (Si la pusiste en el calendario, bórrala allá también.)'))return; db.del('tareas/'+e.dataset.id); cerrar(); },
  tTerminar:e=>{const t=S.tareas.find(x=>x.id===e.dataset.id); if(!confirm('¿Dejar de repetir «'+t.titulo+'»? Recuerda borrarla también del calendario del celular (eligiendo «todos los eventos»).'))return; db.set('tareas/'+t.id,{activa:false,fin:hoy()});},
  tReactivar:e=>db.set('tareas/'+e.dataset.id,{activa:true,fin:null}),
  tCal:e=>modalCalendario(S.tareas.find(x=>x.id===e.dataset.id),false),
  calHecho:()=>setTimeout(cerrar,400),
  calIcs:e=>ics(S.tareas.find(x=>x.id===e.dataset.id)),
  editCats:()=>{const cs=categorias(); abrir(`<h2>Categorías (hasta 8)</h2><p class="muted">Cambia el nombre o el emoji. Deja el nombre vacío para no usar ese espacio.</p>${cs.map((c,i)=>`<div class="fila" style="margin:6px 0"><span style="width:14px;height:34px;border-radius:6px;background:${c.c}"></span><input type="text" id="ce${i}" value="${esc(c.e)}" style="width:56px;text-align:center"><input type="text" id="cn${i}" value="${esc(c.n)}" placeholder="(vacío)" style="flex:1"></div>`).join('')}<button class="btn full" data-a="guardarCats">Guardar</button><button class="btn sec full" data-a="cerrar">Cancelar</button>`);},
  guardarCats:()=>{const cs=categorias().map((c,i)=>({e:$('#ce'+i).value.trim()||'•',n:$('#cn'+i).value.trim(),c:c.c})); db.set('config/general',{categorias:cs}); cerrar();},
  rCanal:e=>{U.rCanal=e.dataset.c;localStorage.setItem('fvm_rcanal',U.rCanal);pintar();},
  rVista:e=>{U.rVista=e.dataset.v;pintar();},
  rEditar:e=>{const c=canales().find(x=>x.id===e.dataset.c); if(!c)return; const s=(c.horario||[]).find(x=>x.id===e.dataset.id)||{id:'',d:diaSem(U.fecha),h:'18:00',red:'yt',que:'short',nota:''};
    abrir(`<h2>${s.id?'Publicación':'Nueva publicación'} · ${esc(c.nombre)}</h2><p class="muted">Se repite cada semana.</p>
     <div class="fila"><div style="flex:1"><label class="campo">Día</label><select id="rD">${DIAS.map((x,i)=>`<option value="${i}" ${s.d===i?'selected':''}>${x}</option>`).join('')}</select></div><div style="flex:1"><label class="campo">Hora</label><input type="time" id="rH" value="${hhmm(s.h)}"></div></div>
     <div class="fila"><div style="flex:1"><label class="campo">Red</label><select id="rR">${Object.entries(REDES).map(([k,r])=>`<option value="${k}" ${s.red===k?'selected':''}>${r.e} ${r.n}</option>`).join('')}</select></div><div style="flex:1"><label class="campo">Qué se sube</label><select id="rQ">${Object.entries(QUE).map(([k,v])=>`<option value="${k}" ${s.que===k?'selected':''}>${v}</option>`).join('')}</select></div></div>
     <label class="campo">Nota o idea</label><textarea id="rN">${esc(s.nota||'')}</textarea>
     <button class="btn full" data-a="rGuardar" data-c="${c.id}" data-id="${s.id}">Guardar</button>${s.id?`<button class="btn peligro full" data-a="rBorrar" data-c="${c.id}" data-id="${s.id}">Quitar del calendario</button>`:''}<button class="btn sec full" data-a="cerrar">Cancelar</button>`);},
  rGuardar:e=>{const L=JSON.parse(JSON.stringify(canales())), c=L.find(x=>x.id===e.dataset.c); if(!$('#rH').value)return alert('Pon la hora.');
    const ns={id:e.dataset.id||'s'+db.nuevoId(),d:+$('#rD').value,h:$('#rH').value,red:$('#rR').value,que:$('#rQ').value,nota:$('#rN').value.trim()};
    const i=c.horario.findIndex(x=>x.id===ns.id); if(i>=0)c.horario[i]=ns; else c.horario.push(ns); guardarCanales(L); cerrar();},
  rBorrar:e=>{ if(!confirm('¿Quitar esta publicación del calendario semanal?'))return; const L=JSON.parse(JSON.stringify(canales())), c=L.find(x=>x.id===e.dataset.c); c.horario=c.horario.filter(x=>x.id!==e.dataset.id); guardarCanales(L); cerrar(); },
  rCanales:()=>abrir(`<h2>⚙️ Los 5 canales</h2><p class="muted">Ponle nombre a cada canal y elige su tipo de contenido. Al cambiar el tipo, su horario se cambia por el recomendado para ese tipo.</p>
    ${canales().map((c,i)=>`<div class="card" style="border-left:6px solid ${c.color}"><div class="fila"><input type="color" id="kc${i}" value="${c.color}" style="width:46px;height:40px;border:0;background:none;padding:0"><input type="text" id="kn${i}" value="${esc(c.nombre)}" style="flex:1"></div>
     <select id="kt${i}" style="margin-top:8px">${Object.entries(TIPOS_CANAL).map(([k,t])=>`<option value="${k}" ${c.tipo===k?'selected':''}>${t.n}</option>`).join('')}</select>
     <button class="btn sec chico" style="margin-top:8px" data-a="rReset" data-i="${i}">↺ Volver al horario recomendado</button></div>`).join('')}
    <button class="btn full" data-a="rGuardarCanales">Guardar</button><button class="btn sec full" data-a="cerrar">Cancelar</button>`),
  rGuardarCanales:()=>{const L=JSON.parse(JSON.stringify(canales())); const cambian=[];
    L.forEach((c,i)=>{c.nombre=$('#kn'+i).value.trim()||c.nombre; c.color=$('#kc'+i).value; const t=$('#kt'+i).value; if(t!==c.tipo){cambian.push(c.nombre);c.tipo=t;c.horario=horarioDe(t);}});
    if(cambian.length&&!confirm('Cambia el tipo de: '+cambian.join(', ')+'. Su horario se reemplaza por el recomendado (se pierden los cambios que le hayas hecho a mano). ¿Seguir?'))return;
    guardarCanales(L); cerrar();},
  rReset:e=>{const L=JSON.parse(JSON.stringify(canales())), c=L[+e.dataset.i]; if(!confirm('¿Volver al horario recomendado para «'+c.nombre+'»? Se pierden los cambios hechos a mano en ese canal.'))return; c.horario=horarioDe(c.tipo); guardarCanales(L); cerrar();},
  rRecord:()=>{const C=canales(); abrir(`<h2>🔔 Avisos en el celular</h2><p>Descarga los horarios como archivo de calendario. Cada publicación queda como evento que se repite cada semana, con aviso <b>10 minutos antes</b>.</p>
    ${C.map((c,i)=>`<button class="btn sec full" data-a="rIcs" data-i="${i}">📥 ${esc(c.nombre)} (${(c.horario||[]).length} por semana)</button>`).join('')}
    <button class="btn sec full" data-a="rIcs" data-i="todos">📥 Los 5 canales juntos</button>
    <details class="card" style="margin-top:10px"><summary><b>Cómo meterlo en Google Calendar (en el computador)</b></summary><ol>
     <li>Descarga el archivo con el botón de arriba (queda en <b>Descargas</b>).</li><li>Abre <b>calendar.google.com</b> con tu correo.</li>
     <li>Toca el engranaje ⚙️ (arriba a la derecha) → <b>Configuración</b>.</li><li>A la izquierda: <b>Importar y exportar</b>.</li>
     <li><b>Seleccionar archivo de tu computadora</b> → elige el archivo → <b>Importar</b>.</li></ol>
     <p class="muted">Los avisos llegan a todos los celulares donde esté ese correo de Google. Si después cambias horas aquí, hay que borrar los eventos viejos y volver a importar. Consejo: importa solo los canales que ya estés publicando, para no recibir avisos de más.</p></details>
    <button class="btn sec full" data-a="cerrar">Cerrar</button>`);},
  rIcs:e=>{const C=canales(); icsRedes(e.dataset.i==='todos'?C:[C[+e.dataset.i]]);},
  verEj:e=>{const x=EJ[e.dataset.ej]; abrir(`<h2>${esc(x.n)}</h2>${img(e.dataset.ej,'grande')}<p class="muted">${esc(x.m)}</p><p>${esc(x.t)}</p><a class="btn full" href="${video(e.dataset.ej)}" target="_blank" rel="noopener">▶️ Ver videos de cómo se hace</a><button class="btn sec full" data-a="cerrar">Cerrar</button>`);},
  ejHecho:e=>db.set('ejercicio/'+U.fecha,{hecho:e.checked?marcaNueva():null}),
  crono:e=>iniciarCrono(+e.dataset.s),
  cronoMas:()=>{cronoFin+=15000;},
  cronoParar:()=>pararCrono(),
  ajustes:()=>{const fb=db.modo==='firebase', u=db.usuario();
    abrir(`<h2>⚙️ Ajustes</h2>
     ${fb?`<p>Conectado como <b>${esc(u.correo||u.nombre)}</b>. Todo lo que marques se ve en el otro celular.</p>`:`<div class="aviso">📱 <b>Modo solo este aparato.</b> Todavía no está conectada la sincronización (falta el paso de Firebase de la guía). Lo que marques aquí no se ve en otro celular.</div><label class="campo">¿Quién usa este aparato?</label><div class="fila"><input type="text" id="aNom" value="${esc(u.nombre)}" style="flex:1"><button class="btn" data-a="guardarNombre">Guardar</button></div>`}
     <label class="campo">La niña está en</label><div class="seg"><button class="${modoNina()==='vac'?'on':''}" data-a="setModo" data-m="vac">🏖️ Vacaciones</button><button class="${modoNina()==='col'?'on':''}" data-a="setModo" data-m="col">🎒 Colegio</button></div>
     ${esApp()?'<div class="aviso ok">📲 Estás usando la app instalada.</div>':`<button class="btn full" data-a="instalar">📲 Instalar como app en este celular</button>`}
     <button class="btn sec full" data-a="editCats">✏️ Categorías de pendientes</button>
     <button class="btn sec full" data-a="importar">📂 Cargar plan inicial o una copia</button>
     <button class="btn sec full" data-a="exportar">💾 Descargar copia de seguridad</button>
     ${fb?'<button class="btn peligro full" data-a="salir">Cerrar sesión</button>':''}
     <button class="btn sec full" data-a="cerrar">Cerrar</button>
     <p class="muted">Fotos de ejercicios: free-exercise-db (dominio público).</p>`);},
  guardarNombre:()=>{localStorage.setItem('fvm_nombre',$('#aNom').value.trim()||'Yo');cerrar();pintar();},
  importar:()=>{cerrar();$('#archivo').click();},
  exportar:async()=>{const datos=await db.todo();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({tipo:'copia-fvm',fecha:new Date().toISOString(),datos},null,1)],{type:'application/json'}));a.download='familia-copia-'+hoy()+'.json';a.click();},
  salir:async()=>{cerrar();await db.salir();location.reload();},
  entrar:async()=>{try{await db.entrar();}catch(e){alert('No se pudo entrar: '+e.message);}},
  instalar:async()=>{cerrar();
    if(pedidoInstalar){pedidoInstalar.prompt();const r=await pedidoInstalar.userChoice;if(r.outcome==='accepted'){pedidoInstalar=null;$('#btnInstalar').style.display='none';}return;}
    abrir(`<h2>📲 Instalar la app</h2><p>En este celular hazlo así:</p><ol><li>Abre esta página en <b>Chrome</b>.</li><li>Toca los <b>tres puntitos ⋮</b> (arriba a la derecha).</li><li>Toca <b>«Instalar app»</b> o <b>«Agregar a la pantalla principal»</b> y luego <b>Instalar</b>.</li></ol><p class="muted">Queda un ícono «Familia» en el celular. Ábrela siempre desde ese ícono.</p><button class="btn full" data-a="cerrar">Entendido</button>`);},
};
document.addEventListener('click',ev=>{const el=ev.target.closest('[data-a]'); if(!el||!A[el.dataset.a])return;
  if(el.tagName==='A'&&el.target!=='_blank')ev.preventDefault(); if(el.tagName==='BUTTON')ev.preventDefault();
  A[el.dataset.a](el);});
document.addEventListener('keydown',ev=>{ if(ev.key==='Enter'&&(ev.target.id==='mNom'||ev.target.id==='mCant'))A.mAgregar(); if(ev.key==='Escape')cerrar(); });
document.addEventListener('change',ev=>{const el=ev.target; if(el.dataset.c==='ejSerie'){
  const n=+el.dataset.n, vals=Array.from({length:n},(_,k)=>{const i=document.querySelector(`input[data-key="${el.dataset.key}"][data-k="${k}"]`);return i&&i.value!==''?+i.value:null;});
  db.set('ejercicio/'+U.fecha,{[el.dataset.key]:{s:vals,por:yo()}});
  const u=S.ejUlt?.[el.dataset.ej]; const ant=u&&u.f!==U.fecha?{f:u.f,s:u.s}:(u?.ant||null);
  db.set('config/ejUltimo',{[el.dataset.ej]:{f:U.fecha,s:vals,ant}},true);
}});

// importar archivo
$('#archivo').addEventListener('change',async ev=>{const f=ev.target.files[0]; ev.target.value=''; if(!f)return;
  let j; try{ j=JSON.parse(await f.text()); }catch(e){ return alert('Ese archivo no se pudo leer.'); }
  if(j.tipo==='copia-fvm'){ if(!confirm('¿Restaurar esta copia del '+(j.fecha||'').slice(0,10)+'? Reemplaza lo que hay ahora.'))return;
    for(const [p,v] of Object.entries(j.datos||{})) if(v) await db.set(p,v,false); return alert('Copia restaurada.'); }
  if(j.version===1&&j.bloques&&j.menu){
    if(S.plan?.bloques&&!confirm('Ya hay un plan cargado. ¿Reemplazarlo por el del archivo? (Se pierden los cambios que hayan hecho al horario y al menú.)'))return;
    await db.set('config/plan',{bloques:j.bloques},false);
    await db.set('config/menu',j.menu,false);
    await db.set('config/mercadoPlantilla',{items:j.mercado||[]},false);
    if(!S.general?.categorias) await db.set('config/general',{modo:S.general?.modo||'vac',categorias:CAT_DEF.map((x,i)=>({...x,c:COLORES[i]}))});
    return alert('¡Plan cargado! Ya aparece en los dos celulares.');
  }
  alert('Ese archivo no es el plan ni una copia de esta app.');
});

// ================= cronómetro de descanso =================
let cronoFin=0, cronoInt=0;
function iniciarCrono(s){ cronoFin=Date.now()+s*1000; $('#crono').style.display='flex'; clearInterval(cronoInt); cronoInt=setInterval(tic,250); tic(); }
function tic(){ const r=Math.ceil((cronoFin-Date.now())/1000); $('#cronoT').textContent=r>0?'⏱️ '+r+' s':'¡A la siguiente serie!';
  if(r<=0&&cronoInt){ clearInterval(cronoInt); cronoInt=0; try{navigator.vibrate?.([300,150,300]);const c=new AudioContext(),o=c.createOscillator();o.frequency.value=880;o.connect(c.destination);o.start();o.stop(c.currentTime+0.4);}catch(e){} setTimeout(pararCrono,4000);} }
function pararCrono(){ clearInterval(cronoInt); cronoInt=0; $('#crono').style.display='none'; }

// ================= arranque =================
function estado(e,msg){
  const el=$('#estado');
  if(e==='local'){el.textContent='📱 Solo este aparato';return;}
  if(e==='ok')el.textContent='🟢 Sincronizado'; else if(e==='pendiente')el.textContent=navigator.onLine?'🟡 Guardando…':'🟡 Sin internet'; else if(e==='error'){el.textContent='🔴 Error'; if(msg)$('#main').innerHTML=`<div class="card"><h3>No se pudo abrir</h3><p>${esc(msg)}</p>${db&&db.usuario?.()?.correo?`<p>Entraste con: <b>${esc(db.usuario().correo)}</b></p><p class="muted">Ese correo debe estar escrito igualito en las Reglas de Firestore (en minúsculas).</p>`:''}<button class="btn full" data-a="salir">Cerrar sesión y entrar con otro correo</button></div>`;}
}
window.addEventListener('offline',()=>estado('pendiente')); window.addEventListener('online',()=>estado('pendiente'));
function arrancarDatos(){
  db.watchDoc('config/general',d=>{S.general=d||{};pintar();});
  db.watchDoc('config/redes',d=>{S.redes=d;pintar();});
  db.watchDoc('config/plan',d=>{S.plan=d;pintar();});
  db.watchDoc('config/menu',d=>{S.menu=d;pintar();});
  db.watchDoc('config/mercadoPlantilla',d=>{S.plantilla=d;});
  db.watchDoc('config/ejUltimo',d=>{S.ejUlt=d||{};pintar();});
  db.watchCol('tareas',L=>{S.tareas=L;pintar();});
  db.watchCol('mercado',L=>{S.mercado=L;pintar();});
}
// ---- app instalable ----
let pedidoInstalar=null;
function esApp(){ return matchMedia('(display-mode: standalone)').matches || navigator.standalone===true; }
window.addEventListener('beforeinstallprompt',ev=>{ ev.preventDefault(); pedidoInstalar=ev; if(!esApp()) $('#btnInstalar').style.display=''; });
window.addEventListener('appinstalled',()=>{ pedidoInstalar=null; $('#btnInstalar').style.display='none'; });
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(e=>console.warn('sin modo offline',e));

// al pasar la medianoche, mover "hoy"
let ultimoHoy=hoy(); setInterval(()=>{ if(hoy()!==ultimoHoy){ if(U.fecha===ultimoHoy)U.fecha=hoy(); ultimoHoy=hoy(); pintar(); } else if(U.sec==='crono')pintar(); },60000);

(async()=>{
  try{ db=await crearDB(estado); }catch(e){ $('#main').innerHTML=`<div class="card"><h3>Sin conexión</h3><p>La primera vez se necesita internet para abrir la app. ${esc(e.message)}</p></div>`; return; }
  if(db.modo==='local'){ estado('local'); arrancarDatos(); pintar(); return; }
  let arrancado=false;
  db.au.onAuthStateChanged(db.auth,u=>{
    if(!u){ estado('pendiente'); $('#estado').textContent='🔒'; $('#main').innerHTML=`<div class="login"><div class="card" style="max-width:380px"><div style="font-size:54px">👨‍👩‍👧🐶</div><h2>Familia Valencia Moreno</h2><p class="muted">Entra con tu cuenta de Google. Solo pueden entrar los correos de la familia.</p><button class="btn full" data-a="entrar">Entrar con Google</button></div></div>`; return; }
    if(!arrancado){ arrancado=true; arrancarDatos(); } pintar();
  });
})();
