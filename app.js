'use strict';
/* ============ ثوابت ============ */
const KEY = 'masareefi.v1';
const METHODS = [
  {id:'cash',    name:'كاش',      icon:'wallet'},
  {id:'instapay',name:'إنستاباي', icon:'bolt'},
  {id:'wallet',  name:'محفظة',    icon:'phone'},
  {id:'card',    name:'بطاقة',    icon:'card'}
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
  plus:      ['M12 6.5v11','M6.5 12h11']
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
    opening:{cash:0,instapay:0,wallet:0,card:0},
    openingSet:false,
    cats: DEF_OUT.map((c,i)=>({id:'o'+i,name:c[0],icon:c[1],color:c[2],type:'out'}))
      .concat(DEF_IN.map((c,i)=>({id:'i'+i,name:c[0],icon:c[1],color:c[2],type:'in'}))),
    tx:[],
    lastMethod:'cash',
    view:'today',
    month:null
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
    s.opening = Object.assign({cash:0,instapay:0,wallet:0,card:0}, d.opening||{});
    s.tx = Array.isArray(d.tx)? d.tx : [];
    s.cats = Array.isArray(d.cats) && d.cats.length ? d.cats : b.cats;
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
  el('headTitle').textContent = {today:'النهاردة', month:'الشهر', cash:'الكاش', settings:'إعدادات'}[view] || 'النهاردة';
  el('headSub').textContent = view==='month' ? monthLabel(curMonth()) : longDate(today());
  const c = cashNow();
  el('cashChipVal').textContent = fmt(c);
  el('cashChip').style.color = c < 0 ? '#ffc9c4' : '';
  el('main').innerHTML = view==='month' ? viewMonth() : view==='cash' ? viewCash()
    : view==='settings' ? viewSettings() : viewToday();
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
    + '</div></div>';

  h += '<div class="stats">'
    + '<div class="stat"><div class="n num">'+fmt(avg)+'</div><div class="k">متوسط اليوم الشهر ده</div></div>'
    + '<div class="stat"><div class="n num">'+fmt(cashNow())+'</div><div class="k">الكاش معاك</div></div>'
    + '</div>';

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
  return h + monthChart(mk, list, lastDay) + monthDonut(cats, out);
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

  h += '<div class="sectionTitle">فلوسك فين</div><div class="tiles">';
  METHODS.forEach(m=>{
    const b = balance(m.id);
    h += '<div class="tile"><div class="k">'+iconSVG(m.icon,15)+' '+m.name+'</div>'
      + '<div class="v num'+(b<0?' neg':'')+'">'+fmt(b)+'</div></div>';
  });
  h += '</div>';

  /* يوم بيوم */
  const byDay = {};
  for(const t of S.tx){
    if((t.method||'cash')!=='cash') continue;
    byDay[t.date] = byDay[t.date] || {in:0,out:0};
    if(t.type==='in') byDay[t.date].in += num(t.amt); else byDay[t.date].out += num(t.amt);
  }
  const days = Object.keys(byDay).sort().reverse().slice(0,21);
  h += '<div class="card" style="margin-top:12px"><h2>الكاش يوم بيوم</h2>';
  if(!days.length){
    h += '<div class="hint">لسه مفيش حركات كاش. أي مصروف أو دخل بالكاش هيظهر هنا بالرصيد بعد كل يوم.</div>';
  }else{
    days.forEach(d=>{
      const r = byDay[d];
      const bal = balanceAtDay(d,'cash');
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
    + '<span class="t">الرصيد الافتتاحي</span><span class="s">كاش '+fmt(S.opening.cash||0)+' ج.م — بيتحسب مرة واحدة وبيتعدل وقت ما تحب</span></span>'
    + '<span class="chev">‹</span></div>'
    + '<div class="srow" data-act="methodsInfo"><span class="ic">'+iconSVG('bolt',18)+'</span><span class="mid">'
    + '<span class="t">طرق الدفع</span><span class="s">كاش · إنستاباي · محفظة · بطاقة — كل طريقة ليها رصيدها</span></span>'
    + '<span class="chev">‹</span></div></div>';

  h += '<div class="card"><h2>بنود المصاريف <span class="muted">'+outCats.length+'</span></h2>';
  outCats.forEach(c=>{
    h += '<div class="srow" data-cat="'+c.id+'"><span class="ic" style="background:'+c.color+'1f;color:'+c.color+'">'+iconSVG(c.icon,18)+'</span>'
      + '<span class="mid"><span class="t">'+esc(c.name)+'</span></span><span class="chev">‹</span></div>';
  });
  h += '<button class="btn ghost block" style="margin-top:12px" data-act="addCat" data-type="out">بند جديد للمصاريف ＋</button></div>';

  h += '<div class="card"><h2>بنود الدخل <span class="muted">'+inCats.length+'</span></h2>';
  inCats.forEach(c=>{
    h += '<div class="srow" data-cat="'+c.id+'"><span class="ic" style="background:'+c.color+'1f;color:'+c.color+'">'+iconSVG(c.icon,18)+'</span>'
      + '<span class="mid"><span class="t">'+esc(c.name)+'</span></span><span class="chev">‹</span></div>';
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
function openEdit(id){
  const t = S.tx.find(x=>x.id===id); if(!t) return;
  openSheet({kind:'tx', mode:'edit', id:t.id, type:t.type, amt:String(t.amt), cat:t.cat,
    method:t.method||'cash', date:t.date, note:t.note||''});
}

function drawSheet(){
  const s = SH; if(!s) return;
  if(s.kind==='opening') return drawOpening();
  if(s.kind==='cat') return drawCat();
  if(s.kind==='methods') return drawMethods();

  const cats = S.cats.filter(c=>c.type===s.type);
  const isIn = s.type==='in';
  let h = '<div class="grip"></div>'
    + '<h3>'+(s.mode==='add'?'حركة جديدة':'تعديل حركة')
    + '<span class="spacer"></span><button class="x" data-close="1" aria-label="إغلاق">✕</button></h3>'
    + '<div class="seg"><button data-mode="out" class="'+(!isIn?'on':'')+'">مصروف</button>'
    + '<button data-mode="in" class="'+(isIn?'on':'')+'">دخل</button></div>'
    + '<div class="amtBox '+(isIn?'in':'out')+'" style="margin-top:12px">'
    + '<span class="val num" id="amtVal">'+(s.amt?fmt(s.amt):'0')+'</span><span class="cur">ج.م</span></div>'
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

  h += '<div class="pad">';
  ['1','2','3','4','5','6','7','8','9','00','0','⌫'].forEach(k=>{
    h += '<button class="'+(k==='⌫'?'fn':'')+'" data-k="'+k+'">'+k+'</button>';
  });
  h += '</div>';
  h += '<div class="acts">'
    + (s.mode==='edit' ? '<button class="btn danger" data-del="1">حذف</button>' : '')
    + '<button class="btn" data-save="1">'+(s.mode==='add'?'حفظ':'حفظ التعديل')+'</button></div>';
  el('sheet').innerHTML = h;
}

function keyPress(k){
  if(!SH || (SH.kind!=='tx' && SH.kind!=='opening')) return;
  if(k==='⌫'){ SH.amt = SH.amt.slice(0,-1); }
  else{
    if(SH.amt.replace('.','').length >= 8) return;
    if(SH.amt==='0') SH.amt='';
    SH.amt += k;
  }
  const box = el('amtVal');
  if(box) box.textContent = SH.amt? fmt(SH.amt) : '0';
}

function commitTx(){
  const s = SH; if(!s) return;
  const amt = num(parseFloat(s.amt||'0'));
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
  if(txEl){ openEdit(txEl.dataset.tx); return; }

  /* داخل الشيت */
  const sh = el('sheet');
  if(sh.contains(e.target)){
    if(e.target.closest('[data-close]')){ closeSheet(); return; }
    const k = e.target.closest('[data-k]');
    if(k){ keyPress(k.dataset.k); return; }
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
        S.opening.cash = num(parseFloat(SH.amt||'0')) || 0;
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
      if(SH.mode==='add'){
        S.cats.push({id:uid(), name:nm, icon:SH.icon||'misc', color:SH.color||'#7b6a58', type:SH.type});
      }else{
        const c = S.cats.find(x=>x.id===SH.id);
        if(c){ c.name = nm; c.icon = SH.icon; c.color = SH.color; }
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
    if(e.target.closest('[data-savemethods]')){
      document.querySelectorAll('[data-mopen]').forEach(inp=>{
        S.opening[inp.dataset.mopen] = num(parseFloat(inp.value||'0')) || 0;
      });
      save(); closeSheet(); render(); toast('الأرصدة اتحفظت'); return;
    }
    return;
  }

  if(e.target.closest('#sheetWrap')){ closeSheet(); return; }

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
    return;
  }

  const cat = e.target.closest('[data-cat]');
  if(cat){
    const c = S.cats.find(x=>x.id===cat.dataset.cat);
    if(c) openSheet({kind:'cat', mode:'edit', id:c.id, type:c.type, name:c.name, icon:c.icon, color:c.color});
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
        opening:Object.assign({cash:0,instapay:0,wallet:0,card:0}, d.opening||{}),
        openingSet: !!d.openingSet, lastMethod: d.lastMethod||'cash'});
      save(); render(); toast('رجعت النسخة');
    }catch(err){ toast('الملف مش نسخة صحيحة'); }
  };
  r.readAsText(f);
  ev.target.value = '';
});

/* ============ تشغيل ============ */
render();
if('serviceWorker' in navigator){
  window.addEventListener('load', ()=>{ navigator.serviceWorker.register('sw.js').catch(()=>{}); });
}
