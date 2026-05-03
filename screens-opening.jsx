// screens.jsx — 各个屏幕组件

const PAPER = '#F4EFE6';
const PAPER_DEEP = '#EDE5D4';
const INK = '#1A1F26';
const INK_2 = '#2E3640';
const INK_MUTED = '#6B6F76';
const VERMILION = '#A82E1E';

// 字体栈
const fontTitle = '"Noto Serif SC", "FZQingKeBenYueSong", "STSongti-SC", serif';
const fontBody = '"Noto Serif SC", "Songti SC", serif';
const fontSans = '"Noto Sans SC", -apple-system, system-ui, sans-serif';
const fontBrush = '"Ma Shan Zheng", "ZCOOL XiaoWei", "Noto Serif SC", serif';

// ─────────────────────────────────────────────
// 隐私协议弹窗
// ─────────────────────────────────────────────
function PrivacySheet({ onAgree }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, background: 'rgba(26,31,38,0.4)',
      display: 'flex', alignItems: 'flex-end', zIndex: 100,
      animation: 'fadeIn 0.4s ease-out',
    }}>
      <div style={{
        width: '100%', background: PAPER, borderRadius: '20px 20px 0 0',
        padding: '32px 28px 40px', animation: 'slideUp 0.5s ease-out',
      }}>
        <div style={{
          width: 36, height: 4, background: 'rgba(26,31,38,0.15)',
          borderRadius: 2, margin: '0 auto 24px',
        }}/>
        <h3 style={{
          fontFamily: fontTitle, fontSize: 22, fontWeight: 500,
          color: INK, margin: '0 0 8px', letterSpacing: '0.05em',
        }}>在开始之前</h3>
        <p style={{
          fontFamily: fontBody, fontSize: 13, color: INK_MUTED,
          margin: '0 0 24px', lineHeight: 1.7,
        }}>这是一份完全心理学测试，与命理无关。</p>

        <div style={{ marginBottom: 24 }}>
          {[
            { icon: '✓', text: '你的微信昵称与头像（用于生成专属海报）', color: VERMILION },
            { icon: '✓', text: '你的 16 道答题选项', color: VERMILION },
          ].map((it, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 10, alignItems: 'flex-start' }}>
              <span style={{ color: it.color, fontSize: 14, marginTop: 1, fontWeight: 600 }}>{it.icon}</span>
              <span style={{ fontFamily: fontBody, fontSize: 14, color: INK_2, lineHeight: 1.6 }}>{it.text}</span>
            </div>
          ))}
          <div style={{ height: 1, background: 'rgba(26,31,38,0.08)', margin: '14px 0' }}/>
          {[
            '不收集你的生日 / 姓名 / 性别',
            '不收集你的出生地 / 八字',
            '不会推送、不会骚扰',
          ].map((t, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 8, alignItems: 'flex-start' }}>
              <span style={{ color: 'rgba(26,31,38,0.3)', fontSize: 14, marginTop: 1 }}>×</span>
              <span style={{ fontFamily: fontBody, fontSize: 13, color: INK_MUTED, lineHeight: 1.6 }}>{t}</span>
            </div>
          ))}
        </div>

        <button onClick={onAgree} style={{
          width: '100%', height: 50, background: INK, color: PAPER,
          border: 'none', borderRadius: 4,
          fontFamily: fontBody, fontSize: 16, letterSpacing: '0.3em',
          cursor: 'pointer', paddingLeft: '0.3em',
        }}>我 同 意</button>
        <p style={{
          textAlign: 'center', fontFamily: fontSans, fontSize: 11,
          color: INK_MUTED, marginTop: 14, opacity: 0.7,
        }}>点击即视为同意《用户协议》与《隐私政策》</p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 开场页
