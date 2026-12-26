// Piano de Mi hija. Cada lección: s = notas separadas por espacio, | separa las partes, :2 dura el doble.
// f = dedos (1 es el pulgar). Pasa a la siguiente cuando le sale bien dos días. No cambiar los id.
const PIANO=[
{id:'negras',n:'Las teclas negras',meta:'Que vea que van en grupos de 2 y de 3.',s:'do# re#:2 | fa# sol# la#:2 | do# re# fa# sol# la#:2',f:'2 3|2 3 4|2 3 2 3 4'},
{id:'do',n:'Encontrar el Do',meta:'El Do está justo antes de las 2 teclas negras.',s:'do do do:2 | do2 do2 do2:2 | do do2 do do2:2',f:'1 1 1|5 5 5|1 5 1 5'},
{id:'tres',n:'Do, Re, Mi',meta:'Que toque tres notas seguidas, un dedo para cada una.',s:'do re mi:2 | mi re do:2 | do re mi re do:2',f:'1 2 3|3 2 1|1 2 3 2 1'},
{id:'cinco',n:'Los cinco dedos',meta:'Que use todos los dedos de la mano derecha.',s:'do re mi fa sol:2 | sol fa mi re do:2',f:'1 2 3 4 5|5 4 3 2 1'},
{id:'saltos',n:'Saltar teclas',meta:'Que salte una tecla sin mirar tanto la mano.',s:'do mi sol:2 | sol mi do:2 | do mi re fa mi sol:2 | do:2',f:'1 3 5|5 3 1|1 3 2 4 3 5|1'},
{id:'bollos',n:'Panecillos calientes',meta:'Su primera canción, con solo tres notas.',s:'mi re do:2 | mi re do:2 | do do do do re re re re | mi re do:2',f:'3 2 1|3 2 1|1 1 1 1 2 2 2 2|3 2 1'},
{id:'corderito',n:'María tenía un corderito',meta:'Una canción con cuatro notas.',s:'mi re do re mi mi mi:2 | re re re:2 | mi sol sol:2 | mi re do re mi mi mi mi | re re mi re do:2',f:'3 2 1 2 3 3 3|2 2 2|3 5 5|3 2 1 2 3 3 3 3|2 2 3 2 1'},
{id:'luna',n:'Claro de luna, canción francesa',meta:'Que toque despacio y parejo.',s:'do do do re mi:2 re:2 | do mi re re do:2',f:'1 1 1 2 3 2|1 3 2 2 1'},
{id:'alegria',n:'Himno a la alegría',meta:'Que toque una melodía de Beethoven.',s:'mi mi fa sol | sol fa mi re | do do re mi | mi re re:2 | mi mi fa sol | sol fa mi re | do do re mi | re do do:2',f:'3 3 4 5|5 4 3 2|1 1 2 3|3 2 2|3 3 4 5|5 4 3 2|1 1 2 3|2 1 1'},
{id:'cascabel',n:'Cascabel',meta:'Que repita la misma nota con ritmo.',s:'mi mi mi:2 | mi mi mi:2 | mi sol do re mi:2 | fa fa fa fa | fa mi mi mi | mi re re mi | re:2 sol:2',f:'3 3 3|3 3 3|3 5 1 2 3|4 4 4 4|4 3 3 3|3 2 2 3|2 5'},
{id:'escala',n:'La escala completa',meta:'Que pase el pulgar por debajo para llegar al otro Do.',s:'do re mi | fa sol la si do2:2 | do2 si la sol fa | mi re do:2',f:'1 2 3|1 2 3 4 5|5 4 3 2 1|3 2 1'},
{id:'estrellita',n:'Estrellita',meta:'Una canción completa, por partes.',s:'do do sol sol la la sol:2 | fa fa mi mi re re do:2 | sol sol fa fa mi mi re:2 | sol sol fa fa mi mi re:2 | do do sol sol la la sol:2 | fa fa mi mi re re do:2',f:'1 1 4 4 5 5 4|4 4 3 3 2 2 1|5 5 4 4 3 3 2|5 5 4 4 3 3 2|1 1 4 4 5 5 4|4 4 3 3 2 2 1'},
{id:'martinillo',n:'Martinillo',meta:'Que toque cada parte dos veces.',s:'do re mi do | do re mi do | mi fa sol:2 | mi fa sol:2 | sol la sol fa mi do | sol la sol fa mi do | do sol do:2 | do sol do:2',f:'1 2 3 1|1 2 3 1|3 4 5|3 4 5|4 5 4 3 2 1|4 5 4 3 2 1|1 5 1|1 5 1'},
{id:'puente',n:'El puente de Londres',meta:'Que suba y baje sin parar.',s:'sol la sol fa mi fa sol:2 | re mi fa:2 | mi fa sol:2 | sol la sol fa mi fa sol:2 | re:2 sol:2 mi do:2',f:'4 5 4 3 2 3 4|1 2 3|2 3 4|4 5 4 3 2 3 4|1 4 2 1'},
{id:'izquierda',n:'La mano izquierda',meta:'Lo mismo, pero con la otra mano.',s:'do re mi fa sol:2 | sol fa mi re do:2 | do mi sol mi do:2',f:'5 4 3 2 1|1 2 3 4 5|5 3 1 3 5'}
];
const NOTAS=['do','do#','re','re#','mi','fa','fa#','sol','sol#','la','la#','si','do2'];
const COLN={do:'#c62828',re:'#c2570c',mi:'#8a6d00',fa:'#1b7f3b',sol:'#1565c0',la:'#6a3fb5',si:'#b8237a'};
const colN=n=>COLN[n.replace(/[#2]/,'')],nomN=n=>n.endsWith('#')?'negra':n.replace('2','').replace(/^./,c=>c.toUpperCase());
const leePi=l=>{const F=l.f.split('|').map(x=>x.trim().split(' '));return l.s.split('|').map((p,i)=>p.trim().split(' ').map((t,j)=>{const [n,d]=t.split(':');return {n,d:+d||1,f:F[i][j]};}));};
// Sonido hecho en el aparato, sin archivos
let audioPi=null;
function sonido(){try{audioPi??=new (window.AudioContext||window.webkitAudioContext)();if(audioPi.state!=='running')audioPi.resume();}catch(e){}return audioPi;}
function suena(n){const a=sonido();if(!a)return;const f=261.63*2**(NOTAS.indexOf(n)/12),t=a.currentTime+.01,g=a.createGain();g.connect(a.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.32,t+.008);g.gain.exponentialRampToValueAtTime(.09,t+.35);g.gain.exponentialRampToValueAtTime(.0008,t+1.6);
 for(const [m,v,w] of [[1,1,'triangle'],[2,.3,'sine'],[3,.12,'sine']]){const o=a.createOscillator(),h=a.createGain();o.type=w;o.frequency.value=f*m;h.gain.value=v;o.connect(h).connect(g);o.start(t);o.stop(t+1.7);}}
