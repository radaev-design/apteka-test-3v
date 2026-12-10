const PRODUCTS = [{"id": 1, "name": "Нурофен Экспресс", "desc": "капсулы 200 мг, 16 шт.", "price": 289, "old": 349, "cat": "Обезболивающие", "icon": "💊", "rx": false}, {"id": 2, "name": "Терафлю", "desc": "порошок со вкусом лимона, 10 пак.", "price": 612, "old": null, "cat": "Простуда и грипп", "icon": "🍋", "rx": false}, {"id": 3, "name": "Витамин D3 2000 МЕ", "desc": "капсулы, 60 шт.", "price": 455, "old": 540, "cat": "Витамины", "icon": "☀️", "rx": false}, {"id": 4, "name": "Мирамистин", "desc": "раствор с распылителем, 150 мл", "price": 498, "old": null, "cat": "Простуда и грипп", "icon": "🧴", "rx": false}, {"id": 5, "name": "Омега-3 Forte", "desc": "капсулы 1000 мг, 90 шт.", "price": 890, "old": 1090, "cat": "Витамины", "icon": "🐟", "rx": false}, {"id": 6, "name": "Пластырь бактерицидный", "desc": "набор 20 шт.", "price": 119, "old": null, "cat": "Первая помощь", "icon": "🩹", "rx": false}, {"id": 7, "name": "Детский сироп от кашля", "desc": "флакон 100 мл, с 2 лет", "price": 367, "old": 420, "cat": "Мама и малыш", "icon": "🍼", "rx": false}, {"id": 8, "name": "Тонометр автоматический", "desc": "на плечо, с адаптером", "price": 2990, "old": 3490, "cat": "Медтехника", "icon": "🩺", "rx": false}, {"id": 9, "name": "Крем для рук SPF 15", "desc": "туба 75 мл", "price": 265, "old": null, "cat": "Красота и уход", "icon": "🌸", "rx": false}, {"id": 10, "name": "Магний B6", "desc": "таблетки, 50 шт.", "price": 538, "old": 610, "cat": "Витамины", "icon": "✨", "rx": false}, {"id": 11, "name": "Амоксициллин", "desc": "капсулы 500 мг, 16 шт.", "price": 154, "old": null, "cat": "Антибиотики", "icon": "💊", "rx": true}, {"id": 12, "name": "Термометр электронный", "desc": "гибкий наконечник", "price": 349, "old": 399, "cat": "Медтехника", "icon": "🌡️", "rx": false}];
const fmt = n => n.toLocaleString('ru-RU') + ' ₽';
let cart = {};
let activeCat = null;

function card(p){
  const disc = p.old ? Math.round((1 - p.price/p.old)*100) : 0;
  return `<article class="card" data-id="${p.id}">
    <div class="thumb">${disc?`<span class="badge">−${disc}%</span>`:''}${p.rx?'<span class="rx">По рецепту</span>':''}<span class="ico">${p.icon}</span></div>
    <div class="info">
      <h3>${p.name}</h3>
      <p class="desc">${p.desc}</p>
      <div class="buy">
        <div class="price"><b>${fmt(p.price)}</b>${p.old?`<s>${fmt(p.old)}</s>`:''}</div>
        <button class="add" data-id="${p.id}">${cart[p.id]?'В корзине · '+cart[p.id]:'В корзину'}</button>
      </div>
    </div>
  </article>`;
}

function render(){
  const q = (document.getElementById('search')?.value || '').toLowerCase().trim();
  const list = PRODUCTS.filter(p => (!activeCat || p.cat===activeCat) &&
     (!q || (p.name+' '+p.desc+' '+p.cat).toLowerCase().includes(q)));
  const grid = document.getElementById('grid');
  grid.innerHTML = list.length ? list.map(card).join('') :
    '<p class="empty">Ничего не нашли. Попробуйте другое название — или позвоните нам, подскажем.</p>';
  const t = document.getElementById('gridTitle');
  if (t) t.textContent = activeCat ? activeCat : (q ? 'Результаты поиска' : 'Популярное сегодня');
  updateCart();
}

function updateCart(){
  const count = Object.values(cart).reduce((a,b)=>a+b,0);
  const sum = Object.entries(cart).reduce((a,[id,n])=>a+PRODUCTS.find(p=>p.id==id).price*n,0);
  document.querySelectorAll('.cart-count').forEach(e=>{e.textContent=count; e.classList.toggle('show',count>0)});
  document.querySelectorAll('.cart-sum').forEach(e=>e.textContent = count? fmt(sum) : 'Корзина');
}

function toast(msg){
  let t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(()=>t.classList.remove('show'), 1800);
}

document.addEventListener('click', e=>{
  const add = e.target.closest('.add');
  if (add){ const id = add.dataset.id; cart[id]=(cart[id]||0)+1;
    const p = PRODUCTS.find(x=>x.id==id); toast(p.name + ' — добавлено в корзину'); render(); return; }
  const cat = e.target.closest('[data-cat]');
  if (cat){ e.preventDefault(); activeCat = activeCat===cat.dataset.cat ? null : cat.dataset.cat;
    document.querySelectorAll('[data-cat]').forEach(c=>c.classList.toggle('active', c.dataset.cat===activeCat));
    render(); document.getElementById('catalog').scrollIntoView({behavior:'smooth'}); return; }
  const city = e.target.closest('.city');
  if (city){ toast('Сейчас работаем в Астрахани и области'); }
});
document.getElementById('search')?.addEventListener('input', render);
document.getElementById('searchForm')?.addEventListener('submit', e=>{e.preventDefault(); render();
  document.getElementById('catalog').scrollIntoView({behavior:'smooth'});});
render();
