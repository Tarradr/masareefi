'use strict';
/* ============ ثوابت ============ */
const KEY = 'masareefi.v1';
const METHODS = [
  {id:'cash',    name:'كاش',      icon:'wallet'},
  {id:'instapay',name:'إنستاباي', icon:'bolt'},
  {id:'wallet',  name:'محفظة',    icon:'phone'},
  {id:'card',    name:'بطاقة',    icon:'card'},
  {id:'bank',    name:'بنك',      icon:'bank'}
];
const DEF_OUT = [
  ['أكل','food','#c9741f'],['مواصلات','transport','#3a7ca5'],['بيت','home','#7a5c3e'],
  ['شغل','work','#2f6f5b'],['صحة','health','#b3453f'],['ترفيه','fun','#8a5cc0'],['تاني','misc','#7b6a58']
];
const DEF_IN = [['مرتب','money','#2f7d52'],['بيع','sale','#3a7ca5'],['إيجار','rent','#7a5c3e'],['تاني','misc','#7b6a58']];
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const DAYS = ['الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة','السبت'];


/* ============ أيقونات ============ */
const ICONS = {
  food:      ['M3.5 12.5h17a8.5 8.5 0 0 1-17 0z','M9.2 9.6c0-1.6 1.6-2.1 1.6-3.6','M13.4 9.6c0-1.6 1.6-2.1 1.6-3.6'],
  transport: ['M5 16.5V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5v8','M4 16.5h16','M5 11.5h14','M8 18.5a1.6 1.6 0 1 0 0 .01','M16 18.5a1.6 1.6 0 1 0 0 .01'],
  home:      ['M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.2v-6H9.2v6H5a1 1 0 0 1-1-1z'],
  work:      ['M4 9.5h16v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5z','M9 9.5V7a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 7v2.5','M4 13.5h16'],
  health:    ['M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z'],
  fun:       ['M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z','M10.4 8.9l5.2 3.1-5.2 3.1z'],
  misc:      ['M6.5 3.5h11v17l-2.8-1.9-2.7 1.9-2.7-1.9-2.8 1.9z','M9 8.2h6','M9 11.8h6'],
  coffee:    ['M5 8.5h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z','M16 10.5h2.1a2 2 0 0 1 0 4H16'],
  clothes:   ['M8.2 4.4 12 6l3.8-1.6L19.5 7.6l-2.6 2.6V20h-9.8V10.2L4.5 7.6z'],
  gift:      ['M4 9.4h16V13H4z','M5.6 13v7h12.8v-7','M12 9.4V20'],
  phone:     ['M8 3.5h8A1.5 1.5 0 0 1 17.5 5v14a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 19V5A1.5 1.5 0 0 1 8 3.5z','M10.4 17.6h3.2'],
  fuel:      ['M6 20V5.5A1.5 1.5 0 0 1 7.5 4h5A1.5 1.5 0 0 1 14 5.5V20','M4.5 20h11','M14 9.5h2.4a2 2 0 0 1 2 2v5.2a1.4 1.4 0 0 0 2.8 0V9.4L19 7.2'],
  bulb:      ['M9.2 17h5.6','M10.2 20h3.6','M12 3.5a5.5 5.5 0 0 1 3.2 9.9V17H8.8v-3.6A5.5 5.5 0 0 1 12 3.5z'],
  money:     ['M4 7.5h16A1.5 1.5 0 0 1 21.5 9v6a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 15V9A1.5 1.5 0 0 1 4 7.5z','M12 9.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8z'],
  sale:      ['M6.4 8h11.2l1 12H5.4z','M9.4 8V6.6a2.6 2.6 0 0 1 5.2 0V8'],
  rent:      ['M5 20V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5V20','M15 10.5h3.5A1.5 1.5 0 0 1 20 12v8','M8 8.2h4M8 12h4M8 15.8h4','M3.6 20h16.8'],
  wallet:    ['M4 7.5h13A2.5 2.5 0 0 1 19.5 10v7A2.5 2.5 0 0 1 17 19.5H6A2 2 0 0 1 4 17.5z','M4 7.5A2.5 2.5 0 0 1 6.5 5H15v2.5','M16.4 12.4a1.1 1.1 0 1 0 0 .02'],
  bolt:      ['M13.4 3.5 6.4 13.2h4.4l-1.1 7.3 7.1-9.9h-4.4z'],
  card:      ['M3.5 8.5A2 2 0 0 1 5.5 6.5h13a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z','M3.5 10.8h17'],
  plus:      ['M12 6.5v11','M6.5 12h11'],
  basket:    ['M4.5 9.5h15l-1.3 8.4a2 2 0 0 1-2 1.6H7.8a2 2 0 0 1-2-1.6z','M8.6 9.5 10.6 4','M15.4 9.5 13.4 4'],
  fork:      ['M8 4v6a2 2 0 0 0 4 0V4','M10 10v10','M16.5 4c1.3 1 2 2.5 2 4s-.7 3-2 4v8'],
  droplet:   ['M12 3.6s6 6.2 6 10.1a6 6 0 0 1-12 0C6 9.8 12 3.6 12 3.6z'],
  plug:      ['M9 4v5','M15 4v5','M6.6 9h10.8v2.6a5.4 5.4 0 0 1-10.8 0z','M12 17.4V21'],
  wifi:      ['M3.8 9.4a12 12 0 0 1 16.4 0','M7 12.9a7.6 7.6 0 0 1 10 0','M10 16.2a3.6 3.6 0 0 1 4 0','M12 19.6h.01'],
  book:      ['M5 5.6A1.6 1.6 0 0 1 6.6 4H18v16H6.6A1.6 1.6 0 0 1 5 18.4z','M8.4 4v16'],
  gym:       ['M6 9.2v5.6','M9 7.4v9.2','M15 7.4v9.2','M18 9.2v5.6','M9 12h6'],
  paw:       ['M12 20c-3.2 0-5.4-1.9-5.4-4.1 0-1.9 2.2-3.2 5.4-3.2s5.4 1.3 5.4 3.2c0 2.2-2.2 4.1-5.4 4.1z','M6.6 8.4a1.5 1.5 0 1 0 0 .02','M17.4 8.4a1.5 1.5 0 1 0 0 .02','M9.4 5.6a1.4 1.4 0 1 0 0 .02','M14.6 5.6a1.4 1.4 0 1 0 0 .02'],
  plane:     ['M12 3.6c.8 0 1.4.7 1.4 1.6v4.2l6.4 3.8v2l-6.4-2v4.1l1.9 1.5v1.4L12 19.3l-3.3 1v-1.4l1.9-1.5v-4.1l-6.4 2v-2l6.4-3.8V5.2c0-.9.6-1.6 1.4-1.6z'],
  bed:       ['M4 18.5v-8.2','M4 13.4h16v5.1','M4 13.4a2 2 0 0 1 2-2h4.6v2','M20 18.5v-5.1'],
  pill:      ['M4.6 15.4 15.4 4.6a3 3 0 0 1 4.2 4.2L8.8 19.6a3 3 0 0 1-4.2-4.2z','M9 11l4 4'],
  scissors:  ['M6.4 6.4 17.6 17.6','M17.6 6.4 6.4 17.6','M6 19.4a2.2 2.2 0 1 0 0 .02','M18 19.4a2.2 2.2 0 1 0 0 .02'],
  wrench:    ['M14.6 4a4.6 4.6 0 0 0-4.3 6.2L4 16.5 7.5 20l6.3-6.3A4.6 4.6 0 0 0 20 9.4l-3 1.6-2-2z'],
  heart:     ['M12 20s-7.2-4.5-7.2-9.4A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7.2 2.6C19.2 15.5 12 20 12 20z'],
  shield:    ['M12 3.6 19 6.2v5.9c0 4-3 6.9-7 8.3-4-1.4-7-4.3-7-8.3V6.2z','M9.2 12l2 2 3.6-3.8'],
  piggy:     ['M4 13.4A5.2 5.2 0 0 1 9.2 8.2h5.2A5.2 5.2 0 0 1 19.6 13.4v1.8a2 2 0 0 1-2 2h-.6L16 19.6h-2l-.6-2.4h-2.8L10 19.6H8l-.6-2.4H6a2 2 0 0 1-2-2z','M15.2 11.6h.01'],
  invest:    ['M4 19.4V4.6','M4 19.4h16','M7.6 15.2l3.6-4.2 3 2.6 4-4.6'],
  repeat:    ['M4.2 10.4A4.4 4.4 0 0 1 8.6 6h9.6l-2.6-2.6','M19.8 13.6A4.4 4.4 0 0 1 15.4 18H5.8l2.6 2.6'],
  ring:      ['M12 9.2a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 0 0 0-8.8z','M9.2 4.6h5.6l1.8 3.6H7.4z'],
  ticket:    ['M4 9.6A2.6 2.6 0 0 1 6.6 7h10.8A2.6 2.6 0 0 1 20 9.6v1.2a1.9 1.9 0 0 0 0 3.6v1.2A2.6 2.6 0 0 1 17.4 18H6.6A2.6 2.6 0 0 1 4 15.6v-1.2a1.9 1.9 0 0 0 0-3.6z'],
  laptop:    ['M6 6.6h12v9.4H6z','M3.4 18.4h17.2l-1.2-2.4H4.6z'],
  cart:      ['M3.4 5h2.2l2.1 9.4a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L20 8.2H6.2','M9.4 19.6a1.4 1.4 0 1 0 0 .02','M16.6 19.6a1.4 1.4 0 1 0 0 .02'],
  box:       ['M12 3.6 20 7.4v9.2L12 20.4 4 16.6V7.4z','M4 7.4l8 3.8 8-3.8','M12 11.2v9.2'],
  percent:   ['M7 17 17 7','M7.4 9.4a2 2 0 1 0 0 .02','M16.6 16.6a2 2 0 1 0 0 .02'],
  star:      ['M12 3.8l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.9l5.8-.8z'],
  key:       ['M15.4 4a4.6 4.6 0 0 1 0 9.2 4.6 4.6 0 0 1-1.4-.2L12.6 15H11v2H9v2H5.4v-3.4l6.2-6.2A4.6 4.6 0 0 1 15.4 4z','M16.4 8.2h.01'],
  lock:      ['M6.6 10.4h10.8a1.6 1.6 0 0 1 1.6 1.6v6.4a1.6 1.6 0 0 1-1.6 1.6H6.6A1.6 1.6 0 0 1 5 18.4V12a1.6 1.6 0 0 1 1.6-1.6z','M8.6 10.4V8a3.4 3.4 0 0 1 6.8 0v2.4','M12 14.4v2.4'],
  baby:      ['M12 4.6a2.8 2.8 0 0 1 2.8 2.8v1.2H9.2V7.4A2.8 2.8 0 0 1 12 4.6z','M6.6 13.2h10.8l-1.4 6.2H8z','M9.2 8.6h5.6'],
  truck:     ['M3.6 7.4h9.2v9.2H3.6z','M12.8 10.6h3.6l3 3v3h-6.6z','M7 19.4a1.5 1.5 0 1 0 0 .02','M16.6 19.4a1.5 1.5 0 1 0 0 .02'],
  tooth:     ['M8 4.6c1.4 0 2 .8 4 .8s2.6-.8 4-.8c1.8 0 2.6 1.6 2.4 3.6-.2 2.2-1.2 3.4-1.6 6.2-.3 2.2-.6 5-2 5-1.2 0-1.2-3-1.4-4.6-.2-1.2-.6-1.6-1.4-1.6s-1.2.4-1.4 1.6c-.2 1.6-.2 4.6-1.4 4.6-1.4 0-1.7-2.8-2-5-.4-2.8-1.4-4-1.6-6.2C5.4 6.2 6.2 4.6 8 4.6z'],
  cash2:     ['M3.6 8.6h16.8v6.8H3.6z','M12 9.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z'],
  bank:      ['M4 10h16','M12 4 20 8H4z','M6.8 10v7M12 10v7M17.2 10v7','M4 20h16'],
};
function iconSVG(name, size){
  const p = ICONS[name] || ICONS.misc;
  const sz = size || 20;
  return '<svg viewBox="0 0 24 24" width="'+sz+'" height="'+sz+'" fill="none" stroke="currentColor" '
    + 'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'
    + p.map(d=>'<path d="'+d+'"/>').join('') + '</svg>';
}

