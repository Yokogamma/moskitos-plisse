// mesh-svg.jsx — клиентские схемы: чистые силуэты окон/дверей,
// тёмные блоки полотна, без стрелок и аббревиатур.
//
// Props:
//   typeId   : 'plisse' | 'plisse-door' | 'plisse-door-addon'
//   opening  : '1'..'5'  (см. window.OPENINGS)
//   colorHex : цвет рамы
//   size     : 'sm' | 'lg'

function MeshSVG({ typeId = 'plisse', opening = '3', colorHex = '#dfe3ea', strokeHex = '#b9bfc8', size = 'lg' }) {
  const isDoor = typeId !== 'plisse';
  const hasThreshold = typeId === 'plisse-door-addon';

  // Aspect: window — taller-square, door — slimmer
  const W = size === 'sm' ? 110 : 240;
  const H = isDoor ? (size === 'sm' ? 160 : 340) : (size === 'sm' ? 150 : 320);

  const opn = window.OPENINGS.find(o => o.id === opening) || window.OPENINGS[0];
  const axis = opn.axis;       // 'h' or 'v'
  const dir = opn.dir;         // 'up'|'down'|'left'|'right'|'split'

  // Outer "wall" frame
  const wpad = Math.max(6, W*0.04);
  const fx = wpad, fy = wpad;
  const fw = W - wpad*2, fh = H - wpad*2;
  const fT = Math.max(7, W*0.04); // outer frame thickness

  // Inner glass area
  const ix = fx + fT, iy = fy + fT;
  const iw = fw - fT*2, ih = fh - fT*2;

  // Mesh fill — two columns (vertical) or two rows (horizontal),
  // separated by a thin line (like split sash). Mimics provided screenshots.
  const meshColor = '#39455a';
  const meshStroke = '#2a3346';
  const lineColor = 'rgba(255,255,255,.18)';

  // Mesh portion (0..1 of inner). Roughly 50/50 to imply half-open state.
  const ratio = 0.5;

  let blocks = [];   // dark mesh rectangles
  let openRect = null; // light open area (white/glass)

  if (axis === 'v') {
    // vertical sliding — mesh is on left or right (or both for split)
    if (dir === 'split') {
      const sideW = iw * 0.42;
      const gap = iw - sideW*2;
      blocks.push({ x: ix, y: iy, w: sideW, h: ih });
      blocks.push({ x: ix + sideW + gap, y: iy, w: sideW, h: ih });
      openRect = { x: ix + sideW, y: iy, w: gap, h: ih };
    } else if (dir === 'left') {
      // closed from left → mesh on left half
      blocks.push({ x: ix, y: iy, w: iw*ratio, h: ih });
      openRect = { x: ix + iw*ratio, y: iy, w: iw*(1-ratio), h: ih };
    } else { // right
      blocks.push({ x: ix + iw*(1-ratio), y: iy, w: iw*ratio, h: ih });
      openRect = { x: ix, y: iy, w: iw*(1-ratio), h: ih };
    }
  } else {
    // horizontal sliding — mesh on top or bottom
    if (dir === 'down') {
      // mesh slides down → covers bottom half
      blocks.push({ x: ix, y: iy + ih*(1-ratio), w: iw, h: ih*ratio });
      openRect = { x: ix, y: iy, w: iw, h: ih*(1-ratio) };
    } else { // up
      blocks.push({ x: ix, y: iy, w: iw, h: ih*ratio });
      openRect = { x: ix, y: iy + ih*ratio, w: iw, h: ih*(1-ratio) };
    }
  }

  // Mesh internal grid (small squares like in screenshots)
  const meshId = `m-${typeId}-${opening}-${size}-${Math.random().toString(36).slice(2,6)}`;
  const cell = size === 'sm' ? 4 : 9;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg" style={{ width:'100%', height:'100%', display:'block' }}>
      <defs>
        <pattern id={meshId} width={cell} height={cell} patternUnits="userSpaceOnUse">
          <rect width={cell} height={cell} fill={meshColor} />
          <line x1="0" y1="0" x2={cell} y2="0" stroke={lineColor} strokeWidth="0.6" />
          <line x1="0" y1="0" x2="0" y2={cell} stroke={lineColor} strokeWidth="0.6" />
        </pattern>
      </defs>

      {/* Outer frame — light grey "wall" */}
      <rect x={fx} y={fy} width={fw} height={fh} rx="3"
            fill="none" stroke={strokeHex} strokeWidth={fT}
            style={{ paintOrder: 'stroke' }} />
      <rect x={fx + fT/2} y={fy + fT/2} width={fw - fT} height={fh - fT}
            fill={colorHex} opacity="0" />

      {/* Inner glass — pure white */}
      <rect x={ix} y={iy} width={iw} height={ih} fill="#fafbfc" />

      {/* Mesh blocks */}
      {blocks.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={`url(#${meshId})`} stroke={meshStroke} strokeWidth="0.8" />
          {/* horizontal pleat dividers — subtle horizontal sections */}
          {axis === 'v' && [0.25, 0.5, 0.75].map(p => (
            <line key={p} x1={b.x} y1={b.y + b.h*p} x2={b.x + b.w} y2={b.y + b.h*p}
                  stroke="rgba(0,0,0,.35)" strokeWidth="0.6" />
          ))}
          {/* vertical pleat dividers when horizontal sliding */}
          {axis === 'h' && [0.25, 0.5, 0.75].map(p => (
            <line key={p} x1={b.x + b.w*p} y1={b.y} x2={b.x + b.w*p} y2={b.y + b.h}
                  stroke="rgba(0,0,0,.35)" strokeWidth="0.6" />
          ))}
        </g>
      ))}

      {/* Door middle vertical sash for door types */}
      {isDoor && axis !== 'v' && null}

      {/* Threshold line for plisse-door-addon */}
      {hasThreshold && (
        <rect x={fx} y={fy + fh - fT*0.6} width={fw} height={fT*0.6} fill={strokeHex} opacity="0.85" />
      )}
    </svg>
  );
}

window.MeshSVG = MeshSVG;
