// mobile-cart.jsx — sticky bottom bar + bottom-sheet корзина на мобильном
const { useState, useEffect, useRef } = React;

// Custom event для синхронизации корзины между калькулятором и мобайл-баром
window.PLISSE_CART_EVENT = 'plisse:cart-changed';

function readCart(){
  try { return JSON.parse(localStorage.getItem('plisse_cart')||'[]'); } catch(e){ return []; }
}

function MobileCart({ lang }){
  const [cart, setCart] = useState(readCart);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const sheetRef = useRef(null);

  // Слушаем изменения корзины из калькулятора (через хук в setCart)
  useEffect(() => {
    const sync = () => setCart(readCart());
    window.addEventListener(window.PLISSE_CART_EVENT, sync);
    window.addEventListener('storage', sync);
    // poll fallback (на случай если калькулятор не диспатчит ивент)
    const iv = setInterval(sync, 800);
    return () => {
      window.removeEventListener(window.PLISSE_CART_EVENT, sync);
      window.removeEventListener('storage', sync);
      clearInterval(iv);
    };
  }, []);

  // Закрытие по Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') closeSheet(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const closeSheet = () => {
    setClosing(true);
    setTimeout(() => { setOpen(false); setClosing(false); }, 220);
  };

  const writeCart = (next) => {
    localStorage.setItem('plisse_cart', JSON.stringify(next));
    setCart(next);
    window.dispatchEvent(new CustomEvent(window.PLISSE_CART_EVENT));
  };
  const removeFromCart = (id) => writeCart(cart.filter(c => c.id !== id));
  const updateQty = (id, q) => writeCart(cart.map(c => c.id === id ? {...c, qty: q, totalPrice: c.unitPrice * q} : c));

  const cartTotal = cart.reduce((s, c) => s + c.totalPrice, 0);
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const fmt = (n) => n.toLocaleString('uk-UA');

  // Drag-to-close
  const dragStart = useRef(null);
  const onTouchStart = (e) => { dragStart.current = e.touches[0].clientY; };
  const onTouchMove = (e) => {
    if (dragStart.current == null) return;
    const dy = e.touches[0].clientY - dragStart.current;
    if (dy > 0 && sheetRef.current) sheetRef.current.style.transform = `translateY(${dy}px)`;
  };
  const onTouchEnd = (e) => {
    if (dragStart.current == null) return;
    const dy = (e.changedTouches[0].clientY - dragStart.current);
    if (sheetRef.current) sheetRef.current.style.transform = '';
    dragStart.current = null;
    if (dy > 100) closeSheet();
  };

  const goCheckout = () => {
    closeSheet();
    setTimeout(() => {
      // открываем форму заказа напрямую через глобальный API калькулятора (без скролла)
      if (typeof window.PLISSE_OPEN_ORDER === 'function') {
        window.PLISSE_OPEN_ORDER();
      }
    }, 250);
  };

  if (cartCount === 0) return null; // ничего не показываем когда корзина пустая

  return (
    <>
      {/* Sticky bar внизу */}
      <button className="mobile-cart-bar" onClick={() => setOpen(true)}>
        <span className="mcb-icon">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M7 4h-2c-.55 0-1 .45-1 1s.45 1 1 1h1.22l2.58 9.43c.18.65.78 1.07 1.45 1.07h7.5c.67 0 1.27-.42 1.45-1.07l2.45-7.86c.2-.64-.28-1.27-.95-1.27H7.61L7 4zm2 15c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm9 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
          </svg>
          <span className="mcb-badge">{cartCount}</span>
        </span>
        <div className="mcb-text">
          <small>{cartCount} {plural(cartCount, ['сетка','сетки','сеток'])} · корзина</small>
          <strong>{fmt(cartTotal)} ₴</strong>
        </div>
        <span className="mcb-arrow">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
        </span>
      </button>

      {/* Bottom-sheet модалка */}
      {open && (
        <div className={`mobile-cart-backdrop ${closing?'closing':''}`} onClick={closeSheet}>
          <div
            className={`mobile-cart-sheet ${closing?'closing':''}`}
            ref={sheetRef}
            onClick={(e)=>e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div className="mcs-handle"></div>
            <div className="mcs-head">
              <h3>Корзина</h3>
              <p>{cartCount} {plural(cartCount,['сетка','сетки','сеток'])} · готовы к оформлению</p>
            </div>

            <div className="mcs-items">
              {cart.map(c => {
                const cc = window.PROFILE_COLORS.find(x=>x.id===c.color);
                const tp = window.MESH_TYPES.find(x=>x.id===c.typeId);
                return (
                  <div key={c.id} className="mcs-item">
                    <div className="mcs-item-icon">
                      {cc && <MeshSVG typeId={c.typeId} opening={c.opening} colorHex={cc.hex} strokeHex={cc.stroke} size="sm" />}
                    </div>
                    <div className="mcs-item-body">
                      <div className="mcs-item-title">{c.typeTitle}</div>
                      <div className="mcs-item-meta">{c.width}×{c.height} мм · {c.colorLabel}</div>
                      <div className="mcs-item-foot">
                        <div className="mcs-qty">
                          <button onClick={()=>updateQty(c.id, Math.max(1, c.qty-1))}>−</button>
                          <span>{c.qty}</span>
                          <button onClick={()=>updateQty(c.id, c.qty+1)}>+</button>
                        </div>
                        <span className="mcs-item-price">{fmt(c.totalPrice)} ₴</span>
                      </div>
                    </div>
                    <button className="mcs-item-del" onClick={()=>removeFromCart(c.id)} aria-label="Удалить">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mcs-summary">
              <div className="mcs-row"><span>Товары</span><span>{fmt(cartTotal)} ₴</span></div>
              <div className="mcs-row"><span>Доставка</span><span className="mcs-soft">на след. шаге</span></div>
              <div className="mcs-row mcs-row-total"><span>К оплате</span><strong>{fmt(cartTotal)} ₴</strong></div>
            </div>

            <button className="mcs-checkout" onClick={goCheckout}>
              Оформить заказ
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
            </button>
            <button className="mcs-continue" onClick={closeSheet}>← Продолжить покупки</button>
          </div>
        </div>
      )}
    </>
  );
}

function plural(n, forms){
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return forms[0];
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return forms[1];
  return forms[2];
}

window.MobileCart = MobileCart;
