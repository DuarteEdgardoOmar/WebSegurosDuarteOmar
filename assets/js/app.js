(function(){
var GR={'Auto':'111,200,255','Moto':'242,193,78','Hogar':'238,244,255','Comercio':'111,200,255','Mascotas':'242,193,78','Accidentes personales':'238,244,255','Otras coberturas':'111,200,255'};
var dlg=document.getElementById('pedido'),wide=matchMedia('(min-width:820px) and (min-height:540px)');
// formularios que deben medir lo mismo
var GROUPS=[['Auto','Moto','Hogar','Comercio'],['Mascotas','Accidentes personales']];
function show(t){label(t);[].forEach.call(dlg.querySelectorAll('.grp'),function(g){g.hidden=g.dataset.for.split('|').indexOf(t)<0})}
function fit(){
  var cards=dlg.querySelector('.cards'),t=document.getElementById('seg').value;
  dlg.style.zoom='';dlg.style.removeProperty('--z');cards.style.minHeight='';
  if(!dlg.open||!wide.matches)return;
  var g=GROUPS.filter(function(x){return x.indexOf(t)>-1})[0];
  if(g){
    var h=Math.max.apply(null,g.map(function(n){show(n);return cards.offsetHeight}));
    show(t);cards.style.minHeight=h+'px';
  }
  var z=(innerHeight-20)/(dlg.querySelector('.dbody').scrollHeight+3);
  if(z<1){z=Math.max(.7,z);dlg.style.zoom=z;dlg.style.setProperty('--z',z)}
}
window.fitPedido=fit;window.GR=GR;window.addEventListener('resize',fit);
function label(t){
  var veh=t==='Auto'||t==='Moto',otras=t==='Otras coberturas',b=document.getElementById('badge');
  document.getElementById('t2').textContent='2. Datos '+({Hogar:'de la vivienda',Comercio:'del comercio',Mascotas:'de la mascota','Accidentes personales':'de cobertura'}[t]||'del vehículo');
  document.getElementById('t3').textContent=(otras?'2':'3')+(veh?'. Cobertura y envío':'. Comentarios y envío');
  b.hidden=veh||otras;
  b.textContent=(t==='Accidentes personales'?'Accidentes Personales':t)+(t==='Comercio'?' • Solicitud de cotización rápida':' • Cotización rápida');
}
function ui(t){
  var otras=t==='Otras coberturas';
  dlg.style.setProperty('--gr',GR[t]);
  document.getElementById('c2').hidden=otras;
  dlg.classList.toggle('otras',otras);
  var c1=document.getElementById('c1'),c3=document.getElementById('c3'),co=document.getElementById('contacto'),send=dlg.querySelector('.send');
  if(otras){c3.insertBefore(co,document.getElementById('msg').closest('.grp'));dlg.querySelector('.cards').appendChild(send)}
  else{c1.querySelector('.grp').appendChild(co);c3.appendChild(send)}
  label(t);
  fit();
}
var f=document.getElementById('qf'),gr=document.getElementById('gracias'),wa=document.getElementById('okwa'),tabs=document.querySelectorAll('.tabs button');
var ys=document.getElementById('anio');
if(ys){for(var y=new Date().getFullYear()+1;y>=1980;y--){var o=document.createElement('option');o.value=y;o.textContent=y;ys.appendChild(o)}}
function syncForm(t){
  var vr=f.querySelector('input[name="Medio de contacto"]:checked'),via=vr?vr.value:'WhatsApp';
  [].forEach.call(f.querySelectorAll('[data-via]'),function(w){
    var on=w.dataset.via===via;w.hidden=!on;
    [].forEach.call(w.querySelectorAll('input'),function(i){i.disabled=!on;i.required=on});
  });
  var vv=document.getElementById('vivienda'),pw=f.querySelector('[data-dep]'),dep=!!(vv&&!vv.disabled&&vv.value==='Departamento');
  if(pw){pw.hidden=!dep;var pi=pw.querySelector('input');pi.disabled=!dep;pi.required=dep}
  var otras=t==='Otras coberturas',m=document.getElementById('msg');
  m.required=otras;
  m.placeholder=otras?'Contame qué cobertura estás buscando, con el mayor detalle posible':'Contame lo que necesites o cualquier dato que quieras agregar';
  document.getElementById('via-l').textContent=otras?'¿Cómo querés que te contacte?':'¿Cómo querés recibir la cotización?';
  var z=f.querySelector('.grp:not([hidden]) .zk'),d=document.getElementById('dominio'),cero=!!(z&&z.checked);
  if(d){d.required=false;d.placeholder=cero?'No aplica (0 km)':'AB123CD'}
}
f.addEventListener('change',function(){syncForm(document.getElementById('seg').value)});
function setTab(t){
  tabs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===t)});
  f.querySelectorAll('.grp').forEach(function(g){
    var on=g.dataset.for.split('|').indexOf(t)>-1; g.hidden=!on;
    g.querySelectorAll('input,select,textarea').forEach(function(e){e.disabled=!on});
  });
  document.getElementById('seg').value=t;
  document.getElementById('subj').value='Nueva cotización de '+t+' (web)';
  syncForm(t);
  ui(t);
}
tabs.forEach(function(b){b.addEventListener('click',function(){setTab(b.dataset.t)})});
document.querySelectorAll('a[data-t]').forEach(function(a){a.addEventListener('click',function(){setTab(a.dataset.t)})});
setTab('Auto');
f.addEventListener('submit',function(e){
  var fs=f.querySelector('.grp:not([hidden]) [data-cov]');
  if(fs){
    var v=[].map.call(fs.querySelectorAll('.cv:checked'),function(c){return c.value});
    if(!v.length){e.preventDefault();fs.scrollIntoView({block:'center'});fs.querySelector('legend').textContent='Elegí al menos una cobertura (o "Necesito asesoramiento")';return}
    fs.querySelector('input[type=hidden]').value=v.join(', ');
  }
  var og=f.querySelector('.grp:not([hidden]) [data-opts]');
  if(og){var ov=[].map.call(og.querySelectorAll('.ov:checked'),function(c){return c.value});og.querySelector('input[type=hidden]').value=ov.length?ov.join(', '):'Ninguno'}
  var sg=document.getElementById('seg').value,t=sg==='Otras coberturas'?'Hola Omar, quiero consultar por otras coberturas.':'Hola Omar, quiero cotizar un seguro de '+sg+'.';
  [].forEach.call(f.elements,function(el){
    if(!el.name||el.disabled||((el.type==='radio'||el.type==='checkbox')&&!el.checked)||el.name.charAt(0)==='_'||el.name==='Seguro'||!el.value.trim())return;
    t+='\n'+el.name+': '+el.value.trim();
  });
  var url='https://wa.me/5491171158069?text='+encodeURIComponent(t);
  wa.href=url; // solo se usa si el usuario toca "Continuar por WhatsApp"
  var cur=document.getElementById('seg').value;// el envío por email sale por el iframe oculto; después se cierra el formulario y se muestra el cartel
  setTimeout(function(){
    if(dlg.close)dlg.close();else dlg.removeAttribute('open');
    gr.style.setProperty('--gr',GR[cur]);
    if(gr.showModal)gr.showModal();else gr.setAttribute('open','');
    f.reset();setTab(cur);
  },100);
});
})();

