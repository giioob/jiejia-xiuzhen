// vessels.jsx — CSS/SVG 工笔水墨雅器主视觉（替代即梦 AI 出图）
// 16 型每个一份，使用极简笔触 + 留白 + 一抹矿物色

const inkStroke = '#1A1F26';
const inkLight = '#2A3540';
const inkPale = 'rgba(26,31,38,0.35)';
const paper = '#F4EFE6';

// 通用：水墨枯笔效果通过 filter + 多层 path 模拟
const InkFilter = () => (
  <defs>
    <filter id="ink" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3"/>
      <feDisplacementMap in="SourceGraphic" scale="1.2"/>
    </filter>
    <filter id="wash" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="1.5"/>
    </filter>
  </defs>
);

// 茶 — 一只素瓷茶盏，雾气袅袅
function VesselTea({ accent = '#8C6B3F' }) {
  return (
    <svg viewBox="0 0 320 400" style={{ width: '100%', height: '100%' }}>
      <InkFilter />
      {/* 远山淡影 */}
      <path d="M 20 260 Q 80 240 120 250 T 200 245 Q 250 250 300 255" stroke={inkPale} strokeWidth="1.2" fill="none" opacity="0.5"/>
      {/* 雾气 */}
      <g opacity="0.55" filter="url(#wash)">
        <path d="M 140 130 Q 145 100 150 130 T 155 90" stroke={inkLight} strokeWidth="1.5" fill="none"/>
        <path d="M 165 140 Q 170 110 175 140 T 180 95" stroke={inkLight} strokeWidth="1.3" fill="none"/>
        <path d="M 155 145 Q 160 115 165 145 T 170 105" stroke={inkLight} strokeWidth="1" fill="none"/>
      </g>
      {/* 茶盏外形 */}
      <g>
        {/* 盏口椭圆 */}
        <ellipse cx="160" cy="200" rx="68" ry="10" fill="none" stroke={inkStroke} strokeWidth="1.8"/>
        {/* 茶汤 */}
        <ellipse cx="160" cy="202" rx="62" ry="6.5" fill={accent} opacity="0.55"/>
        <ellipse cx="160" cy="200" rx="62" ry="6" fill={accent} opacity="0.35"/>
        {/* 盏身 */}
        <path d="M 92 200 Q 90 240 110 270 Q 130 285 160 286 Q 190 285 210 270 Q 230 240 228 200"
              fill="none" stroke={inkStroke} strokeWidth="2.2" strokeLinecap="round"/>
        {/* 盏底圈足 */}
        <path d="M 138 286 L 134 296 Q 160 300 186 296 L 182 286" fill="none" stroke={inkStroke} strokeWidth="1.6"/>
        {/* 釉光 */}
        <path d="M 102 220 Q 105 250 118 268" stroke={paper} strokeWidth="3" fill="none" opacity="0.6"/>
      </g>
      {/* 一片飘叶 */}
      <g transform="translate(208 168) rotate(25)">
        <path d="M 0 0 Q 8 -3 14 -1 Q 18 4 14 8 Q 6 8 0 0 Z" fill={accent} opacity="0.7"/>
        <path d="M 2 1 L 12 5" stroke={inkStroke} strokeWidth="0.5" fill="none"/>
      </g>
    </svg>
  );
}