/* ============ تخزين ============ */
function blank(){
  return {
    v:1,
    opening:{cash:0,instapay:0,wallet:0,card:0,bank:0},
    openingSet:false,
    cats: DEF_OUT.map((c,i)=>({id:'o'+i,name:c[0],icon:c[1],color:c[2],type:'out',budget:0}))
      .concat(DEF_IN.map((c,i)=>({id:'i'+i,name:c[0],icon:c[1],color:c[2],type:'in',budget:0}))),
    tx:[],
    lastMethod:'cash',
    view:'today',
    month:null,
    budgetWeek:0,
    salaryDay:1,
    pin:null,
    recurring:[],
    startedAt:today(),
    rep:{mode:'month', year:null, from:null, to:null, cat:'all', method:'all'},
    cashFilter:null
  };
}
let S = load();
function load(){
  try{
    const raw = localStorage.getItem(KEY);
    if(!raw) return blank();
    const d = JSON.parse(raw);
    const b = blank();
    const s = Object.assign(b, d);
    s.opening = Object.assign({cash:0,instapay:0,wallet:0,card:0,bank:0}, d.opening||{});
    s.tx = Array.isArray(d.tx)? d.tx : [];
    s.cats = Array.isArray(d.cats) && d.cats.length ? d.cats : b.cats;
    s.cats = s.cats.map(c=>Object.assign({budget:0}, c));
    s.recurring = (Array.isArray(d.recurring)? d.recurring : []).map(r=>{
      const o = Object.assign({}, r);
      o.mode = (o.mode === 'auto') ? 'auto' : 'manual';
      if(!o.start || !/^\d{4}-\d{2}-\d{2}$/.test(String(o.start))) o.start = today();
      return o;
    });
    /* تنضيف: أي حركة قديمة اتسجلت بالغلط قبل تاريخ بداية المصروف الدوري تتشال */
    s.tx = s.tx.filter(x=>{
      if(!x.rid) return true;
      const r = s.recurring.find(y=>y.id===x.rid);
      if(!r) return true;
      return x.date >= r.start;
    });
    s.recurring.forEach(r=>{
      const ds = s.tx.filter(x=>x.rid===r.id).map(x=>x.date).sort();
      r.lastPosted = ds.length ? ds[ds.length-1] : null;
    });
    /* أول يوم في الدفتر: مفيش أي حركة تتسجل قبله */
    if(!(d.startedAt && /^\d{4}-\d{2}-\d{2}$/.test(String(d.startedAt)))){
      s.startedAt = s.tx.length ? s.tx.map(x=>x.date).sort()[0] : today();
    }
    if(s.startedAt > today()) s.startedAt = today();
    s.budgetWeek = num(d.budgetWeek||0);
    s.salaryDay = Math.min(31, Math.max(1, parseInt(d.salaryDay||1,10)||1));
    s.pin = d.pin || null;
    s.rep = Object.assign(b.rep, d.rep||{});
    s.cashFilter = d.cashFilter || null;
    return s;
  }catch(e){ return blank(); }
}
function save(){
  try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){}
}
function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,7); }

/* ============ أدوات ============ */
function pad(n){ return n<10 ? '0'+n : ''+n; }
function ymd(d){ return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
function today(){ return ymd(new Date()); }
function parseYmd(s){ const p = String(s).split('-').map(Number); return new Date(p[0], (p[1]||1)-1, p[2]||1); }
function addDays(s,n){ const d = parseYmd(s); d.setDate(d.getDate()+n); return ymd(d); }
function fmt(n){
  n = Math.round(Number(n)||0);
  return n.toLocaleString('en-US');
}
function money(n){ return fmt(n) + ' ج.م'; }
function num(n){ return Math.round((Number(n)||0)*100)/100; }
function dayLabel(s){
  const t = today();
  if(s===t) return 'النهاردة';
  if(s===addDays(t,-1)) return 'امبارح';
  const d = parseYmd(s);
  return DAYS[d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth()+1);
}
function shortDate(s){
  if(!s) return '';
  const d = parseYmd(s);
  return d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear();
}
function longDate(s){
  const d = parseYmd(s);
  return DAYS[d.getDay()] + '، ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
}
function catOf(id){
  return S.cats.find(c=>c.id===id) || {id:id,name:'تاني',icon:'misc',color:'#7b6a58',type:'out'};
}
function methodOf(id){
  return METHODS.find(m=>m.id===id) || METHODS[0];
}
function monthKeyOf(s){ return String(s).slice(0,7); }
function curMonth(){ return S.month || today().slice(0,7); }
function arDay(s){
  const d = parseYmd(s);
  return d.getDate()+' '+MONTHS[d.getMonth()]+' '+d.getFullYear();
}
function monthLabel(mk){
  const p = mk.split('-').map(Number);
  return MONTHS[p[1]-1] + ' ' + p[0];
}
function shiftMonth(mk,n){
  const p = mk.split('-').map(Number);
  const d = new Date(p[0], p[1]-1+n, 1);
  return d.getFullYear()+'-'+pad(d.getMonth()+1);
}
function sum(list){ return list.reduce((a,b)=>a+num(b),0); }
function esc(s){
  return String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}


/* ============ آلة حاسبة ============ */
function evalExpr(str){
  const s = String(str||'').replace(/[×xX]/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
  if(!/[+\-*/]/.test(s)) return num(parseFloat(s)||0);
  let i = 0;
  function peek(){ return s[i]; }
  function number(){
    let st = i;
    while(i<s.length && /[0-9.]/.test(s[i])) i++;
    return parseFloat(s.slice(st,i))||0;
  }
  function factor(){
    if(peek()==='('){ i++; const v=expr(); if(peek()===')') i++; return v; }
    if(peek()==='-'){ i++; return -factor(); }
    return number();
  }
  function term(){
    let v = factor();
    while(peek()==='*'||peek()==='/'){ const op=s[i++]; const r=factor(); v = op==='*' ? v*r : (r? v/r : 0); }
    return v;
  }
  function expr(){
    let v = term();
    while(peek()==='+'||peek()==='-'){ const op=s[i++]; const r=term(); v = op==='+' ? v+r : v-r; }
    return v;
  }
  const out = expr();
  return isFinite(out) ? num(out) : 0;
}

/* ============ تواريخ الأسابيع والدورة ============ */
function weekStart(dayStr){
  const d = parseYmd(dayStr||today());
  const dow = d.getDay();            // 0=الأحد
  const back = (dow + 1) % 7;        // الأسبوع يبدأ السبت
  d.setDate(d.getDate()-back);
  return ymd(d);
}
function weekRange(){
  const a = weekStart(today());
  return [a, addDays(a,6)];
}
function cycleRange(mk, salaryDay){
  const sd = Math.min(31, Math.max(1, parseInt(salaryDay||1,10)||1));
  const p = mk.split('-').map(Number);
  const prev = new Date(p[0], p[1]-1, 0);         // آخر يوم الشهر اللي فات
  const startDay = Math.min(sd, prev.getDate());
  const start = new Date(p[0], p[1]-2, startDay);
  const endCur = new Date(p[0], p[1], 0);
  const endDay = Math.min(sd-1, endCur.getDate());
  const end = new Date(p[0], p[1]-1, Math.max(1, endDay));
  return [ymd(start), ymd(end)];
}
function daysBetween(a,b){
  return Math.round((parseYmd(b)-parseYmd(a))/86400000);
}
function inRange(t, from, to){ return t.date >= from && t.date <= to; }

/* ============ المصاريف الدورية ============ */
function recurStart(r){ return r.start || today(); }
function recurDueDates(r, upto){
  const out = [];
  const stop = parseYmd(upto);
  const start = parseYmd(recurStart(r));
  if(start > stop) return out;
  /* أول يوم ممكن يتسجل: تاريخ البداية أو اليوم اللي بعد آخر تسجيل، أيهما بعد */
  let from = new Date(start);
  if(r.lastPosted){
    const lp = parseYmd(r.lastPosted);
    if(lp >= from){ from = new Date(lp); from.setDate(from.getDate()+1); }
  }
  if(r.freq === 'weekly'){
    const d = new Date(from);
    const want = ((r.day|0) % 7 + 7) % 7;
    while(d.getDay() !== want) d.setDate(d.getDate()+1);
    while(d <= stop){
      out.push(ymd(d));
      d.setDate(d.getDate()+7);
      if(out.length > 26) break;
    }
  } else {
    const day = Math.min(31, Math.max(1, (r.day|0) || 1));
    let cur = new Date(from.getFullYear(), from.getMonth(), 1);
    let guard = 0;
    while(cur <= stop && guard++ < 40){
      const y = cur.getFullYear(), m = cur.getMonth();
      const lastDay = new Date(y, m+1, 0).getDate();
      const due = new Date(y, m, Math.min(day, lastDay));
      if(due >= start && due >= from && due <= stop) out.push(ymd(due));
      cur = new Date(y, m+1, 1);
    }
  }
  return out.sort();
}
function syncRecurring(){
  let n = 0;
  const t = today();
  for(const r of S.recurring){
    if(r.active === false) continue;
    if((r.mode || 'manual') !== 'auto') continue;   /* اليدوي بيفضل مستحق لحد ما يأكد */
    const dues = recurDueDates(r, t);
    for(const d of dues){
      if(d < (S.startedAt || today())){ r.lastPosted = d; continue; }   /* قبل أول يوم في الدفتر */
      if(S.tx.some(x=>x.rid===r.id && x.date===d)){ r.lastPosted = d; continue; }
      S.tx.push({id:uid(), type:r.type||'out', amt:num(r.amt), cat:r.cat, date:d,
        method:r.method||'cash', note:r.name||'', ts:Date.now(), rid:r.id});
      r.lastPosted = d; n++;
      if(n>60) break;
    }
  }
  if(n) save();
  return n;
}
function postRecurDue(id, date){
  const r = S.recurring.find(x=>x.id===id);
  if(!r) return false;
  if(S.tx.some(x=>x.rid===id && x.date===date)) return false;
  if(date < recurStart(r)) return false;         /* ممنوع أي حركة قبل تاريخ البداية */
  if(date < (S.startedAt || today())) date = (S.startedAt || today());  /* ولا قبل أول يوم في الدفتر */
  S.tx.push({id:uid(), type:r.type||'out', amt:num(r.amt), cat:r.cat, date:date,
    method:r.method||'cash', note:r.name||'', ts:Date.now(), rid:id});
  const ds = S.tx.filter(x=>x.rid===id).map(x=>x.date).sort();
  r.lastPosted = ds.length ? ds[ds.length-1] : null;
  save();
  return true;
}
function dueRecurring(){
  const t = today(), list = [];
  for(const r of S.recurring){
    if(r.active === false) continue;
    if((r.mode || 'manual') === 'auto') continue;
    recurDueDates(r, t).forEach(d=>{ if(d >= (S.startedAt || t)) list.push({r:r, date:d}); });
  }
  return list.sort((a,b)=>a.date.localeCompare(b.date));
}
function upcomingRecurring(days){
  const t = today(), end = addDays(t, days);
  const list = [];
  for(const r of S.recurring){
    if(r.active === false) continue;
    const next = nextDue(r, end);
    if(next) list.push({r:r, date:next});
  }
  return list.sort((a,b)=>a.date.localeCompare(b.date));
}
function nextDue(r, upto){
  const dues = recurDueDates(r, upto);
  return dues.length ? dues[0] : null;
}

/* ============ رقم سري ============ */
async function hashPin(pin){
  const buf = new TextEncoder().encode('masareefi|'+pin);
  const h = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(h)).map(b=>b.toString(16).padStart(2,'0')).join('');
}

/* ============ حسابات ============ */
function txOfMonth(mk){ return S.tx.filter(t=>monthKeyOf(t.date)===mk); }
function outOf(list){ return sum(list.filter(t=>t.type==='out').map(t=>t.amt)); }
function inOf(list){ return sum(list.filter(t=>t.type==='in').map(t=>t.amt)); }
function balance(method){
  const open = num(S.opening[method]||0);
  let b = open;
  for(const t of S.tx){
    if((t.method||'cash') !== method) continue;
    b += t.type==='in' ? num(t.amt) : -num(t.amt);
  }
  return b;
}
function cashNow(){ return balance('cash'); }
function totalNow(){ return METHODS.reduce((a,m)=>a+balance(m.id),0); }
function balanceAtDay(day, method){
  const open = num(S.opening[method||'cash']||0);
  let b = open;
  for(const t of S.tx){
    if((t.method||'cash') !== (method||'cash')) continue;
    if(t.date > day) continue;
    b += t.type==='in' ? num(t.amt) : -num(t.amt);
  }
  return b;
}
function catTotals(list){
  const m = {};
  for(const t of list){ if(t.type!=='out') continue; m[t.cat] = (m[t.cat]||0) + num(t.amt); }
  return Object.keys(m).map(k=>({cat:k, amt:m[k], c:catOf(k)})).sort((a,b)=>b.amt-a.amt);
}

/* ============ رسم ============ */
const el = id => document.getElementById(id);
function render(){
  const view = S.view || 'today';
  document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('on', b.dataset.view===view));
  el('headTitle').textContent = {today:'النهاردة', month:'الشهر', cash:'الكاش', reports:'تقارير', settings:'إعدادات'}[view] || 'النهاردة';
  el('headSub').textContent = view==='month' ? monthLabel(curMonth()) : longDate(today());
  const c = cashNow();
  el('cashChipVal').textContent = fmt(c);
  el('cashChip').style.color = c < 0 ? '#ffc9c4' : '';
  el('main').innerHTML = view==='month' ? viewMonth() : view==='cash' ? viewCash()
    : view==='reports' ? viewReports() : view==='settings' ? viewSettings() : viewToday();
  window.scrollTo(0,0);
}