(function(){
var tr=document.getElementById('track');if(!tr)return;
var st=document.getElementById('stage'),sl=[].slice.call(tr.children),n=sl.length,sp=[].slice.call(st.querySelectorAll('.spot')),dt=[].slice.call(st.querySelectorAll('.dt')),cur=0,dx=0,drag=false,moved=false,sx=0,cw=250,step=278,prev=sl.map(function(_,i){return i}),
playing=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),hover=false,seen=true,timer=null,DELAY=5000;
function off(i){var o=((i-cur)%n+n)%n;return o>n/2?o-n:o}
function size(){var W=tr.clientWidth,sm=W<640;cw=sm?W*.60:Math.min(320,W*.31);step=sm?cw*.68:cw+26;
  st.style.setProperty('--cw',cw+'px');st.classList.toggle('nar',cw<250);
  sl.forEach(function(s){s.style.height=''});var m=Math.max.apply(null,sl.map(function(s){return s.offsetHeight}));
  sl.forEach(function(s){s.style.height=m+'px'});
  tr.style.height=Math.round(m+90)+'px';sp.forEach(function(x){x.style.height=Math.round(m*1.5)+'px'})}
function layout(){
  sl.forEach(function(s,i){
    var o=off(i),p=o*step+dx,e=p/step,a=Math.abs(e),k=Math.min(1,a),
    sc=a<=1?1.14-.28*k:Math.max(.62,.86-.24*(a-1)),y=-24*(1-k),vis=a<=1.35;
    s.classList.toggle('nt',Math.abs(o-prev[i])>2);prev[i]=o;
    s.style.transform='translate3d(calc(-50% + '+p+'px),'+y+'px,0) scale('+sc+')';
    s.style.opacity=vis?1:0;s.style.pointerEvents=vis?'':'none';s.style.zIndex=30-Math.round(a*10);
    var c=o===0;s.classList.toggle('on',c);sp[i].classList.toggle('on',c);dt[i].classList.toggle('on',c);
    s.querySelector('.pic').setAttribute('aria-current',c);
  });
}
function restart(){clearInterval(timer);if(playing)timer=setInterval(function(){if(!hover&&seen&&!drag&&!document.hidden)go(1,true)},DELAY)}
function go(d,auto){cur=((cur+d)%n+n)%n;dx=0;layout();if(!auto)restart()}
tr.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button)return;drag=true;moved=false;sx=e.clientX;dx=0});
tr.addEventListener('pointermove',function(e){if(!drag)return;var d=e.clientX-sx;
  if(!moved&&Math.abs(d)>6){moved=true;tr.classList.add('dragging');try{tr.setPointerCapture(e.pointerId)}catch(x){}}
  if(moved){dx=Math.max(-step*1.2,Math.min(step*1.2,d));layout()}});