// 画 — 大泼墨山水，气势开阔
function VesselPaint({ accent = '#264653' }) {
  return (
    <svg viewBox="0 0 320 400" style={{ width: '100%', height: '100%' }}>
      <InkFilter />
      {/* 大山一笔 */}
      <path d="M 40 250 Q 90 130 140 180 Q 170 210 200 160 Q 240 110 290 200 L 290 280 L 40 280 Z"
            fill={inkStroke} opacity="0.92"/>
      {/* 远山 */}
      <path d="M 30 260 Q 80 220 130 245 Q 180 265 230 235 Q 270 215 295 250"
            fill={inkLight} opacity="0.4"/>
      {/* 飞白笔触 */}
      <g opacity="0.7">
        <path d="M 70 200 L 110 165" stroke={paper} strokeWidth="2" fill="none"/>
        <path d="M 165 175 L 195 150" stroke={paper} strokeWidth="1.5" fill="none"/>
        <path d="M 230 170 L 265 145" stroke={paper} strokeWidth="2.5" fill="none"/>
      </g>
      {/* 一抹朱砂 */}
      <circle cx="245" cy="115" r="14" fill={accent} opacity="0.85"/>
      <circle cx="245" cy="115" r="14" fill="none" stroke={inkStroke} strokeWidth="0.8" opacity="0.4"/>
      {/* 水波 */}
      <g opacity="0.5">
        <path d="M 60 320 Q 90 315 120 320 T 180 320 T 240 320 T 290 320" stroke={inkPale} strokeWidth="1.2" fill="none"/>
        <path d="M 80 335 Q 110 330 140 335 T 200 335 T 260 335" stroke={inkPale} strokeWidth="1" fill="none"/>
      </g>
      {/* 一只孤舟 */}
      <g transform="translate(105 318)">
        <path d="M 0 0 Q 12 -2 24 0 Q 22 4 12 5 Q 2 4 0 0 Z" fill={inkStroke}/>
        <line x1="12" y1="-1" x2="12" y2="-12" stroke={inkStroke} strokeWidth="1"/>
      </g>
    </svg>
  );
}

// 琴 — 古琴七弦，月下抚琴的留白意境
function VesselGuqin({ accent = '#3F4F5A' }) {
  return (
    <svg viewBox="0 0 320 400" style={{ width: '100%', height: '100%' }}>
      <InkFilter />
      {/* 月 */}
      <circle cx="240" cy="105" r="38" fill="none" stroke={inkStroke} strokeWidth="1.2" opacity="0.55"/>
      <circle cx="240" cy="105" r="38" fill={accent} opacity="0.06"/>
      {/* 松枝 */}
      <g stroke={inkStroke} strokeWidth="1.6" fill="none" opacity="0.85">
        <path d="M 30 80 Q 70 90 95 110"/>
        <path d="M 50 95 L 45 88 M 65 102 L 62 92 M 78 108 L 76 96 M 90 112 L 90 100"/>
      </g>
      {/* 松针簇 */}
      <g stroke={inkLight} strokeWidth="0.8" opacity="0.7">
        <path d="M 45 88 L 38 82 M 45 88 L 40 78 M 45 88 L 50 78"/>
        <path d="M 76 96 L 70 88 M 76 96 L 73 84 M 76 96 L 82 86"/>
      </g>
      {/* 古琴琴身 */}
      <g transform="translate(40 240)">
        <path d="M 0 12 Q 10 0 30 0 L 220 0 Q 240 0 240 12 L 240 28 Q 240 40 220 40 L 30 40 Q 10 40 0 28 Z"
              fill={inkStroke} opacity="0.92"/>
        {/* 琴弦七根 */}
        {[0,1,2,3,4,5,6].map(i => (
          <line key={i} x1="10" y1={8 + i*4} x2="230" y2={8 + i*4}
                stroke={paper} strokeWidth="0.4" opacity={0.4 + i*0.06}/>
        ))}
        {/* 徽位（13 个琴徽） */}
        {[20, 50, 80, 110, 140, 170, 200].map((x, i) => (
          <circle key={i} cx={x} cy="20" r="1.2" fill={accent} opacity="0.7"/>
        ))}
        {/* 焦尾 */}
        <path d="M 230 12 L 240 12 L 240 28 L 230 28" fill={accent} opacity="0.5"/>
      </g>
      {/* 落款印章式标记 */}
      <rect x="265" y="318" width="22" height="22" fill="none" stroke={accent} strokeWidth="1" opacity="0.6"/>
    </svg>
  );
}