function txRow(t){
  const c = catOf(t.cat), m = methodOf(t.method);
  const nm = t.type==='in' ? (t.note ? t.note : c.name) : c.name;
  const sub = [];
  sub.push(iconSVG(m.icon,13) + m.name);
  if(t.type==='out' && t.note) sub.push(esc(t.note));
  if(t.type==='in') sub.push('دخل');
  return '<button class="tx" data-tx="'+t.id+'">'
    + '<span class="ic" style="background:'+c.color+'1f;color:'+c.color+'">'+iconSVG(c.icon,20)+'</span>'
    + '<span class="mid"><span class="t">'+esc(nm)+'</span>'
    + '<span class="m">'+sub.join('<span class="dotSep">·</span>')+'</span></span>'
    + '<span class="amt '+(t.type==='in'?'in':'out')+'">'+(t.type==='in'?'+':'−')+' '+fmt(t.amt)+'</span>'
    + '</button>';
}

function openPrompt(){
  if(S.openingSet) return '';
  return '<div class="card" style="border-color:#d8c79a;background:#fdf8ec">'
    + '<h2>خطوة واحدة قبل ما تبدأ</h2>'
    + '<div class="hint" style="margin-bottom:10px">اكتب معاك كاش كام دلوقتي. بعد كده كل حركة بتتسجل، والرصيد بيتحسب لوحده.</div>'
    + '<button class="btn gold block" data-act="setOpening">أكتب رصيدي الافتتاحي</button></div>';
}


function daysToSalary(){
  const d = parseYmd(today());
  const sd = Math.min(31, Math.max(1, S.salaryDay|0));
  const last = new Date(d.getFullYear(), d.getMonth()+1, 0).getDate();
  let due = new Date(d.getFullYear(), d.getMonth(), Math.min(sd,last));
  if(due <= d){
    const l2 = new Date(d.getFullYear(), d.getMonth()+2, 0).getDate();
    due = new Date(d.getFullYear(), d.getMonth()+1, Math.min(sd,l2));
  }
  return daysBetween(today(), ymd(due));
}
function recurringCard(){
  const due = dueRecurring();
  const t = today();
  const up = upcomingRecurring(7).filter(x=>x.date > t);
  const anyAuto = S.recurring.some(r=>r.active!==false && r.mode==='auto');
  if(!due.length && !up.length) return '';
  let h = '';
  if(due.length){
    h += '<div class="card"><h2>التزامات مستحقة <span class="muted">مستنية تأكيدك</span></h2>';
    due.slice(0,8).forEach(x=>{
      const c = catOf(x.r.cat);
      h += '<div class="srow" style="cursor:default"><span class="ic" style="background:'+c.color+'1f;color:'+c.color+'">'+iconSVG(c.icon,17)+'</span>'
        + '<span class="mid"><span class="t">'+esc(x.r.name||c.name)+'</span>'
        + '<span class="s">'+dayLabel(x.date)+' · '+fmt(x.r.amt)+' ج.م · '+methodOf(x.r.method).name+'</span></span>'
        + '<button class="opt on" style="flex:0 0 auto" data-paydue="'+x.r.id+'" data-paydate="'+x.date+'">دفعتها</button></div>';
    });
    h += '<div class="hint" style="margin-top:8px">مفيش حاجة بتتسجل لوحدها. دوس «دفعتها» وهي تتحسب في يومها.</div></div>';
  }
  if(up.length){
    h += '<div class="card"><h2>التزامات جاية <span class="muted">خلال ٧ أيام</span></h2>';
    up.slice(0,6).forEach(x=>{
      const c = catOf(x.r.cat);
      h += '<div class="srow" style="cursor:default"><span class="ic" style="background:'+c.color+'1f;color:'+c.color+'">'+iconSVG(c.icon,17)+'</span>'
        + '<span class="mid"><span class="t">'+esc(x.r.name||c.name)+'</span>'
        + '<span class="s">'+dayLabel(x.date)+' · '+methodOf(x.r.method).name+'</span></span>'
        + '<b class="num" style="font-size:14px">'+fmt(x.r.amt)+'</b></div>';
    });
    h += '<div class="hint" style="margin-top:8px">'
      + (anyAuto ? 'اللي معمول «تتسجل لوحدها» بيتسجل في يومه — والباقي بيستنى تأكيدك.' : 'بتفضل مستحقة لحد ما تأكد إنك دفعتها.')
      + ' التعديل من الإعدادات ← المصاريف الدورية.</div></div>';
  }
  return h;
}

function viewToday(){
  const t = today();
  const todayTx = S.tx.filter(x=>x.date===t).sort((a,b)=>b.ts-a.ts);
  const outT = outOf(todayTx), inT = inOf(todayTx);
  const mk = monthKeyOf(t);
  const monthTx = txOfMonth(mk);
  const outM = outOf(monthTx);
  const dayOfMonth = parseYmd(t).getDate();
  const avg = outM / dayOfMonth;
  const left = todayTx.filter(x=>x.type==='out').length;

  let h = openPrompt();
  h += '<div class="hero">'
    + '<div class="k">صرفت النهاردة</div>'
    + '<div class="v num">'+fmt(outT)+' <small>ج.م</small></div>'
    + '<div class="row2">'
    +   '<span>عدد الحركات <b class="num">'+todayTx.filter(x=>x.type==='out').length+'</b></span>'
    +   (inT>0 ? '<span>دخل <b class="num" style="color:#b9ecc9">+'+fmt(inT)+'</b></span>' : '')
    +   '<span class="pill">الشهر: '+fmt(outM)+' ج.م</span>'
    +   (S.salaryDay>1 ? '<span class="pill">باقي '+daysToSalary()+' يوم على الراتب</span>' : '')
    + '</div></div>';

  h += '<div class="stats">'
    + '<div class="stat"><div class="n num">'+fmt(avg)+'</div><div class="k">متوسط اليوم الشهر ده</div></div>'
    + '<div class="stat"><div class="n num">'+fmt(cashNow())+'</div><div class="k">الكاش معاك</div></div>'
    + '</div>';

  h += recurringCard();
  h += '<div class="sectionTitle">حركات النهاردة</div>';
  if(!todayTx.length){
    h += '<div class="empty"><span class="big" style="color:#b9ab94">'+iconSVG('misc',38)+'</span>مفيش حركة النهاردة.<br>'
      + '<span class="small">دوس <b>＋</b> وسجّل أول مصروف في ٣ لمسات.</span></div>';
  }else{
    h += '<div class="rows">' + todayTx.map(txRow).join('') + '</div>';
  }

  const recent = S.tx.filter(x=>x.date!==t).sort((a,b)=> b.date.localeCompare(a.date) || b.ts-a.ts).slice(0,6);
  if(recent.length){
    h += '<div class="sectionTitle">آخر الحركات</div><div class="rows">' + recent.map(txRow).join('') + '</div>';
  }
  return h;
}

function viewMonth(){
  const mk = curMonth();
  const list = txOfMonth(mk);
  const out = outOf(list), inc = inOf(list);
  const days = parseYmd(mk+'-01');
  const lastDay = new Date(days.getFullYear(), days.getMonth()+1, 0).getDate();
  const isThisMonth = mk === today().slice(0,7);
  const dayCount = isThisMonth ? parseYmd(today()).getDate() : lastDay;
  const avg = out / Math.max(1, dayCount);

  const prev = shiftMonth(mk,-1);
  const prevOut = outOf(txOfMonth(prev));
  let cmp = '';
  if(prevOut > 0){
    const diff = out - prevOut;
    const pct = Math.round(Math.abs(diff)/prevOut*100);
    cmp = diff >= 0
      ? '<span class="up">▲ '+pct+'% عن '+monthLabel(prev)+'</span>'
      : '<span class="down">▼ '+pct+'% عن '+monthLabel(prev)+'</span>';
  }else if(out>0){
    cmp = '<span class="muted">مفيش بيانات للشهر اللي فات</span>';
  }

  let h = '<div class="monthNav">'
    + '<button data-act="prevMonth" aria-label="الشهر السابق"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>'
    + '<div class="lbl">'+monthLabel(mk)+'</div>'
    + '<button data-act="nextMonth" aria-label="الشهر الجاي"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>'
    + '</div>';

  h += '<div class="hero"><div class="k">إجمالي مصاريف الشهر</div>'
    + '<div class="v num">'+fmt(out)+' <small>ج.م</small></div>'
    + '<div class="row2"><span>'+cmp+'</span></div></div>';

  h += '<div class="stats">'
    + '<div class="stat"><div class="n num">'+fmt(avg)+'</div><div class="k">متوسط اليوم</div></div>'
    + '<div class="stat"><div class="n num">'+fmt(inc)+'</div><div class="k">دخل الشهر</div></div>'
    + '<div class="stat"><div class="n num" style="color:'+(inc-out>=0?'#2f7d52':'#b3261e')+'">'+fmt(inc-out)+'</div><div class="k">الصافي</div></div>'
    + '</div>';

  /* أعلى ٣ بنود */
  const cats = catTotals(list);
  h += '<div class="card"><h2>أكتر ٣ بنود بيصرف فيهم <span class="muted">'+monthLabel(mk)+'</span></h2>';
  if(!cats.length){
    h += '<div class="hint">لسه مفيش مصاريف الشهر ده.</div>';
  }else{
    cats.slice(0,3).forEach(c=>{
      const pc = Math.round(c.amt/Math.max(1,out)*100);
      h += '<div class="catRow"><span class="ic" style="background:'+c.c.color+'1f;color:'+c.c.color+'">'+iconSVG(c.c.icon,18)+'</span>'
        + '<span class="mid"><span class="l1"><b>'+esc(c.c.name)+'</b><span class="spacer"></span>'
        + '<span class="amt num">'+fmt(c.amt)+'</span></span>'
        + '<span class="bar"><i style="width:'+pc+'%;background:'+c.c.color+'"></i></span>'
        + '<span class="pc">'+pc+'% من مصاريف الشهر</span></span></div>';
    });
    if(cats.length>3){
      const rest = cats.slice(3).reduce((a,b)=>a+b.amt,0);
      h += '<div class="kv" style="margin-top:6px"><span class="muted">باقي البنود ('+(cats.length-3)+')</span><b class="num">'+fmt(rest)+'</b></div>';
    }
  }
  h += '</div>';
  return h + budgetsCard(mk, list) + monthChart(mk, list, lastDay) + monthDonut(cats, out) + weekCard();
}

function monthChart(mk, list, lastDay){
  const per = {};
  for(const t of list){ if(t.type!=='out') continue; per[t.date] = (per[t.date]||0)+num(t.amt); }
  let max = 0;
  for(const k in per) max = Math.max(max, per[k]);
  const t = today();
  let bars = '';
  for(let d=1; d<=lastDay; d++){
    const key = mk+'-'+pad(d);
    const v = per[key]||0;
    const hgt = max>0 ? Math.max(v>0?6:0, Math.round(v/max*100)) : 0;
    const isToday = key===t;
    bars += '<div class="b '+(v>0?'has ':'')+(isToday?'today ':'')+(v===max&&max>0?'max':'')+'" title="'+fmt(v)+'">'
      + (v===max&&max>0 ? '<span class="tip num">'+fmt(v)+'</span>' : '')
      + '<div class="col" style="height:'+hgt+'%"></div>'
      + '<div class="cap">'+(d%5===0||d===1||isToday?d:'')+'</div></div>';
  }
  return '<div class="card"><h2>اليوم بيوم <span class="muted">أعلى يوم '+fmt(max)+' ج.م</span></h2>'
    + '<div class="chart"><div class="bars">'+bars+'</div></div></div>';
}

function monthDonut(cats, out){
  if(!cats.length) return '';
  const top = cats.slice(0,4);
  const rest = cats.slice(4).reduce((a,b)=>a+b.amt,0);
  const segs = top.map(c=>({name:c.c.name, color:c.c.color, amt:c.amt}));
  if(rest>0) segs.push({name:'باقي البنود', color:'#c9bfae', amt:rest});
  let acc = 0, grad = [];
  segs.forEach(s=>{
    const p = out>0 ? s.amt/out*100 : 0;
    grad.push(s.color+' '+acc.toFixed(2)+'% '+(acc+p).toFixed(2)+'%');
    acc += p;
  });
  let lg = segs.map(s=>'<div class="lg"><span class="sw" style="background:'+s.color+'"></span>'
    + '<span>'+esc(s.name)+'</span><span class="spacer"></span><b class="num">'+Math.round(s.amt/Math.max(1,out)*100)+'%</b></div>').join('');
  return '<div class="card"><h2>توزيع المصاريف</h2><div class="donutWrap">'
    + '<div class="donut" style="background:conic-gradient('+grad.join(',')+')">'
    + '<div class="hole"><div><b class="num">'+fmt(out)+'</b>ج.م</div></div></div>'
    + '<div class="legend">'+lg+'</div></div></div>';
}

