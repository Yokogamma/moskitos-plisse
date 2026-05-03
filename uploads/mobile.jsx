/* global React */

function MobileView({ accent, heroStyle = "geometric" }) {
  const [calcW, setCalcW] = React.useState(800);
  const [calcH, setCalcH] = React.useState(1065);
  const [calcType, setCalcType] = React.useState("pvc");
  const [calcColor, setCalcColor] = React.useState("white");
  const [calcKind, setCalcKind] = React.useState("window");
  const [calcDoor, setCalcDoor] = React.useState("hinged");
  const [sheetView, setSheetView] = React.useState(null); // null | "cart" | "checkout" | "success"
  const [cart, setCart] = React.useState([]);

  const area = (calcW * calcH) / 1_000_000;
  const base = Math.max(499.09, area * 580 + 180);
  const discount = base * 0.82;

  const COLOR_LABEL = { white: "Белый", brown: "Коричневый", anthracite: "Антрацит" };
  const DOOR_LABEL = {
    hinged: "На петлях",
    anticat: "Дверная антикошка",
    pleated: "Плиссе",
  };

  const addToCart = (item) => {
    setCart(c => [...c, { ...item, id: Date.now() + Math.random() }]);
  };
  const removeFromCart = (id) => setCart(c => c.filter(x => x.id !== id));
  const cartTotal = cart.reduce((s, x) => s + x.price, 0);

  return (
    <div className="m-root">
      <IOSStatus />
      <MobileNav cartCount={cart.length} onCart={() => setSheetView("cart")} />
      <Breadcrumbs />
      <Hero heroStyle={heroStyle} />
      <HeroCTA />

      <section className="m-sec" id="products">
        <span className="m-sec-kicker">01 · Каталог</span>
        <h2>Сетки для <em>Одессы</em></h2>
        <p className="lede">Рамочные, плиссе, антикошка, подоконники — под любой профиль: Veka, Rehau, WDS, Viknaroff.</p>
      </section>
      <ProductSwiper />

      <section className="m-sec tone" id="calc">
        <span className="m-sec-kicker">02 · Калькулятор</span>
        <h2>Рассчитайте <em>за 10 секунд</em></h2>
        <p className="lede">Укажите размеры проёма в миллиметрах — получите точную цену со скидкой.</p>
        <Calculator
          w={calcW} setW={setCalcW}
          h={calcH} setH={setCalcH}
          type={calcType} setType={setCalcType}
          color={calcColor} setColor={setCalcColor}
          kind={calcKind} setKind={setCalcKind}
          door={calcDoor} setDoor={setCalcDoor}
          area={area} base={base} discount={discount}
          onAddToCart={() => addToCart({
            name: calcKind === "door" ? `Дверь · ${DOOR_LABEL[calcDoor]}` : "Сетка на окно",
            spec: `${calcW}×${calcH} мм · ${COLOR_LABEL[calcColor]}`,
            area,
            price: discount,
            basePrice: base,
          })}
        />
      </section>

      <section className="m-sec" id="how">
        <span className="m-sec-kicker">03 · Как это работает</span>
        <h2>Заказ <em>за 3 дня</em></h2>
        <Steps />
      </section>

      <section className="m-sec bleed" id="measure">
        <div style={{padding: "0 16px"}}>
          <span className="m-sec-kicker">— Инструкция</span>
          <h2>Как <em>замерить</em> самостоятельно</h2>
          <p className="lede">Замер занимает 2 минуты. Вам нужна только рулетка.</p>
        </div>
        <MeasureGuide />
      </section>

      <section className="m-sec bleed" id="install">
        <div style={{padding: "0 16px"}}>
          <span className="m-sec-kicker">— Монтаж</span>
          <h2>Как <em>установить</em> за 5 минут</h2>
          <p className="lede">Сетка ставится снаружи на Z-образные крепления — без сверления.</p>
        </div>
        <InstallGuide />
      </section>

      <section className="m-sec tone-accent" id="districts">
        <span className="m-sec-kicker">04 · География</span>
        <h2>Доставка по районам <em>Одессы</em></h2>
        <p className="lede">Курьерская доставка к подъезду — 199 грн. Самовывоз с Небесной Сотни 4/7 — бесплатно.</p>
        <Districts />
      </section>

      <section className="m-sec" id="prices">
        <span className="m-sec-kicker">05 · Цены</span>
        <h2>Цены на москитные сетки <em>в Одессе</em></h2>
        <p className="lede">Действует акционная скидка −18% до 21 апреля 2026.</p>
        <PriceTable />
      </section>

      <section className="m-sec bleed" id="gallery">
        <div style={{padding: "0 16px"}}>
          <span className="m-sec-kicker">06 · Наши работы</span>
          <h2>Установки <em>по Одессе</em></h2>
          <p className="lede">Более 10 000 москитных сеток установлено в 2004–2026.</p>
        </div>
        <Gallery />
      </section>

      <section className="m-sec tone" id="reviews">
        <span className="m-sec-kicker">07 · Отзывы</span>
        <h2>Что говорят <em>одесситы</em></h2>
      </section>
      <ReviewSwiper />

      <section className="m-sec" id="why">
        <span className="m-sec-kicker">08 · Почему у нас</span>
        <h2>Почему заказывают <em>у Москитос</em></h2>
        <WhyUs />
      </section>

      <section className="m-sec tone" id="faq">
        <span className="m-sec-kicker">09 · FAQ</span>
        <h2>Частые вопросы</h2>
        <FAQ />
      </section>

      <section className="m-sec" id="seo">
        <SEOText />
      </section>

      <section className="m-sec" id="contacts">
        <span className="m-sec-kicker">10 · Контакты</span>
        <h2>Фабрика <em>в Одессе</em></h2>
        <ContactCard />
      </section>

      <Footer />

      {cart.length === 0 && <StickyBar />}

      {cart.length > 0 && sheetView !== "cart" && (
        <CartFab
          count={cart.length}
          total={cartTotal}
          onClick={() => setSheetView("cart")}
        />
      )}

      <Sheet open={!!sheetView} onClose={() => setSheetView(null)}>
        {sheetView === "cart" && (
          <CartView
            cart={cart}
            onRemove={removeFromCart}
            total={cartTotal}
            onCheckout={() => setSheetView("checkout")}
            onClose={() => setSheetView(null)}
          />
        )}
        {sheetView === "checkout" && (
          <OrderForm
            cart={cart}
            total={cartTotal}
            onBack={() => setSheetView("cart")}
            onSubmit={() => { setCart([]); setSheetView("success"); }}
          />
        )}
        {sheetView === "success" && (
          <OrderSuccess onClose={() => setSheetView(null)} />
        )}
      </Sheet>
    </div>
  );
}

