const $=id=>document.getElementById(id),icon=id=>'<svg viewBox="0 0 24 24"><use href="#'+id+'"/></svg>',rp=n=>'Rp'+n.toLocaleString('id-ID')
const cats=['Semua','Streaming','Musik','Desain & Edit','Produktivitas','Promo','Favorit']
const data=[
['Netflix',1,'#090808','<b style="color:#ee0716;font:900 39px Impact,Arial;transform:scaleX(.7)">N</b>','1P1U|1h4 3h7 7h11 1b34 2b66? 3b98?;1P2U|1b19 2b36 3b53;Semi Private|1b37? 2b71 3b108?;Private|1b161','1P1U untuk satu pengguna per profil, 1P2U untuk dua pengguna. Semi Private untuk dua perangkat. Paket Private tanpa layanan kilat.'],
['Spotify',2,'#1ed760','<svg viewBox="0 0 40 40" stroke="black"><path stroke-width="4" d="M5 13Q21 8 35 15"/><path stroke-width="3.4" d="M7 20Q20 16 32 22"/><path stroke-width="3" d="M9 27Q20 24 30 29"/></svg>','Famplan|1b21;Indplan tanpa garansi|1b16;Indplan bergaransi|1b26','Akun dari penjual. Garansi 25 hari untuk Famplan dan Indplan bergaransi. Pesanan tidak bisa dipercepat.'],
['Canva',3,'linear-gradient(135deg,#00dbcb,#078cd9,#9032fb)','<i style="font:italic bold 38px Georgia">C</i>','Education|1h1.5 3h1.8 7h2 1b3 2b4? 3b5? 4b6? 6b7 1t11 1l13','Gunakan akun sendiri. Sertakan email setelah pembayaran. Lifetime Education bergaransi 6 bulan.'],
['ChatGPT Plus',4,'#0fa883','<svg viewBox="0 0 40 40" stroke="white" stroke-width="2.1">'+Array.from({length:6},(_,i)=>'<path transform="rotate('+60*i+' 20 20)" d="M14 23.5V9.7C14 1 27 0 30 9L30 12L20 6.4 14 10"/>').join('')+'</svg>','Sharing 8U|1h6? 3h11 7h16? 1b30 1b28!;Private|1b181','Sharing memakai akun penjual. Private bisa memakai email sendiri. Garansi backfree, disable 2 kali. Sertakan tangkapan layar login dan pemantauan perangkat. Akses Codex dilarang.'],
['CapCut Pro',3,'#f1f0f0','<svg viewBox="0 0 40 40" stroke="black" stroke-width="3.5"><path d="M36 6L5 26V31H35V27L5 10V9H35V14L5 31M35 34L5 15V9"/></svg>','Sharing 2U|7h9 1b16 1b14!;Private|7h15 1b29 1b27!','Akun dari penjual. Garansi backfree saja, tidak mencakup limit. Untuk laptop atau PC disarankan paket Private.'],
['Viu',1,'#ffd21b','<b style="color:#211814">viu</b>','Private Anti Limit|1b3 3b6 6b9 1t11 6b6!','Akun pribadi untuk semua perangkat.'],
['Apple Music',2,'linear-gradient(#ff6279,#ed183b)','<span style="font-size:37px">♫</span>','Family|1b5 2b9','Lewat undangan ke akun sendiri. Maksimal bergabung dengan grup keluarga 2 kali dalam setahun.'],
['Zoom 100P',4,'#3186ff','<svg viewBox="0 0 40 40" fill="white"><rect x="4" y="11" width="21" height="18" rx="4"/><path d="M28 16L36 11V29L28 24Z"/></svg>','Private|7h9 14h13','Akun pribadi dari penjual.'],
['PicsArt',3,'linear-gradient(45deg,#7524ff,#f535c1)','ⓟ','Sharing|1b8;Private|7h9','Garansi penuh. Sharing maksimal 1 perangkat dan Private maksimal 5 perangkat.'],
['iQIYI',1,'#13c65d','<span style="font-size:17px">iQIYI</span>','Sharing Premium|1b7;Private Standard|1b31;Private Premium|1b41','Paket Sharing tidak dapat digunakan di TV.'],
['HBO Max',1,'#372593','<span style="font-size:19px">max</span>','Sharing Standard|7h9 1b16;Private Standard|1b36;Private Ultimate|1b61','Akun penjual. Standard maksimal 2 layar dan Ultimate 4 layar. Paket Sharing untuk 6 pengguna.'],
['Meitu VIP+',3,'#ff4087','ⓜ','Private|7h9 14h16','Akun pribadi dari penjual. Tersedia untuk iOS dan Android.'],
['Vidio Platinum',1,'#ed1641','<i>V</i>','Sharing 2U|1b16;Private|1b28','Khusus ponsel. Akun penjual dengan garansi backfree, tidak mencakup disable.'],
['Alight Motion',3,'#152630','<span style="color:aquamarine;font-size:39px">◎</span>','Private|1b9!',''],
['Prime Video',1,'#118ada','<span style="font-size:16px">prime</span>','Private|1b11!',''],
['LokLok',1,'#2a2937','<span style="color:#ffc734">▶</span>','Sharing Basic|1b44!','']
].map(([name,cat,bg,logo,raw,note],id)=>({name,cat,bg,logo,note,id,p:raw.split(';').flatMap(g=>{let [label,v]=g.split('|');return v.split(' ').map(x=>{let [,n,d,c]=x.match(/(\d+)([hbtl])([\d.]+)/);return {title:label+' · '+(d=='l'?'Lifetime':n+' '+({h:'hari',b:'bulan',t:'tahun'})[d]),price:+c*1000,deal:x.endsWith('!'),ask:x.endsWith('?')}})})}))
function readFavorites(){
 try{
  const stored=JSON.parse(localStorage.getItem('nina-fav'))
  return Array.isArray(stored)?[...new Set(stored.filter(id=>Number.isInteger(id)&&data[id]))]:[]
 }catch{return []}
}
let fav=readFavorites(),cart=[],cat=0
const modal=$('modal'),q=$('q')
function save(){ $('count').textContent=cart.reduce((a,b)=>a+b.qty,0) }
function toggle(id){
 fav=fav.includes(id)?fav.filter(i=>i!==id):fav.concat(id)
 try{localStorage.setItem('nina-fav',JSON.stringify(fav))}catch{}
 render()
}
window.addEventListener('storage',e=>{
 if(e.key==='nina-fav'||e.key===null){fav=readFavorites();render()}
})
function reset(){designer=false;q.value='';render(0)}
function promo(){q.value='';render(5);$('katalog').scrollIntoView({behavior:'smooth'})}
function fit(){
 const cards=[...document.querySelectorAll('.card')]
 const spans=cards.map(el=>Math.ceil((el.getBoundingClientRect().height+18)/4))
 cards.forEach((el,i)=>el.style.gridRowEnd='span '+spans[i])
}
window.addEventListener('resize',fit)
function render(c=cat){
 requestAnimationFrame(fit)
cat=c;save()
$('filters').innerHTML=cats.map((x,i)=>'<button class="'+(cat===i?'active':'')+'" aria-pressed="'+(cat===i)+'" onclick="render('+i+')">'+icon(['grid','play','music','pen','spark','tag','heart'][i])+x+'</button>').join('')
$('cards').innerHTML=(cat===5?'<div style="grid-column:1/-1;grid-row:span 15">Promo akhir tahun berlaku selama stok tersedia.</div>':'')+ (data.filter(a=>(!cat||cat===a.cat||cat===5&&a.p.some(t=>t.deal)||cat===6&&fav.includes(a.id))&&a.name.toLowerCase().includes(q.value.toLowerCase().trim())).map(a=>{
let liked=fav.includes(a.id)
return card(a,liked)
}).join('')||'<div class=empty>'+(!fav.length&&cat===6?'Ketuk ikon hati untuk menyimpan aplikasi favorit.':'Aplikasi tidak ditemukan.')+'<button class=back onclick="reset()">Lihat semua aplikasi</button></div>')
}
function show(title,content){const y=modal.open?modal.scrollTop:0;modal.innerHTML='<div class=row><h2>'+title+'</h2><button class=close aria-label=Tutup onclick="modal.close()">'+icon('close')+'</button></div>'+content;if(!modal.open)modal.showModal();modal.scrollTop=y}
let designer=false
function card(a,liked){
 const id=a.id
 const groups=new Map()
 a.p.forEach((t,i)=>{
  if(cat===5&&!t.deal)return
  const [kind,duration]=t.title.split(' · ')
  if(!groups.has(kind))groups.set(kind,[])
  groups.get(kind).push({...t,duration,i})
 })
 const rows=[...groups].map(([kind,packages])=>{
  const lines=packages.map(t=>{
   const price=rp(t.price+(id===2&&designer?1500:0))
   return `<button class="offer" onclick="addPack(${id},${t.i})" aria-label="Tambah ${a.name} ${t.title} ${price} ${t.deal?'promo':''} ${t.ask?'perlu konfirmasi':''}">
   <span>${t.duration}${t.deal?'<em>Promo</em>':''}${t.ask?'<small>Perlu konfirmasi</small>':''}</span>
   <b>${price}</b><span class="add">${icon('plus')}</span></button>`
  }).join('')
  return '<h3>'+kind+'</h3>'+lines
 }).join('')
 return `<article class=card><button class="fav ${liked?'on':''}" aria-pressed="${liked}" aria-label="Favorit ${a.name}" onclick="toggle(${id})">${icon('heart')}</button><div class=info><div aria-hidden=true class=logo style="background:${a.bg}">${a.logo}</div><div><strong>${a.name}</strong><small>${cats[a.cat]}</small></div></div>
 ${id===2?'<label class=designer><input type=checkbox autocomplete=off '+(designer?'checked':'')+' onchange="designer=this.checked;render()">Tambahan Designer (+Rp1.500)</label>':''}
 ${rows}${a.note?'<p class=note>'+a.note+'</p>':''}</article>`
}
function addPack(id,sel){
 let a=data[id]
let t=a.p[sel],ex=id===2&&designer,price=t.price+(ex?1500:0),title=a.name+' · '+t.title+(ex?' + Designer':'')+(t.deal?' (Promo)':'')+(t.ask?' (Perlu konfirmasi)':'')

let item=cart.find(x=>x.title===title);if(item)item.qty++;else cart.push({title,price,qty:1});basket()}
function change(i,n){cart[i].qty+=n;cart=cart.filter(x=>x.qty>0);basket()}
function basket(){save();let total=rp(cart.reduce((s,x)=>s+x.price*x.qty,0))
show('Keranjang',cart.map((x,i)=>'<div class=line><span id="item'+i+'"></span><button aria-label="Kurangi jumlah" onclick="change('+i+',-1)">−</button>'+x.qty+'<button aria-label="Tambah jumlah" onclick="change('+i+',1)">+</button></div>').join('')+(cart.length?'<div class=line>Total sementara <b>'+total+'</b></div><p>Salin dan kirim lewat chat ke penjual untuk konfirmasi harga dan stok.</p><button class="primary wide" id=copy>Salin Pesanan</button>':'<p>Keranjang masih kosong.</p>')+'<button class="back wide" onclick="modal.close()">Lanjut Belanja</button>')
cart.forEach((x,i)=>{$('item'+i).textContent=x.title+' — '+rp(x.price*x.qty)})
if(cart.length)$('copy').onclick=async(event)=>{const button=event.currentTarget;let msg='Halo Ninaaa, aku mau pesan\n'+cart.map(x=>x.qty+' × '+x.title+' — '+rp(x.qty*x.price)).join('\n')+'\nTotal sementara '+total+'\nBoleh konfirmasi harga dan stoknya?';try{await navigator.clipboard.writeText(msg);button.textContent='Tersalin! Tempel di chat penjual'}catch{if(!button.isConnected||!modal.open)return
 const t=document.createElement('textarea'),help=document.createElement('p')
 help.textContent='Salin otomatis tidak tersedia. Salin teks di bawah ini secara manual.'
 t.value=msg;t.readOnly=true;t.setAttribute('aria-label','Teks pesanan')
 button.replaceWith(help,t);t.focus();t.select()}}}
try{localStorage.removeItem('nina-cart')}catch{}
q.oninput=()=>render()
reset()
window.addEventListener('pageshow',event=>{
 if(event.persisted){fav=readFavorites();render();return}
 reset()
})