function viewCash(){
  const c = cashNow();
  const open = num(S.opening.cash||0);
  const cin = sum(S.tx.filter(t=>t.type==='in' && (t.method||'cash')==='cash').map(t=>t.amt));
  const cout = sum(S.tx.filter(t=>t.type==='out' && (t.method||'cash')==='cash').map(t=>t.amt));

  let h = '<div class="hero"><div class="k">الكاش معاك دلوقتي</div>'
    + '<div class="v num">'+fmt(c)+' <small>ج.م</small></div>'
    + '<div class="row2"><span>افتتاحي <b class="num">'+fmt(open)+'</b></span>'
    + '<span>دخل <b class="num">+'+fmt(cin)+'</b></span>'
    + '<span>خارج <b class="num">−'+fmt(cout)+'</b></span></div>'
    + '<div style="margin-top:12px"><button class="opt" data-act="setOpening" style="background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.25);color:#f2f8f4">تعديل الرصيد الافتتاحي</button></div>'
    + '</div>';

  h += '<div class="sectionTitle">فلوسك فين <span style="font-weight:400">— دوس على طريقة تشوف حركاتها</span></div><div class="tiles">';
  METHODS.forEach(m=>{
    const b = balance(m.id);
    const on = S.cashFilter === m.id;
    h += '<button class="tile '+(on?'on':'')+'" data-mfilter="'+m.id+'"><div class="k">'+iconSVG(m.icon,15)+' '+m.name+'</div>'
      + '<div class="v num'+(b<0?' neg':'')+'">'+fmt(b)+'</div></button>';
  });
  h += '</div>';

  /* يوم بيوم */
  const f = S.cashFilter || 'cash';
  const fName = methodOf(f).name;
  const byDay = {};
  for(const t of S.tx){
    if((t.method||'cash')!==f) continue;
    byDay[t.date] = byDay[t.date] || {in:0,out:0};
    if(t.type==='in') byDay[t.date].in += num(t.amt); else byDay[t.date].out += num(t.amt);
  }
  const days = Object.keys(byDay).sort().reverse().slice(0,21);
  h += '<div class="card" style="margin-top:12px"><h2>'+fName+' يوم بيوم'
    + (S.cashFilter ? ' <button class="badge" data-mfilter="all" style="cursor:pointer;border:1px solid var(--line)">كل الطرق</button>' : '')
    + '</h2>';
  if(!days.length){
    h += '<div class="hint">لسه مفيش حركات على «'+fName+'». أي مصروف أو دخل بالطريقة دي هيظهر هنا بالرصيد بعد كل يوم.</div>';
  }else{
    days.forEach(d=>{
      const r = byDay[d];
      const bal = balanceAtDay(d, f);
      h += '<div class="cashRow"><div class="d"><b>'+dayLabel(d)+'</b></div>'
        + '<div class="io">'
        + (r.out>0?'<span class="io1">صرف '+fmt(r.out)+'</span>':'')
        + (r.in>0?'<span class="io1 in">دخل +'+fmt(r.in)+'</span>':'')
        + '</div><div class="bal num">'+fmt(bal)+'</div></div>';
    });
  }
  h += '</div>';
  return h;
}

function viewSettings(){
  const outCats = S.cats.filter(c=>c.type==='out');
  const inCats = S.cats.filter(c=>c.type==='in');
  let h = '';

  h += '<div class="card"><h2>الفلوس</h2>'
    + '<div class="srow" data-act="setOpening"><span class="ic">'+iconSVG('wallet',18)+'</span><span class="mid">'
    + '<span class="t">الرصيد الافتتاحي</span><span class="s">كاش '+fmt(S.opening.cash||0)+' ج.م · من '+shortDate(S.startedAt||today())+' — مفيش حركة بتتحسب قبل التاريخ ده</span></span>'
    + '<span class="chev">‹</span></div>'
    + '<div class="srow" data-act="methodsInfo"><span class="ic">'+iconSVG('bolt',18)+'</span><span class="mid">'
    + '<span class="t">طرق الدفع</span><span class="s">كاش · إنستاباي · محفظة · بطاقة — كل طريقة ليها رصيدها</span></span>'
    + '<span class="chev">‹</span></div>'
    + '<div class="srow" data-act="setSalary"><span class="ic">'+iconSVG('money',18)+'</span><span class="mid">'
    + '<span class="t">يوم الراتب</span><span class="s">'+(S.salaryDay>1 ? 'يوم '+S.salaryDay+' في الشهر — الدورة بتبدأ منه' : 'مش محدد — الشهر بيبدأ من ١')+'</span></span>'
    + '<span class="chev">‹</span></div>'
    + '<div class="srow" data-act="setWeek"><span class="ic">'+iconSVG('invest',18)+'</span><span class="mid">'
    + '<span class="t">ميزانية الأسبوع</span><span class="s">'+(num(S.budgetWeek)>0 ? fmt(S.budgetWeek)+' ج.م في الأسبوع' : 'مش محددة')+'</span></span>'
    + '<span class="chev">‹</span></div></div>';

  const rec = S.recurring || [];
  h += '<div class="card"><h2>المصاريف الدورية <span class="muted">'+rec.length+'</span></h2>';
  if(rec.length){
    rec.forEach(r=>{
      const c = catOf(r.cat);
      h += '<div class="srow" data-recur="'+r.id+'"><span class="ic" style="background:'+c.color+'1f;color:'+c.color+'">'+iconSVG(c.icon,17)+'</span>'
        + '<span class="mid"><span class="t">'+esc(r.name||c.name)+'</span>'
        + '<span class="s">'+(r.freq==='weekly' ? 'كل '+DAYS[r.day|0] : 'يوم '+(r.day|0)+' من الشهر')+' · '+fmt(r.amt)+' ج.م · من '+shortDate(r.start||today())+' · '+((r.mode||'manual')==='auto' ? 'تلقائي' : 'مستحق لحد التأكيد')+'</span></span>'
        + '<span class="chev">‹</span></div>';
    });
  }else{
    h += '<div class="hint" style="margin-bottom:10px">قروض، اشتراكات، إيجار… أي حاجة بتتكرر كل شهر أو كل أسبوع. مفيش أي حركة بتتسجل قبل تاريخ بدايتها، وبتفضل مستحقة لحد ما تأكد إنك دفعتها — إلا لو ظبطتها «تتسجل لوحدها».</div>';
  }
  h += '<button class="btn ghost block" style="margin-top:12px" data-act="addRecur">＋ مصروف دوري</button></div>';

  h += '<div class="card"><h2>الخصوصية</h2>'
    + '<div class="srow" data-act="setPin"><span class="ic">'+iconSVG('lock',18)+'</span><span class="mid">'
    + '<span class="t">قفل التطبيق برقم سري</span><span class="s">'+(S.pin ? 'مفعّل — بيسأل الرقم كل ما تفتح' : 'مقفول لأ — أي حد يفتح التطبيق يشوف البيانات')+'</span></span>'
    + '<span class="chev">‹</span></div></div>';

  h += '<div class="card"><h2>بنود المصاريف <span class="muted">'+outCats.length+'</span></h2>';
  outCats.forEach(c=>{
    h += '<div class="srow" data-cat="'+c.id+'"><span class="ic" style="background:'+c.color+'1f;color:'+c.color+'">'+iconSVG(c.icon,18)+'</span>'
      + '<span class="mid"><span class="t">'+esc(c.name)+'</span>'
      + (num(c.budget)>0 ? '<span class="s">ميزانية '+fmt(c.budget)+' ج.م في الشهر</span>' : '')+'</span>'
      + '<span class="chev">‹</span></div>';
  });
  h += '<button class="btn ghost block" style="margin-top:12px" data-act="addCat" data-type="out">بند جديد للمصاريف ＋</button></div>';

  h += '<div class="card"><h2>بنود الدخل <span class="muted">'+inCats.length+'</span></h2>';
  inCats.forEach(c=>{
    h += '<div class="srow" data-cat="'+c.id+'"><span class="ic" style="background:'+c.color+'1f;color:'+c.color+'">'+iconSVG(c.icon,18)+'</span>'
      + '<span class="mid"><span class="t">'+esc(c.name)+'</span>'
      + (num(c.budget)>0 ? '<span class="s">ميزانية '+fmt(c.budget)+' ج.م في الشهر</span>' : '')+'</span>'
      + '<span class="chev">‹</span></div>';
  });
  h += '<button class="btn ghost block" style="margin-top:12px" data-act="addCat" data-type="in">＋ بند جديد للدخل</button></div>';

  h += '<div class="card"><h2>النسخة الاحتياطية</h2>'
    + '<div class="hint" style="margin-bottom:12px">البيانات محفوظة على جهازك بس. لو مسحت بيانات المتصفح أو غيّرت الموبايل، النسخة دي هي اللي ترجّع كل حاجة.</div>'
    + '<button class="btn block" data-act="backup">تنزيل نسخة احتياطية</button>'
    + '<button class="btn ghost block" style="margin-top:8px" data-act="restore">استرجاع من نسخة</button>'
    + '<button class="btn ghost block" style="margin-top:8px" data-act="csv">تصدير الحركات (CSV)</button></div>';

  h += '<div class="card"><h2>على الموبايل</h2>'
    + '<div class="hint">افتح اللينك في كروم ← قايمة المتصفح (⋮) ← «تثبيت التطبيق» أو «إضافة للشاشة الرئيسية». بعدها يشتغل من الأيقونة وأوفلاين.</div></div>';

  h += '<div class="card"><h2>منطقة الخطر</h2>'
    + '<button class="btn danger block" data-act="wipe">مسح كل البيانات</button>'
    + '<div class="hint" style="margin-top:8px">مصاريفي — نسخة ١.٠ · البيانات على جهازك</div></div>';
  return h;
}

/* ============ شيت الإدخال ============ */
let SH = null;

function openSheet(o){ SH = o; drawSheet(); el('sheetWrap').classList.add('on'); el('sheetWrap').setAttribute('aria-hidden','false'); }
function closeSheet(){ SH = null; el('sheetWrap').classList.remove('on'); el('sheetWrap').setAttribute('aria-hidden','true'); }

function openAdd(type){
  const lastCat = S.cats.find(c=>c.type===(type||'out'));
  openSheet({kind:'tx', mode:'add', type:type||'out', amt:'', cat:lastCat?lastCat.id:null,
    method:S.lastMethod||'cash', date:today(), note:''});
}
function openEdit(id, noteFocus){
  const t = S.tx.find(x=>x.id===id); if(!t) return;
  openSheet({kind:'tx', mode:'edit', id:t.id, type:t.type, amt:String(t.amt), cat:t.cat,
    method:t.method||'cash', date:t.date, note:t.note||'', focusNote:!!noteFocus});
}

