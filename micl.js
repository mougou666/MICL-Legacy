/* MICL · Legacy WebKit · 交互脚本（ES5，无依赖） */
var $ = function(id){ return document.getElementById(id); };

/* 遮罩统一管理 */
function overlay(){
  var o = $('ovl');
  if(!o) return null;
  return o;
}
function showOvl(on){
  var o = overlay(); if(!o) return;
  if(on){ o.style.display='block'; setTimeout(function(){ o.className='ovl on'; }, 10); }
  else { o.className='ovl'; setTimeout(function(){ o.style.display='none'; }, 240); }
}

function openSheet(){
  var s = $('sheet'); if(!s) return;
  showOvl(1); s.style.display='block';
  setTimeout(function(){ s.className='sheet on'; }, 10);
}
function closeSheet(){
  var s = $('sheet'); if(!s) return;
  s.className='sheet';
  setTimeout(function(){ s.style.display='none'; }, 270); showOvl(0);
}

function openDialog(){
  var d = $('dlg'); if(!d) return;
  showOvl(1); d.className='dlg on';
}
function closeDialog(){
  var d = $('dlg'); if(!d) return;
  d.className='dlg'; showOvl(0);
}

var snackTimer = null;
function snack(msg){
  var s = $('snack'); if(!s) return;
  s.innerHTML = msg; s.style.display='block';
  if(snackTimer) clearTimeout(snackTimer);
  snackTimer = setTimeout(function(){ s.style.display='none'; }, 2200);
}

function openDrawer(){
  var d = $('drawer'); if(!d) return;
  showOvl(1); d.style.display='block';
  setTimeout(function(){ d.className='drawer on'; }, 10);
}
function closeDrawer(){
  var d = $('drawer'); if(!d) return;
  d.className='drawer';
  setTimeout(function(){ d.style.display='none'; }, 270); showOvl(0);
}
function drawerGo(el){
  var items = el.parentNode.getElementsByTagName('div'), i;
  for(i=0;i<items.length;i++){
    if(items[i].className.indexOf('di') === 0) items[i].className = 'di';
  }
  el.className = 'di on';
  snack('切换到 ' + el.getAttribute('data-n'));
  closeDrawer();
}

function openMenu(btn, id){
  var m = $(id); if(!m) return;
  var r = btn.getBoundingClientRect();
  m.style.display = 'block'; m.className = 'menu';
  var w = m.offsetWidth || 168, vw = document.documentElement.clientWidth;
  var l = r.right - w;
  if(l < 8) l = 8;
  if(l + w > vw - 8) l = vw - w - 8;
  m.style.left = l + 'px';
  m.style.top = (r.bottom + 6) + 'px';
  setTimeout(function(){ m.className = 'menu on'; }, 10);
}
function closeMenu(id){
  var m = $(id); if(!m) return;
  m.className = 'menu';
  setTimeout(function(){ m.style.display = 'none'; }, 190);
}

function pageGo(el, name){
  var nav = el.parentNode, items = nav.getElementsByTagName('div'), i, idx = 0, k = 0;
  for(i=0;i<items.length;i++){
    if(items[i].className.indexOf('it') !== 0) continue;
    items[i].className = 'it';
    if(items[i] === el) idx = k;
    k++;
  }
  el.className = 'it on';
  for(i=0;i<3;i++){
    var pn = $('pane' + (i+1));
    if(pn) pn.className = (i === idx) ? 'pane on' : 'pane';
  }
  var t = $('shellTitle');
  if(t) t.innerHTML = name;
}

function navGo(el, name){
  var items = el.parentNode.getElementsByTagName('div'), i;
  for(i=0;i<items.length;i++){
    if(items[i].className.indexOf('it') === 0) items[i].className = 'it';
  }
  el.className = 'it on';
  snack('切换到 ' + name);
}

function segGo(el){
  var seg = el.parentNode, items = seg.getElementsByTagName('div'), i, n = 0, idx = 0;
  for(i=0;i<items.length;i++){
    if(items[i].className.indexOf('s') !== 0) continue;
    items[i].className = (items[i] === el) ? 's on' : 's';
    if(items[i] === el) idx = n;
    n++;
  }
  var ind = seg.getElementsByTagName('div')[0];
  if(ind && ind.className === 'ind') ind.style.left = (idx * (100 / n)) + '%';
}
