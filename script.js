const $ = s => document.querySelector(s),
    n = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
const cards = (a) => a.map(t => `<div class="c">${t}</div>`).join('');
const pin = (h, x = '') => `<div class="tall" data-p><div class="pin ${x}">${h}</div></div>`;
const W = ['Бумага', 'Чернила', 'Шрифт', 'Печать', 'Переплёт', 'Тираж'];
const art = i => `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><rect width="100" height="100" fill="${['#263f36', '#6a2029', '#b8b5a6', '#34495a'][i % 4]}"/><circle cx="${30 + i * 7 % 45}" cy="40" r="${18 + i % 3 * 6}" fill="#f0f0ea"/><path d="M0 100L${35 + i * 5 % 30} 50L100 100Z" fill="#11291f"/></svg>`;
const S = [
        ['Sticky Headers', 'Заголовок держится наверху, пока идёт его глава.', ['Зерно бумаги', 'Густота чернил', 'Воздух на полях'].map(t => `<div class="grp"><h3>${t}</h3><p>Хорошая страница начинается с материала. Листайте дальше: заголовок останется на месте, а следующий его вытеснит.</p><p>Конец главы.</p></div>`).join('')],
        ['Footer Reveal', 'Лист уезжает вверх и открывает подвал под ним.', pin('<div class="under"><h2>Выходные данные</h2></div><div class="sheet"><h2>Поднимите лист</h2></div>')],
        ['Scale-up Headline', 'Заголовок растёт вместе с прокруткой.', pin('<div class="big">Масштаб</div>')],
        ['Card Flip In', 'Карточки разворачиваются лицом.', `<div class="box row flip">${W.slice(0, 3).map(t => `<div data-p><div class="c">${t}</div></div>`).join('')}</div>`],
    ['Skew Scroll', 'Крутите быстро: блоки наклоняются от скорости.', `<div class="box skew">${cards(W)}</div>`],
    ['Expanding Video', 'Окно с анимацией раскрывается на весь экран.', pin(`<div class="video"><svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice"><rect width="400" height="225" fill="#53675f"/><circle cy="80" r="30" fill="#b8b5a6"><animate attributeName="cx" values="40;360;40" dur="9s" repeatCount="indefinite"/></circle>${n(3, i => `<path fill="${['#34495a', '#6a2029', '#08150f'][i]}" d="M-100 ${140 + i * 28}q50-35 100 0t100 0t100 0t100 0t100 0t100 0V225H-100Z"><animateTransform attributeName="transform" type="translate" values="0 0;100 0" dur="${7 - i * 2}s" repeatCount="indefinite"/></path>`)}</svg></div>`)],
    ['Cards Fan Out', 'Стопка раскрывается веером.', pin(`<div class="fan">${W.slice(0, 5).map((t, i) => `<div class="c" style="--a:${(i - 2) * 17}">${t}</div>`).join('')}</div>`)],
    ['Timeline Fill', 'Линия заполняется по мере чтения.', `<div class="line" data-line><i></i>${['Набросок', 'Набор текста', 'Пробный оттиск', 'Тираж готов'].map(t => `<p><b>${t}</b><br>Очередной шаг работы над книгой.</p>`).join('')}</div>`],
    ['Text Mask Window', 'Сквозь буквы виден пейзаж.', pin(`<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><defs><mask id="mk"><rect x="-2000" y="-2000" width="4400" height="4200" fill="#fff"/><text class="mt" x="200" y="130" text-anchor="middle" font-family="Old Standard TT,serif" font-size="100" style="transform-origin:200px 100px;transform:scale(calc(1 + var(--p,0)*var(--p,0)*14))">ОКНО</text></mask></defs><rect width="400" height="200" fill="#6a2029"/><circle cx="200" cy="90" r="60" fill="#b8b5a6"/><path d="M0 200L130 80L230 170L310 100L400 190V200Z" fill="#263f36"/><rect x="-10" y="-10" width="420" height="220" fill="var(--bg)" mask="url(#mk)"/></svg>`)],
    ['Zigzag Slide-in', 'Блоки въезжают то слева, то справа.', `<div class="zig">${W.map((t, i) => `<div data-p><div class="c" style="--d:${i % 2 ? 100 : -100}vw">${t}</div></div>`).join('')}</div>`],
    ['Pinned Phone', 'Телефон стоит, а экран внутри листается.', pin(`<div class="phone"><div>${cards(['Обложка', 'Оглавление', 'Глава первая', 'Послесловие'])}</div></div>`)],
    ['3D Tilt Flatten', 'Наклонённая плоскость ложится ровно.', `<div class="box" data-p><div class="c tilt">Разворот книги</div></div>`],
    ['Section Dots', 'Точки справа показывают раздел. Нажмите на любую, чтобы перейти.', '<div class="box row">' + cards(['Точки справа →']) + '</div>'],
    ['Letter Spread', 'Буквы расходятся в стороны.', pin('<div class="spread">ПРОСТОР</div>')],
    ['Depth Tunnel', 'Летите сквозь рамки вглубь.', pin(`<div class="tun">${['Вход', 'Глубже', 'Ещё', 'Почти', 'Свет'].map((t, i) => `<div style="--z:${i}">${t}</div>`).join('')}</div>`)],
    ['Sticky CTA', 'Кнопка внизу появляется отсюда и остаётся с вами.', '<div class="box row" style="min-height:60vh;align-content:center">' + cards(['Посмотрите вниз ↓']) + '</div>'],
    ['Scrub Sequence', 'Прокрутка переключает кадры: вперёд и назад.', pin(`<svg id="scrub" viewBox="0 0 300 300" style="max-width:90vw;max-height:80vh"><path d="M150 280V150" stroke="var(--g)" stroke-width="7" fill="none"/>${n(12, i => `<ellipse class="pt" cx="150" cy="105" rx="17" ry="50" fill="${i % 2 ? '#6a2029' : '#85404a'}" transform="rotate(${i * 30} 150 150)"/>`)}<circle cx="150" cy="150" r="24" fill="#b8b5a6"/><text id="fr" x="20" y="30" fill="var(--ink)">кадр 0</text></svg>`)],
    ['Scatter Gallery', 'Разбросанные картинки собираются в сетку.', pin(`<div class="scat">${n(6, i => `<div class="c" style="padding:0;--gx:${i % 3 - 1};--gy:${i < 3 ? 1 : 0};--x:${[-40, 10, 35, -30, -5, 40][i]};--y0:${[-20, -35, 10, 30, 25, -15][i]};--a:${[-25, 18, 30, 15, -20, -32][i]}">${art(i)}</div>`)}</div>`)],
    ['Collapsing Strips', 'Полосы сжимаются и открывают сцену.', pin(`<h2>Занавес открыт</h2><div class="strips">${n(9, () => '<i></i>')}</div>`)],
    ['Zoom-out Grid', 'Один кадр отдаляется и оказывается частью мозаики.', pin(`<div class="grid">${n(9, i => `<div style="padding:8px">${art(i)}</div>`)}</div>`, 'z')]];