function drawSheet(){
  const s = SH; if(!s) return;
  if(s.kind==='opening') return drawOpening();
  if(s.kind==='cat') return drawCat();
  if(s.kind==='methods') return drawMethods();
  if(s.kind==='salary') return drawSalary();
  if(s.kind==='week') return drawWeek();
  if(s.kind==='recur') return drawRecur();
  if(s.kind==='pin') return drawPin();

  const cats = S.cats.filter(c=>c.type===s.type);
  const isIn = s.type==='in';
  let h = '<div class="grip"></div>'
    + '<h3>'+(s.mode==='add'?'حركة جديدة':'تعديل حركة')
    + '<span class="spacer"></span><button class="x" data-close="1" aria-label="إغلاق">✕</button></h3>'
    + '<div class="seg"><button data-mode="out" class="'+(!isIn?'on':'')+'">مصروف</button>'
    + '<button data-mode="in" class="'+(isIn?'on':'')+'">دخل</button></div>'
    + '<div class="amtBox '+(isIn?'in':'out')+'" style="margin-top:12px">'
    + '<span class="val num" id="amtVal">'+(s.amt?fmt(evalExpr(s.amt)):'0')+'</span><span class="cur">ج.م</span></div>'
    + '<div class="expr num'+(/[+\-×÷]/.test(String(s.amt||''))?' on':'')+'" id="exprLine">'
    + (/[+\-×÷]/.test(String(s.amt||'')) ? esc(s.amt)+' = '+fmt(evalExpr(s.amt)) : '') + '</div>'
    + '<div class="catGrid">';
  cats.forEach(c=>{
    h += '<button class="catBtn '+(s.cat===c.id?'sel':'')+'" data-mcat="'+c.id+'">'
      + '<span class="e" style="color:'+c.color+'">'+iconSVG(c.icon,21)+'</span><span class="n">'+esc(c.name)+'</span></button>';
  });
  h += '<button class="catBtn add" data-newcat="'+s.type+'"><span class="e">'+iconSVG('plus',20)+'</span><span class="n">بند جديد</span></button>';
  h += '</div>';

  h += '<div class="opts">';
  METHODS.forEach(m=>{
    h += '<button class="opt '+(s.method===m.id?'on':'')+'" data-mmethod="'+m.id+'">'+iconSVG(m.icon,15)+' '+m.name+'</button>';
  });
  h += '</div>';

  h += '<div class="noteRow" style="margin-top:10px">'
    + '<span class="opt" style="flex:0 0 auto"><svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>'
    + '<input type="date" id="dateInp" value="'+s.date+'"></span>'
    + '<input id="noteInp" type="text" placeholder="ملاحظة (اختياري)" value="'+esc(s.note)+'" maxlength="60"></div>';

  h += '<div class="opRow">';
  ['÷','×','−','+','.'].forEach(o=>{
    h += '<button class="opBtn" data-op="'+o+'">'+o+'</button>';
  });
  h += '<button class="opBtn eq" data-op="=">=</button></div>';
  h += '<div class="pad">';
  ['1','2','3','4','5','6','7','8','9','00','0','⌫'].forEach(k=>{
    h += '<button class="'+(k==='⌫'?'fn':'')+'" data-k="'+k+'">'+k+'</button>';
  });
  h += '</div>';
  h += '<div class="acts">'
    + (s.mode==='edit' ? '<button class="btn danger" data-del="1">حذف</button>' : '')
    + '<button class="btn" data-save="1">'+(s.mode==='add'?'حفظ':'حفظ التعديل')+'</button></div>';
  el('sheet').innerHTML = h;
  if(s.focusNote){
    const n = el('noteInp');
    if(n){ n.placeholder = 'اكتب الملاحظة هنا'; setTimeout(()=>{ try{ n.focus(); }catch(e){} }, 150); }
  }
}

function renderAmt(){
  const box = el('amtVal');
  const line = el('exprLine');
  const raw = String(SH && SH.amt || '');
  if(box) box.textContent = raw ? fmt(evalExpr(raw)) : '0';
  if(line){
    const hasOp = /[+\-×÷]/.test(raw);
    line.classList.toggle('on', hasOp);
    line.textContent = hasOp ? raw + ' = ' + fmt(evalExpr(raw)) : '';
  }
}
function keyPress(k){
  if(!SH || (SH.kind!=='tx' && SH.kind!=='opening')) return;
  if(k==='⌫'){ SH.amt = String(SH.amt||'').slice(0,-1); }
  else{
    let cur = String(SH.amt||'');
    if(SH.fresh){ cur=''; SH.fresh=false; }
    if(cur.replace(/[^0-9.]/g,'').length >= 9) return;
    if(cur==='0') cur='';
    SH.amt = cur + k;
  }
  renderAmt();
}
function opPress(o){
  if(!SH || (SH.kind!=='tx' && SH.kind!=='opening')) return;
  let e = String(SH.amt||'');
  SH.fresh = false;
  if(o==='='){ SH.amt = String(evalExpr(e)); SH.fresh = true; }
  else if(o==='.'){
    if(!e || /[+\-×÷]$/.test(e)) e += '0';
    if(!/[0-9]*\.[0-9]*$/.test(e)) e += '.';
    SH.amt = e;
  }
  else{
    if(!e) e = '0';
    if(/[+\-×÷]$/.test(e)) e = e.slice(0,-1);
    SH.amt = e + o;
  }
  renderAmt();
}

function commitTx(){
  const s = SH; if(!s) return;
  const amt = evalExpr(s.amt);
  const noteEl = el('noteInp'), dateEl = el('dateInp');
  if(noteEl) s.note = noteEl.value;
  if(dateEl) s.date = dateEl.value || s.date;
  if(!(amt>0)){ toast('اكتب المبلغ الأول'); return; }
  if(!s.cat) s.cat = (S.cats.find(c=>c.type===s.type)||{}).id;

  if(s.mode==='add'){
    const tx = {id:uid(), type:s.type, amt:amt, cat:s.cat, date:s.date,
      method:s.method||'cash', note:(s.note||'').trim(), ts:Date.now()};
    S.tx.push(tx);
    S.lastMethod = tx.method; save(); closeSheet(); render();
    if(navigator.vibrate) try{navigator.vibrate(12);}catch(e){}
    toast('تم: '+fmt(amt)+' ج.م', 'تراجع', ()=>{
      S.tx = S.tx.filter(x=>x.id!==tx.id); save(); render(); toast('اتشالت');
    });
  }else{
    const t = S.tx.find(x=>x.id===s.id); if(!t) return;
    t.type = s.type; t.amt = amt; t.cat = s.cat; t.date = s.date;
    t.method = s.method||'cash'; t.note = (s.note||'').trim();
    save(); closeSheet(); render(); toast('اتعدلت');
  }
}

function drawOpening(){
  const s = SH;
  let h = '<div class="grip"></div><h3>الرصيد الافتتاحي'
    + '<span class="spacer"></span><button class="x" data-close="1">✕</button></h3>'
    + '<div class="hint" style="margin-bottom:10px">اكتب معاك كاش كام دلوقتي. ده نقطة البداية، وبعدها كل حركة بتزوّد أو تنقص لوحدها.</div>';
  h += '<div class="amtBox out"><span class="val num" id="amtVal">'+(s.amt?fmt(s.amt):'0')+'</span><span class="cur">ج.م</span></div>';
  h += '<div class="pad">';
  ['1','2','3','4','5','6','7','8','9','00','0','⌫'].forEach(k=>{
    h += '<button class="'+(k==='⌫'?'fn':'')+'" data-k="'+k+'">'+k+'</button>';
  });
  h += '</div><div class="acts"><button class="btn" data-save="1">تم</button></div>';
  el('sheet').innerHTML = h;
}

function drawCat(){
  const s = SH;
  let h = '<div class="grip"></div><h3>'+(s.mode==='add'?'بند جديد':'تعديل البند')
    + '<span class="spacer"></span><button class="x" data-close="1">✕</button></h3>';
  h += '<div class="noteRow" style="margin:0 0 10px"><input id="catName" type="text" placeholder="اسم البند" value="'+esc(s.name||'')+'" maxlength="18"></div>';
  if(s.type==='out'){
    h += '<div class="noteRow" style="margin:0 0 4px"><span class="opt" style="flex:0 0 auto">ميزانية الشهر</span>'
      + '<input id="catBudget" type="number" inputmode="numeric" placeholder="0 = من غير ميزانية" value="'+(num(s.budget)||0)+'"></div>';
  }
  h += '<div class="sectionTitle" style="margin-top:4px">الشكل</div><div class="catGrid" id="emojiGrid">';
  const KEYS = ['food','transport','home','work','health','fun','misc','coffee','clothes','gift','phone','fuel','bulb','money','sale','rent'];
  KEYS.forEach(k=>{ h += '<button class="catBtn '+(s.icon===k?'sel':'')+'" data-icon="'+k+'" style="padding:11px 4px">'
    + '<span class="e" style="color:'+(s.color||'#7b6a58')+'">'+iconSVG(k,21)+'</span></button>'; });
  h += '</div><div class="sectionTitle">اللون</div><div class="opts">';
  const CO = ['#c9741f','#3a7ca5','#7a5c3e','#2f6f5b','#b3453f','#8a5cc0','#2f7d52','#7b6a58'];
  CO.forEach(c=>{ h += '<button class="opt '+(s.color===c?'on':'')+'" data-color="'+c+'" style="padding:6px 8px"><span style="width:18px;height:18px;border-radius:6px;background:'+c+';display:block"></span></button>'; });
  h += '</div><div class="acts">'
    + (s.mode==='edit' ? '<button class="btn danger" data-delcat="1">حذف</button>' : '')
    + '<button class="btn" data-savecat="1">حفظ</button></div>';
  el('sheet').innerHTML = h;
}

/* ============ توست + تنزيل ============ */
let toastTimer = null;
function toast(msg, undoLabel, undoFn){
  const t = el('toast');
  t.innerHTML = '<span>'+esc(msg)+'</span>' + (undoLabel ? '<button id="undoBtn">'+esc(undoLabel)+'</button>' : '');
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('on'), undoLabel ? 6500 : 2600);
  if(undoLabel){
    const b = document.getElementById('undoBtn');
    if(b) b.onclick = ()=>{ t.classList.remove('on'); if(undoFn) undoFn(); };
  }
}
function download(name, text, mime){
  const blob = new Blob([text], {type:mime});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(url); a.remove(); }, 1200);
}
function backupJson(){
  const data = {app:'masareefi', v:1, exportedAt:new Date().toISOString(),
    opening:S.opening, openingSet:S.openingSet, cats:S.cats, tx:S.tx, lastMethod:S.lastMethod};
  download('masareefi-backup-'+today()+'.json', JSON.stringify(data, null, 1), 'application/json');
  toast('النسخة نزلت');
}
function exportCsv(){
  const rows = [['التاريخ','النوع','البند','المبلغ','طريقة الدفع','ملاحظة']];
  S.tx.slice().sort((a,b)=> a.date.localeCompare(b.date) || a.ts-b.ts).forEach(t=>{
    rows.push([t.date, t.type==='in'?'دخل':'مصروف', catOf(t.cat).name, t.amt,
      methodOf(t.method).name, (t.note||'').replace(/[,\n]/g,' ')]);
  });
  const csv = '\ufeff' + rows.map(r=>r.join(',')).join('\r\n');
  download('masareefi-'+today()+'.csv', csv, 'text/csv;charset=utf-8');
  toast('الملف نزل');
}

/* ============ طرق الدفع: أرصدة افتتاحية ============ */
function drawMethods(){
  let h = '<div class="grip"></div><h3>أرصدة البداية لكل طريقة'
    + '<span class="spacer"></span><button class="x" data-close="1">✕</button></h3>'
    + '<div class="hint" style="margin-bottom:10px">الكاش هو الأساس. لو عندك فلوس على إنستاباي أو المحفظة أو البطاقة، اكتب رصيدها الحالي هنا عشان «فلوسك فين» يبقى صح.</div>';
  METHODS.forEach(m=>{
    h += '<div class="srow" style="cursor:default"><span class="ic">'+iconSVG(m.icon,18)+'</span>'
      + '<span class="mid"><span class="t">'+m.name+'</span></span>'
      + '<input type="number" inputmode="numeric" data-mopen="'+m.id+'" value="'+(num(S.opening[m.id]||0)||0)+'" '
      + 'style="width:96px;text-align:center;border:1px solid var(--line);border-radius:10px;padding:8px;background:var(--panel)"></div>';
  });
  h += '<div class="acts"><button class="btn" data-savemethods="1">حفظ</button></div>';
  el('sheet').innerHTML = h;
}

