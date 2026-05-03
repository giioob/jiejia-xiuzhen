// screens-result.jsx — 结果页（海报 + 性格速写 + 真实/演戏 + 古人/磁石 + 工具栏 + CTA）

function ResultScreen({ result, onRestart, onShare, posterVariant = 'centered' }) {
  const { type, dims } = result;
  const magnet = TYPES[type.magnet];
  const [stamped, setStamped] = React.useState(false);
  const [textIn, setTextIn] = React.useState(false);
  const scrollRef = React.useRef(null);

  React.useEffect(() => {
    setTimeout(() => setStamped(true), 600);
    setTimeout(() => setTextIn(true), 200);
  }, []);

  return (
    <div style={{
      width: '100%', height: '100%', background: PAPER,
      position: 'relative', display: 'flex', flexDirection: 'column',
    }}>
      <div ref={scrollRef} style={{
        flex: 1, overflow: 'auto', position: 'relative',
        WebkitOverflowScrolling: 'touch',
      }}>
      {/* 海报区 */}
      <PosterCard type={type} stamped={stamped} textIn={textIn} variant={posterVariant} dims={dims}/>

      {/* 邀请互测 — 主动钩子，紧跟海报后 */}
      <InviteHero type={type} magnet={magnet} onShare={onShare}/>

      {/* 性格速写 */}
      <Section title="你是这样的人">
        <p style={{
          fontFamily: fontBody, fontSize: 15, color: INK_2,
          lineHeight: 2, letterSpacing: '0.03em', margin: 0, textWrap: 'pretty',
        }}>{type.sketch}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 22 }}>
          {type.keywords.map((k, i) => (
            <span key={i} style={{
              fontFamily: fontSans, fontSize: 11, color: INK_2,
              background: 'rgba(26,31,38,0.05)',
              padding: '6px 12px', borderRadius: 999,
              letterSpacing: '0.05em',
            }}>{k}</span>
          ))}
        </div>
      </Section>

      {/* 真实面 vs 演戏面 */}
      <FaceCompare type={type}/>

      {/* 古人 + 磁石型 */}
      <Section title="与你最像的古人">
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <PersonSilhouette/>
          <div style={{ flex: 1 }}>
            <div style={{
              fontFamily: fontTitle, fontSize: 22, color: INK,
              marginBottom: 8, letterSpacing: '0.1em',
            }}>{type.ancient?.name || '陶渊明'}</div>
            <p style={{
              fontFamily: fontBody, fontSize: 13, color: INK_MUTED,
              lineHeight: 1.8, margin: 0,
            }}>{type.ancient?.why || '一笔写心，一日过千年。她的安静里，藏着这世上最稳的力量。'}</p>
          </div>
        </div>
      </Section>

      <Section title="与你最互补的磁石型">
        <div style={{
          background: `linear-gradient(135deg, ${magnet.accent}10, ${magnet.accent}04)`,
          border: `1px solid ${magnet.accent}25`,
          padding: '20px 22px', borderRadius: 4,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
            <div style={{
              width: 44, height: 44, background: magnet.accent,
              color: PAPER, fontFamily: fontBrush, fontSize: 28,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: 2, lineHeight: 1,
            }}>{magnet.vessel}</div>
            <div>
              <div style={{
                fontFamily: fontTitle, fontSize: 19, color: INK, letterSpacing: '0.08em',
              }}>{magnet.label}</div>
              <div style={{
                fontFamily: fontSans, fontSize: 11, color: INK_MUTED,
                letterSpacing: '0.2em', marginTop: 2,
              }}>{magnet.dims}</div>
            </div>
          </div>
          <p style={{
            fontFamily: fontBody, fontSize: 13, color: INK_2,
            lineHeight: 1.8, margin: 0, fontStyle: 'italic',
          }}>"{magnet.quote}"</p>
        </div>
      </Section>

      {/* 公众号 CTA */}
      <DeepReportCTA type={type}/>

      {/* 底部留白给吸底栏 */}
      <div style={{ height: 40 }}/>
      </div>

      {/* 吸底栏 — 在 scroll 容器外，真正粘底 */}
      <ShareBar type={type} onShare={onShare} onRestart={onRestart}/>
    </div>
  );
}

