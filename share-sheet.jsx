// share-sheet.jsx — 文案选择/邀请/保存 弹层

function ShareSheet({ kind, type, onClose }) {
  const [copiedIdx, setCopiedIdx] = React.useState(null);
  const magnet = TYPES[type.magnet];

  const fillCopy = (tpl) => tpl
    .replace(/\{label\}/g, type.label)
    .replace(/\{vessel\}/g, type.vessel)
    .replace(/\{quote\}/g, type.quote)
    .replace(/\{fake\}/g, type.fake)
    .replace(/\{magnetVessel\}/g, magnet.vessel)
    .replace(/\{magnetLabel\}/g, magnet.label);

  const handleCopy = (text, i) => {
    if (navigator.clipboard) navigator.clipboard.writeText(text).catch(()=>{});
    setCopiedIdx(i);
    setTimeout(() => setCopiedIdx(null), 1600);
  };

  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, background: 'rgba(26,31,38,0.4)',
      display: 'flex', alignItems: 'flex-end', zIndex: 200,
      animation: 'fadeIn 0.3s ease-out',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        width: '100%', background: PAPER, borderRadius: '20px 20px 0 0',
        padding: '20px 24px 32px', maxHeight: '78%',
        animation: 'slideUp 0.4s ease-out',
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{
          width: 36, height: 4, background: 'rgba(26,31,38,0.15)',
          borderRadius: 2, margin: '0 auto 18px',
        }}/>

        {kind === 'copy' && (
          <React.Fragment>
            <h3 style={{
              fontFamily: fontTitle, fontSize: 18, fontWeight: 500,
              color: INK, margin: '0 0 6px', letterSpacing: '0.15em',
            }}>选一句你想说的话</h3>
            <p style={{
              fontFamily: fontSans, fontSize: 11, color: INK_MUTED,
              margin: '0 0 20px', letterSpacing: '0.1em',
            }}>点击即复制 · 配上海报发出去</p>

            <div style={{ overflow: 'auto', marginRight: -8, paddingRight: 8 }}>
              {SHARE_COPIES.map((c, i) => {
                const text = fillCopy(c.text);
                const copied = copiedIdx === i;
                return (
                  <div key={i} onClick={() => handleCopy(text, i)} style={{
                    background: copied ? 'rgba(168,46,30,0.06)' : '#FBF7EE',
                    border: `1px solid ${copied ? VERMILION : 'rgba(26,31,38,0.08)'}`,
                    padding: '14px 16px', marginBottom: 10, borderRadius: 4,
                    cursor: 'pointer', transition: 'all 0.25s',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <span style={{
                        fontFamily: fontSans, fontSize: 10, color: VERMILION,
                        letterSpacing: '0.3em', background: 'rgba(168,46,30,0.08)',
                        padding: '2px 8px',
                      }}>{c.tag}</span>
                      <span style={{
                        fontFamily: fontSans, fontSize: 11,
                        color: copied ? VERMILION : INK_MUTED, letterSpacing: '0.1em',
                      }}>{copied ? '已复制 ✓' : '点击复制'}</span>
                    </div>
                    <p style={{
                      fontFamily: fontBody, fontSize: 13, color: INK_2,
                      lineHeight: 1.8, margin: 0, whiteSpace: 'pre-wrap',
                    }}>{text}</p>
                  </div>
                );
              })}
            </div>
          </React.Fragment>
        )}

        {kind === 'invite' && (
          <React.Fragment>
            <h3 style={{
              fontFamily: fontTitle, fontSize: 18, fontWeight: 500,
              color: INK, margin: '0 0 6px', letterSpacing: '0.15em',
            }}>测测谁是你的磁石型</h3>
            <p style={{
              fontFamily: fontSans, fontSize: 11, color: INK_MUTED,
              margin: '0 0 24px', letterSpacing: '0.1em',
            }}>把链接发给朋友 · 看 ta 是不是与你互补的那一器</p>

            <div style={{
              background: `linear-gradient(135deg, ${magnet.accent}12, ${magnet.accent}04)`,
              border: `1px solid ${magnet.accent}30`,
              padding: '24px 22px', borderRadius: 4, marginBottom: 20,
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: fontSans, fontSize: 11, color: INK_MUTED,
                letterSpacing: '0.3em', marginBottom: 12,
              }}>你的磁石型</div>
              <div style={{
                width: 64, height: 64, background: magnet.accent,
                color: PAPER, fontFamily: fontBrush, fontSize: 42,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 14px', lineHeight: 1,
              }}>{magnet.vessel}</div>
              <div style={{
                fontFamily: fontTitle, fontSize: 22, color: INK,
                letterSpacing: '0.15em', marginBottom: 8,
              }}>{magnet.label}</div>
              <p style={{
                fontFamily: fontBody, fontSize: 13, color: INK_2,
                lineHeight: 1.8, margin: 0, fontStyle: 'italic',
              }}>"{magnet.quote}"</p>
            </div>

            <div style={{
              background: PAPER_DEEP, padding: '14px 18px', borderRadius: 4,
              marginBottom: 16, fontFamily: fontBody, fontSize: 13,
              color: INK_2, lineHeight: 1.7,
            }}>
              我是「{type.label}」型，磁石型是<span style={{ color: VERMILION }}>{magnet.vessel}「{magnet.label}」</span>。<br/>
              4 分钟，看你是不是？
            </div>

            <button onClick={() => handleCopy(`我是「${type.label}」型，磁石型是${magnet.vessel}「${magnet.label}」。\n4 分钟，看你是不是？`, 99)} style={{
              width: '100%', height: 48, background: INK, color: PAPER,
              border: 'none', borderRadius: 2,
              fontFamily: fontBody, fontSize: 14, letterSpacing: '0.4em', cursor: 'pointer',
            }}>{copiedIdx === 99 ? '已 复 制 链 接 ✓' : '复 制 邀 请 链 接'}</button>
          </React.Fragment>
        )}

        {kind === 'save' && (
          <React.Fragment>
            <h3 style={{
              fontFamily: fontTitle, fontSize: 18, fontWeight: 500,
              color: INK, margin: '0 0 6px', letterSpacing: '0.15em',
            }}>保存你的雅器海报</h3>
            <p style={{
              fontFamily: fontSans, fontSize: 11, color: INK_MUTED,
              margin: '0 0 24px', letterSpacing: '0.1em',
            }}>两种方式都可以</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{
                background: '#FBF7EE', padding: '18px 20px', borderRadius: 4,
                border: '1px solid rgba(26,31,38,0.08)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <div style={{
                    width: 28, height: 28, background: INK, color: PAPER,
                    fontFamily: fontBrush, fontSize: 16,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>1</div>
                  <span style={{ fontFamily: fontTitle, fontSize: 15, color: INK, letterSpacing: '0.1em' }}>长按图片</span>
                </div>
                <p style={{ fontFamily: fontBody, fontSize: 12, color: INK_MUTED, margin: '0 0 0 40px', lineHeight: 1.7 }}>
                  在海报上长按 1 秒，选择"保存图片"
                </p>
              </div>
              <div style={{
                background: '#FBF7EE', padding: '18px 20px', borderRadius: 4,
                border: '1px solid rgba(26,31,38,0.08)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <div style={{
                    width: 28, height: 28, background: INK, color: PAPER,
                    fontFamily: fontBrush, fontSize: 16,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>2</div>
                  <span style={{ fontFamily: fontTitle, fontSize: 15, color: INK, letterSpacing: '0.1em' }}>截图保存</span>
                </div>
                <p style={{ fontFamily: fontBody, fontSize: 12, color: INK_MUTED, margin: '0 0 0 40px', lineHeight: 1.7 }}>
                  滑到海报区，截屏保存到相册
                </p>
              </div>
            </div>
          </React.Fragment>
        )}

        <button onClick={onClose} style={{
          marginTop: 20, height: 44, background: 'transparent', color: INK_MUTED,
          border: '1px solid rgba(26,31,38,0.15)', borderRadius: 2,
          fontFamily: fontSans, fontSize: 13, letterSpacing: '0.3em', cursor: 'pointer',
        }}>关 闭</button>
      </div>
    </div>
  );
}

Object.assign(window, { ShareSheet });