/* ============ أحداث ============ */
document.addEventListener('click', function(e){
  const nav = e.target.closest('.nav button');
  if(nav){ S.view = nav.dataset.view; save(); render(); return; }

  if(e.target.closest('#fab')){ openAdd('out'); return; }
  if(e.target.closest('#cashChip')){ S.view='cash'; save(); render(); return; }

  const txEl = e.target.closest('[data-tx]');
  if(txEl){
    if(suppressTap){ suppressTap = false; return; }
    handleTxTap(txEl.dataset.tx);
    return;
  }

  /* داخل الشيت */
  const sh = el('sheet');
  if(sh.contains(e.target)){
    if(e.target.closest('[data-close]')){ closeSheet(); return; }
    const k = e.target.closest('[data-k]');
    if(k){ keyPress(k.dataset.k); return; }
    const opb = e.target.closest('[data-op]');
    if(opb){ opPress(opb.dataset.op); return; }
    const mode = e.target.closest('[data-mode]');
    if(mode){
      SH.type = mode.dataset.mode;
      if(!SH.cat || catOf(SH.cat).type !== SH.type){
        const f = S.cats.find(c=>c.type===SH.type);
        SH.cat = f ? f.id : null;
      }
      drawSheet(); return;
    }
    const mc = e.target.closest('[data-mcat]');
    if(mc){
      SH.cat = mc.dataset.mcat;
      if(SH.mode==='add'){ commitTx(); } else { drawSheet(); }
      return;
    }
    const mm = e.target.closest('[data-mmethod]');
    if(mm){ SH.method = mm.dataset.mmethod; drawSheet(); return; }
    if(e.target.closest('[data-save]')){ 
      if(SH.kind==='opening'){
        S.opening.cash = evalExpr(SH.amt) || 0;
        S.openingSet = true; save(); closeSheet(); render(); toast('الرصيد الافتتاحي اتسجل'); return;
      }
      commitTx(); return;
    }
    if(e.target.closest('[data-del]')){
      const id = SH.id;
      S.tx = S.tx.filter(x=>x.id!==id); save(); closeSheet(); render(); toast('اتشالت'); return;
    }
    const nc = e.target.closest('[data-newcat]');
    if(nc){ openSheet({kind:'cat', mode:'add', type:nc.dataset.newcat, name:'', icon:'misc', color:'#7b6a58'}); return; }
    const em = e.target.closest('[data-icon]');
    if(em){ const n = el('catName'); if(n) SH.name = n.value; SH.icon = em.dataset.icon; drawCat(); return; }
    const co = e.target.closest('[data-color]');
    if(co){ const n = el('catName'); if(n) SH.name = n.value; SH.color = co.dataset.color; drawCat(); return; }
    if(e.target.closest('[data-savecat]')){
      const nm = (el('catName') && el('catName').value || '').trim();
      if(!nm){ toast('اكتب اسم البند'); return; }
      const bud = el('catBudget') ? (num(parseFloat(el('catBudget').value||'0'))||0) : 0;
      if(SH.mode==='add'){
        S.cats.push({id:uid(), name:nm, icon:SH.icon||'misc', color:SH.color||'#7b6a58', type:SH.type, budget:bud});
      }else{
        const c = S.cats.find(x=>x.id===SH.id);
        if(c){ c.name = nm; c.icon = SH.icon; c.color = SH.color; c.budget = bud; }
      }
      save();
      const backType = SH.type;
      closeSheet(); render();
      if(SH && SH.mode==='add'){ /* noop */ }
      toast('اتحفظ');
      return;
    }
    if(e.target.closest('[data-delcat]')){
      const id = SH.id;
      const used = S.tx.filter(t=>t.cat===id).length;
      if(used && !confirm('البند ده مستخدم في '+used+' حركة. لو حذفته الحركات هتفضل باسم «تاني». تحذف؟')) return;
      S.cats = S.cats.filter(c=>c.id!==id); save(); closeSheet(); render(); toast('البند اتشال'); return;
    }
    if(e.target.closest('[data-savesalary]')){
      const v = Math.min(31, Math.max(1, parseInt(el('salaryInp').value||'1',10)||1));
      S.salaryDay = v; save(); closeSheet(); render(); toast('يوم الراتب: '+v); return;
    }
    if(e.target.closest('[data-clearsalary]')){
      S.salaryDay = 1; S.rep.mode = 'month'; save(); closeSheet(); render(); toast('الشهر بيبدأ من ١'); return;
    }
    if(e.target.closest('[data-saveweek]')){
      S.budgetWeek = num(parseFloat(el('weekInp').value||'0'))||0;
      save(); closeSheet(); render(); toast('ميزانية الأسبوع اتحفظت'); return;
    }
    if(e.target.closest('[data-rmode]')){
      SH.isIn = e.target.closest('[data-rmode]').dataset.rmode === 'in';
      SH.type = SH.isIn ? 'in' : 'out';
      if(!SH.cat || catOf(SH.cat).type!==SH.type){ const f = S.cats.find(c=>c.type===SH.type); SH.cat = f?f.id:null; }
      SH.name = el('recName') ? el('recName').value : SH.name;
      SH.amt = el('recAmt') ? el('recAmt').value : SH.amt;
      drawRecur(); return;
    }
    if(e.target.closest('[data-rmode2]')){
      SH.rmode = e.target.closest('[data-rmode2]').dataset.rmode2;
      SH.name = el('recName') ? el('recName').value : SH.name;
      SH.amt = el('recAmt') ? el('recAmt').value : SH.amt;
      SH.start = el('recStart') ? el('recStart').value : SH.start;
      drawRecur(); return;
    }
    if(e.target.closest('[data-rcat]')){ SH.cat = e.target.closest('[data-rcat]').dataset.rcat; SH.name = el('recName').value; SH.amt = el('recAmt').value; drawRecur(); return; }
    if(e.target.closest('[data-rmethod]')){ SH.method = e.target.closest('[data-rmethod]').dataset.rmethod; SH.name = el('recName').value; SH.amt = el('recAmt').value; drawRecur(); return; }
    if(e.target.closest('[data-rfreq]')){ SH.freq = e.target.closest('[data-rfreq]').dataset.rfreq; SH.name = el('recName').value; SH.amt = el('recAmt').value; drawRecur(); return; }
    if(e.target.closest('[data-rday]')){ SH.day = parseInt(e.target.closest('[data-rday]').dataset.rday,10); SH.name = el('recName').value; SH.amt = el('recAmt').value; drawRecur(); return; }
    if(e.target.closest('[data-saverecur]')){
      const nm2 = (el('recName').value||'').trim();
      const amt2 = num(parseFloat(el('recAmt').value||'0'))||0;
      if(!nm2){ toast('اكتب اسم المصروف الدوري'); return; }
      if(!(amt2>0)){ toast('اكتب المبلغ'); return; }
      let day = SH.freq==='weekly' ? (SH.day|0) : (SH.day||1);
      if(SH.freq!=='weekly'){
        day = Math.min(31, Math.max(1, parseInt(el('recDay') ? el('recDay').value : day, 10)||1));
      }
      const startV = (el('recStart') && el('recStart').value) || SH.start || today();
      const rmode = (SH.rmode === 'auto') ? 'auto' : 'manual';
      let rid2 = null;
      if(SH.mode==='add'){
        rid2 = uid();
        S.recurring.push({id:rid2, name:nm2, amt:amt2, type:SH.type, cat:SH.cat, method:SH.method||'cash',
          freq:SH.freq||'monthly', day:day, start:startV, mode:rmode, active:true, lastPosted:null});
      }else{
        const r2 = S.recurring.find(x=>x.id===SH.id);
        if(r2){ r2.name=nm2; r2.amt=amt2; r2.type=SH.type; r2.cat=SH.cat; r2.method=SH.method||'cash';
          r2.freq=SH.freq||'monthly'; r2.day=day; r2.start=startV; r2.mode=rmode; rid2 = r2.id; }
      }
      /* لو تاريخ البداية اتغيّر، شيل أي حركة اترصدت قبله واظبط lastPosted */
      const rr2 = S.recurring.find(x=>x.id===rid2);
      if(rr2){
        S.tx = S.tx.filter(x=> !(x.rid===rid2 && x.date < rr2.start));
        const ds2 = S.tx.filter(x=>x.rid===rid2).map(x=>x.date).sort();
        rr2.lastPosted = ds2.length ? ds2[ds2.length-1] : null;
      }
      save(); const created = syncRecurring(); closeSheet(); render();
      toast(created ? 'اتحفظ، واتسجلت '+created+' حركة' : 'اتحفظ'); return;
    }
    if(e.target.closest('[data-delrecur]')){
      const id = SH.id;
      S.recurring = S.recurring.filter(x=>x.id!==id); save(); closeSheet(); render(); toast('اتشال'); return;
    }
    if(e.target.closest('[data-savepin]')){
      const p = (el('pinInp').value||'').trim();
      if(!/^[0-9]{4}$/.test(p)){ toast('اكتب ٤ أرقام'); return; }
      hashPin(p).then(h=>{ S.pin = h; save(); closeSheet(); toast('القفل اتفعّل'); });
      return;
    }
    if(e.target.closest('[data-clearpin]')){
      S.pin = null; save(); closeSheet(); toast('القفل اتلغى'); return;
    }
    if(e.target.closest('[data-savemethods]')){
      document.querySelectorAll('[data-mopen]').forEach(inp=>{
        S.opening[inp.dataset.mopen] = num(parseFloat(inp.value||'0')) || 0;
      });
      save(); closeSheet(); render(); toast('الأرصدة اتحفظت'); return;
    }
    return;
  }

  if(e.target.closest('#sheetWrap')){ closeSheet(); return; }

  const mf = e.target.closest('[data-mfilter]');
  if(mf){
    const v = mf.dataset.mfilter;
    S.cashFilter = (v==='all' ? null : (S.cashFilter===v ? null : v));
    save(); render(); return;
  }
  const rpm = e.target.closest('[data-repmethod]');
  if(rpm){ S.rep.method = rpm.dataset.repmethod; save(); render(); return; }
  const rm = e.target.closest('[data-repmode]');
  if(rm){ S.rep.mode = rm.dataset.repmode; save(); render(); return; }
  const ry = e.target.closest('[data-repyear]');
  if(ry){
    const base = S.rep.year || parseYmd(today()).getFullYear();
    S.rep.year = base + parseInt(ry.dataset.repyear,10); save(); render(); return;
  }
  const rc = e.target.closest('[data-repcat]');
  if(rc){ S.rep.cat = rc.dataset.repcat; save(); render(); return; }
  const pd = e.target.closest('[data-paydue]');
  if(pd){
    const ok2 = postRecurDue(pd.dataset.paydue, pd.dataset.paydate);
    render();
    toast(ok2 ? 'اتسجلت، اتحسبت في يومها' : 'مسجلة بالفعل');
    return;
  }
  const rr = e.target.closest('[data-recur]');
  if(rr){
    const r3 = S.recurring.find(x=>x.id===rr.dataset.recur);
    if(r3) openSheet({kind:'recur', mode:'edit', id:r3.id, type:r3.type, isIn:r3.type==='in', name:r3.name,
      amt:String(r3.amt), cat:r3.cat, method:r3.method||'cash', freq:r3.freq||'monthly', day:r3.day|0,
      start:r3.start||today(), rmode:r3.mode||'manual'});
    return;
  }
  const act = e.target.closest('[data-act]');
  if(act){
    const a = act.dataset.act;
    if(a==='setOpening'){ openSheet({kind:'opening', amt: String(num(S.opening.cash||0)||'')}); }
    else if(a==='addCat'){ openSheet({kind:'cat', mode:'add', type:act.dataset.type||'out', name:'', icon:'misc', color:'#7b6a58'}); }
    else if(a==='backup'){ backupJson(); }
    else if(a==='restore'){ el('importFile').click(); }
    else if(a==='csv'){ exportCsv(); }
    else if(a==='wipe'){
      if(confirm('هتتمسح كل الحركات والبنود والأرصدة من الجهاز. متأكد؟')){
        S = blank(); save(); render(); toast('اتمسحت كل البيانات');
      }
    }
    else if(a==='prevMonth'){ S.month = shiftMonth(curMonth(),-1); save(); render(); }
    else if(a==='nextMonth'){ S.month = shiftMonth(curMonth(),1); save(); render(); }
    else if(a==='methodsInfo'){ openSheet({kind:'methods'}); }
    else if(a==='setSalary'){ openSheet({kind:'salary', day:S.salaryDay||1}); }
    else if(a==='setWeek'){ openSheet({kind:'week', amt:num(S.budgetWeek)||0}); }
    else if(a==='setPin'){ openSheet({kind:'pin'}); }
    else if(a==='addRecur'){
      const f = S.cats.find(c=>c.type==='out');
      openSheet({kind:'recur', mode:'add', type:'out', isIn:false, name:'', amt:'', cat:f?f.id:null,
        method:S.lastMethod||'cash', freq:'monthly', day:1, start:today(), rmode:'manual'});
    }
    else if(a==='print'){ printReport(); }
    else if(a==='repApply'){
      const f = el('repFrom'), t2 = el('repTo');
      if(f) S.rep.from = f.value || S.rep.from;
      if(t2) S.rep.to = t2.value || S.rep.to;
      save(); render();
    }
    return;
  }

  const cat = e.target.closest('[data-cat]');
  if(cat){
    const c = S.cats.find(x=>x.id===cat.dataset.cat);
    if(c) openSheet({kind:'cat', mode:'edit', id:c.id, type:c.type, name:c.name, icon:c.icon, color:c.color, budget:c.budget||0});
  }
});

document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeSheet(); });

el('importFile').addEventListener('change', function(ev){
  const f = ev.target.files && ev.target.files[0]; if(!f) return;
  const r = new FileReader();
  r.onload = ()=>{
    try{
      const d = JSON.parse(r.result);
      if(!d || !Array.isArray(d.tx)) throw new Error('bad');
      if(!confirm('هيتم استبدال البيانات الحالية بـ '+d.tx.length+' حركة من النسخة. نكمل؟')) return;
      S = Object.assign(blank(), {tx:d.tx, cats:(Array.isArray(d.cats)&&d.cats.length?d.cats:blank().cats),
        opening:Object.assign({cash:0,instapay:0,wallet:0,card:0,bank:0}, d.opening||{}),
        openingSet: !!d.openingSet, lastMethod: d.lastMethod||'cash'});
      save(); render(); toast('رجعت النسخة');
    }catch(err){ toast('الملف مش نسخة صحيحة'); }
  };
  r.readAsText(f);
  ev.target.value = '';
});