function IOSStatus() {
  return (
    <div className="ios-status">
      <span>9:41</span>
      <div className="ios-right">
        <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor"><path d="M1 6h2v3H1zM5 4h2v5H5zM9 2h2v7H9zM13 0h2v9h-2z"/></svg>
        <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor"><path d="M1 5a6 6 0 0112 0h-1.2a4.8 4.8 0 00-9.6 0H1zm2.4 1a3.6 3.6 0 017.2 0H9.4a2.4 2.4 0 00-4.8 0H3.4z"/></svg>
        <svg width="22" height="10" viewBox="0 0 22 10" fill="none"><rect x="0.5" y="0.5" width="18" height="9" rx="2" stroke="currentColor"/><rect x="2" y="2" width="15" height="6" rx="1" fill="currentColor"/><rect x="19" y="3" width="2" height="4" rx="0.5" fill="currentColor"/></svg>
      </div>
    </div>
  );
}

function MobileNav({ cartCount = 0, onCart }) {
  return (
    <div className="m-nav">
      <div className="m-logo">
        <div className="m-logo-mark"></div>
        <div>
          <div>Москитос</div>
          <small>Фабрика · Одесса</small>
        </div>
      </div>
      <button className="m-nav-btn m-cart-btn" aria-label="Корзина" onClick={onCart}>
        <svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 3h2l2 9h9l2-6H5"/>
          <circle cx="7" cy="15.5" r="1.2"/>
          <circle cx="14" cy="15.5" r="1.2"/>
        </svg>
        {cartCount > 0 && <span className="m-cart-badge">{cartCount}</span>}
      </button>
      <button className="m-nav-btn primary" aria-label="Меню">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 3h12M1 7h12M1 11h12"/></svg>
      </button>
    </div>
  );
}

function Breadcrumbs() {
  return (
    <nav className="m-breadcrumb" aria-label="Хлебные крошки">
      <span>Москитос</span>
      <span className="sep">/</span>
      <span>Украина</span>
      <span className="sep">/</span>
      <b>Одесса</b>
    </nav>
  );
}

function Hero({ heroStyle = "geometric" }) {
  return (
    <header className="m-hero" data-hero={heroStyle}>
      <div className="pill">● Акция −18% до 21.04.2026</div>
      <h1>Москитные сетки<br/>в <em>Одессе</em> — от фабрики</h1>
      <p className="sub">Собственное производство на Небесной Сотни 4/7. Замер, изготовление, доставка и установка — под ключ за 3 дня.</p>

      <div className={`m-hero-visual hv-${heroStyle}`}>
        {heroStyle === "geometric" && <>
          <div className="mesh"></div>
          <div className="frame"></div>
          <div className="caption">● Рамочная сетка · Анвис · белый</div>
        </>}
        {heroStyle === "photo" && <>
          <div className="hv-photo-bg"></div>
          <div className="hv-photo-window">
            <div className="hv-photo-mesh"></div>
            <div className="hv-photo-handle"></div>
          </div>
          <div className="hv-photo-tint"></div>
          <div className="caption">● Установка · Аркадия · апрель 2026</div>
          <div className="hv-price-tag">
            <small>от</small>
            <b>499₴</b>
          </div>
        </>}
        {heroStyle === "illustration" && <>
          <svg className="hv-illo" viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="illoMesh" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
                <path d="M0 0h6M0 0v6" stroke="currentColor" strokeWidth="0.5" opacity="0.35"/>
              </pattern>
            </defs>
            <rect width="320" height="220" fill="var(--accent-soft)"/>
            <circle cx="260" cy="50" r="28" fill="#fcd34d" opacity="0.75"/>
            <path d="M-10 180 Q 80 150 160 170 T 330 160 L 330 220 L -10 220 Z" fill="var(--accent)" opacity="0.18"/>
            <g transform="translate(40 35)">
              <rect x="0" y="0" width="180" height="130" rx="4" fill="#fff" stroke="var(--accent)" strokeWidth="3"/>
              <rect x="6" y="6" width="168" height="118" fill="url(#illoMesh)" color="var(--accent)"/>
              <line x1="90" y1="0" x2="90" y2="130" stroke="var(--accent)" strokeWidth="3"/>
              <line x1="0" y1="65" x2="180" y2="65" stroke="var(--accent)" strokeWidth="3"/>
              <circle cx="168" cy="65" r="4" fill="var(--accent)"/>
            </g>
            <g transform="translate(240 140)" opacity="0.7">
              <path d="M0 0 L 14 -6 L 10 4 Z" fill="var(--accent)"/>
              <circle cx="6" cy="-2" r="2" fill="var(--accent)"/>
            </g>
          </svg>
          <div className="caption">● Иллюстрация · рамочная сетка</div>
        </>}
      </div>

      <div className="kpis">
        <div><b>22</b><small>года опыта</small></div>
        <div><b>450/сут</b><small>производство</small></div>
        <div><b>10k+</b><small>установок</small></div>
      </div>
    </header>
  );
}