function end(){if(!drag)return;drag=false;var d=dx;dx=0;tr.classList.remove('dragging');
  if(moved&&Math.abs(d)>Math.min(60,step*.25))go(d<0?1:-1);else{layout();restart()}}
tr.addEventListener('pointerup',end);tr.addEventListener('pointercancel',end);
tr.addEventListener('click',function(e){if(moved){moved=false;return}var s=e.target.closest('.slide');if(!s)return;var o=off(sl.indexOf(s));if(o)go(o>0?1:-1)});
tr.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
st.addEventListener('mouseenter',function(){hover=true});st.addEventListener('mouseleave',function(){hover=false});
st.addEventListener('focusin',function(){hover=true});st.addEventListener('focusout',function(){hover=false});
if('IntersectionObserver' in window)new IntersectionObserver(function(en){seen=en[0].isIntersecting},{threshold:.25}).observe(st);
function init(){size();layout()}
tr.classList.add('init');init();
requestAnimationFrame(function(){requestAnimationFrame(function(){tr.classList.remove('init')})});
window.addEventListener('resize',init);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(init);
window.addEventListener('load',init);
restart();
})();
(function(){
var d=document.getElementById('cot');if(!d)return;
function open(){if(d.showModal)d.showModal();else d.setAttribute('open','');document.body.style.overflow='hidden'}
function close(){if(d.close)d.close();else d.removeAttribute('open');document.body.style.overflow=''}
var atm=document.getElementById('lg-atm'),row=document.getElementById('lgrow');
[].forEach.call(document.querySelectorAll('[data-open="cot"]'),function(b){b.addEventListener('click',function(){var s=b.parentNode.querySelector('a[data-t]');d.style.setProperty('--gr',GR[s?s.dataset.t:'Auto']);atm.hidden=!b.dataset.atm;row.classList.toggle('three',!atm.hidden);open()})});
[].forEach.call(d.querySelectorAll('[data-close]'),function(b){b.addEventListener('click',close)});
d.addEventListener('click',function(e){var r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()});
d.addEventListener('close',function(){document.body.style.overflow=''});
})();
(function(){
var d=document.getElementById('pedido');if(!d)return;
function open(){if(!d.open){if(d.showModal)d.showModal();else d.setAttribute('open','')}document.body.style.overflow='hidden';d.querySelector('.dbody').scrollTop=0;window.fitPedido()}
function close(){if(d.close)d.close();else{d.removeAttribute('open');done()}}
function done(){document.body.style.overflow=''}
[].forEach.call(document.querySelectorAll('a[href="#cotizar"]'),function(a){a.addEventListener('click',function(e){e.preventDefault();open()})});
d.querySelector('[data-close]').addEventListener('click',close);
d.addEventListener('click',function(e){if(e.target!==d)return;var r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()});
d.addEventListener('close',done);
if(location.hash==='#cotizar')open();
})();

(function(){
var hd=document.querySelector('header.top'),bar=hd&&hd.querySelector('.bar');if(!bar)return;
function m(){document.documentElement.style.setProperty('--hh',(hd.offsetHeight+16)+'px')}
function s(){bar.classList.toggle('sc',(window.pageYOffset||0)>8)}
m();s();window.addEventListener('resize',m);window.addEventListener('scroll',s,{passive:true});window.addEventListener('load',m);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(m);
})();
(function(){
var f=document.getElementById('qf');if(!f)return;
f.addEventListener('input',function(e){
  var t=e.target;
  if(t.hasAttribute('data-num'))t.value=t.value.replace(/\D/g,'');
  else if(t.hasAttribute('data-dom'))t.value=t.value.replace(/[^A-Za-z0-9]/g,'').toUpperCase();
  else if(t.hasAttribute('data-alnum'))t.value=t.value.replace(/[^A-Za-z0-9]/g,'').toUpperCase();
});
})();
(function(){
var f=document.getElementById('qf');if(!f)return;
f.addEventListener('change',function(e){
  var t=e.target;if(!t.classList||!t.classList.contains('cv'))return;
  var fs=t.closest('[data-cov]');if(!fs)return;
  if(t.value==='Necesito asesoramiento'&&t.checked){[].forEach.call(fs.querySelectorAll('.cv'),function(c){if(c!==t)c.checked=false})}
  else if(t.checked){var na=fs.querySelector('.cv[value="Necesito asesoramiento"]');if(na)na.checked=false}
});
f.addEventListener('input',function(e){if(e.target.hasAttribute&&e.target.hasAttribute('data-tel'))e.target.value=e.target.value.replace(/[^0-9+\-\s()]/g,'')});
})();
(function(){
var g=document.getElementById('gracias');if(!g)return;
function close(){if(g.close)g.close();else g.removeAttribute('open')}
g.querySelector('[data-close]').addEventListener('click',close);
g.addEventListener('click',function(e){if(e.target!==g)return;var r=g.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()});
})();