/* ============ ضغطة مزدوجة / مطولة ============ */
let tapTimer = null, lastTapId = null, lastTapAt = 0, pressTimer = null, suppressTap = false;
function handleTxTap(id){
  const now = Date.now();
  if(lastTapId === id && now - lastTapAt < 360){
    clearTimeout(tapTimer); lastTapId = null;
    const t = S.tx.find(x=>x.id===id); if(!t) return;
    const mk = monthKeyOf(t.date);
    const list = txOfMonth(mk).filter(x=>x.cat===t.cat && x.type===t.type);
    const label = t.type==='in' ? 'دخل' : catOf(t.cat).name;
    toast(label+' — '+monthLabel(mk)+': '+fmt(sum(list.map(x=>x.amt)))+' ج.م في '+list.length+' حركة');
    return;
  }
  lastTapId = id; lastTapAt = now;
  clearTimeout(tapTimer);
  tapTimer = setTimeout(()=>{ openEdit(id); }, 360);
}
document.addEventListener('pointerdown', function(e){
  const txEl = e.target.closest('[data-tx]');
  if(!txEl) return;
  const id = txEl.dataset.tx;
  clearTimeout(pressTimer);
  pressTimer = setTimeout(()=>{ clearTimeout(tapTimer); suppressTap = true; openEdit(id, true); }, 560);
});
['pointerup','pointercancel','pointerleave','scroll'].forEach(ev=>{
  document.addEventListener(ev, ()=>{ clearTimeout(pressTimer); }, true);
});

/* ============ تشغيل ============ */
const _created = syncRecurring();
render();
if(S.pin) showLock();
if(_created) setTimeout(()=>toast('اتسجلت '+_created+' حركة دورية'), 700);
if('serviceWorker' in navigator){
  window.addEventListener('load', ()=>{ navigator.serviceWorker.register('sw.js').catch(()=>{}); });
}

/* ============ ميزانيات ============ */
function spentByCat(list){
  const m = {};
  for(const t of list){ if(t.type!=='out') continue; m[t.cat] = (m[t.cat]||0) + num(t.amt); }
  return m;
}
function budgetsCard(mk, list){
  const cats = S.cats.filter(c=>c.type==='out' && num(c.budget)>0);
  if(!cats.length) return '';
  const spent = spentByCat(list);
  const totalB = cats.reduce((a,c)=>a+num(c.budget),0);
  const totalS = cats.reduce((a,c)=>a+(spent[c.id]||0),0);
  let h = '<div class="card"><h2>الميزانية الشهرية <span class="muted">'+monthLabel(mk)+'</span></h2>';
  cats.forEach(c=>{
    const b = num(c.budget), s = spent[c.id]||0;
    const pc = b>0 ? Math.min(999, Math.round(s/b*100)) : 0;
    const over = s > b;
    const col = over ? '#b3261e' : (pc >= 80 ? '#b8862b' : '#2f7d52');
    h += '<div class="catRow"><span class="ic" style="background:'+c.color+'1f;color:'+c.color+'">'+iconSVG(c.icon,18)+'</span>'
      + '<span class="mid"><span class="l1"><b>'+esc(c.name)+'</b><span class="spacer"></span>'
      + '<span class="amt num" style="color:'+col+'">'+fmt(s)+' من '+fmt(b)+'</span></span>'
      + '<span class="bar"><i style="width:'+Math.min(100,pc)+'%;background:'+col+'"></i></span>'
      + '<span class="pc">'+(over ? 'زيادة '+fmt(s-b)+' ج.م عن الميزانية' : 'فاضل '+fmt(b-s)+' ج.م · '+pc+'%')+'</span></span></div>';
  });
  const over = totalS > totalB;
  h += '<div class="kv" style="margin-top:8px"><span class="muted">إجمالي الميزانيات</span>'
    + '<b class="num" style="color:'+(over?'#b3261e':'#2f7d52')+'">'+fmt(totalS)+' من '+fmt(totalB)+'</b></div>';
  h += '</div>';
  return h;
}
function weekCard(){
  const w = weekRange();
  const list = S.tx.filter(t=>inRange(t, w[0], w[1]));
  const spent = outOf(list), budget = num(S.budgetWeek);
  let h = '<div class="card"><h2>ميزانية الأسبوع <span class="muted">'+w[0].slice(5).replace('-','/')+' — '+w[1].slice(5).replace('-','/')+'</span></h2>';
  if(budget>0){
    const pc = Math.round(spent/budget*100);
    const over = spent>budget;
    const col = over ? '#b3261e' : (pc>=80 ? '#b8862b' : '#2f7d52');
    h += '<div class="catRow" style="margin-bottom:6px"><span class="mid">'
      + '<span class="l1"><b>صرفت الأسبوع</b><span class="spacer"></span><span class="amt num" style="color:'+col+'">'+fmt(spent)+' من '+fmt(budget)+'</span></span>'
      + '<span class="bar"><i style="width:'+Math.min(100,pc)+'%;background:'+col+'"></i></span>'
      + '<span class="pc">'+(over?'زيادة '+fmt(spent-budget)+' ج.م':'فاضل '+fmt(budget-spent)+' ج.م · '+pc+'%')+'</span></span></div>';
  }else{
    h += '<div class="kv"><span class="muted">صرفت الأسبوع</span><b class="num">'+fmt(spent)+'</b></div>'
      + '<div class="hint" style="margin-top:6px">حدّد ميزانية الأسبوع من الإعدادات عشان تشوف الفاضل كل أسبوع.</div>';
  }
  h += '</div>';
  return h;
}

/* ============ التقارير ============ */
function reportData(){
  const r = S.rep || {};
  const mk = curMonth();
  if(r.mode === 'year'){
    const y = r.year || parseYmd(today()).getFullYear();
    const from = y+'-01-01', to = y+'-12-31';
    return {mode:'year', y:y, from:from, to:to, title:'تقرير سنة '+y,
      sub:'من 1 يناير إلى 31 ديسمبر '+y, list:S.tx.filter(t=>t.date>=from && t.date<=to)};
  }
  if(r.mode === 'cycle' && S.salaryDay>1){
    const rg = cycleRange(mk, S.salaryDay);
    return {mode:'cycle', from:rg[0], to:rg[1], title:'دورة الراتب',
      sub:'من '+arDay(rg[0])+' إلى '+arDay(rg[1]),
      list:S.tx.filter(t=>inRange(t, rg[0], rg[1]))};
  }
  if(r.mode === 'custom'){
    const from = r.from || (mk+'-01');
    const to = r.to || today();
    const list = S.tx.filter(t=>inRange(t, from, to) && (r.cat==='all' || !r.cat || t.cat===r.cat)
      && (!r.method || r.method==='all' || (t.method||'cash')===r.method));
    return {mode:'custom', from:from, to:to, title:'تقرير مخصص',
      sub:'من '+arDay(from)+' إلى '+arDay(to)+(r.cat && r.cat!=='all' ? ' · '+catOf(r.cat).name : '')
        + (r.method && r.method!=='all' ? ' · '+methodOf(r.method).name : ''), list:list};
  }
  const p = parseYmd(mk+'-01');
  const lastDay = new Date(p.getFullYear(), p.getMonth()+1, 0).getDate();
  const isThis = mk === today().slice(0,7);
  return {mode:'month', from:mk+'-01', to:mk+'-'+pad(isThis?parseYmd(today()).getDate():lastDay),
    title:'تقرير شهر '+monthLabel(mk), sub:'من 1 '+MONTHS[p.getMonth()]+' إلى '+lastDay+' '+MONTHS[p.getMonth()]+' '+p.getFullYear(),
    list:txOfMonth(mk)};
}

function barsHTML(points, todayKey){
  let max = 0;
  points.forEach(p=>{ max = Math.max(max, p.value); });
  let h = '<div class="bars">';
  points.forEach(p=>{
    const hgt = max>0 ? Math.max(p.value>0?5:0, Math.round(p.value/max*100)) : 0;
    h += '<div class="b '+(p.value>0?'has ':'')+(p.key===todayKey?'today ':'')+(p.value===max&&max>0?'max':'')+'">'
      + (p.value===max&&max>0 ? '<span class="tip num">'+fmt(p.value)+'</span>' : '')
      + '<div class="col" style="height:'+hgt+'%"></div>'
      + '<div class="cap">'+(p.label||'')+'</div></div>';
  });
  return h + '</div>';
}

function viewReports(){
  const r = S.rep || {};
  const mode = r.mode || 'month';
  const d = reportData();
  const out = outOf(d.list), inc = inOf(d.list);
  const days = Math.max(1, daysBetween(d.from, d.to)+1);
  const avg = out/days;
  const cats = catTotals(d.list);

  let h = '<div class="seg repSeg">'
    + '<button data-repmode="month" class="'+(mode==='month'?'on':'')+'">الشهر</button>'
    + (S.salaryDay>1 ? '<button data-repmode="cycle" class="'+(mode==='cycle'?'on':'')+'">الدورة</button>' : '')
    + '<button data-repmode="year" class="'+(mode==='year'?'on':'')+'">السنة</button>'
    + '<button data-repmode="custom" class="'+(mode==='custom'?'on':'')+'">مخصص</button>'
    + '</div>';

  if(mode==='month'){
    h += '<div class="monthNav"><button data-act="prevMonth"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>'
      + '<div class="lbl">'+monthLabel(curMonth())+'</div>'
      + '<button data-act="nextMonth"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button></div>';
  }else if(mode==='year'){
    const y = r.year || parseYmd(today()).getFullYear();
    h += '<div class="monthNav"><button data-repyear="-1"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>'
      + '<div class="lbl">'+y+'</div>'
      + '<button data-repyear="1"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button></div>';
  }else if(mode==='custom'){
    h += '<div class="card"><h2>المدى</h2>'
      + '<div class="noteRow"><span class="opt" style="flex:0 0 auto">من<input type="date" id="repFrom" value="'+(r.from||d.from)+'"></span>'
      + '<span class="opt" style="flex:0 0 auto">إلى<input type="date" id="repTo" value="'+(r.to||d.to)+'"></span></div>'
      + '<div class="opts" style="margin-top:10px"><button class="opt '+((!r.cat||r.cat==='all')?'on':'')+'" data-repcat="all">كل البنود</button>';
    S.cats.filter(c=>c.type==='out').forEach(c=>{
      h += '<button class="opt '+(r.cat===c.id?'on':'')+'" data-repcat="'+c.id+'">'+c.name+'</button>';
    });
    h += '</div>'
      + '<div class="opts" style="margin-top:8px"><button class="opt '+((!r.method||r.method==='all')?'on':'')+'" data-repmethod="all">كل الطرق</button>';
    METHODS.forEach(m=>{
      h += '<button class="opt '+(r.method===m.id?'on':'')+'" data-repmethod="'+m.id+'">'+iconSVG(m.icon,14)+' '+m.name+'</button>';
    });
    h += '</div><button class="btn block" style="margin-top:10px" data-act="repApply">اعرض التقرير</button></div>';
  }

  h += '<div class="hero"><div class="k">'+esc(d.title)+'</div>'
    + '<div class="v num">'+fmt(out)+' <small>ج.م</small></div>'
    + '<div class="row2"><span>'+esc(d.sub)+'</span></div></div>';

  h += '<div class="stats">'
    + '<div class="stat"><div class="n num">'+fmt(avg)+'</div><div class="k">متوسط اليوم</div></div>'
    + '<div class="stat"><div class="n num">'+fmt(inc)+'</div><div class="k">الدخل</div></div>'
    + '<div class="stat"><div class="n num" style="color:'+(inc-out>=0?'#2f7d52':'#b3261e')+'">'+fmt(inc-out)+'</div><div class="k">الصافي</div></div>'
    + '</div>';

  /* chart */
  let points = [];
  if(d.mode==='year'){
    for(let m=1;m<=12;m++){
      const key = d.y+'-'+pad(m);
      const v = outOf(S.tx.filter(t=>monthKeyOf(t.date)===key));
      points.push({key:key, label:(m%2?MONTHS[m-1].slice(0,3):''), value:v});
    }
  }else{
    const span = daysBetween(d.from, d.to);
    if(span <= 70){
      for(let i=0;i<=span;i++){
        const day = addDays(d.from, i);
        const v = outOf(d.list.filter(t=>t.date===day));
        points.push({key:day, label:((i+1)%5===0?parseYmd(day).getDate():''), value:v});
      }
    }else{
      let cur = d.from.slice(0,7), endMk = d.to.slice(0,7);
      while(cur <= endMk){
        points.push({key:cur, label:MONTHS[parseYmd(cur+'-01').getMonth()].slice(0,3),
          value:outOf(d.list.filter(t=>monthKeyOf(t.date)===cur))});
        cur = shiftMonth(cur,1);
      }
    }
  }
  h += '<div class="card"><h2>'+(d.mode==='year'?'الشهور':'اليوم بيوم')+'</h2><div class="chart">'
    + barsHTML(points, today()) + '</div></div>';

  /* categories */
  if(cats.length){
    h += '<div class="card"><h2>البنود <span class="muted">'+cats.length+' بند</span></h2>';
    cats.slice(0,8).forEach(c=>{
      const pc = Math.round(c.amt/Math.max(1,out)*100);
      h += '<div class="catRow"><span class="ic" style="background:'+c.c.color+'1f;color:'+c.c.color+'">'+iconSVG(c.c.icon,18)+'</span>'
        + '<span class="mid"><span class="l1"><b>'+esc(c.c.name)+'</b><span class="spacer"></span>'
        + '<span class="amt num">'+fmt(c.amt)+'</span></span>'
        + '<span class="bar"><i style="width:'+pc+'%;background:'+c.c.color+'"></i></span>'
        + '<span class="pc">'+pc+'%</span></span></div>';
    });
    h += '</div>';
    h += monthDonut(cats, out);
  }else{
    h += '<div class="empty">مفيش حركات في الفترة دي.</div>';
  }

  h += '<div class="card"><h2>طباعة</h2>'
    + '<div class="hint" style="margin-bottom:12px">تقرير نضيف جاهز للطباعة أو للحفظ PDF — فيه الإجماليات والبنود وآخر الحركات.</div>'
    + '<button class="btn block" data-act="print">طباعة / حفظ PDF</button></div>';
  return h;
}

