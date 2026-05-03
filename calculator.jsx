// calculator.jsx — обновлено под клиентские названия (3 типа, 5 управлений, 2 монтажа)

const { useState, useEffect, useMemo } = React;

async function fetchPrice(payload) {
  // TODO: fetch('/api/plisse-price', { method:'POST', body: JSON.stringify(payload) })
  await new Promise(r => setTimeout(r, 380));
  const w = Math.max(parseInt(payload.width)||0, 300);
  const h = Math.max(parseInt(payload.height)||0, 400);
  let area = (w/1000) * (h/1000);
  if (area < 0.75) area = 0.75;
  const base = {
    'plisse': 1250,
    'plisse-door': 1480,
    'plisse-door-addon': 1620
  }[payload.typeId] || 1250;
  const colorMul = { white:1, brown:1, anthracite:1.08, golden_dub:1.15 }[payload.color] || 1;
  const mountAdd = { outside:0, inside:60 }[payload.mount] || 0;
  const openingMul = payload.opening === '5' ? 1.35 : 1; // штульп
  const price = Math.round(area * base * colorMul * openingMul + mountAdd*area);
  return { price, area: +area.toFixed(2), perSqm: Math.round(base*colorMul*openingMul) };
}

async function submitOrder(order) {
  // TODO: fetch('/api/plisse-order', { method:'POST', body: JSON.stringify(order) })
  await new Promise(r => setTimeout(r, 600));
  return { ok: true, id: 'PLS-' + Math.floor(Math.random()*90000+10000) };
}