// 海报卡 — 居中版式（可有变体）
function PosterCard({ type, stamped, textIn, variant, dims }) {
  return (
    <div style={{ padding: '32px 24px 8px', position: 'relative' }}>
      <div style={{
        width: '100%', aspectRatio: '9/14',
        background: PAPER, position: 'relative', overflow: 'hidden',
        boxShadow: '0 30px 60px -20px rgba(26,31,38,0.18), 0 0 0 1px rgba(26,31,38,0.06)',
        borderRadius: 2,
      }}>
        {/* 米白底纹 */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(ellipse 80% 60% at 50% 30%, ${PAPER} 0%, ${PAPER_DEEP} 100%)`,
          opacity: 0.7,
        }}/>
        {/* 雅器主视觉 */}
        <div style={{
          position: 'absolute',
          ...(variant === 'centered'
              ? { top: '8%', left: '12%', right: '12%', height: '42%' }
              : variant === 'left'
              ? { top: '10%', left: '4%', width: '52%', height: '38%' }
              : { top: '6%', left: '20%', right: '20%', height: '44%' }),
          opacity: 0.92,
        }}>
          <VesselArt code={type.code} vessel={type.vessel} accent={type.accent}/>
        </div>

        {/* 顶部 logo */}
        <div style={{
          position: 'absolute', top: 16, left: 0, right: 0, textAlign: 'center',
          fontFamily: fontSans, fontSize: 9, color: INK_MUTED,
          letterSpacing: '0.5em', opacity: 0.6,
        }}>借　假　修　真</div>

        {/* 四字人设大字 */}
        <div style={{
          position: 'absolute',
          bottom: '36%', left: 24, right: 24,
          textAlign: variant === 'left' ? 'left' : 'center',
          opacity: textIn ? 1 : 0,
          transform: textIn ? 'translateY(0)' : 'translateY(8px)',
          transition: 'all 1s ease-out 0.4s',
        }}>
          <div style={{
            fontFamily: fontBrush, fontSize: 52, color: INK,
            lineHeight: 1.05, letterSpacing: '0.12em', fontWeight: 400,
          }}>{type.label}</div>
        </div>

        {/* 雅器单字 印章风 — 朱砂方印感，配落款竖排小字 */}
        <div style={{
          position: 'absolute',
          bottom: '21%', left: variant === 'left' ? 24 : '50%',
          transform: variant === 'left' ? 'none' : 'translateX(-50%)',
          opacity: textIn ? 1 : 0,
          transition: 'opacity 0.8s ease-out 0.7s',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          {/* 朱砂方印 — 双层边框 + 微旋 + 噪点感 */}
          <div style={{
            position: 'relative',
            width: 60, height: 60,
            background: VERMILION,
            color: PAPER,
            fontFamily: fontBrush, fontSize: 42,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            lineHeight: 1, fontWeight: 500,
            transform: 'rotate(-2deg)',
            boxShadow: `inset 0 0 0 2px ${PAPER}, inset 0 0 0 3px ${VERMILION}, 0 1px 0 rgba(0,0,0,0.05)`,
            // 篆刻斑驳感
            backgroundImage: `radial-gradient(circle at 20% 30%, transparent 0.5px, ${VERMILION} 1px), radial-gradient(circle at 70% 60%, transparent 0.5px, ${VERMILION} 1px)`,
          }}>
            <span style={{ position: 'relative', zIndex: 1 }}>{type.vessel}</span>
          </div>
          {/* 落款竖排小字 */}
          <div style={{
            writingMode: 'vertical-rl',
            fontFamily: fontBody, fontSize: 9, color: INK_MUTED,
            letterSpacing: '0.4em', lineHeight: 1.3, opacity: 0.65,
            height: 60, display: 'flex', alignItems: 'flex-end',
          }}>第 {type.code} 器</div>
        </div>

        {/* 金句 */}
        <div style={{
          position: 'absolute',
          bottom: '11%', left: 24, right: 24, textAlign: 'center',
          fontFamily: fontBody, fontSize: 13, color: INK_2,
          letterSpacing: '0.18em', lineHeight: 1.7,
          opacity: textIn ? 1 : 0,
          transition: 'opacity 0.8s ease-out 1s',
        }}>「 {type.quote} 」</div>

        {/* 底部维度 + 节气 */}
        <div style={{
          position: 'absolute', bottom: 10, left: 12, right: 12,
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          fontFamily: fontSans, fontSize: 9, color: INK_MUTED,
          letterSpacing: '0.15em', opacity: 0.55,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <img src="assets/logo-text.png" alt="久畹兰"
                 style={{ height: 12, width: 'auto', opacity: 0.7 }}/>
            <span style={{ opacity: 0.6 }}>·</span>
            <span>{type.dims}</span>
          </div>
          <div style={{ writingMode: 'vertical-rl', lineHeight: 1.4 }}>丙午·谷雨</div>
        </div>

        {/* 朱砂方印 — 盖章动效 */}
        <div style={{
          position: 'absolute', top: 18, right: 18,
          opacity: stamped ? 1 : 0,
          transform: stamped ? 'scale(1) rotate(-6deg)' : 'scale(2.2) rotate(20deg)',
          transition: 'all 0.4s cubic-bezier(0.5, 0, 0.5, 1)',
        }}>
          <SimpleStamp size={42} chars={['借','假','修','真']}/>
        </div>
      </div>
      {/* 海报下方提示 */}
      <p style={{
        textAlign: 'center', fontFamily: fontSans, fontSize: 10,
        color: INK_MUTED, marginTop: 14, opacity: 0.55, letterSpacing: '0.2em',
      }}>长按图片保存到相册</p>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ padding: '36px 32px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
        <div style={{ width: 18, height: 1, background: INK, opacity: 0.5 }}/>
        <h3 style={{
          fontFamily: fontTitle, fontSize: 14, fontWeight: 500,
          color: INK, margin: 0, letterSpacing: '0.3em',
        }}>{title}</h3>
      </div>
      {children}
    </div>
  );
}

function FaceCompare({ type }) {
  return (
    <div style={{ padding: '36px 28px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, padding: '0 4px' }}>
        <div style={{ width: 18, height: 1, background: INK, opacity: 0.5 }}/>
        <h3 style={{
          fontFamily: fontTitle, fontSize: 14, fontWeight: 500,
          color: INK, margin: 0, letterSpacing: '0.3em',
        }}>借假　修真</h3>
      </div>
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr auto 1fr',
        gap: 0, alignItems: 'stretch',
      }}>
        {/* 演戏面 */}
        <div style={{ padding: '8px 14px 8px 4px' }}>
          <div style={{
            fontFamily: fontSans, fontSize: 10, color: INK_MUTED,
            letterSpacing: '0.4em', marginBottom: 14, opacity: 0.7,
          }}>演 戏 面</div>
          <p style={{
            fontFamily: fontBody, fontSize: 13, color: INK_MUTED,
            lineHeight: 1.9, margin: 0, letterSpacing: '0.02em',
          }}>{type.fake}</p>
        </div>

        {/* 中央分割 */}
        <div style={{
          width: 1, background: 'rgba(26,31,38,0.15)',
          position: 'relative', margin: '0 4px',
        }}>
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 8, height: 8, borderRadius: '50%',
            background: VERMILION,
          }}/>
        </div>

        {/* 真实面 */}
        <div style={{ padding: '8px 4px 8px 14px' }}>
          <div style={{
            fontFamily: fontSans, fontSize: 10, color: VERMILION,
            letterSpacing: '0.4em', marginBottom: 14,
          }}>真 实 面</div>
          <p style={{
            fontFamily: fontBody, fontSize: 13, color: INK,
            lineHeight: 1.9, margin: 0, letterSpacing: '0.02em', fontWeight: 500,
          }}>{type.real}</p>
        </div>
      </div>
    </div>
  );
}

function PersonSilhouette() {
  return (
    <svg width="60" height="80" viewBox="0 0 60 80" style={{ flexShrink: 0 }}>
      {/* 极简一笔速写 */}
      <g stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* 头 */}
        <ellipse cx="30" cy="18" rx="11" ry="13"/>
        {/* 发髻 */}
        <path d="M 30 6 Q 36 2 38 7"/>
        {/* 身体（一笔走起） */}
        <path d="M 18 32 Q 14 50 18 70 L 42 70 Q 46 50 42 32 Q 38 28 30 28 Q 22 28 18 32 Z" fill={INK} fillOpacity="0.08"/>
        {/* 衣领 */}
        <path d="M 24 32 L 30 38 L 36 32"/>
        {/* 袖 */}
        <path d="M 18 40 Q 8 48 12 60"/>
      </g>
    </svg>
  );
}

function DeepReportCTA({ type }) {
  return (
    <div style={{ padding: '48px 28px 0' }}>
      <div style={{
        height: 1, background: 'rgba(26,31,38,0.1)', marginBottom: 28,
      }}/>
      <div style={{
        fontFamily: fontTitle, fontSize: 18, color: INK,
        letterSpacing: '0.1em', marginBottom: 20, fontWeight: 500,
      }}>你只看到了 30% 的自己</div>

      <div style={{ marginBottom: 24 }}>
        {[
          '你的天赋边界与阴影面',
          '你在亲密关系里的"假"与"真"',
          '与你共振、互补、相杀的型号图谱',
          '一份只属于你的修真路径',
        ].map((t, i) => (
          <div key={i} style={{
            display: 'flex', gap: 14, marginBottom: 12, alignItems: 'flex-start',
          }}>
            <div style={{
              width: 5, height: 5, borderRadius: '50%', background: VERMILION,
              marginTop: 9, flexShrink: 0,
            }}/>
            <span style={{
              fontFamily: fontBody, fontSize: 13, color: INK_2, lineHeight: 1.8,
            }}>{t}</span>
          </div>
        ))}
      </div>

      {/* 公众号二维码 — 久畹兰品牌一体化卡片 */}
      <div style={{
        background: PAPER_DEEP, padding: '28px 24px 26px',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        borderRadius: 2,
      }}>
        {/* 顶部品牌标识 */}
        <img src="assets/logo-full.png" alt="久畹兰"
             style={{ height: 64, width: 'auto', opacity: 0.95, marginBottom: 6 }}/>
        <div style={{
          fontFamily: fontBody, fontSize: 10, color: INK_MUTED,
          letterSpacing: '0.4em', opacity: 0.7, marginBottom: 22,
        }}>东 方 文 化 · 借 假 修 真</div>

        {/* 二维码 */}
        <div style={{
          width: 130, height: 130, background: PAPER,
          padding: 6, boxShadow: '0 1px 0 rgba(26,31,38,0.06)',
          marginBottom: 14,
        }}>
          <img src="qr-oa.jpg" alt="公众号二维码"
               style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }}/>
        </div>

        {/* 扫码引导 */}
        <div style={{
          fontFamily: fontBody, fontSize: 13, color: INK,
          textAlign: 'center', letterSpacing: '0.1em',
        }}>扫码关注，回复 <span style={{ color: VERMILION, fontWeight: 600 }}>「{type.vessel}」</span> 解锁完整版</div>
      </div>

      <p style={{
        textAlign: 'center', fontFamily: fontBody, fontSize: 12,
        color: INK_MUTED, marginTop: 24, fontStyle: 'italic',
        lineHeight: 1.8, letterSpacing: '0.05em',
      }}>不必着急。<br/>但你心里那句『我想看完』，是真的。</p>
    </div>
  );
}

function ShareBar({ type, onShare, onRestart }) {
  return (
    <div style={{
      flexShrink: 0,
      background: INK,
      borderTop: `1px solid ${INK_2}`,
      padding: '10px 6px 14px',
      display: 'flex', justifyContent: 'space-around', alignItems: 'center',
      boxShadow: '0 -8px 24px rgba(0,0,0,0.25)',
    }}>
      {[
        { icon: 'copy', label: '选文案', onClick: () => onShare('copy') },
        { icon: 'invite', label: '测互补', onClick: () => onShare('invite'), accent: true },
        { icon: 'save', label: '存海报', onClick: () => onShare('save') },
        { icon: 'restart', label: '重测', onClick: onRestart },
      ].map((b, i) => (
        <button key={i} onClick={b.onClick} style={{
          flex: 1, background: 'none', border: 'none',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
          cursor: 'pointer', padding: '8px 4px',
          position: 'relative',
        }}>
          {b.accent && (
            <div style={{
              position: 'absolute', top: 6, right: '50%', marginRight: -22,
              width: 6, height: 6, borderRadius: '50%', background: VERMILION,
            }}/>
          )}
          <ShareIconLight name={b.icon} accent={b.accent}/>
          <span style={{
            fontFamily: fontSans, fontSize: 11, color: b.accent ? '#FFE4C4' : PAPER,
            letterSpacing: '0.2em', opacity: b.accent ? 1 : 0.85,
          }}>{b.label}</span>
        </button>
      ))}
    </div>
  );
}

function ShareIconLight({ name, accent }) {
  const stroke = accent ? '#FFE4C4' : PAPER;
  const props = { width: 22, height: 22, fill: 'none', stroke, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (name === 'copy') return <svg {...props}><rect x="6" y="3" width="12" height="14" rx="1"/><path d="M3 7v11a1 1 0 0 0 1 1h10"/></svg>;
  if (name === 'invite') return <svg {...props}><circle cx="11" cy="8" r="3"/><path d="M5 19c0-3 3-5 6-5s6 2 6 5"/><path d="M16 5l3 3M16 8l3-3"/></svg>;
  if (name === 'save') return <svg {...props}><rect x="3" y="3" width="16" height="16" rx="1"/><path d="M7 11l4 4 4-4M11 5v10"/></svg>;
  if (name === 'restart') return <svg {...props}><path d="M3 11a8 8 0 0 1 14-5"/><path d="M17 3v4h-4"/><path d="M19 11a8 8 0 0 1-14 5"/><path d="M5 19v-4h4"/></svg>;
  return null;
}

function ShareIcon({ name }) {
  const props = { width: 22, height: 22, fill: 'none', stroke: INK, strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (name === 'copy') return <svg {...props}><rect x="6" y="3" width="12" height="14" rx="1"/><path d="M3 7v11a1 1 0 0 0 1 1h10"/></svg>;
  if (name === 'invite') return <svg {...props}><circle cx="11" cy="8" r="3"/><path d="M5 19c0-3 3-5 6-5s6 2 6 5"/><path d="M16 5l3 3M16 8l3-3"/></svg>;
  if (name === 'save') return <svg {...props}><rect x="3" y="3" width="16" height="16" rx="1"/><path d="M7 11l4 4 4-4M11 5v10"/></svg>;
  if (name === 'restart') return <svg {...props}><path d="M3 11a8 8 0 0 1 14-5"/><path d="M17 3v4h-4"/><path d="M19 11a8 8 0 0 1-14 5"/><path d="M5 19v-4h4"/></svg>;
  return null;
}

// 邀请互测 — 主动转发钩子（海报下方第一屏）
function InviteHero({ type, magnet, onShare }) {
  const [pressed, setPressed] = React.useState(false);
  return (
    <div style={{ padding: '20px 24px 4px' }}>
      {/* 上方文案区 */}
      <div style={{
        textAlign: 'center', marginBottom: 18,
      }}>
        {/* 你的型 × 磁石型 */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 14, marginBottom: 14,
        }}>
          <div style={{
            width: 40, height: 40, background: type.accent,
            color: PAPER, fontFamily: fontBrush, fontSize: 26,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            lineHeight: 1, flexShrink: 0,
          }}>{type.vessel}</div>
          <div style={{
            fontFamily: fontTitle, fontSize: 14, color: INK_MUTED,
            letterSpacing: '0.3em',
          }}>遇 见</div>
          <div style={{
            width: 40, height: 40,
            border: `1.5px dashed ${magnet.accent}`,
            color: magnet.accent, fontFamily: fontBrush, fontSize: 26,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            lineHeight: 1, flexShrink: 0,
          }}>?</div>
        </div>
        <p style={{
          fontFamily: fontBody, fontSize: 15, color: INK,
          lineHeight: 1.8, margin: '0 0 4px',
          letterSpacing: '0.05em',
        }}>谁是你的<span style={{ color: VERMILION }}>「{magnet.label}」</span>？</p>
        <p style={{
          fontFamily: fontBody, fontSize: 12, color: INK_MUTED,
          lineHeight: 1.7, margin: 0, letterSpacing: '0.08em',
        }}>把测试发给 ta，看看是不是那个刚刚好的人</p>
      </div>

      {/* 双按钮 — 并排小尺寸，融入整体克制美学 */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'stretch' }}>
        {/* 主按钮 — 红，但克制 */}
        <button
          onClick={() => onShare('invite')}
          onMouseDown={() => setPressed(true)}
          onMouseUp={() => setPressed(false)}
          onMouseLeave={() => setPressed(false)}
          onTouchStart={() => setPressed(true)}
          onTouchEnd={() => setPressed(false)}
          style={{
            flex: 1.4, height: 44,
            background: pressed ? '#8C2516' : VERMILION,
            color: PAPER,
            border: 'none', borderRadius: 22,
            fontFamily: fontBody, fontSize: 13, letterSpacing: '0.28em',
            cursor: 'pointer', paddingLeft: '0.28em', fontWeight: 500,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            boxShadow: pressed
              ? 'inset 0 1px 3px rgba(0,0,0,0.25)'
              : '0 4px 14px -4px rgba(168,46,30,0.4), inset 0 1px 0 rgba(255,255,255,0.15)',
            transform: pressed ? 'translateY(1px)' : 'translateY(0)',
            transition: 'all 0.15s ease-out',
        }}>
          <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
            <circle cx="6" cy="11" r="2.2" stroke={PAPER} strokeWidth="1.5"/>
            <circle cx="16" cy="6" r="2.2" stroke={PAPER} strokeWidth="1.5"/>
            <circle cx="16" cy="16" r="2.2" stroke={PAPER} strokeWidth="1.5"/>
            <path d="M8 10l6-3M8 12l6 3" stroke={PAPER} strokeWidth="1.5"/>
          </svg>
          <span>邀 ta 来对照</span>
        </button>

        {/* 次按钮 — 描边胶囊 */}
        <button onClick={() => onShare('copy')} style={{
          flex: 1, height: 44,
          background: 'transparent',
          color: INK_2,
          border: `1px solid rgba(26,31,38,0.2)`,
          borderRadius: 22,
          fontFamily: fontBody, fontSize: 13, letterSpacing: '0.2em',
          cursor: 'pointer', paddingLeft: '0.2em',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = INK; e.currentTarget.style.color = INK; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(26,31,38,0.2)'; e.currentTarget.style.color = INK_2; }}>
          <svg width="13" height="13" viewBox="0 0 22 22" fill="none">
            <rect x="6" y="3" width="12" height="14" rx="1" stroke="currentColor" strokeWidth="1.4"/>
            <path d="M3 7v11a1 1 0 0 0 1 1h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
          <span>挑一句发朋友圈</span>
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { ResultScreen });