function printReport(){
  const d = reportData();
  const out = outOf(d.list), inc = inOf(d.list);
  const days = Math.max(1, daysBetween(d.from, d.to)+1);
  const cats = catTotals(d.list);
  const rows = d.list.slice().sort((a,b)=>a.date.localeCompare(b.date)||a.ts-b.ts);
  let h = '<div class="phead"><div class="pbrand">مصاريفي</div>'
    + '<h1>'+esc(d.title)+'</h1><div class="psub">'+esc(d.sub)+'</div>'
    + '<div class="psub">طُبع في '+longDate(today())+'</div></div>';
  h += '<table class="ptable"><tr><th>إجمالي المصاريف</th><th>الدخل</th><th>الصافي</th><th>متوسط اليوم</th><th>عدد الحركات</th></tr>'
    + '<tr><td>'+fmt(out)+'</td><td>'+fmt(inc)+'</td><td>'+fmt(inc-out)+'</td><td>'+fmt(out/days)+'</td><td>'+d.list.length+'</td></tr></table>';
  if(cats.length){
    h += '<h2>المصاريف حسب البند</h2><table class="ptable"><tr><th>البند</th><th>المبلغ</th><th>النسبة</th><th>عدد الحركات</th></tr>';
    cats.forEach(c=>{
      const n = d.list.filter(t=>t.type==='out' && t.cat===c.cat).length;
      h += '<tr><td>'+esc(c.c.name)+'</td><td>'+fmt(c.amt)+'</td><td>'+Math.round(c.amt/Math.max(1,out)*100)+'%</td><td>'+n+'</td></tr>';
    });
    h += '</table>';
  }
  h += '<h2>الحركات ('+rows.length+')</h2><table class="ptable"><tr><th>التاريخ</th><th>النوع</th><th>البند</th><th>المبلغ</th><th>الطريقة</th><th>ملاحظة</th></tr>';
  rows.slice(-200).forEach(t=>{
    h += '<tr><td>'+t.date+'</td><td>'+(t.type==='in'?'دخل':'مصروف')+'</td><td>'+esc(catOf(t.cat).name)+'</td>'
      + '<td>'+fmt(t.amt)+'</td><td>'+methodOf(t.method).name+'</td><td>'+esc(t.note||'')+'</td></tr>';
  });
  h += '</table><div class="pfoot">مصاريفي — البيانات على جهازك · '+d.list.length+' حركة</div>';
  el('printArea').innerHTML = h;
  document.body.classList.add('printing');
  setTimeout(()=>{ try{ window.print(); }catch(e){} }, 60);
  setTimeout(()=>document.body.classList.remove('printing'), 1500);
}

/* ============ شيتات جديدة ============ */
function drawSalary(){
  const s = SH;
  let h = '<div class="grip"></div><h3>يوم الراتب<span class="spacer"></span><button class="x" data-close="1">✕</button></h3>'
    + '<div class="hint" style="margin-bottom:10px">لو راتبك بينزل يوم معين في الشهر، حدده عشان «دورة الراتب» تحسب من يوم القبض ليوم القبض اللي بعده.</div>'
    + '<div class="noteRow"><input id="salaryInp" type="number" inputmode="numeric" min="1" max="31" value="'+(s.day||1)+'" placeholder="1 - 31"></div>'
    + '<div class="acts"><button class="btn ghost" data-clearsalary="1">الشهر يبدأ من ١</button><button class="btn" data-savesalary="1">حفظ</button></div>';
  el('sheet').innerHTML = h;
}
function drawWeek(){
  const s = SH;
  let h = '<div class="grip"></div><h3>ميزانية الأسبوع<span class="spacer"></span><button class="x" data-close="1">✕</button></h3>'
    + '<div class="hint" style="margin-bottom:10px">اكتب المبلغ اللي عايز تصرفه في الأسبوع (الأسبوع من السبت للجمعة). سيبها صفر لو مش عايز ميزانية.</div>'
    + '<div class="noteRow"><input id="weekInp" type="number" inputmode="numeric" value="'+(num(s.amt)||0)+'" placeholder="0"></div>'
    + '<div class="acts"><button class="btn" data-saveweek="1">حفظ</button></div>';
  el('sheet').innerHTML = h;
}
function drawRecur(){
  const s = SH;
  const cats = S.cats.filter(c=>c.type===s.type);
  let h = '<div class="grip"></div><h3>'+(s.mode==='add'?'مصروف دوري':'تعديل الدوري')
    + '<span class="spacer"></span><button class="x" data-close="1">✕</button></h3>';
  h += '<div class="seg"><button data-rmode="out" class="'+(!s.isIn?'on':'')+'">مصروف</button>'
    + '<button data-rmode="in" class="'+(s.isIn?'on':'')+'">دخل</button></div>';
  h += '<div class="noteRow" style="margin-top:10px"><input id="recName" type="text" placeholder="الاسم (قرض، اشتراك، إيجار…)" value="'+esc(s.name||'')+'" maxlength="30"></div>';
  h += '<div class="noteRow" style="margin-top:8px"><input id="recAmt" type="number" inputmode="numeric" placeholder="المبلغ" value="'+(num(s.amt)||'')+'"></div>';
  h += '<div class="sectionTitle" style="margin-top:10px">البند</div><div class="catGrid">';
  cats.forEach(c=>{
    h += '<button class="catBtn '+(s.cat===c.id?'sel':'')+'" data-rcat="'+c.id+'">'
      + '<span class="e" style="color:'+c.color+'">'+iconSVG(c.icon,20)+'</span><span class="n">'+esc(c.name)+'</span></button>';
  });
  h += '</div>';
  h += '<div class="opts" style="margin-top:10px">';
  METHODS.forEach(m=>{ h += '<button class="opt '+(s.method===m.id?'on':'')+'" data-rmethod="'+m.id+'">'+iconSVG(m.icon,15)+' '+m.name+'</button>'; });
  h += '</div>';
  h += '<div class="opts" style="margin-top:8px">'
    + '<button class="opt '+(s.freq!=='weekly'?'on':'')+'" data-rfreq="monthly">كل شهر</button>'
    + '<button class="opt '+(s.freq==='weekly'?'on':'')+'" data-rfreq="weekly">كل أسبوع</button></div>';
  if(s.freq==='weekly'){
    h += '<div class="opts" style="margin-top:8px">';
    DAYS.forEach((d,i)=>{ h += '<button class="opt '+((s.day|0)===i?'on':'')+'" data-rday="'+i+'">'+d+'</button>'; });
    h += '</div>';
  }else{
    h += '<div class="noteRow" style="margin-top:8px"><span class="opt" style="flex:0 0 auto">يوم</span>'
      + '<input id="recDay" type="number" inputmode="numeric" min="1" max="31" value="'+(s.day||1)+'" placeholder="1 - 31"></div>';
  }
  h += '<div class="sectionTitle" style="margin-top:10px">بيبدأ من</div>'
    + '<div class="noteRow"><input id="recStart" type="date" value="'+esc(s.start||today())+'" max="'+addDays(today(),730)+'"></div>'
    + '<div class="hint" style="margin-top:6px">مفيش أي حركة بتتسجل قبل اليوم ده.</div>';
  h += '<div class="sectionTitle" style="margin-top:10px">التسجيل</div>'
    + '<div class="opts">'
    + '<button class="opt '+((s.rmode||'manual')!=='auto'?'on':'')+'" data-rmode2="manual">تفضل مستحقة لحد ما أأكد</button>'
    + '<button class="opt '+(s.rmode==='auto'?'on':'')+'" data-rmode2="auto">تتسجل لوحدها</button></div>'
    + '<div class="hint" style="margin-top:6px">'
    + ((s.rmode==='auto') ? 'هتتسجل لوحدها في يومها من تاريخ البداية، وتقدر تشيلها بعدين.' : 'مش هتتسجل لوحدها — هتظهرلك «مستحقة» وتدوس «دفعتها» عشان تتحسب في يومها.')
    + '</div>';
  h += '<div class="acts">'
    + (s.mode==='edit' ? '<button class="btn danger" data-delrecur="1">حذف</button>' : '')
    + '<button class="btn" data-saverecur="1">حفظ</button></div>';
  el('sheet').innerHTML = h;
}
function drawPin(){
  const s = SH;
  let h = '<div class="grip"></div><h3>قفل التطبيق<span class="spacer"></span><button class="x" data-close="1">✕</button></h3>';
  if(S.pin){
    h += '<div class="hint" style="margin-bottom:10px">القفل مفعّل. اكتب رقم جديد لتغييره، أو الغِ القفل.</div>';
  }else{
    h += '<div class="hint" style="margin-bottom:10px">اكتب ٤ أرقام، وهتسألك عليهم كل ما تفتح التطبيق. الرقم نفسه مش بيتحفظ زي ما هو (بيتحفظ كبصمة مش قابلة للقراءة). خد بالك: ده قفل شاشة للتطبيق بس — مش بيشفّر البيانات ولا ملف النسخة الاحتياطية، فالملف اللي تنزّله بيتقرأ عادي.</div>';
  }
  h += '<div class="noteRow"><input id="pinInp" type="password" inputmode="numeric" maxlength="4" placeholder="••••" style="text-align:center;letter-spacing:8px;font-size:20px"></div>'
    + '<div class="acts">'
    + (S.pin ? '<button class="btn danger" data-clearpin="1">إلغاء القفل</button>' : '')
    + '<button class="btn" data-savepin="1">حفظ</button></div>';
  el('sheet').innerHTML = h;
}

/* ============ قفل الشاشة ============ */
let lockBuf = '';
function showLock(){
  if(document.getElementById('lockScreen')) return;
  const d = document.createElement('div');
  d.id = 'lockScreen';
  d.className = 'lockWrap';
  d.innerHTML = '<div class="lockBox">'
    + '<div class="lockLogo">'+iconSVG('lock',26)+'</div>'
    + '<div class="lockTitle">مصاريفي</div>'
    + '<div class="lockSub">اكتب الرقم السري</div>'
    + '<div class="lockDots" id="lockDots"><i></i><i></i><i></i><i></i></div>'
    + '<div class="lockErr" id="lockErr"></div>'
    + '<div class="pad" id="lockPad">'
    + ['1','2','3','4','5','6','7','8','9','00','0','⌫'].map(k=>'<button data-lk="'+k+'">'+k+'</button>').join('')
    + '</div></div>';
  document.body.appendChild(d);
  d.addEventListener('click', async ev=>{
    const b = ev.target.closest('[data-lk]');
    if(!b) return;
    const k = b.dataset.lk;
    if(k==='⌫'){ lockBuf = lockBuf.slice(0,-1); }
    else if(k==='00'){ lockBuf = (lockBuf+'00').slice(0,4); }
    else if(lockBuf.length<4){ lockBuf += k; }
    paintLock();
    if(lockBuf.length===4){
      const h = await hashPin(lockBuf);
      if(h===S.pin){ d.remove(); lockBuf=''; }
      else{
        lockBuf=''; paintLock();
        const er = document.getElementById('lockErr');
        if(er) er.textContent = 'الرقم غلط، جرّب تاني';
        d.classList.add('shake');
        setTimeout(()=>d.classList.remove('shake'), 400);
      }
    }
  });
}
function paintLock(){
  const dots = document.querySelectorAll('#lockDots i');
  dots.forEach((el2,i)=>el2.classList.toggle('on', i < lockBuf.length));
      }