function HeroCTA() {
  const scrollToCalc = () => {
    const el = document.getElementById("calc");
    if (el) {
      const scroller = el.closest(".phone-screen") || window;
      if (scroller === window) el.scrollIntoView({behavior: "smooth", block: "start"});
      else scroller.scrollTo({top: el.offsetTop - 20, behavior: "smooth"});
    }
  };
  return (
    <div style={{padding: "0 16px 20px"}}>
      <div className="m-cta-row">
        <button className="m-btn m-btn-primary" onClick={scrollToCalc}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2.5" y="1.5" width="11" height="13" rx="1.5"/>
            <rect x="4.5" y="3.5" width="7" height="2.5" rx="0.5" fill="currentColor" stroke="none" opacity="0.2"/>
            <circle cx="5.5" cy="8.5" r="0.6" fill="currentColor" stroke="none"/>
            <circle cx="8" cy="8.5" r="0.6" fill="currentColor" stroke="none"/>
            <circle cx="10.5" cy="8.5" r="0.6" fill="currentColor" stroke="none"/>
            <circle cx="5.5" cy="11" r="0.6" fill="currentColor" stroke="none"/>
            <circle cx="8" cy="11" r="0.6" fill="currentColor" stroke="none"/>
            <rect x="9.8" y="10.3" width="1.5" height="2.2" rx="0.4" fill="currentColor" stroke="none"/>
          </svg>
          Рассчитать стоимость
        </button>
        <a href="tel:+380681057979" className="m-btn m-btn-secondary" style={{padding: "16px"}}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 2l2 0 1.5 3-1.5 1c1 2 2 3 4 4l1-1.5 3 1.5 0 2c0 0.5-0.5 1-1 1-6 0-10-4-10-10 0-0.5 0.5-1 1-1z"/></svg>
        </a>
      </div>
    </div>
  );
}

function ProductSwiper() {
  const products = [
    { name: "Рамочная Анвис", spec: "ПВХ · 650×1400 · белый", price: "508,19", old: "619,74", tag: "ХИТ" },
    { name: "Рамочная коричневая", spec: "ПВХ · 650×1400 · дуб", price: "521,37", old: "635,81", tag: "", dark: true },
    { name: "Алюминиевая 10×20", spec: "Алюм · 650×1500", price: "530,11", old: "646,48", tag: "" },
    { name: "Плиссе — на двери", spec: "Выдвижная · до 2400мм", price: "3 290", old: "4 012", tag: "NEW" },
    { name: "Антикошка", spec: "Усиленная · белая", price: "712,00", old: "868,29", tag: "" },
    { name: "Подоконник Danke", spec: "Премиум · 250×1000", price: "390,00", old: "", tag: "" },
  ];
  return (
    <div className="m-swipe" role="list">
      {products.map((p, i) => (
        <article key={i} className={`m-prod ${p.dark ? "dark" : ""}`} role="listitem">
          <div className="thumb">
            <div className="frame-placeholder"></div>
            {p.tag && <span className="tag">{p.tag}</span>}
          </div>
          <div className="meta">
            <h3>{p.name}</h3>
            <div className="spec">{p.spec}</div>
            <div className="price">
              <b>{p.price}</b>
              <span style={{font: "500 12px/1 var(--font-mono)", color: "var(--ink-3)"}}>грн</span>
              {p.old && <s>{p.old}</s>}
            </div>
            <button>В корзину →</button>
          </div>
        </article>
      ))}
    </div>
  );
}

