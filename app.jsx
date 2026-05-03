// app.jsx — корневой рендер: i18n, статичный контент, калькулятор, tweaks

const { useState, useEffect } = React;

// I18N — простая подмена текстов по ключам data-i18n
function applyI18n(lang) {
  const t = window.I18N[lang];
  function get(path) {
    return path.split('.').reduce((o, k) => o && o[k], t);
  }
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = get(el.getAttribute('data-i18n'));
    if (typeof v === 'string') el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const v = get(el.getAttribute('data-i18n-html'));
    if (typeof v === 'string') el.innerHTML = v;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const v = get(el.getAttribute('data-i18n-placeholder'));
    if (typeof v === 'string') el.placeholder = v;
  });
  document.documentElement.lang = lang === 'ua' ? 'uk' : 'ru';
}

// Advantages icons
const ADV_ICONS = {
  shield: <svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1.4 16L7 13.4l1.4-1.4 2.2 2.2L15.6 9 17 10.4 10.6 17z"/></svg>,
  size: <svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.9959.9959 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>,
  threshold: <svg viewBox="0 0 24 24"><path d="M3 13h18v-2H3v2zm0 6h18v-2H3v2zM3 5v2h18V5H3z"/></svg>,
  winter: <svg viewBox="0 0 24 24"><path d="M22 11h-4.17l3.24-3.24-1.41-1.42L15 11h-2V9l4.66-4.66-1.42-1.41L13 6.17V2h-2v4.17L7.76 2.93 6.34 4.34 11 9v2H9L4.34 6.34 2.93 7.76 6.17 11H2v2h4.17l-3.24 3.24 1.41 1.42L9 13h2v2l-4.66 4.66 1.42 1.41L11 17.83V22h2v-4.17l3.24 3.24 1.42-1.41L13 15v-2h2l4.66 4.66 1.41-1.42L15.83 13H22v-2z"/></svg>,
  design: <svg viewBox="0 0 24 24"><path d="M12 3l-9 9h2v8h6v-6h2v6h6v-8h2zM12 6l5 5v7h-2v-6h-6v6H7v-7l5-5z"/></svg>,
  mount: <svg viewBox="0 0 24 24"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg>
};

function Advantages({ lang }) {
  const t = window.I18N[lang].advantages;
  return (
    <>
      {t.items.map(([icon, title, desc], i) => (
        <div className="adv-card" key={i}>
          <div className="adv-icon">{ADV_ICONS[icon]}</div>
          <h3>{title}</h3>
          <p>{desc}</p>
        </div>
      ))}
    </>
  );
}