function Calculator({ t, lang, full }) {
  const [typeId, setTypeId] = useState('plisse');
  const [width, setWidth] = useState(1200);
  const [height, setHeight] = useState(2100);
  const [opening, setOpening] = useState('3');
  const [color, setColor] = useState('white');
  const [mount, setMount] = useState('outside');
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(null);
  const [calculating, setCalculating] = useState(false);
  const [cart, setCartState] = useState(() => {
    try { return JSON.parse(localStorage.getItem('plisse_cart')||'[]'); } catch(e){ return []; }
  });
  const setCart = (next) => {
    const value = typeof next === 'function' ? next(cart) : next;
    localStorage.setItem('plisse_cart', JSON.stringify(value));
    setCartState(value);
    window.dispatchEvent(new CustomEvent(window.PLISSE_CART_EVENT || 'plisse:cart-changed'));
  };
  // Sync с MobileCart
  useEffect(() => {
    const sync = () => {
      try {
        const fresh = JSON.parse(localStorage.getItem('plisse_cart')||'[]');
        setCartState(fresh);
      } catch(e){}
    };
    window.addEventListener('plisse:cart-changed', sync);
    return () => window.removeEventListener('plisse:cart-changed', sync);
  }, []);
  const [view, setView] = useState('calc');

  const currentType = window.MESH_TYPES.find(x => x.id === typeId);
  const currentColor = window.PROFILE_COLORS.find(c => c.id === color);
  const availableOpenings = useMemo(() =>
    window.OPENINGS.filter(o => o.doors.includes(typeId)),
  [typeId]);

  useEffect(() => {
    if (!availableOpenings.find(o => o.id === opening)) setOpening(availableOpenings[0].id);
  }, [availableOpenings]);

  useEffect(() => {
    let cancelled = false;
    setCalculating(true);
    fetchPrice({ typeId, width, height, color, mount, opening }).then(res => {
      if (!cancelled) { setPrice(res); setCalculating(false); }
    });
    return () => { cancelled = true; };
  }, [typeId, width, height, color, mount, opening]);

  useEffect(() => {
    // не пишем при первом монтировании если корзина из ls (избегаем лишний event)
  }, [cart]);

  // Глобальный API для открытия order-модалки без скролла (используется MobileCart)
  useEffect(() => {
    window.PLISSE_OPEN_ORDER = () => setView('order');
    return () => { delete window.PLISSE_OPEN_ORDER; };
  }, []);

  const colorIdx = ['white','brown','anthracite','golden_dub'].indexOf(color);
  const openingTitle = (o) => lang==='ua' ? o.titleUa : o.titleRu;

  const addToCart = () => {
    if (!price) return;
    const op = window.OPENINGS.find(o => o.id === opening);
    const item = {
      id: Date.now() + Math.random(),
      typeId, typeTitle: lang==='ua'?currentType.titleUa:currentType.titleRu,
      width, height, color,
      colorLabel: t.calc.colors[colorIdx],
      mount, mountLabel: t.calc.mounts[mount],
      opening, openingLabel: openingTitle(op),
      qty, unitPrice: price.price, totalPrice: price.price * qty
    };
    setCart([...cart, item]);
  };

  const removeFromCart = (id) => setCart(cart.filter(c => c.id !== id));
  const updateQty = (id, q) => setCart(cart.map(c => c.id === id ? {...c, qty: q, totalPrice: c.unitPrice * q} : c));
  const cartTotal = cart.reduce((s,c) => s + c.totalPrice, 0);

  return (
    <div className={`calc-grid ${full ? 'calc-full' : 'calc-side'}`}>
      <div className="calc-main">
        {/* Тип сетки */}
        <div className="calc-row">
          <label className="calc-label">{t.calc.construction}</label>
          <div className="type-grid type-grid-3">
            {window.MESH_TYPES.map(tp => (
              <button key={tp.id} className={tp.id===typeId?'type-pill active':'type-pill'} onClick={()=>setTypeId(tp.id)}>
                <span className="type-pill-name">{lang==='ua'?tp.titleUa:tp.titleRu}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Размеры */}
        <div className="calc-grid-2">
          <div className="calc-row">
            <label className="calc-label">{t.calc.width}</label>
            <input type="number" className="calc-input" value={width} onChange={e=>setWidth(+e.target.value||0)} min="300" max="6000" />
          </div>
          <div className="calc-row">
            <label className="calc-label">{t.calc.height}</label>
            <input type="number" className="calc-input" value={height} onChange={e=>setHeight(+e.target.value||0)} min="400" max="3200" />
          </div>
        </div>

        {/* Тип управления */}
        <div className="calc-row">
          <label className="calc-label">{t.calc.opening}</label>
          <select className="calc-input" value={opening} onChange={e=>setOpening(e.target.value)}>
            {availableOpenings.map(o => (
              <option key={o.id} value={o.id}>{openingTitle(o)}</option>
            ))}
          </select>
        </div>

        {/* Цвет профиля */}
        <div className="calc-row">
          <label className="calc-label">{t.calc.color}</label>
          <div className="color-row">
            {window.PROFILE_COLORS.map((c, i) => (
              <button key={c.id} className={c.id===color?'color-btn active':'color-btn'} onClick={()=>setColor(c.id)}>
                <span className="color-swatch" style={{background:c.hex, borderColor:c.stroke}} />
                <span>{t.calc.colors[i]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Монтаж + количество */}
        <div className="calc-grid-2">
          <div className="calc-row">
            <label className="calc-label">{t.calc.mount}</label>
            <div className="seg-2">
              <button className={mount==='outside'?'seg-btn active':'seg-btn'} onClick={()=>setMount('outside')}>{t.calc.mounts.outside}</button>
              <button className={mount==='inside'?'seg-btn active':'seg-btn'} onClick={()=>setMount('inside')}>{t.calc.mounts.inside}</button>
            </div>
          </div>
          <div className="calc-row">
            <label className="calc-label">{t.calc.qty}</label>
            <div className="qty-stepper">
              <button onClick={()=>setQty(Math.max(1, qty-1))}>−</button>
              <span>{qty} {t.calc.pcs}</span>
              <button onClick={()=>setQty(qty+1)}>+</button>
            </div>
          </div>
        </div>
      </div>

      {/* Превью + результат */}
      <div className="calc-aside">
        <div className="calc-preview">
          <div className="calc-preview-svg">
            <MeshSVG typeId={typeId} opening={opening} colorHex={currentColor.hex} strokeHex={currentColor.stroke} />
          </div>
          <div className="calc-preview-caption">
            <strong>{lang==='ua'?currentType.titleUa:currentType.titleRu}</strong>
            <span>{openingTitle(window.OPENINGS.find(o=>o.id===opening))}</span>
          </div>
        </div>

        <div className="calc-result">
          <div className="calc-result-label">{t.calc.result} {t.calc.perPiece}:</div>
          <div className="calc-result-price">
            {calculating ? <span className="calc-skel">{t.calc.calculating}</span> : (price ? `${price.price.toLocaleString('uk-UA')} ₴` : '—')}
          </div>
          {qty > 1 && price && !calculating && (
            <div className="calc-result-total">× {qty} = <strong>{(price.price*qty).toLocaleString('uk-UA')} ₴</strong></div>
          )}
          <div className="calc-result-hint">{t.calc.priceHint}</div>
        </div>

        <button className="btn-add" onClick={addToCart} disabled={calculating||!price}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M7 4h-2c-.55 0-1 .45-1 1s.45 1 1 1h1.22l2.58 9.43c.18.65.78 1.07 1.45 1.07h7.5c.67 0 1.27-.42 1.45-1.07l2.45-7.86c.2-.64-.28-1.27-.95-1.27H7.61L7 4zm2 15c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm9 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>
          {t.calc.add}
        </button>
      </div>

      {/* Корзина */}
      <div className="calc-cart">
        <div className="cart-header">
          <h3>{t.calc.cart} {cart.length>0 && <span className="cart-count">{cart.length}</span>}</h3>
        </div>
        {cart.length === 0 ? (
          <div className="cart-empty">{t.calc.empty}</div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(c => {
                const cc = window.PROFILE_COLORS.find(x=>x.id===c.color);
                return (
                  <div key={c.id} className="cart-item">
                    <div className="cart-item-icon">
                      <MeshSVG typeId={c.typeId} opening={c.opening} colorHex={cc.hex} strokeHex={cc.stroke} size="sm" />
                    </div>
                    <div className="cart-item-body">
                      <div className="cart-item-title">{c.typeTitle}</div>
                      <div className="cart-item-meta">{c.width}×{c.height} мм · {c.openingLabel} · {c.colorLabel} · {c.mountLabel}</div>
                      <div className="cart-item-controls">
                        <div className="qty-stepper sm">
                          <button onClick={()=>updateQty(c.id, Math.max(1, c.qty-1))}>−</button>
                          <span>{c.qty}</span>
                          <button onClick={()=>updateQty(c.id, c.qty+1)}>+</button>
                        </div>
                        <span className="cart-item-price">{c.totalPrice.toLocaleString('uk-UA')} ₴</span>
                      </div>
                    </div>
                    <button className="cart-item-remove" onClick={()=>removeFromCart(c.id)} aria-label={t.calc.remove}>×</button>
                  </div>
                );
              })}
            </div>
            <div className="cart-total">
              <span>{t.calc.total}:</span>
              <strong>{cartTotal.toLocaleString('uk-UA')} ₴</strong>
            </div>
            <button className="btn-checkout" onClick={()=>setView('order')}>
              {t.calc.checkout}
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
            </button>
          </>
        )}
      </div>

      {view === 'order' && (
        <OrderModal t={t} cart={cart} cartTotal={cartTotal} onClose={()=>setView('calc')} onSuccess={()=>{setCart([]); setView('success');}} />
      )}
      {view === 'success' && (
        <SuccessModal t={t} onClose={()=>setView('calc')} />
      )}
    </div>
  );
}

function OrderModal({ t, cart, cartTotal, onClose, onSuccess }) {
  const [form, setForm] = useState({ name:'', phone:'', email:'', city:'Київ', comment:'' });
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState(null);

  const send = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setSending(true); setErr(null);
    try {
      const res = await submitOrder({ ...form, items: cart, total: cartTotal });
      if (res.ok) onSuccess(); else setErr(t.order.error);
    } catch(e) { setErr(t.order.error); }
    finally { setSending(false); }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <button className="modal-x" onClick={onClose}>×</button>
        <h3>{t.order.title}</h3>
        <form onSubmit={send} className="order-form">
          <div className="order-grid">
            <input className="calc-input" placeholder={t.order.name+'*'} value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
            <input className="calc-input" placeholder={t.order.phone+'*'} value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} required type="tel" />
            <input className="calc-input" placeholder={t.order.email} value={form.email} onChange={e=>setForm({...form, email:e.target.value})} type="email" />
            <input className="calc-input" placeholder={t.order.city} value={form.city} onChange={e=>setForm({...form, city:e.target.value})} />
          </div>
          <textarea className="calc-input" placeholder={t.order.comment} rows="3" value={form.comment} onChange={e=>setForm({...form, comment:e.target.value})} />
          <div className="order-summary">
            <div className="order-summary-row"><span>{cart.length} {t.calc.pcs}</span><strong>{cartTotal.toLocaleString('uk-UA')} ₴</strong></div>
          </div>
          {err && <div className="order-err">{err}</div>}
          <div className="order-actions">
            <button type="button" className="btn-back" onClick={onClose}>{t.order.back}</button>
            <button type="submit" className="btn-send" disabled={sending}>{sending ? '…' : t.order.send}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function SuccessModal({ t, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal-sm" onClick={e=>e.stopPropagation()}>
        <div className="success-icon">
          <svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" strokeWidth="2.4" style={{color:'var(--teal)'}}><circle cx="12" cy="12" r="10"/><polyline points="7 12.5 11 16.5 17.5 9"/></svg>
        </div>
        <h3>{t.order.success.split('!')[0]}!</h3>
        <p>{t.order.success.split('!')[1]?.trim() || t.order.success}</p>
        <button className="btn-send" onClick={onClose}>OK</button>
      </div>
    </div>
  );
}

window.Calculator = Calculator;