// 通用占位（其他 13 型用统一意象 + 不同矿物色）
function VesselGeneric({ vessel, accent }) {
  return (
    <svg viewBox="0 0 320 400" style={{ width: '100%', height: '100%' }}>
      <InkFilter />
      {/* 远山 */}
      <path d="M 30 260 Q 90 220 140 245 Q 200 265 260 230 Q 285 215 295 240"
            fill={inkLight} opacity="0.35"/>
      {/* 中央雅器单字大字 — 当作主视觉 */}
      <g>
        {/* 朱砂方框（极淡） */}
        <rect x="100" y="130" width="120" height="140" fill="none" stroke={accent} strokeWidth="1.2" opacity="0.5"/>
        <text x="160" y="225" textAnchor="middle"
              style={{ fontFamily: '"Ma Shan Zheng", "ZCOOL XiaoWei", serif', fontSize: 110, fill: inkStroke }}>
          {vessel}
        </text>
      </g>
      {/* 水波 */}
      <g opacity="0.4">
        <path d="M 50 320 Q 100 315 150 320 T 270 320" stroke={inkPale} strokeWidth="1" fill="none"/>
        <path d="M 70 335 Q 120 330 170 335 T 280 335" stroke={inkPale} strokeWidth="0.8" fill="none"/>
      </g>
      {/* 一抹色 */}
      <circle cx="248" cy="138" r="8" fill={accent} opacity="0.7"/>
    </svg>
  );
}

function VesselArt({ code, vessel, accent }) {
  if (code === '10') return <VesselTea accent={accent}/>;
  if (code === '07') return <VesselPaint accent={accent}/>;
  if (code === '16') return <VesselGuqin accent={accent}/>;
  return <VesselGeneric vessel={vessel} accent={accent}/>;
}

// 朱砂方印
function StampSeal({ size = 64, text = '借假\n修真', color = '#A82E1E' }) {
  const lines = text.split('\n');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <rect x="2" y="2" width="60" height="60" fill={color} rx="2"
            style={{ filter: 'url(#ink)' }}/>
      <rect x="2" y="2" width="60" height="60" fill={color} rx="2"/>
      <g style={{ fontFamily: '"Ma Shan Zheng", "ZCOOL XiaoWei", serif', fontSize: 20, fill: '#F4EFE6', fontWeight: 700 }}>
        {lines.map((ch, i) => (
          ch.split('').map((c, j) => (
            <text key={`${i}-${j}`}
                  x={i === 0 ? 18 + j*0 : 38 + j*0}
                  y={20 + j*22}
                  textAnchor="middle"
                  style={{ writingMode: 'vertical-rl' }}>
              {c}
            </text>
          ))
        ))}
      </g>
      {/* 朱砂的颗粒感 */}
      <rect x="2" y="2" width="60" height="60" fill="none" stroke="#F4EFE6" strokeWidth="0.5" opacity="0.3" rx="2"/>
    </svg>
  );
}

// 简单朱砂方印（字横排，更易读）
function SimpleStamp({ size = 56, chars = ['借','假','修','真'], color = '#A82E1E' }) {
  return (
    <div style={{
      width: size, height: size, background: color,
      display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr',
      placeItems: 'center', borderRadius: 2,
      fontFamily: '"Ma Shan Zheng", "ZCOOL XiaoWei", serif',
      color: '#F4EFE6', fontWeight: 700,
      fontSize: size * 0.36, lineHeight: 1,
      boxShadow: 'inset 0 0 0 1.5px rgba(244,239,230,0.25)',
      filter: 'contrast(1.05)',
    }}>
      {chars.map((c, i) => <span key={i} style={{ transform: 'translateY(-1px)' }}>{c}</span>)}
    </div>
  );
}

Object.assign(window, { VesselArt, VesselTea, VesselPaint, VesselGuqin, VesselGeneric, StampSeal, SimpleStamp });