function TypesGrid({ lang }) {
  const types = window.MESH_TYPES;
  // показываем разные демо-направления для разных типов
  const demoOpening = { 'plisse':'3', 'plisse-door':'4', 'plisse-door-addon':'5' };
  return (
    <>
      {types.map(tp => (
        <div className="type-card" key={tp.id}>
          <div className="type-card-svg">
            <MeshSVG typeId={tp.id} opening={demoOpening[tp.id]} colorHex="#dfe3ea" strokeHex="#b9bfc8" />
          </div>
          <div className="type-card-body">
            <div className="type-card-title">{lang==='ua'?tp.titleUa:tp.titleRu}</div>
            <div className="type-card-desc">{lang==='ua'?tp.descUa:tp.descRu}</div>
            <div className="type-card-media">
              <button className="type-media-btn"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg> Видео</button>
              <button className="type-media-btn"><svg viewBox="0 0 24 24"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5z"/></svg> Фото</button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [lang, setLang] = useState(() => localStorage.getItem('plisse_lang') || 'ru');
  const t = window.I18N[lang];

  // Apply scheme tweak
  useEffect(() => {
    const root = document.documentElement.style;
    const schemes = {
      cyan:   { teal:'#0BA5A4', tealDark:'#089391', tealLight:'#22d3d2', tealBg:'#e6f7f7' },
      orange: { teal:'#F58220', tealDark:'#e06f0e', tealLight:'#ffa45c', tealBg:'#fff1e0' },
      green:  { teal:'#2f7d4f', tealDark:'#23613c', tealLight:'#5fb482', tealBg:'#e6f3ec' }
    };
    const s = schemes[tweaks.scheme] || schemes.cyan;
    root.setProperty('--teal', s.teal);
    root.setProperty('--teal-dark', s.tealDark);
    root.setProperty('--teal-light', s.tealLight);
    root.setProperty('--teal-bg', s.tealBg);
  }, [tweaks.scheme]);

  // i18n + lang switching
  useEffect(() => {
    applyI18n(lang);
    localStorage.setItem('plisse_lang', lang);
    document.querySelectorAll('.lang-switch button').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
      b.onclick = () => setLang(b.dataset.lang);
    });
  }, [lang]);

  // Render advantages (statically, replaces innerHTML each lang change via React)
  useEffect(() => {
    const grid = document.getElementById('advantages-grid');
    if (grid) {
      const root = grid._root || ReactDOM.createRoot(grid);
      grid._root = root;
      root.render(<Advantages lang={lang} />);
    }
  }, [lang]);

  // Types grid (3 типа подряд)
  useEffect(() => {
    const grid = document.getElementById('types-grid');
    if (grid) {
      grid.className = 'types-grid ' + (tweaks.cardStyle === 'large' ? 'cards-lg' : tweaks.cardStyle === 'horizontal' ? 'cards-h' : '');
      const root = grid._root || ReactDOM.createRoot(grid);
      grid._root = root;
      root.render(<TypesGrid lang={lang} />);
    }
    // прячем табы окно/дверь — у нас 3 типа, не нужны
    const tabs = document.querySelector('.types-tabs');
    if (tabs) tabs.style.display = 'none';
  }, [lang, tweaks.cardStyle]);

  // Specs table
  useEffect(() => {
    const table = document.getElementById('specs-table');
    if (table) {
      table.innerHTML = '';
      const head = document.createElement('div');
      head.className = 'specs-thead';
      head.textContent = lang === 'ua' ? 'Параметр' : 'Параметр';
      table.appendChild(head);
      t.specs.rows.forEach(([k, v]) => {
        const row = document.createElement('div');
        row.className = 'specs-row';
        row.innerHTML = `<span class="specs-key">${k}</span><span class="specs-val">${v}</span>`;
        table.appendChild(row);
      });
    }
    const sv = document.getElementById('specs-svg');
    if (sv) {
      const root = sv._root || ReactDOM.createRoot(sv);
      sv._root = root;
      root.render(<MeshSVG typeId="plisse-door" opening="3" colorHex="#dfe3ea" strokeHex="#b9bfc8" />);
    }
    const hm = document.getElementById('hero-mesh');
    if (hm) {
      const root = hm._root || ReactDOM.createRoot(hm);
      hm._root = root;
      root.render(<MeshSVG typeId="plisse-door" opening="4" colorHex="#dfe3ea" strokeHex="#b9bfc8" />);
    }
  }, [lang, tweaks.scheme]);

  // Process steps
  useEffect(() => {
    const steps = document.getElementById('process-steps');
    if (steps) {
      steps.innerHTML = '';
      t.process.steps.forEach(([title, desc], i) => {
        const el = document.createElement('div');
        el.className = 'process-step';
        el.innerHTML = `<div class="process-num">${i+1}</div><h3>${title}</h3><p>${desc}</p>`;
        steps.appendChild(el);
      });
    }
  }, [lang]);

  // FAQ
  useEffect(() => {
    const list = document.getElementById('faq-list');
    if (list) {
      list.innerHTML = '';
      t.faq.items.forEach(([q, a]) => {
        const item = document.createElement('div');
        item.className = 'faq-item';
        item.innerHTML = `<button class="faq-q"><span>${q}</span><span class="faq-toggle">+</span></button><div class="faq-a">${a}</div>`;
        item.querySelector('.faq-q').onclick = () => item.classList.toggle('open');
        list.appendChild(item);
      });
    }
  }, [lang]);

  // Calculator
  useEffect(() => {
    const root = document.getElementById('calc-root');
    if (root) {
      const r = root._root || ReactDOM.createRoot(root);
      root._root = r;
      r.render(<Calculator t={t} lang={lang} full={tweaks.calcLayout === 'full'} />);
    }
  }, [lang, tweaks.calcLayout]);

  // CTA form
  useEffect(() => {
    const form = document.getElementById('cta-form');
    if (form && !form._bound) {
      form._bound = true;
      form.onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        // fetch('/api/plisse-callback', { method:'POST', body: JSON.stringify(Object.fromEntries(fd)) })
        await new Promise(r => setTimeout(r, 400));
        alert(t.order.success);
        form.reset();
      };
    }
  }, [lang]);

  // Tweaks panel
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Цветовая схема" />
      <TweakRadio label="Акцент" value={tweaks.scheme}
        options={[
          { value:'cyan', label:'Cyan' },
          { value:'orange', label:'Orange' },
          { value:'green', label:'Green' }
        ]}
        onChange={v => setTweak('scheme', v)} />
      <TweakSection label="Калькулятор" />
      <TweakRadio label="Расположение" value={tweaks.calcLayout}
        options={[
          { value:'full', label:'Полная ширина' },
          { value:'side', label:'Сайдбар' }
        ]}
        onChange={v => setTweak('calcLayout', v)} />
      <TweakSection label="Карточки сеток" />
      <TweakRadio label="Стиль" value={tweaks.cardStyle}
        options={[
          { value:'compact', label:'Компакт.' },
          { value:'large', label:'Большие' },
          { value:'horizontal', label:'Гориз.' }
        ]}
        onChange={v => setTweak('cardStyle', v)} />
    </TweaksPanel>
  );
}

const tweaksRoot = document.createElement('div');
document.body.appendChild(tweaksRoot);
ReactDOM.createRoot(tweaksRoot).render(<App />);

// Mobile cart bar/sheet — рендерим отдельным root в body
const mobileCartRoot = document.createElement('div');
mobileCartRoot.id = 'mobile-cart-root';
document.body.appendChild(mobileCartRoot);
const MobileCartCmp = window.MobileCart;
ReactDOM.createRoot(mobileCartRoot).render(<MobileCartCmp lang={document.documentElement.lang || 'uk'} />);