function Calculator({ w, setW, h, setH, type, setType, color, setColor, kind, setKind, door, setDoor, area, base, discount, onAddToCart }) {
  const [calculated, setCalculated] = React.useState(false);
  const [added, setAdded] = React.useState(false);

  React.useEffect(() => {
    setCalculated(false);
    setAdded(false);
  }, [w, h, type, color, kind, door]);

  const handleCalculate = () => {
    setCalculated(true);
    setAdded(false);
  };
  const handleAdd = () => {
    onAddToCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  // Fix leading zero: show empty when 0
  const displayVal = (v) => (v === 0 || v === "" ? "" : v);
  const parseMm = (s) => {
    const n = parseInt(String(s).replace(/\D/g, ""), 10);
    return Number.isFinite(n) ? n : 0;
  };

  return (
    <div className="m-calc">
      <div className="ribbon">−18%</div>

      <div className="m-calc-tabs">
        <button data-active={kind === "window"} onClick={() => setKind("window")}>На окна</button>
        <button data-active={kind === "door"} onClick={() => setKind("door")}>На двери</button>
      </div>

      <div className="m-calc-grid">
        <div className="m-field">
          <label>Ширина, мм</label>
          <input type="text" inputMode="numeric" pattern="[0-9]*"
            value={displayVal(w)}
            onFocus={e => e.target.select()}
            onChange={e => setW(parseMm(e.target.value))} />
        </div>
        <div className="m-field">
          <label>Высота, мм</label>
          <input type="text" inputMode="numeric" pattern="[0-9]*"
            value={displayVal(h)}
            onFocus={e => e.target.select()}
            onChange={e => setH(parseMm(e.target.value))} />
        </div>
      </div>

      {kind === "door" && (
        <div className="m-field" style={{marginBottom: 10}}>
          <label>Тип дверной сетки</label>
          <select value={door} onChange={e => setDoor(e.target.value)}>
            <option value="hinged">Открывающаяся на петлях</option>
            <option value="anticat">Дверная антикошка</option>
            <option value="pleated">Сетка плиссе</option>
          </select>
        </div>
      )}

      {kind === "window" && (
        <div className="m-field" style={{marginBottom: 10}}>
          <label>Тип окна</label>
          <select value={type} onChange={e => setType(e.target.value)}>
            <option value="pvc">Пластиковое (ПВХ)</option>
            <option value="wood-old">Деревянное (старое)</option>
            <option value="wood-euro">Деревянное (евроокно)</option>
            <option value="alu">Алюминиевое</option>
          </select>
        </div>
      )}

      <div className="m-field" style={{marginBottom: 4}}>
        <label>Цвет рамки</label>
      </div>
      <div className="m-chips" style={{marginBottom: 8}}>
        <button className="m-chip" data-active={color === "white"} onClick={() => setColor("white")}>Белый</button>
        <button className="m-chip" data-active={color === "brown"} onClick={() => setColor("brown")}>Коричневый</button>
        <button className="m-chip" data-active={color === "anthracite"} onClick={() => setColor("anthracite")}>Антрацит</button>
      </div>

      {!calculated && (
        <button className="m-btn m-btn-primary m-calc-go" onClick={handleCalculate}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2.5" y="1.5" width="11" height="13" rx="1.5"/>
            <rect x="4.5" y="3.5" width="7" height="2.5" rx="0.5" fill="currentColor" stroke="none" opacity="0.2"/>
            <circle cx="5.5" cy="8.5" r="0.6" fill="currentColor" stroke="none"/>
            <circle cx="8" cy="8.5" r="0.6" fill="currentColor" stroke="none"/>
            <circle cx="10.5" cy="8.5" r="0.6" fill="currentColor" stroke="none"/>
            <circle cx="5.5" cy="11" r="0.6" fill="currentColor" stroke="none"/>
            <circle cx="8" cy="11" r="0.6" fill="currentColor" stroke="none"/>
            <rect x="9.8" y="10.3" width="1.5" height="2.2" rx="0.4" fill="currentColor" stroke="none"/>
          </svg>
          Посчитать стоимость
        </button>
      )}

      {calculated && (
        <div className="m-calc-result m-calc-result--revealed">
          <div className="sum">
            <small>Площадь: {area.toFixed(2)} м²</small>
            <b>{discount.toFixed(2)} грн</b>
            <s>было {base.toFixed(2)}</s>
          </div>
          <button
            className={`m-btn m-btn-primary m-add-cart-btn ${added ? "is-added" : ""}`}
            onClick={handleAdd}
            disabled={added}
          >
            {added ? (
              <>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 7l3.5 3.5L12 4"/></svg>
                Добавлено
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h2l1.5 7h8l1.5-5H5"/>
                  <circle cx="6" cy="13" r="1"/>
                  <circle cx="12" cy="13" r="1"/>
                </svg>
                В корзину
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

function Steps() {
  const steps = [
    { t: "Замер", d: "Сделайте замер сами по нашей видеоинструкции (1 мин) или закажите бесплатный выезд мастера по Одессе." },
    { t: "Расчёт", d: "Укажите размеры в калькуляторе — получите цену с учётом акции −18% и добавьте в корзину." },
    { t: "Производство", d: "Изготавливаем за 1–3 дня на собственной фабрике на Небесной Сотни 4/7." },
    { t: "Доставка", d: "Курьером по Одессе — 199 грн. Или самовывоз из одного из 6 отделений." },
  ];
  return (
    <div className="m-steps">
      {steps.map((s, i) => (
        <div className="m-step" key={i}>
          <div className="num">{i + 1}</div>
          <div>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Districts() {
  const d = [
    ["Аркадия", "~30 мин"],
    ["Таирова", "~25 мин"],
    ["Черёмушки", "~20 мин"],
    ["Пересыпь", "~20 мин"],
    ["Центр", "~15 мин"],
    ["Большой Фонтан", "~30 мин"],
    ["Котовского", "~35 мин"],
    ["Молдаванка", "~15 мин"],
    ["Слободка", "~25 мин"],
    ["Лузановка", "~30 мин"],
  ];
  return (
    <div className="m-districts">
      {d.map(([name, time], i) => (
        <div className="m-district" key={i}>
          <b>{name}</b>
          <small>Доставка {time}</small>
        </div>
      ))}
    </div>
  );
}

function PriceTable() {
  const rows = [
    ["Рамочная Анвис (белая)", "до 1м² · ПВХ", "от 499"],
    ["Рамочная коричневая", "до 1м² · дуб", "от 521"],
    ["Алюминиевая 10×20", "до 1м² · любой цвет", "от 530"],
    ["Антикошка усиленная", "до 1м² · полиэстер", "от 712"],
    ["Плиссе на двери", "до 2400мм", "от 3 290"],
    ["Выезд мастера", "в пределах Одессы", "бесплатно"],
    ["Доставка", "по Одессе", "199"],
  ];
  return (
    <div className="m-price-table">
      <div className="m-price-row head">
        <span>Тип сетки</span>
        <span>Цена, грн</span>
      </div>
      {rows.map((r, i) => (
        <div className="m-price-row" key={i}>
          <div className="name">
            <b>{r[0]}</b>
            <small>{r[1]}</small>
          </div>
          <div className="val">{r[2]}</div>
        </div>
      ))}
    </div>
  );
}

function Gallery() {
  const items = [
    "Аркадия · ЖК Парус", "Таирова · Королёва",
    "Черёмушки · Ген. Петрова", "Пересыпь · Атамана",
    "Большой Фонтан · 16 ст.", "Центр · Дерибасовская",
  ];
  return (
    <div className="m-gallery-row">
      {items.map((c, i) => (
        <div className="m-gallery-item" key={i}>
          <div className="g-frame"></div>
          <div className="g-caption">{c}</div>
        </div>
      ))}
    </div>
  );
}

function ReviewSwiper() {
  const reviews = [
    { n: "Анна К.", loc: "Таирова", text: "Сделали сетки на 4 окна за 2 дня. Приехали точно в срок, установили бесплатно. Качество на 5+, уже рекомендую соседям.", av: "АК" },
    { n: "Дмитрий П.", loc: "Аркадия", text: "Замерял сам по видео — всё село идеально. Цена с акцией −18% приятно удивила. Рамка антрацит под новые окна.", av: "ДП" },
    { n: "Ольга М.", loc: "Черёмушки", text: "Брали плиссе на балконную дверь. Работает плавно, кот не продирается. Доставили за день.", av: "ОМ" },
    { n: "Сергей Л.", loc: "Пересыпь", text: "Вторая заказ у Москитос за 4 года. Первые сетки до сих пор как новые. Отличная фабрика, рекомендую.", av: "СЛ" },
  ];
  return (
    <div className="m-swipe">
      {reviews.map((r, i) => (
        <article className="m-review" key={i}>
          <div className="stars">★ ★ ★ ★ ★</div>
          <p>«{r.text}»</p>
          <div className="who">
            <div className="av">{r.av}</div>
            <div>
              <b>{r.n}</b>
              <small>{r.loc}, Одесса</small>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function WhyUs() {
  const items = [
    { b: "22 года", p: "На рынке Одессы с 2004 года" },
    { b: "450", p: "Сеток в сутки на собственной фабрике" },
    { b: "−18%", p: "Акция до 21 апреля 2026" },
    { b: "3 дня", p: "От заказа до доставки" },
    { b: "10k+", p: "Установлено в Одессе" },
    { b: "6 точек", p: "Самовывоза по городу" },
  ];
  return (
    <div className="m-why">
      {items.map((x, i) => (
        <div className="item" key={i}>
          <b>{x.b}</b>
          <p>{x.p}</p>
        </div>
      ))}
    </div>
  );
}

function FAQ() {
  const qa = [
    { q: "Сколько стоит москитная сетка в Одессе?", a: "Стандартная рамочная сетка 800×1065мм стоит от 499 грн по акции (−18%). Цена зависит от размера проёма, типа окна и выбранного профиля. Рассчитать точную цену можно в калькуляторе выше." },
    { q: "Можно ли купить москитную сетку в Одессе с доставкой?", a: "Да. Курьерская доставка по Одессе — 199 грн, к подъезду. Альтернативно — самовывоз с Небесной Сотни 4/7 бесплатно. Доставка по Украине — от 199 грн Новой Почтой." },
    { q: "Какие районы Одессы вы обслуживаете?", a: "Все: Аркадия, Таирова, Черёмушки, Пересыпь, Центр, Большой Фонтан, Котовского, Молдаванка, Слободка, Лузановка и пригород. Среднее время доставки по городу — 15–35 минут." },
    { q: "Как самостоятельно замерить москитную сетку?", a: "Откройте створку окна и измерьте расстояние от одного края уплотнительной резинки до другого — по ширине и высоте. Замерьте в 3 точках и укажите наименьшее значение. Подробная видеоинструкция — 1 минута." },
    { q: "На какие окна подходят ваши сетки?", a: "Рамочные сетки Анвис подходят на все металлопластиковые окна: Veka, Rehau, WDS, Viknaroff, Deceuninck, KBE, STEKO. Также делаем на деревянные евроокна и алюминиевый профиль." },
    { q: "Какая гарантия на москитные сетки?", a: "Гарантия на профиль и фурнитуру — 5 лет. Срок службы фиберглас-полотна при правильной эксплуатации — 8–10 лет." },
  ];
  return (
    <div className="m-faq">
      {qa.map((x, i) => (
        <details key={i}>
          <summary>{x.q}</summary>
          <div className="ans">{x.a}</div>
        </details>
      ))}
    </div>
  );
}

function SEOText() {
  return (
    <div className="m-seo-text">
      <h3>Купить москитную сетку в Одессе</h3>
      <p>Фабрика <strong>Москитос</strong> — производитель <strong>москитных сеток в Одессе</strong> с 2004 года. Мы изготавливаем рамочные, раздвижные, плиссе и антикошка сетки на металлопластиковые, деревянные и алюминиевые окна. В ассортименте также подоконники Danke.</p>
      <p>Собственное производство на Небесной Сотни 4/7 позволяет нам держать <strong>низкие цены на москитные сетки в Одессе</strong> — от 499 грн по акции. Минимальный срок изготовления — 1 день.</p>

      <h3>Москитные сетки с установкой — все районы</h3>
      <p>Осуществляем доставку и установку москитных сеток по всем районам Одессы: <strong>Аркадия, Таирова, Черёмушки, Пересыпь, Большой Фонтан, Центр, Котовского, Молдаванка, Слободка, Лузановка</strong>, а также в пригородах — Фонтанка, Крыжановка, Черноморск.</p>

      <h3>Почему именно фабрика Москитос</h3>
      <p>Более 22 лет на рынке, 10 000+ установленных сеток в Одессе, украинские комплектующие, гарантия 5 лет. 6 удобных точек самовывоза и курьерская доставка по Одессе за 199 грн. Принимаем заказы 24/7 через сайт, Viber, Telegram и по телефону.</p>
    </div>
  );
}

function ContactCard() {
  return (
    <div className="m-contact-card">
      <h3>Фабрика Москитос, Одесса</h3>
      <div className="rows">
        <div className="row">
          <svg className="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M10 11a3 3 0 100-6 3 3 0 000 6z"/><path d="M10 1a8 8 0 00-8 8c0 7 8 10 8 10s8-3 8-10a8 8 0 00-8-8z"/></svg>
          <div>
            <small>Адрес производства</small>
            Одесса, пр. Небесной Сотни 4/7
          </div>
        </div>
        <div className="row">
          <svg className="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="10" cy="10" r="8"/><path d="M10 5v5l3 2"/></svg>
          <div>
            <small>График</small>
            ПН–ПТ: 09:00 – 16:00
          </div>
        </div>
        <div className="row">
          <svg className="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="16" height="12" rx="2"/><path d="M2 7l8 5 8-5"/></svg>
          <div>
            <small>Email</small>
            setki@moskitos.com.ua
          </div>
        </div>
      </div>
      <div className="tels">
        <a className="tel" href="tel:+380500652565">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 2l2 0 1.5 3-1.5 1c1 2 2 3 4 4l1-1.5 3 1.5 0 2c0 0.5-0.5 1-1 1-6 0-10-4-10-10 0-0.5 0.5-1 1-1z"/></svg>
          050 065-25-65
        </a>
        <a className="tel" href="tel:+380681057979">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 2l2 0 1.5 3-1.5 1c1 2 2 3 4 4l1-1.5 3 1.5 0 2c0 0.5-0.5 1-1 1-6 0-10-4-10-10 0-0.5 0.5-1 1-1z"/></svg>
          068 105-79-79
        </a>
      </div>
    </div>
  );
}

function CartFab({ count, total, onClick }) {
  return (
    <button className="m-cart-fab" onClick={onClick} aria-label="Открыть корзину">
      <div className="m-cart-fab-icon">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 3h2l2 9h9l2-6H5"/>
          <circle cx="7" cy="15.5" r="1.2"/>
          <circle cx="14" cy="15.5" r="1.2"/>
        </svg>
        <span className="m-cart-fab-count">{count}</span>
      </div>
      <div className="m-cart-fab-body">
        <small>{count} {plural(count, ["сетка", "сетки", "сеток"])} · Корзина</small>
        <b>{total.toFixed(2)} грн</b>
      </div>
      <svg className="m-cart-fab-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 7h12M8 2l5 5-5 5"/></svg>
    </button>
  );
}

function StickyBar() {
  return (
    <div className="m-stick-bar">
      <div className="info">
        Нужна консультация?
        <small>ПН–ПТ · 9:00–16:00</small>
      </div>
      <div className="actions">
        <a href="tel:+380681057979" aria-label="Звонок">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 2l2 0 1.5 3-1.5 1c1 2 2 3 4 4l1-1.5 3 1.5 0 2c0 0.5-0.5 1-1 1-6 0-10-4-10-10 0-0.5 0.5-1 1-1z"/></svg>
        </a>
        <a className="viber" href="viber://chat?number=+380500887472" aria-label="Viber">
          <span style={{font: "700 10px/1 var(--font-mono)"}}>V</span>
        </a>
        <a className="telegram" href="https://t.me/fabrika_moskitos" aria-label="Telegram">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M15 2L1 8l4 1.5L12 4 6 10v3l2.5-2.5L12 13l3-11z"/></svg>
        </a>
      </div>
    </div>
  );
}

function Sheet({ open, onClose, children }) {
  const [dragY, setDragY] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const startY = React.useRef(null);
  const startScroll = React.useRef(0);
  const contentRef = React.useRef(null);

  React.useEffect(() => { if (!open) { setDragY(0); setDragging(false); } }, [open]);

  const onTouchStart = (e) => {
    startY.current = e.touches[0].clientY;
    startScroll.current = contentRef.current ? contentRef.current.scrollTop : 0;
  };
  const onTouchMove = (e) => {
    if (startY.current == null) return;
    const dy = e.touches[0].clientY - startY.current;
    // only allow swipe-down when content is scrolled to top
    if (dy > 0 && startScroll.current <= 0) {
      setDragY(dy);
      setDragging(true);
    } else {
      setDragY(0);
      setDragging(false);
    }
  };
  const onTouchEnd = () => {
    if (dragY > 120) onClose();
    setDragY(0);
    setDragging(false);
    startY.current = null;
  };

  return (
    <>
      <div className="m-sheet-backdrop" data-open={open} onClick={onClose}></div>
      <div
        className="m-sheet"
        data-open={open}
        ref={contentRef}
        style={{ transform: open ? `translateY(${dragY}px)` : undefined, transition: dragging ? "none" : undefined }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="handle-wrap" onClick={onClose}><div className="handle"></div></div>
        {children}
      </div>
    </>
  );
}

function CartView({ cart, onRemove, total, onCheckout, onClose }) {
  const empty = cart.length === 0;
  return (
    <div>
      <h3>Корзина</h3>
      <p className="sub">
        {empty
          ? "Пока пусто. Рассчитайте сетку в калькуляторе и добавьте её сюда."
          : `${cart.length} ${plural(cart.length, ["сетка", "сетки", "сеток"])} · готовы к оформлению`}
      </p>

      {empty ? (
        <div className="m-cart-empty">
          <div className="m-cart-empty-icon">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8h4l4 18h18l4-12H11"/>
              <circle cx="15" cy="32" r="2"/>
              <circle cx="30" cy="32" r="2"/>
            </svg>
          </div>
          <button className="m-btn m-btn-secondary" onClick={onClose} style={{width: "100%"}}>
            Вернуться к выбору
          </button>
        </div>
      ) : (
        <>
          <div className="m-cart-list">
            {cart.map(item => (
              <div className="m-cart-item" key={item.id}>
                <div className="m-cart-thumb">
                  <div className="m-cart-thumb-mesh"></div>
                </div>
                <div className="m-cart-body">
                  <b>{item.name}</b>
                  <small>{item.spec}</small>
                  <div className="m-cart-price">
                    <b>{item.price.toFixed(2)} грн</b>
                    {item.basePrice && <s>{item.basePrice.toFixed(2)}</s>}
                  </div>
                </div>
                <button
                  className="m-cart-remove"
                  aria-label="Удалить из корзины"
                  onClick={() => onRemove(item.id)}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M3 4h8M5.5 4V2.5h3V4M4.5 4l.5 7h4l.5-7"/>
                  </svg>
                </button>
              </div>
            ))}
          </div>

          <div className="m-cart-summary">
            <div className="m-cart-row">
              <span>Товары</span>
              <span>{total.toFixed(2)} грн</span>
            </div>
            <div className="m-cart-row">
              <span>Доставка</span>
              <span style={{color: "var(--ink-3)", font: "500 11px/1 var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.06em"}}>на след. шаге</span>
            </div>
            <div className="m-cart-row m-cart-row--total">
              <span>К оплате</span>
              <b>{total.toFixed(2)} грн</b>
            </div>
          </div>

          <button className="m-btn m-btn-primary m-cart-checkout" onClick={onCheckout}>
            Оформить заказ →
          </button>
          <button className="m-cart-continue" onClick={onClose}>
            ← Продолжить покупки
          </button>
        </>
      )}
    </div>
  );
}

function plural(n, forms) {
  const m = n % 10, k = n % 100;
  if (m === 1 && k !== 11) return forms[0];
  if (m >= 2 && m <= 4 && (k < 10 || k >= 20)) return forms[1];
  return forms[2];
}

function OrderForm({ cart, total, onBack, onSubmit }) {
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [district, setDistrict] = React.useState("Аркадия");
  const [fulfillment, setFulfillment] = React.useState("delivery"); // "pickup" | "delivery"
  const [address, setAddress] = React.useState("");

  const deliveryCost = fulfillment === "delivery" ? 199 : 0;
  const grand = total + deliveryCost;
  const canSubmit = name.trim() && phone.trim().length >= 7 && (fulfillment === "pickup" || address.trim().length >= 3);

  const handle = (e) => {
    e.preventDefault();
    if (canSubmit) onSubmit({ name, phone, email, district, fulfillment, address });
  };

  return (
    <form onSubmit={handle}>
      <button type="button" className="m-cart-continue" onClick={onBack} style={{marginTop: 0, marginBottom: 10, alignSelf: "flex-start"}}>
        ← В корзину
      </button>
      <h3>Оформление заказа</h3>
      <p className="sub">Менеджер перезвонит в течение 15 минут и подтвердит детали.</p>

      <div className="m-order-summary">
        <div>
          <div className="m-order-kicker">Ваш заказ · {cart.length} {plural(cart.length, ["позиция", "позиции", "позиций"])}</div>
          <div className="m-order-total">{grand.toFixed(2)} грн</div>
          <div className="m-order-note">
            {fulfillment === "delivery" ? "включая доставку 199 грн" : "самовывоз — бесплатно"}
          </div>
        </div>
        <div className="m-order-badge">−18%</div>
      </div>

      {/* Pickup or delivery */}
      <div className="m-field" style={{marginBottom: 6}}>
        <label>Способ получения</label>
      </div>
      <div className="m-fulfill">
        <button
          type="button"
          className="m-fulfill-opt"
          data-active={fulfillment === "pickup"}
          onClick={() => setFulfillment("pickup")}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6l6-3 6 3M3 6v7h10V6M6 13V9h4v4"/></svg>
          <div>
            <b>Самовывоз</b>
            <small>ул. Небесной Сотни, 4/7 · бесплатно</small>
          </div>
        </button>
        <button
          type="button"
          className="m-fulfill-opt"
          data-active={fulfillment === "delivery"}
          onClick={() => setFulfillment("delivery")}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M1 11V5h8v6M9 7h4l2 2v2H9M3 13a1.5 1.5 0 103 0M10 13a1.5 1.5 0 103 0"/></svg>
          <div>
            <b>Доставка</b>
            <small>по Одессе · 199 грн</small>
          </div>
        </button>
      </div>

      <div className="m-calc-grid" style={{marginTop: 14}}>
        <div className="m-field" style={{gridColumn: "span 2"}}>
          <label>Имя *</label>
          <input type="text" placeholder="Как к вам обращаться" value={name} onChange={e => setName(e.target.value)} required />
        </div>
        <div className="m-field" style={{gridColumn: "span 2"}}>
          <label>Телефон *</label>
          <input type="tel" placeholder="+38 0__ ___ __ __" value={phone} onChange={e => setPhone(e.target.value)} required />
        </div>
        <div className="m-field" style={{gridColumn: "span 2"}}>
          <label>E-mail</label>
          <input type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        {fulfillment === "delivery" && (
          <>
            <div className="m-field" style={{gridColumn: "span 2"}}>
              <label>Район Одессы</label>
              <select value={district} onChange={e => setDistrict(e.target.value)}>
                <option>Аркадия</option><option>Таирова</option><option>Черёмушки</option>
                <option>Пересыпь</option><option>Центр</option><option>Большой Фонтан</option>
                <option>Котовского</option><option>Молдаванка</option><option>Слободка</option>
                <option>Лузановка</option><option>Другое</option>
              </select>
            </div>
            <div className="m-field" style={{gridColumn: "span 2"}}>
              <label>Адрес доставки *</label>
              <input type="text" placeholder="Улица, дом, квартира" value={address} onChange={e => setAddress(e.target.value)} required />
            </div>
          </>
        )}
      </div>

      <button type="submit" className="m-btn m-btn-primary" style={{width: "100%", marginTop: 16}} disabled={!canSubmit}>
        Подтвердить заказ →
      </button>
      <p style={{font: "500 11px/1.4 var(--font-mono)", color: "var(--ink-3)", textAlign: "center", marginTop: 10}}>
        Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
      </p>
    </form>
  );
}

function OrderSuccess({ onClose }) {
  return (
    <div className="m-order-success">
      <div className="m-success-check">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 16l6 6 14-14"/>
        </svg>
      </div>
      <h3>Заказ принят!</h3>
      <p className="sub">Менеджер перезвонит в течение 15 минут для подтверждения.</p>
      <button className="m-btn m-btn-primary" onClick={onClose} style={{width: "100%", marginTop: 8}}>
        Понятно
      </button>
    </div>
  );
}

function Footer() {
  return (
    <footer className="m-footer">
      <div className="logo-row">
        <div className="mark"></div>
        <div>
          <b>Фабрика Москитос</b>
          <div>Одесса · с 2004</div>
        </div>
      </div>
      <p>Производство и продажа москитных сеток, подоконников и комплектующих. Доставка по Украине.</p>
      <div className="f-links">
        <a href="#products">Каталог</a>
        <a href="#calc">Калькулятор</a>
        <a href="#districts">Районы</a>
        <a href="#prices">Цены</a>
        <a href="#faq">FAQ</a>
        <a href="#contacts">Контакты</a>
        <a href="#">Оплата</a>
        <a href="#">Доставка</a>
      </div>
      <div className="divider"></div>
      <div className="last-update">Последнее обновление: 16.04.2026 · © 2004–2026 Moskitos</div>
    </footer>
  );
}

function MeasureGuide() {
  const [step, setStep] = React.useState(0);
  const steps = [
    {
      t: "Откройте створку окна",
      d: "Полностью распахните створку, к которой будете крепить сетку. Сетка устанавливается снаружи на уплотнительную резинку рамы.",
    },
    {
      t: "Измерьте ширину светового проёма",
      d: "Рулеткой измерьте расстояние между внутренними краями уплотнительной резинки по горизонтали. Сделайте 3 замера: сверху, по центру, снизу.",
    },
    {
      t: "Измерьте высоту светового проёма",
      d: "Аналогично по вертикали: слева, по центру, справа. Получится 3 значения.",
    },
    {
      t: "Выберите наименьшие значения",
      d: "Из 3 замеров ширины возьмите наименьший, то же для высоты. Эти размеры (мм) — впишите в калькулятор.",
    },
  ];
  const s = steps[step];
  return (
    <div className="mg-wrap">
      <div className="mg-visual">
        <svg viewBox="0 0 320 220" className="mg-svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <pattern id="mgMesh" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
              <path d="M0 0h6M0 0v6" stroke="currentColor" strokeWidth="0.4" opacity="0.4"/>
            </pattern>
          </defs>
          <rect x="0" y="0" width="320" height="220" fill="var(--accent-soft)"/>
          <g transform="translate(60 30)">
            <rect x="0" y="0" width="200" height="160" fill="#fff" stroke="#111" strokeWidth="2"/>
            <rect x="6" y="6" width="188" height="148" fill="url(#mgMesh)" color="var(--accent)"/>
            {step === 0 && (
              <g>
                <path d="M0 80 L 100 80 L 100 -10" stroke="var(--accent)" strokeWidth="2.5" fill="none" strokeDasharray="4 4"/>
                <text x="50" y="74" fontSize="10" fontFamily="JetBrains Mono" fill="var(--accent-ink)">открыть</text>
              </g>
            )}
            {step === 1 && (
              <g>
                <line x1="0" y1="-14" x2="200" y2="-14" stroke="var(--accent)" strokeWidth="2"/>
                <line x1="0" y1="-10" x2="0" y2="-18" stroke="var(--accent)" strokeWidth="2"/>
                <line x1="200" y1="-10" x2="200" y2="-18" stroke="var(--accent)" strokeWidth="2"/>
                <text x="100" y="-20" fontSize="12" fontFamily="JetBrains Mono" fontWeight="600" fill="var(--accent-ink)" textAnchor="middle">ширина</text>
              </g>
            )}
            {step === 2 && (
              <g>
                <line x1="214" y1="0" x2="214" y2="160" stroke="var(--accent)" strokeWidth="2"/>
                <line x1="210" y1="0" x2="218" y2="0" stroke="var(--accent)" strokeWidth="2"/>
                <line x1="210" y1="160" x2="218" y2="160" stroke="var(--accent)" strokeWidth="2"/>
                <text x="222" y="84" fontSize="12" fontFamily="JetBrains Mono" fontWeight="600" fill="var(--accent-ink)">высота</text>
              </g>
            )}
            {step === 3 && (
              <g>
                <rect x="30" y="30" width="140" height="100" fill="none" stroke="var(--warn, #c2410c)" strokeWidth="2.5" strokeDasharray="6 4"/>
                <text x="100" y="84" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600" fill="var(--warn, #c2410c)" textAnchor="middle">МИН. ЗНАЧЕНИЯ</text>
              </g>
            )}
          </g>
        </svg>
        <div className="mg-step-badge">Шаг {step + 1} из {steps.length}</div>
      </div>
      <div className="mg-body">
        <h3>{s.t}</h3>
        <p>{s.d}</p>
        <div className="mg-nav">
          <button disabled={step === 0} onClick={() => setStep(Math.max(0, step - 1))}>← Назад</button>
          {step < steps.length - 1
            ? <button className="primary" onClick={() => setStep(step + 1)}>Далее →</button>
            : <button className="primary" onClick={() => setStep(0)}>↺ Заново</button>}
        </div>
      </div>
      <VideoCard
        title="Видеоинструкция: замер за 1 минуту"
        sub="Мастер Москитос · 1:12"
        kind="measure"
      />
    </div>
  );
}

function InstallGuide() {
  const steps = [
    { t: "Распакуйте сетку", d: "В комплекте: рамка, 4 ручки-держателя, 4 Z-кронштейна, инструкция." },
    { t: "Прикрутите Z-кронштейны", d: "Два сверху, два снизу на сетку — саморезами из комплекта. Отвёртка — всё, что понадобится." },
    { t: "Заведите сетку в проём", d: "Изнутри помещения: верхние кронштейны заводятся за внешний край рамы окна сверху." },
    { t: "Опустите нижний край", d: "Нижние кронштейны защёлкиваются за край рамы снизу. Сетка держится сама — без сверления стен." },
  ];
  return (
    <div className="ig-grid">
      {steps.map((s, i) => (
        <div className="ig-card" key={i}>
          <div className="ig-num">0{i + 1}</div>
          <div className="ig-visual">
            <svg viewBox="0 0 100 80" preserveAspectRatio="xMidYMid meet">
              <rect x="10" y="10" width="80" height="60" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2"/>
              {i === 0 && <g><rect x="30" y="20" width="40" height="40" fill="#fff" stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="3 2"/><text x="50" y="45" fontSize="8" fontFamily="JetBrains Mono" fill="var(--ink-2)" textAnchor="middle">box</text></g>}
              {i === 1 && <g><rect x="18" y="18" width="64" height="44" fill="none" stroke="var(--accent)" strokeWidth="2"/><path d="M18 18 l-4 -4 M82 18 l4 -4 M18 62 l-4 4 M82 62 l4 4" stroke="var(--warn, #c2410c)" strokeWidth="2.5"/></g>}
              {i === 2 && <g><rect x="18" y="18" width="64" height="44" fill="none" stroke="var(--accent)" strokeWidth="2"/><path d="M50 8 L 50 22" stroke="var(--warn, #c2410c)" strokeWidth="2" markerEnd="none"/><polygon points="46,20 50,26 54,20" fill="var(--warn, #c2410c)"/></g>}
              {i === 3 && <g><rect x="18" y="18" width="64" height="44" fill="none" stroke="var(--accent)" strokeWidth="2"/><path d="M50 72 L 50 58" stroke="var(--warn, #c2410c)" strokeWidth="2"/><polygon points="46,60 50,54 54,60" fill="var(--warn, #c2410c)"/></g>}
            </svg>
          </div>
          <div className="ig-body">
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </div>
        </div>
      ))}
      <VideoCard title="Видео монтажа: шаг за шагом" sub="Мастер Москитос · 2:34" kind="install" />
    </div>
  );
}

function VideoCard({ title, sub, kind }) {
  return (
    <div className="vc-card" role="button" tabIndex={0}>
      <div className={`vc-thumb vc-${kind}`}>
        <div className="vc-play">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor"><path d="M7 4l12 7-12 7z"/></svg>
        </div>
        <div className="vc-overlay"></div>
      </div>
      <div className="vc-meta">
        <b>{title}</b>
        <small>{sub}</small>
      </div>
    </div>
  );
}

Object.assign(window, { MobileView });