$('#m').innerHTML = S.map((s, i) => `<section id="s${i + 1}"><div class="head"><h2>${i + 1}. ${s[0]}</h2><p>${s[1]}</p></div>${s[2]}</section>`).join('');
const sec = [...document.querySelectorAll('section')];
$('#dots').innerHTML = S.map((s, i) => `<button title="${s[0]}" aria-label="${s[0]}"></button>`).join('');
const dots = [...$('#dots').children];
dots.forEach((d, i) => d.onclick = () => sec[i].scrollIntoView({ behavior: 'smooth' }));
$('#cta').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
const P = [...document.querySelectorAll('[data-p]')], L = $('[data-line]'), pt = [...document.querySelectorAll('.pt')];
const cl = x => Math.min(1, Math.max(0, x)); let last = scrollY, v = 0;
(function tick() {
    const h = innerHeight;
    v += ((scrollY - last) * .15 - v) * .15; last = scrollY;
    document.documentElement.style.setProperty('--v', Math.max(-9, Math.min(9, v)).toFixed(2) + 'deg');
    for (const e of P) {
        const r = e.getBoundingClientRect(); if (r.bottom < -h || r.top > 2 * h) continue;
        const tall = e.classList.contains('tall');
        const p = tall ? cl(-r.top / (r.height - h) / .85) : cl((h - r.top) / (h * .65));
        e.style.setProperty('--p', p.toFixed(3));
        if (e.querySelector('#scrub')) { const f = Math.round(p * 12); pt.forEach((x, i) => x.style.opacity = i < f ? 1 : .07); $('#fr').textContent = 'кадр ' + f }
    }
    const lr = L.getBoundingClientRect(); L.style.setProperty('--p', cl((h * .6 - lr.top) / lr.height));
    let a = -1; sec.forEach((s, i) => { if (s.getBoundingClientRect().top < h / 2) a = i });
    dots.forEach((d, i) => d.classList.toggle('on', i === a));
    $('#cta').classList.toggle('on', a >= 15);
    requestAnimationFrame(tick)
})();