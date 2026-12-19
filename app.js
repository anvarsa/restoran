'use strict';
const SVG={
 chef:'<path d="M7 14a4 4 0 0 1 0-8 5 5 0 0 1 10 0 4 4 0 0 1 0 8v5H7zm0 2h10m-7-4v3m4-3v3"/>',
 building:'<path d="M4 21V6l8-3v18m0-13 8 2v11M2 21h20M7 9h2m-2 4h2m-2 4h2m6-3h2m-2 3h2"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 order:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zm3 5h6m-6 4h6m-6 4h3"/>',
 cash:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h1m10 0h1"/>',
 box:'<path d="m3 7 9-4 9 4v10l-9 4-9-4zm0 0 9 4 9-4m-9 4v10m-4-16 9 4"/>',
 chart:'<path d="M4 5v15h16M8 15v-3m5 3V8m5 7V5"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 print:'<path d="M7 8V3h10v5M7 17H4V8h16v9h-3m-10-4h10v8H7z"/>',
 trend:'<path d="m3 17 6-6 4 4 7-9m-5 0h5v5"/>'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(SVG[k]||'')+'</svg>';
const $=(s,n=document)=>n.querySelector(s);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const integer=new Intl.NumberFormat('fr-FR',{maximumFractionDigits:0});
const decimal=new Intl.NumberFormat('fr-FR',{maximumFractionDigits:3});
const sum=x=>x.reduce((a,b)=>a+b,0);
const round=x=>Math.round(x*1000)/1000;
const amount=x=>integer.format(x)+' so‘m';
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const today=()=>iso(new Date());
const shift=n=>{const d=new Date(); d.setDate(d.getDate()+n);return iso(d)};
const MONTHS=['yan','fev','mar','apr','may','iyun','iyul','avg','sen','okt','noy','dek'];
const dateLabel=d=>{const [,m,dd]=d.split('-').map(Number);return dd+' '+MONTHS[m-1]};
const status={new:'Yangi',cooking:'Tayyorlanmoqda',ready:'Tayyor',paid:'To‘langan',cancelled:'Bekor qilingan'};
const method={cash:'Naqd',card:'Karta',transfer:'O‘tkazma'};
const kind={expense:'Operatsion xarajat',deposit:'Kassaga mablag‘ qo‘shish',withdrawal:'Kassadan mablag‘ olish',purchase:'Ombor xaridi'};
const cats=['Asosiy taom','Ichimlik','Salat','Non'];
const tableNames=Array.from({length:8},(_,i)=>(i+1)+'-Stol').concat('Olib ketish');
const STOCK=[
 {id:'rice',name:'Guruch',unit:'kg',qty:24,min:5,cost:19000},
 {id:'beef',name:'Go‘sht',unit:'kg',qty:13,min:3,cost:95000},
 {id:'carrot',name:'Sabzi',unit:'kg',qty:18,min:4,cost:7000},
 {id:'oil',name:'Yog‘',unit:'l',qty:7,min:2,cost:18000},
 {id:'dough',name:'Xamir',unit:'kg',qty:8,min:2,cost:12000},
 {id:'veg',name:'Sabzavot aralashmasi',unit:'kg',qty:3.2,min:4,cost:20000},
 {id:'drink',name:'O‘rik kompoti',unit:'l',qty:9,min:2,cost:12000},
 {id:'tea',name:'Choy',unit:'kg',qty:.8,min:.15,cost:90000},
 {id:'bread',name:'Non',unit:'dona',qty:21,min:5,cost:3000},
 {id:'cola',name:'Coca-Cola · 330 ml',unit:'dona',qty:24,min:5,cost:6500}
];
const MENU=[
 {id:'palov',name:'Osh',category:cats[0],price:35000,recipe:{rice:.16,beef:.13,carrot:.12,oil:.04}},
 {id:'shashlik',name:'Shashlik',category:cats[0],price:23000,recipe:{beef:.13}},
 {id:'manti',name:'Manti · 4 dona',category:cats[0],price:32000,recipe:{dough:.14,beef:.12,oil:.02}},
 {id:'sho',name:'Sho‘rva',category:cats[0],price:28000,recipe:{veg:.18,beef:.1,oil:.01}},
 {id:'salat',name:'Achchiq-chuchuk',category:cats[2],price:15000,recipe:{veg:.24,oil:.01}},
 {id:'tea',name:'Ko‘k choy · choynak',category:cats[1],price:7000,recipe:{tea:.012}},
 {id:'sharbat',name:'O‘rik kompoti · 250 ml',category:cats[1],price:12000,recipe:{drink:.25}},
 {id:'bread',name:'Tandir non',category:cats[3],price:6000,recipe:{bread:1}},
 {id:'cola',name:'Coca-Cola · 330 ml',category:cats[1],price:11000,recipe:{cola:1}}
];
const meta={
 panel:['Boshqaruv','grid'],waiter:['Ofitsant · Buyurtma','order'],kitchen:['Oshxona','chef'],cash:['Kassa va cheklar','cash'],
 stock:['Ombor','box'],report:['Hisob-kitob','chart'],customer:['Mijoz menyusi','user']
};
const mMap=Object.fromEntries(MENU.map(m=>[m.id,m]));
const active=o=>['new','cooking','ready'].includes(o.status);
const SERVICE_PCT=12;
const rateFor=t=>t==='Olib ketish'?0:SERVICE_PCT;
const foodTotal=o=>sum(o.items.map(i=>i.qty*i.price));
const feeFor=(subtotal,rate)=>Math.round(subtotal*rate/100);
const serviceFee=o=>feeFor(foodTotal(o),o.rate??0);
const total=o=>foodTotal(o)+serviceFee(o);
const openFor=t=>t==='Olib ketish'?null:state.orders.findLast(o=>active(o)&&o.table===t)||null;
const orderBatches=o=>o.batches;
const batchItems=(o,b)=>o.items.filter(i=>i.batch===b.id);
const kitchenWork=()=>state.orders.filter(active).flatMap(o=>orderBatches(o).map(b=>({o,b})));
const allNew=o=>active(o)&&orderBatches(o).every(b=>b.status==='new');
function syncOrder(o){
 const batches=orderBatches(o);
 o.status=batches.some(b=>b.status==='new')?'new':batches.some(b=>b.status==='cooking')?'cooking':'ready';
}
function splitFee(label,subtotal,rate,fee=feeFor(subtotal,rate)){
 return '<div class="definition"><span>'+label+'</span><strong>'+amount(subtotal)+'</strong></div><div class="definition"><span>Xizmat haqi ('+rate+'%)</span><strong>'+amount(fee)+'</strong></div>';
}
const orderCost=o=>sum(o.items.map(i=>i.qty*i.cost));
const orderCode=o=>'OS-'+String(o.id).padStart(4,'0');
const orderClock=o=>new Intl.DateTimeFormat('uz-UZ',{hour:'2-digit',minute:'2-digit'}).format(new Date(o.created));
function snapshot(id,qty,inventory){
 const m=mMap[id];
 return {id,name:m.name,price:m.price,qty,recipe:{...m.recipe},cost:Math.round(sum(Object.entries(m.recipe).map(([k,q])=>q*inventory.find(x=>x.id===k).cost)))};
}
function defaults(){
 const inventory=STOCK.map(x=>({...x}));
 const orders=[];
 function add(d,items,pay,st='paid',table=tableNames[orders.length%8]){
  const date=shift(d), id=101+orders.length;
  const created=new Date(date+'T12:15:00').toISOString();
  orders.push({id,table,rate:rateFor(table),items:items.map(([k,q])=>({...snapshot(k,q,inventory),batch:1})),batches:[{id:1,status:st==='paid'?'ready':st,created,source:'Ofitsant',waiter:'Aziza',note:''}],status:st,created,day:date,paidOn:pay?date:null,payment:pay||null,tender:null,source:'Ofitsant',waiter:'Aziza',note:''});
 }
 for(const [d,q,p] of [[-6,4,'cash'],[-5,6,'card'],[-4,3,'card'],[-3,5,'cash'],[-2,8,'card'],[-1,6,'transfer']])add(d,[['palov',q],['salat',q],['tea',2]],p);
 add(0,[['palov',4],['salat',2],['tea',2]],'cash');
 add(0,[['manti',3],['sharbat',3],['bread',2]],'card');
 add(0,[['palov',2],['salat',1]],null,'new','2-Stol');
 add(0,[['manti',2],['tea',1]],null,'cooking','4-Stol');
 add(0,[['shashlik',3],['bread',1]],null,'ready','6-Stol');
 for(const o of orders.filter(active))for(const [id,used] of Object.entries(ingredients(o.items))){
  const item=inventory.find(x=>x.id===id);item.qty=round(item.qty-used);
 }
 return {v:2,next:101+orders.length,seq:4,orders,inventory,inventoryLog:[],movement:[
  {id:1,type:'deposit',name:'Kassa boshlang‘ich qoldig‘i',amount:400000,method:'cash',date:shift(-6)},
  {id:2,type:'expense',name:'Tozalash vositalari',amount:26000,method:'cash',date:today()},
  {id:3,type:'expense',name:'Kommunal xarajat',amount:48000,method:'transfer',date:shift(-2)}
 ]};
}
const KEY='oshxona-demo-v1';
function loadState(){
 try{
  const parsed=JSON.parse(localStorage.getItem(KEY));
  if(![1,2].includes(parsed?.v)||!Array.isArray(parsed.orders)||!Array.isArray(parsed.inventory)||!Array.isArray(parsed.movement))return defaults();
  if(parsed.v===1){
   parsed.v=2;
   for(const o of parsed.orders){
    o.rate=active(o)?rateFor(o.table):0; // do not change a closed receipt or cash balance
    o.batches=[{id:1,status:active(o)?o.status:'ready',created:o.created,source:o.source,waiter:o.waiter,note:o.note}];
    for(const i of o.items)i.batch=1;
   }
   for(const item of STOCK)if(!parsed.inventory.some(x=>x.id===item.id))parsed.inventory.push({...item});
   const drink=parsed.inventory.find(x=>x.id==='drink');if(drink)drink.name='O‘rik kompoti';
  }
  return parsed;
 }catch{return defaults()}
}
const requestedTable=new URLSearchParams(location.search).get('stol');
const kioskTable=/^[1-8]$/.test(requestedTable??'')?requestedTable+'-Stol':null;
let state=loadState(), route='panel', cart={}, category='all', selectedTable='1-Stol', customerCategory='all', customerCart={}, customerTable=kioskTable||'1-Stol', tracking='', waiterName='Aziza', orderNote='', customerNote='', reportMode='day', reportDate=today(), paySelected={}, toastTimer, showBasket=false, showTracking=false;
function storeState(){
 try{localStorage.setItem(KEY,JSON.stringify(state));return true}catch{notify('Brauzerda saqlash imkoni yo‘q. O‘zgarish shu oynada qoladi.');return false}
}
function notify(message){$('#notice').textContent=message;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('#notice').textContent=''},3800)}
function notifySaved(message){if(storeState())notify(message)}
function renderOnce(action){action();render()}
function routeGo(view){if(route===view){render();return}location.hash=view}
function readRoute(){const next=location.hash.slice(1);return Object.hasOwn(meta,next)?next:'panel'}
function changePage(focus=true){route=readRoute();toggleNav(false);render();if(focus){$('#content').focus({preventScroll:true});window.scrollTo(0,0)}}
function toggleNav(open){const compact=matchMedia('(max-width: 820px)').matches;$('#rail').classList.toggle('open',compact&&open);$('#shade').hidden=!(compact&&open);$('#rail').inert=compact&&!open;$('#menu-toggle').setAttribute('aria-expanded',String(compact&&open));if(compact&&open)$('#nav a')?.focus()}
function navList(){
 const counts={kitchen:kitchenWork().filter(({b})=>['new','cooking'].includes(b.status)).length,cash:state.orders.filter(o=>o.status==='ready').length};
 const a=k=>'<a href="#'+k+'" '+(route===k?'aria-current="page"':'')+'>'+icon(meta[k][1])+'<span>'+meta[k][0]+'</span>'+(counts[k]?'<b class="badge-count">'+counts[k]+'</b>':'')+'</a>';
 return '<div class="nav-label">Ish jarayoni</div>'+['panel','waiter','kitchen','cash'].map(a).join('')+'<div class="nav-label">Nazorat</div>'+['stock','report','customer'].map(a).join('');
}
const pill=o=>'<span class="pill '+o.status+'">'+status[o.status]+'</span>';
const empty=t=>'<div class="empty">'+esc(t)+'</div>';
const btn=(caption,attrs='',klass='')=>'<button type="button" class="btn '+klass+'" '+attrs+'>'+caption+'</button>';
const title=(eyebrow,t,desc,action='')=>'<div class="page-head"><div><div class="eyebrow">'+eyebrow+'</div><h1>'+t+'</h1><p>'+desc+'</p></div>'+action+'</div>';
const section=(t,desc='',extra='')=>'<div class="card-title"><div><h2>'+t+'</h2>'+(desc?'<p>'+desc+'</p>':'')+'</div>'+extra+'</div>';
function metric(t,v,h,k,color=''){return '<article class="metric"><div class="metric-head"><span>'+t+'</span><span class="metric-icon '+color+'">'+icon(k)+'</span></div><strong>'+v+'</strong><small>'+h+'</small></article>'}
function reportFor(date,mode){
 const accepts=d=>typeof d==='string'&&(mode==='month'?d.slice(0,7)===date.slice(0,7):d===date);
 const sales=state.orders.filter(o=>o.status==='paid'&&accepts(o.paidOn));
 const moves=state.movement.filter(m=>accepts(m.date));
 const rev=sum(sales.map(total)), cost=sum(sales.map(orderCost)), service=sum(sales.map(serviceFee)), food=sum(sales.map(foodTotal));
 const expense=sum(moves.filter(m=>m.type==='expense').map(m=>m.amount));
 return {sales,moves,rev,cost,expense,service,food,net:rev-cost-expense};
}
function ledger(){
 const sales=sum(state.orders.filter(o=>o.status==='paid'&&o.payment==='cash').map(total));
 const incoming=sum(state.movement.filter(m=>m.method==='cash'&&m.type==='deposit').map(m=>m.amount));
 const outgoing=sum(state.movement.filter(m=>m.method==='cash'&&m.type!=='deposit').map(m=>m.amount));
 return {sales,incoming,outgoing,balance:incoming+sales-outgoing};
}
function cashHistory(){return state.orders.filter(o=>o.status==='paid').sort((a,b)=>(b.paidAt||b.created).localeCompare(a.paidAt||a.created)||b.id-a.id)}
function tableHTML(headers,rows,none='Ma’lumot yo‘q.'){return rows.length?'<div class="table-wrap"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':empty(none)}
function dashboard(){
 const current=reportFor(today(),'day'),month=reportFor(today(),'month'),open=state.orders.filter(active),low=state.inventory.filter(i=>i.qty<=i.min);
 const bars=Array.from({length:7},(_,i)=>{const d=shift(i-6);return {d,v:reportFor(d,'day').rev}});
 const max=Math.max(...bars.map(b=>b.v),1);
 return '<section class="hero"><div><div class="eyebrow">◆ Operatsion nazorat</div><h1>Oshxona boshqaruvi</h1><p>Stoldagi birinchi buyurtmadan kun yakunidagi sof natijagacha.</p><a class="btn lime" href="#waiter">'+icon('plus')+' Yangi buyurtma</a></div><div class="hero-side"><div><strong>'+open.length+'</strong><small>Faol buyurtma</small></div><div><strong>'+state.orders.filter(o=>o.status==='ready').length+'</strong><small>Kassaga tayyor</small></div></div></section>'+
 '<div class="metrics">'+metric('Bugungi savdo',amount(current.rev),current.sales.length+' ta to‘langan chek','cash')+metric('Oylik savdo',amount(month.rev),month.sales.length+' ta to‘langan chek','chart','blue')+metric('Bugungi xarajat',amount(current.expense),'Operatsion xarajatlar','order','amber')+metric('Bugungi sof natija','<span class="'+(current.net<0?'negative':'')+'">'+amount(current.net)+'</span>','Savdo − tannarx − xarajat','trend',current.net<0?'red':'')+'</div>'+
 '<div class="split"><div class="stack"><section class="card">'+section('Savdo dinamikasi','So‘nggi 7 kun · faqat to‘langan buyurtmalar','<a class="btn small" href="#report">Hisobot '+icon('arrow')+'</a>')+
 '<div class="chart" role="img" aria-label="'+esc(bars.map(x=>dateLabel(x.d)+': '+amount(x.v)).join('; '))+'">'+bars.map((x,i)=>'<div class="chart-col" title="'+amount(x.v)+'"><div class="bar '+(i===6?'latest':'')+'" style="height:'+Math.max(2,Math.round(x.v/max*105))+'px"></div><span>'+dateLabel(x.d)+'</span></div>').join('')+'</div></section>'+
 '<section class="card">'+section('So‘nggi to‘lovlar','Kassada yopilgan buyurtmalar')+tableHTML(['Chek','Stol','To‘lov','Jami'],cashHistory().slice(0,5).map(o=>[btn(orderCode(o),'data-receipt="'+o.id+'"','small'),esc(o.table),method[o.payment],amount(total(o))]))+'</section></div>'+
 '<div class="stack"><section class="card">'+section('Faol buyurtmalar','Oshxona va kassadagi holat')+'<div class="mini-list">'+(open.length?open.slice(-6).reverse().map(o=>'<div class="mini-row"><div><b>'+orderCode(o)+'</b><small>'+esc(o.table)+' · '+orderClock(o)+'</small></div>'+pill(o)+'</div>').join(''):empty('Faol buyurtma yo‘q.'))+'</div></section>'+
 '<section class="card">'+section('Ombor ogohlantirishi','Minimal miqdorga yetgan mahsulotlar','<a href="#stock" class="btn small">Ombor</a>')+(low.length?low.map(x=>'<div class="mini-row"><div><b>'+x.name+'</b><small>Minimum: '+decimal.format(x.min)+' '+x.unit+'</small></div><span class="pill low">'+decimal.format(x.qty)+' '+x.unit+'</span></div>').join(''):empty('Zaxiralar me’yorda.'))+'</section></div></div>';
}
function cartLines(bag){
 return Object.entries(bag).map(([id,q])=>snapshot(id,q,state.inventory));
}
function canAddItem(m){
 return Object.entries(m.recipe).every(([id,q])=>state.inventory.find(x=>x.id===id).qty>=q);
}
function quantity(i){
 return '<div class="qty"><button type="button" data-sub="'+i.id+'" aria-label="'+esc(i.name)+' sonini kamaytirish">−</button><b>'+i.qty+'</b><button type="button" data-add="'+i.id+'" aria-label="'+esc(i.name)+' sonini oshirish">+</button></div>';
}
function categories(cat){
 return '<div class="pills" role="group" aria-label="Menyu kategoriyasi">'+['all',...cats].map(k=>'<button class="tab" type="button" data-cat="'+esc(k)+'" aria-pressed="'+(cat===k)+'">'+(k==='all'?'Barchasi':esc(k))+'</button>').join('')+'</div>';
}
function chosenLines(lines){
 return lines.length?lines.map(i=>'<div class="mini-row"><div><b>'+esc(i.name)+'</b><small>'+amount(i.price)+' × '+i.qty+'</small></div>'+quantity(i)+'</div>').join(''):empty('Hali taom tanlanmagan.');
}
function balanceView(lines,table,existing=openFor(table)){
 const previous=existing?foodTotal(existing):0, pending=sum(lines.map(i=>i.qty*i.price)),subtotal=previous+pending,rate=existing?.rate??rateFor(table),fee=feeFor(subtotal,rate);
 return {previous,pending,subtotal,rate,fee,total:subtotal+fee};
}
function orderBuilder(){
 const table=selectedTable,lines=cartLines(cart),o=openFor(table),v=balanceView(lines,table,o);
 const picker='<div class="table-grid" role="group" aria-label="Stol tanlash">'+tableNames.map(t=>{const bill=openFor(t);return '<button type="button" class="table-cell '+(bill?'busy':'')+'" data-table="'+esc(t)+'" aria-pressed="'+(t===table)+'">'+esc(t)+'<small>'+(t==='Olib ketish'?'Buyurtma':bill?'Ochiq hisob':'Bo‘sh')+'</small></button>'}).join('')+'</div>';
 return '<div class="split"><section class="card">'+section('Taomlar menyusi','Taom ustiga bosib buyurtmaga qo‘shing')+categories(category)+
 '<div class="menu-grid">'+MENU.filter(m=>category==='all'||m.category===category).map(m=>'<button type="button" class="dish" data-add="'+m.id+'" '+(canAddItem(m)?'':'disabled')+'><span class="mark '+(m.category===cats[1]?'blue':m.category===cats[0]?'amber':'')+'">'+icon(m.category===cats[1]?'order':'chef')+'</span><b>'+esc(m.name)+'</b><small>'+amount(m.price)+(canAddItem(m)?'':' · Yetarli emas')+'</small></button>').join('')+'</div></section>'+
 '<section class="card basket">'+section('Buyurtma savati',o?orderCode(o)+' · ochiq hisobga qo‘shiladi.':'Stol va ofitsantni belgilang.')+picker+
 '<label class="field"><span>Ofitsant</span><select id="waiter-name">'+['Aziza','Javohir','Malika'].map(n=>'<option '+(n===waiterName?'selected':'')+'>'+n+'</option>').join('')+'</select></label><hr class="divider">'+chosenLines(lines)+
 '<label class="field"><span>Izoh (ixtiyoriy)</span><input id="order-note" maxlength="100" placeholder="Masalan: achchiqsiz" value="'+esc(orderNote)+'"></label>'+
 (o?'<div class="definition"><span>Oldingi taomlar</span><strong>'+amount(v.previous)+'</strong></div><div class="definition"><span>Yangi taomlar</span><strong>'+amount(v.pending)+'</strong></div>':'')+
 splitFee('Taomlar jami',v.subtotal,v.rate)+'<div class="mini-row"><b>Stol hisobi</b><strong class="money">'+amount(v.total)+'</strong></div>'+
 btn((o?'Qo‘shimchani yuborish':'Oshxonaga yuborish')+' '+icon('arrow'),'data-send="waiter" '+(lines.length?'':'disabled'),'primary btn-block')+'</section></div>';
}
function waiterView(){
 const recent=state.orders.filter(o=>o.batches.some(b=>b.source==='Ofitsant')).slice(-8).reverse();
 return title('Savdo zali','Ofitsant kabineti','Stolda hisob ochiq bo‘lsa, yangi taomlar o‘sha hisobga qo‘shiladi.')+orderBuilder()+
 '<section class="card" style="margin-top:14px">'+section('So‘nggi ofitsant buyurtmalari','Hisobni barcha qismlar tayyorlash uchun olinmaguncha bekor qilish mumkin.')+
 tableHTML(['Buyurtma','Stol','Ofitsant','Holat','Jami','Amal'],recent.map(o=>[orderCode(o),esc(o.table),esc(o.batches.filter(b=>b.source==='Ofitsant').at(-1)?.waiter||o.waiter),pill(o),amount(total(o)),allNew(o)?btn('Bekor qilish','data-cancel="'+o.id+'"','small danger'):'—']))+'</section>';
}
const PHOTO_ORDER=['palov','bread','cola','shashlik','manti','sho','salat','tea','sharbat'];
function customerView(){
 const lines=cartLines(customerCart),current=openFor(customerTable),v=balanceView(lines,customerTable,current);
 const hit=tracking&&state.orders.find(o=>orderCode(o)===tracking&&(!kioskTable||o.table===kioskTable));
 const contents=PHOTO_ORDER.map(id=>mMap[id]).filter(m=>customerCategory==='all'||m.category===customerCategory);
 const count=sum(lines.map(i=>i.qty)),sent=current?sum(current.items.map(i=>i.qty)):0;
 const basket='<section id="touch-basket" class="kiosk-drawer" '+(showBasket?'':'hidden')+' aria-label="Buyurtma tafsilotlari"><div class="kiosk-drawer-head"><div><h2>Stol hisobi</h2><p>'+esc(customerTable)+(current?' · '+orderCode(current):'')+'</p></div>'+btn('Yopish','data-toggle-basket aria-label="Hisobni yopish"','')+'</div>'+
 (current?'<div class="kiosk-sent"><strong>Oshxonaga yuborilgan · '+sent+' ta</strong>'+current.items.map(i=>'<div class="definition"><span>'+i.qty+' × '+esc(i.name)+'</span><strong>'+amount(i.qty*i.price)+'</strong></div>').join('')+'</div>':'')+
 '<h3>Qo‘shilayotgan taomlar · '+amount(v.pending)+'</h3>'+chosenLines(lines)+
 '<label class="field"><span>Oshpazga izoh (ixtiyoriy)</span><input id="order-note" maxlength="100" placeholder="Masalan: achchiqsiz" value="'+esc(customerNote)+'"></label>'+
 splitFee('Taomlar jami',v.subtotal,v.rate)+'<div class="definition"><b>To‘lov jami</b><strong>'+amount(v.total)+'</strong></div></section>';
 const track='<div class="kiosk-track" '+(showTracking?'':'hidden')+' id="kiosk-track">'+section('Buyurtma holati','Buyurtma raqami bilan tekshiring.')+
 '<form class="toolbox" id="track-form"><label class="sr" for="track-code">Buyurtma raqami</label><input id="track-code" name="code" maxlength="12" placeholder="OS-0112" value="'+esc(tracking)+'" required><button class="btn primary">Qidirish</button></form>'+
 (tracking?hit?'<div class="mini-row"><div><b>'+orderCode(hit)+'</b><small>'+esc(hit.table)+' · '+amount(total(hit))+'</small></div><div class="actions">'+pill(hit)+(hit.status==='paid'?btn('Chek','data-receipt="'+hit.id+'"','small'):'')+'</div></div>':'<p class="fine">Bu raqam bilan buyurtma topilmadi.</p>':'')+'</div>';
 return '<header class="kiosk-header"><a class="kiosk-logo" href="#panel">'+icon('chef')+' <span>OSHXONA<small>Demo menyu</small></span></a><div class="kiosk-setup">'+
 (kioskTable?'<strong class="kiosk-pin">'+esc(kioskTable)+'</strong>':'<label class="kiosk-table"><span>Buyurtma joyi</span><select id="order-table">'+tableNames.map(t=>'<option '+(t===customerTable?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>')+
 btn('Holatni ko‘rish','data-toggle-track aria-controls="kiosk-track" aria-expanded="'+showTracking+'"','kiosk-quiet')+'</div></header>'+track+
 '<section class="kiosk-menu"><div class="kiosk-intro"><div><h1>Nima buyurtma qilamiz?</h1><p>Taomni bosing. Hisob pastda avtomatik yangilanadi.</p></div>'+
 (current?'<div class="kiosk-open"><b>'+orderCode(current)+' · ochiq hisob</b><span>'+pill(current)+' · '+amount(total(current))+'</span></div>':'<div class="kiosk-open"><b>'+esc(customerTable)+'</b><span>'+(v.rate?'Stolda xizmat haqi 12%':'Olib ketishda xizmat haqi yo‘q')+'</span></div>')+'</div>'+
 categories(customerCategory)+'<div class="photo-menu">'+contents.map((m,i)=>'<button class="photo-tile" type="button" data-add="'+m.id+'" '+(canAddItem(m)?'':'disabled')+' aria-label="'+esc(m.name)+', '+amount(m.price)+', savatga qo‘shish"><span class="food-photo" style="--food-pos:'+({cola:'50% 45%',palov:'50% 57%',bread:'50% 58%',sharbat:'50% 45%'}[m.id]||'center')+'"><img src="assets/food/'+m.id+'.webp" alt="" '+(i<3?'':'loading="lazy"')+' decoding="async">'+(customerCart[m.id]?'<span class="photo-count">'+customerCart[m.id]+' ta</span>':'')+'</span><span class="photo-caption"><span><strong>'+esc(m.name)+'</strong><small>'+amount(m.price)+(canAddItem(m)?'':' · Tugagan')+'</small></span><span class="photo-plus" aria-hidden="true">+</span></span></button>').join('')+'</div>'+
 '<p class="kiosk-credits">Suratlar namunaviy. <a href="photo-credits.html" target="_blank" rel="noopener">Foto manbalari</a></p></section>'+basket+
 '<aside class="kiosk-bill" aria-label="Jonli stol hisobi"><div class="kiosk-bill-inner"><div class="bill-totals" aria-live="polite" aria-atomic="true"><div class="bill-line"><span>Taomlar</span><b>'+amount(v.subtotal)+'</b></div><div class="bill-line"><span>Xizmat '+v.rate+'%</span><b>'+amount(v.fee)+'</b></div><div class="bill-line bill-final"><span>To‘lov jami</span><b>'+amount(v.total)+'</b></div></div><div class="bill-actions">'+
 btn('Hisob '+(count?'· '+count+' yangi':''),'data-toggle-basket aria-controls="touch-basket" aria-expanded="'+showBasket+'"','kiosk-quiet')+
 btn(current?'Qo‘shimchani yuborish':'Buyurtma berish','data-send="customer" '+(lines.length?'':'disabled'),'primary')+'</div></div></aside>';
}
function kitchenView(){
 const queue=['new','cooking','ready'],work=kitchenWork();
 return title('Oshpaz ish joyi','Oshxona buyurtmalari','Qo‘shimcha taomlar alohida topshiriqda chiqadi; oldingi taom qayta tayyorlanmaydi.')+
 '<div class="board">'+queue.map(s=>{const entries=work.filter(({b})=>b.status===s);
 return '<section class="lane" data-lane="'+s+'"><h2>'+status[s]+' <span class="pill '+s+'">'+entries.length+'</span></h2>'+
 (entries.length?entries.map(({o,b})=>'<article class="card ticket" data-order="'+o.id+'" data-part="'+b.id+'"><div class="ticket-head"><b>'+orderCode(o)+'</b>'+(b.id>1?'<span class="pill low">Qo‘shimcha '+(b.id-1)+'</span>':'')+pill(b)+'</div><p class="sub">'+esc(o.table)+' · '+orderClock(b)+' · '+esc(b.source)+'</p><ul>'+batchItems(o,b).map(i=>'<li>'+i.qty+' × '+esc(i.name)+'</li>').join('')+'</ul>'+
 (b.note?'<p class="fine"><b>Izoh:</b> '+esc(b.note)+'</p>':'')+
 (s==='new'?btn('Tayyorlashni boshlash','data-next="'+o.id+'" data-batch="'+b.id+'"','primary btn-block'):s==='cooking'?btn('Tayyor','data-next="'+o.id+'" data-batch="'+b.id+'"','primary btn-block'):'<p class="fine">'+(o.status==='ready'?'Hisob kassaga tayyor.':'Qolgan taomlar kutilmoqda.')+'</p>')+'</article>').join(''):empty('Buyurtma yo‘q.'))+'</section>'}).join('')+'</div>';
}
const paymentOpts=(v='cash')=>Object.entries(method).map(([k,label])=>'<option value="'+k+'" '+(v===k?'selected':'')+'>'+label+'</option>').join('');
function cashView(){
 const ready=state.orders.filter(o=>o.status==='ready');
 const l=ledger();
 const history=cashHistory();
 return title('To‘lovlar','Kassa va cheklar','Faqat oshxonadan tayyor bo‘lib kelgan buyurtmani to‘lov bilan yoping.')+
 '<div class="split"><div class="stack"><section class="card">'+section('To‘lovni kutmoqda',ready.length+' ta tayyor buyurtma')+
 (ready.length?'<div class="stack">'+ready.map(o=>'<article class="order-tile"><div class="ticket-head"><b>'+orderCode(o)+' · '+esc(o.table)+'</b><strong>'+amount(total(o))+'</strong></div><p class="fine">'+o.items.map(i=>i.qty+' × '+esc(i.name)).join(', ')+'</p>'+splitFee('Taomlar',foodTotal(o),o.rate)+'<form data-pay="'+o.id+'"><label class="field"><span>To‘lov usuli</span><select name="method">'+paymentOpts(paySelected[o.id])+'</select></label><label class="field cash-tender" '+((paySelected[o.id]||'cash')==='cash'?'':'hidden')+'><span>Berilgan naqd (ixtiyoriy)</span><input name="tender" type="number" min="1" max="999999999" placeholder="'+total(o)+'"></label><button class="btn primary">To‘lov va chek</button></form></article>').join('')+'</div>':empty('Hozir kassaga tayyor buyurtma yo‘q.'))+
 '</section><section class="card">'+section('Cheklar tarixi','Demoda rasmiy fiskal chek chiqarilmaydi.')+tableHTML(['Raqam','Sana','Stol','Usul','Jami','Chek'],history.map(o=>[orderCode(o),o.paidOn,esc(o.table),method[o.payment],amount(total(o)),btn('Ko‘rish','data-receipt="'+o.id+'"','small')]))+'</section></div>'+
 '<div class="stack"><section class="card">'+section('Naqd kassa','Demo boshlangandan beri')+'<div class="cash-balance '+(l.balance<0?'negative':'')+'">'+amount(l.balance)+'</div>'+
 '<div class="definition"><span>Naqd savdo</span><strong>'+amount(l.sales)+'</strong></div><div class="definition"><span>Kirim (savdodan tashqari)</span><strong>'+amount(l.incoming)+'</strong></div><div class="definition"><span>Chiqim</span><strong>'+amount(l.outgoing)+'</strong></div></section>'+
 '<section class="card">'+section('Kirim / chiqim kiritish','Operatsion xarajat sof natijaga ham tushadi.')+
 '<form class="form-grid" id="money-form"><label class="field span-2"><span>Tur</span><select name="kind"><option value="expense">Operatsion xarajat</option><option value="deposit">Kassaga naqd qo‘shish</option><option value="withdrawal">Kassadan naqd olish</option></select></label><label class="field span-2"><span>Izoh</span><input name="label" placeholder="Masalan: tozalash vositasi" required maxlength="75"></label><label class="field"><span>Summa (so‘m)</span><input name="amount" type="number" required min="1" max="999999999"></label><label class="field"><span>To‘lov usuli</span><select name="method">'+paymentOpts()+'</select></label><button class="btn primary span-2">Yozuvni saqlash</button></form></section></div></div>';
}
function stockView(){
 const low=state.inventory.filter(x=>x.qty<=x.min).length;
 return title('Zaxira va xarid','Ombor','Buyurtma oshxonaga yuborilganda retsept bo‘yicha mahsulot zaxiradan olinadi.')+
 '<div class="split"><div class="stack"><section class="card">'+section('Mahsulot qoldiqlari',low+' ta mahsulot minimal zaxiraga yetgan.')+
 tableHTML(['Mahsulot','Qoldiq','Min.','Birlik tannarxi','Holat'],state.inventory.map(x=>[esc(x.name),decimal.format(x.qty)+' '+x.unit,decimal.format(x.min)+' '+x.unit,amount(x.cost),x.qty<=x.min?'<span class="pill low">Kam qoldi</span>':'<span class="pill ok">Me’yorda</span>']))+
 '</section><section class="card">'+section('Ombor harakati','Retsept chiqimi, qaytarilgan miqdor va xaridlar')+
 tableHTML(['Sana','Mahsulot','Miqdor','Izoh'],state.inventoryLog.slice().reverse().slice(0,50).map(x=>[x.date,esc(x.name),(x.qty>0?'+':'')+decimal.format(x.qty)+' '+x.unit,esc(x.note)]),'Yangi buyurtma yoki xarid yozilganda bu yerda chiqadi.')+'</section></div>'+
 '<section class="card">'+section('Mahsulot xaridini yozish','Zaxira, to‘lov va o‘rtacha tannarx yangilanadi.')+
 '<form class="form-grid" id="stock-form"><label class="field span-2"><span>Mahsulot</span><select name="item">'+state.inventory.map(x=>'<option value="'+x.id+'">'+x.name+' ('+x.unit+')</option>').join('')+'</select></label><label class="field"><span>Miqdor</span><input name="qty" type="number" required min=".001" max="9999" step=".001"></label><label class="field"><span>Xaridning jami summasi</span><input name="amount" type="number" required min="1" max="999999999"></label><label class="field span-2"><span>To‘lov usuli</span><select name="method">'+paymentOpts()+'</select></label><button class="btn primary span-2">Omborga kirim qilish</button><p class="fine span-2">Xarid qoldiq va pul harakatida yoziladi. Foydada faqat sotilgan taom tannarxi ayriladi, mahsulot xaridi ikkinchi marta ayrilmaydi.</p></form></section></div>';
}
function reportView(){
 const r=reportFor(reportDate,reportMode);
 const purchase=sum(r.moves.filter(m=>m.type==='purchase').map(m=>m.amount));
 const split=o=>sum(r.sales.filter(s=>s.payment===o).map(total));
 const gross=r.rev-r.cost;
 const byDish={};
 r.sales.forEach(o=>o.items.forEach(x=>{const n=byDish[x.id]||{name:x.name,qty:0,sales:0};n.qty+=x.qty;n.sales+=x.qty*x.price;byDish[x.id]=n}));
 const rows=Object.values(byDish).sort((a,b)=>b.sales-a.sales);
 return title('Buxgalter va rahbar','Hisob-kitob','Davr bo‘yicha savdo, operatsion xarajat va foyda yoki zararni ko‘ring.',btn('CSV yuklash','data-export','small'))+
 '<section class="card" style="margin-bottom:14px"><div class="toolbox"><div class="tabs" aria-label="Hisobot davri"><button type="button" class="tab" data-period="day" aria-pressed="'+(reportMode==='day')+'">Kunlik</button><button type="button" class="tab" data-period="month" aria-pressed="'+(reportMode==='month')+'">Oylik</button></div><label class="field"><span>Davr</span><input id="report-date" type="'+(reportMode==='month'?'month':'date')+'" value="'+(reportMode==='month'?reportDate.slice(0,7):reportDate)+'" required></label></div></section>'+
 '<div class="metrics">'+metric('Savdo',amount(r.rev),r.sales.length+' ta chek','cash')+metric('Sotilgan taom tannarxi',amount(r.cost),'Buyurtmadagi retsept bo‘yicha','box','blue')+metric('Operatsion xarajat',amount(r.expense),'Xarajat sifatida yozilgan','order','amber')+metric('Sof '+(r.net<0?'zarar':'foyda'),'<span class="'+(r.net<0?'negative':'')+'">'+amount(r.net)+'</span>','Savdo − tannarx − xarajat','trend',r.net<0?'red':'')+'</div>'+
 '<div class="split"><div class="stack"><section class="card">'+section('Taomlar bo‘yicha savdo','Tushum bo‘yicha saralangan')+
 tableHTML(['Taom','Soni','Tushum'],rows.map(x=>[esc(x.name),x.qty,amount(x.sales)]))+'</section>'+
 '<section class="card">'+section('Savdodan tashqari pul harakati','Ombor xaridlari ushbu jadvalda alohida yuritiladi.')+
 tableHTML(['Sana','Tur','Izoh','Usul','Summa'],r.moves.slice().reverse().map(m=>[m.date,kind[m.type],esc(m.name),method[m.method],amount(m.amount)]))+'</section></div>'+
 '<div class="stack"><section class="card">'+section('To‘lovlar kesimi')+Object.keys(method).map(k=>'<div class="definition"><span>'+method[k]+'</span><strong>'+amount(split(k))+'</strong></div>').join('')+'</section><section class="card">'+section('Natija izohi')+'<div class="definition"><span>Taom savdosi</span><strong>'+amount(r.food)+'</strong></div><div class="definition"><span>Xizmat haqi (tushumda)</span><strong>'+amount(r.service)+'</strong></div><div class="definition"><span>Yalpi foyda</span><strong>'+amount(gross)+'</strong></div><div class="definition"><span>Zaxira xaridlari</span><strong>'+amount(purchase)+'</strong></div><p class="fine">Soliq, ish haqi va ijara avtomatik hisoblanmaydi. Operatsion xarajat sifatida kiritilsa, sof natijaga tushadi.</p></section></div></div>';
}
const views={panel:dashboard,waiter:waiterView,kitchen:kitchenView,cash:cashView,stock:stockView,report:reportView,customer:customerView};
function render(){
 document.body.classList.toggle('kiosk-mode',route==='customer');
 $('#nav').innerHTML=navList();$('#crumb').textContent=meta[route][0];$('#today').textContent=dateLabel(today());$('#role').value=route;
 $('#content').innerHTML=views[route](); document.title=meta[route][0]+' · OSHXONA';
}
function adjust(id,n){
 const bag=route==='customer'?customerCart:cart;
 if(!Object.hasOwn(mMap,id))return;
 const next=Math.min(99,(bag[id]||0)+n);
 if(next<=0)delete bag[id];else bag[id]=next;
 render();
 if(next>0&&n<0)$('[data-sub="'+id+'"]')?.focus({preventScroll:true});
}
function ingredients(items){
 return items.reduce((a,line)=>{for(const [id,qty] of Object.entries(line.recipe))a[id]=round((a[id]||0)+qty*line.qty);return a},{});
}
function changeInventory(item,qty,note){
 item.qty=round(item.qty+qty);
 state.inventoryLog.push({date:today(),name:item.name,unit:item.unit,qty,note});
}
function submitOrder(customer){
 if(route!==(customer?'customer':'waiter'))return;
 const sourceCart=customer?customerCart:cart;
 const table=customer?customerTable:selectedTable;
 if(!tableNames.includes(table)||!Object.keys(sourceCart).length)return;
 state=loadState();
 const existing=openFor(table), items=Object.entries(sourceCart).map(([id,n])=>snapshot(id,n,state.inventory));
 const required=ingredients(items);
 const lacks=Object.entries(required).filter(([id,q])=>state.inventory.find(x=>x.id===id).qty<q);
 if(lacks.length){notify('Omborda yetarli emas: '+lacks.map(([id])=>state.inventory.find(x=>x.id===id).name).join(', '));render();return}
 const created=new Date().toISOString(),source=customer?'Mijoz':'Ofitsant',waiter=customer?'—':waiterName;
 const o=existing||{id:state.next++,table,rate:rateFor(table),items:[],batches:[],status:'new',created,day:today(),paidOn:null,payment:null,tender:null,source,waiter};
 const batch={id:o.batches.length+1,status:'new',created,source,waiter,note:(customer?customerNote:orderNote).trim()};
 o.batches.push(batch);
 o.items.push(...items.map(i=>({...i,batch:batch.id})));
 syncOrder(o);
 Object.entries(required).forEach(([id,q])=>changeInventory(state.inventory.find(x=>x.id===id),-q,orderCode(o)+' · '+(existing?'qo‘shimcha':'buyurtma')));
 if(!existing)state.orders.push(o);
 if(customer){customerCart={};customerNote='';tracking=orderCode(o);showBasket=false;if(table==='Olib ketish')showTracking=true;}
 else{cart={};orderNote='';}
 notifySaved(orderCode(o)+(existing?' hisobiga qo‘shimcha yuborildi.':' buyurtmasi oshxonaga yuborildi.'));render();
}
function goNext(id,batchId){
 state=loadState();
 const o=state.orders.find(o=>o.id===id), b=o&&orderBatches(o).find(x=>x.id===batchId);
 if(!o||!active(o)||!b||!['new','cooking'].includes(b.status)){render();return}
 b.status=b.status==='new'?'cooking':'ready';
 syncOrder(o);
 notifySaved(o.status==='ready'?orderCode(o)+' kassaga yuborildi.':b.status==='ready'?'Qism tayyor. Qolgan taomlar kutilmoqda.':'Tayyorlash boshlandi.');render();
}
function cancelOrder(id){
 state=loadState();
 const o=state.orders.find(x=>x.id===id);
 if(!o||!allNew(o))return;
 if(!window.confirm(orderCode(o)+' buyurtmasini bekor qilasizmi?'))return;
 o.status='cancelled';
 Object.entries(ingredients(o.items)).forEach(([key,q])=>{
  const x=state.inventory.find(i=>i.id===key);changeInventory(x,q,orderCode(o)+' · bekor qilindi');
 });
 notifySaved('Buyurtma bekor qilindi. Mahsulot omborga qaytarildi.');render();
}
function showReceipt(o){
 if(!o||o.status!=='paid')return;
 const dialog=$('#receipt');
 $('#receipt-body').innerHTML='<article class="receipt-paper"><header><div class="eyebrow" style="justify-content:center">OSHXONA · DEMO</div><h2>To‘lov cheki</h2><p>'+orderCode(o)+' · '+esc(o.table)+'</p><p>'+o.paidOn+'</p></header>'+
 tableHTML(['Taom','Soni','Birligi','Jami'],o.items.map(i=>[esc(i.name),i.qty,amount(i.price),amount(i.qty*i.price)]))+
 splitFee('Taomlar',foodTotal(o),o.rate)+'<div class="definition"><b>Jami</b><strong>'+amount(total(o))+'</strong></div><div class="definition"><span>To‘lov usuli</span><strong>'+method[o.payment]+'</strong></div>'+
 (o.payment==='cash'?'<div class="definition"><span>Berilgan naqd</span><strong>'+amount(o.tender||total(o))+'</strong></div><div class="definition"><span>Qaytim</span><strong>'+amount((o.tender||total(o))-total(o))+'</strong></div>':'')+
 '<p class="fine">Namuna. Fiskal hujjat emas, haqiqiy to‘lov o‘tkazilmagan.</p><div class="actions">'+btn(icon('print')+' Chop etish','data-print','primary')+btn('Yopish','data-close')+'</div></article>';
 if(!dialog.open)dialog.showModal();
}
function payOrder(id,form){
 state=loadState();
 const o=state.orders.find(x=>x.id===id);
 if(!o||o.status!=='ready'){notify('Qo‘shimcha buyurtma yoki holat o‘zgardi.');render();return}
 const d=new FormData(form),m=d.get('method'),t=d.get('tender');
 if(!Object.hasOwn(method,m))return;
 const given=m==='cash'?(t?Number(t):total(o)):null;
 if(m==='cash'&&(!Number.isSafeInteger(given)||given<total(o)||given>999999999)){notify('Berilgan naqd buyurtma summasidan kam bo‘lmasin.');return}
 if(m==='cash'&&given-total(o)>ledger().balance){notify('Kassada qaytim uchun naqd yetarli emas.');return}
 o.status='paid';o.payment=m;o.tender=given;o.paidOn=today();o.paidAt=new Date().toISOString();
 delete paySelected[id];notifySaved('To‘lov demo kassasida saqlandi.');render();showReceipt(o);
}
const validMoney=n=>Number.isSafeInteger(n)&&n>0&&n<=999999999;
function addMoney(form){
 state=loadState();
 const d=new FormData(form),type=d.get('kind'),n=Number(d.get('amount')),name=String(d.get('label')).trim().slice(0,75);
 const m=type==='expense'?d.get('method'):'cash';
 if(!['expense','deposit','withdrawal'].includes(type)||!Object.hasOwn(method,m)||!validMoney(n)||!name){notify('To‘g‘ri summa va izoh kiriting.');return}
 if(m==='cash'&&type!=='deposit'&&n>ledger().balance){notify('Kassada yetarli naqd yo‘q.');return}
 state.movement.push({id:state.seq++,type,method:m,amount:n,name,date:today()});notifySaved('Kirim yoki chiqim saqlandi.');render();
}
function addStock(form){
 state=loadState();
 const d=new FormData(form),x=state.inventory.find(i=>i.id===d.get('item')),q=round(Number(d.get('qty'))),n=Number(d.get('amount')),m=d.get('method');
 if(!x||!validMoney(n)||!Number.isFinite(q)||q<=0||q>9999||!Object.hasOwn(method,m)){notify('Miqdor va xarid summasini tekshiring.');return}
 if(m==='cash'&&n>ledger().balance){notify('Kassada yetarli naqd yo‘q.');return}
 x.cost=Math.round((x.qty*x.cost+n)/(x.qty+q));
 changeInventory(x,q,'Mahsulot xaridi');
 state.movement.push({id:state.seq++,type:'purchase',method:m,amount:n,name:x.name,date:today()});notifySaved('Mahsulot omborga kirim qilindi.');render();
}
function exportReport(){
 const r=reportFor(reportDate,reportMode);
 const protect=c=>{let s=String(c);if(typeof c==='string'&&/^[\s]*[=+@\-]/u.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
 const rows=[['Davr',reportMode==='month'?reportDate.slice(0,7):reportDate],['Ko‘rsatkich','Summa (so‘m)'],['Jami tushum',r.rev],['Taom savdosi',r.food],['Xizmat haqi',r.service],['Tannarx',r.cost],['Operatsion xarajat',r.expense],['Sof natija',r.net],[],['Sana','Tur','Izoh','To‘lov usuli','Summa (so‘m)'],
 ...r.sales.map(o=>[o.paidOn,'Savdo',orderCode(o),method[o.payment],total(o)]),
 ...r.moves.map(m=>[m.date,kind[m.type],m.name,method[m.method],m.amount])];
 const link=document.createElement('a'),url=URL.createObjectURL(new Blob(['\ufeff'+rows.map(row=>row.map(protect).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
 link.href=url;link.download='oshxona-'+reportMode+'-'+reportDate+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),4000);
}
document.querySelectorAll('[data-icon]').forEach(e=>{e.innerHTML=icon(e.dataset.icon)});
window.addEventListener('hashchange',()=>changePage());
window.addEventListener('storage',e=>{if(e.key===KEY){state=loadState();render()}});
matchMedia('(max-width: 820px)').addEventListener('change',()=>toggleNav(false));
$('#menu-toggle').addEventListener('click',()=>toggleNav(!$('#rail').classList.contains('open')));
$('#shade').addEventListener('click',()=>{toggleNav(false);$('#menu-toggle').focus()});
$('#role').addEventListener('change',e=>{if(Object.hasOwn(meta,e.target.value))routeGo(e.target.value)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&route==='customer'&&showBasket){showBasket=false;render();$('.kiosk-bill [data-toggle-basket]')?.focus();}if(e.key==='Escape'&&$('#rail').classList.contains('open')){toggleNav(false);$('#menu-toggle').focus()}});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.add){const photo=b.classList.contains('photo-tile');adjust(d.add,1);if(photo)document.querySelector('.photo-tile[data-add="'+d.add+'"]')?.focus({preventScroll:true});}
 else if(d.sub)adjust(d.sub,-1);
 else if(d.cat){renderOnce(()=>{if(route==='customer')customerCategory=d.cat;else category=d.cat});[...document.querySelectorAll('[data-cat]')].find(t=>t.dataset.cat===d.cat)?.focus({preventScroll:true});}
 else if(d.table)renderOnce(()=>{selectedTable=d.table});
 else if(Object.hasOwn(d,'toggleBasket')){renderOnce(()=>{showBasket=!showBasket});(showBasket?$('#touch-basket button'):$('.kiosk-bill [data-toggle-basket]'))?.focus({preventScroll:true});}
 else if(Object.hasOwn(d,'toggleTrack')){renderOnce(()=>{showTracking=!showTracking});if(showTracking)$('#track-code')?.focus({preventScroll:true});}
 else if(d.send)submitOrder(d.send==='customer');
 else if(d.next)goNext(Number(d.next),Number(d.batch));
 else if(d.cancel)cancelOrder(Number(d.cancel));
 else if(d.receipt)showReceipt(state.orders.find(o=>o.id===Number(d.receipt)));
 else if(Object.hasOwn(d,'close'))$('#receipt').close();
 else if(Object.hasOwn(d,'print')){document.body.classList.add('printing');try{window.print()}finally{document.body.classList.remove('printing')}}
 else if(d.period)renderOnce(()=>{reportMode=d.period});
 else if(Object.hasOwn(d,'export'))exportReport();
});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='order-table'&&!kioskTable)renderOnce(()=>{customerTable=t.value;tracking='';showBasket=false;});
 else if(t.id==='waiter-name')waiterName=t.value;
 else if(t.id==='report-date'&&/^\d{4}-\d{2}(-\d{2})?$/.test(t.value))renderOnce(()=>{reportDate=t.value.length===7?t.value+'-01':t.value});
 else if(t.name==='method'&&t.closest('[data-pay]')){const form=t.closest('[data-pay]');paySelected[form.dataset.pay]=t.value;$('.cash-tender',form).hidden=t.value!=='cash';}
 else if(t.name==='kind'&&t.form?.id==='money-form'){$('[name="method"]',t.form).disabled=t.value!=='expense'}
});
document.addEventListener('input',e=>{if(e.target.id==='order-note'){if(route==='customer')customerNote=e.target.value;else orderNote=e.target.value}});
document.addEventListener('submit',e=>{
 const f=e.target;
 if(f.dataset.pay){e.preventDefault();payOrder(Number(f.dataset.pay),f)}
 else if(f.id==='money-form'){e.preventDefault();addMoney(f)}
 else if(f.id==='stock-form'){e.preventDefault();addStock(f)}
 else if(f.id==='track-form'){e.preventDefault();renderOnce(()=>{tracking=String(new FormData(f).get('code')).trim().toUpperCase()})}
});
changePage(false);