// ─────────────────────────────────────────────
function OpeningScreen({ onStart, inviter }) {
  const [inkSpread, setInkSpread] = React.useState(false);
  React.useEffect(() => { setTimeout(() => setInkSpread(true), 100); }, []);

  return (
    <div style={{
      width: '100%', height: '100%', background: PAPER,
      position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      paddingTop: 80, paddingBottom: 40,
    }}>
      {/* 水墨晕染背景 */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%',
        width: 400, height: 400, transform: 'translate(-50%, -50%)',
        background: 'radial-gradient(circle, rgba(26,31,38,0.06) 0%, rgba(26,31,38,0.02) 40%, transparent 70%)',
        opacity: inkSpread ? 1 : 0,
        transition: 'opacity 1.5s ease-out',
        pointerEvents: 'none',
      }}/>

      {/* 顶部出品方商标 */}
      <div style={{
        textAlign: 'center', fontFamily: fontTitle, fontSize: 12,
        color: INK, letterSpacing: '0.4em', opacity: 0.6,
        fontWeight: 500,
      }}>久 畹 兰　出 品</div>

      {/* 主标题 */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center',
                    padding: '0 32px', position: 'relative', zIndex: 2 }}>
        <div style={{
          fontFamily: fontBrush, fontSize: 72, color: INK,
          lineHeight: 1.1, letterSpacing: '0.08em', textAlign: 'center',
          opacity: inkSpread ? 1 : 0,
          transform: inkSpread ? 'translateY(0)' : 'translateY(8px)',
          transition: 'all 1.2s ease-out 0.3s',
          fontWeight: 400,
        }}>
          <div>借假</div>
          <div style={{ marginTop: -8 }}>修真</div>
        </div>

        <div style={{
          width: 1, height: 28, background: INK, opacity: 0.3,
          margin: '24px 0',
        }}/>

        <p style={{
          fontFamily: fontBody, fontSize: 13, color: INK_MUTED,
          letterSpacing: '0.25em', margin: 0, textAlign: 'center',
          opacity: inkSpread ? 1 : 0, transition: 'opacity 1s ease-out 0.8s',
        }}>东方文化人格模型</p>
        <p style={{
          fontFamily: fontBody, fontSize: 13, color: INK_MUTED,
          letterSpacing: '0.25em', margin: '6px 0 0', textAlign: 'center',
          opacity: inkSpread ? 1 : 0, transition: 'opacity 1s ease-out 0.9s',
        }}>十六雅器人格测试</p>

        <div style={{ height: 64 }}/>

        {inviter && (
          <div style={{
            background: 'rgba(168,46,30,0.06)', border: '1px solid rgba(168,46,30,0.18)',
            borderRadius: 4, padding: '12px 18px', marginBottom: 24,
            fontFamily: fontBody, fontSize: 13, color: INK_2, textAlign: 'center',
            lineHeight: 1.6, maxWidth: 280,
          }}>
            <span style={{ color: VERMILION }}>{inviter}</span> 是「煮雪烹茶」型，
            <br/>她想测一下你是不是她的磁石型
          </div>
        )}

        <p style={{
          fontFamily: fontBody, fontSize: 15, color: INK_2,
          textAlign: 'center', lineHeight: 1.9, margin: '0 0 48px',
          letterSpacing: '0.08em', maxWidth: 260,
          opacity: inkSpread ? 1 : 0, transition: 'opacity 1s ease-out 1.1s',
        }}>16 道题　4 分钟<br/>找到属于你的那一器</p>
      </div>

      {/* 开始按钮 */}
      <div style={{ padding: '0 40px', position: 'relative', zIndex: 2,
                    opacity: inkSpread ? 1 : 0, transition: 'opacity 1s ease-out 1.3s' }}>
        <button onClick={onStart} style={{
          width: '100%', height: 52, background: INK, color: PAPER,
          border: 'none', borderRadius: 2,
          fontFamily: fontBody, fontSize: 15, letterSpacing: '0.5em',
          cursor: 'pointer', paddingLeft: '0.5em',
        }}>开 始 测 试</button>
        <p style={{
          textAlign: 'center', fontFamily: fontBody, fontSize: 12,
          color: INK_MUTED, marginTop: 20, opacity: 0.7, letterSpacing: '0.32em',
        }}>当世界都在演戏　愿你活得真实</p>
      </div>
    </div>
  );
}

Object.assign(window, { PrivacySheet, OpeningScreen,
  PAPER, PAPER_DEEP, INK, INK_2, INK_MUTED, VERMILION,
  fontTitle, fontBody, fontSans, fontBrush });
