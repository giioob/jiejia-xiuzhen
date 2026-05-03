// screens-quiz.jsx — 答题页 + 加载页

function QuizScreen({ onComplete }) {
  const [idx, setIdx] = React.useState(0);
  // answers 用稀疏数组记录每题选项，便于回退后修改
  const [answers, setAnswers] = React.useState(() => Array(QUESTIONS.length).fill(null));
  const [transitioning, setTransitioning] = React.useState(false);
  const [pressed, setPressed] = React.useState(null);
  const [direction, setDirection] = React.useState('forward'); // 'forward' | 'back'

  const q = QUESTIONS[idx];
  const total = QUESTIONS.length;
  // 进度条 = 已答题数 / 总数（含当前题如果已经答过）
  const filledCount = answers.filter(a => a !== null).length;
  const progress = (Math.max(filledCount, idx) / total) * 100;
  // 当前题之前的选择（用于"上一题"回看时显示已选状态）
  const currentChoice = pressed ?? answers[idx];

  const choose = (choice) => {
    if (transitioning) return;
    setPressed(choice);
    setDirection('forward');
    setTransitioning(true);
    setTimeout(() => {
      const newAns = [...answers];
      newAns[idx] = choice;
      setAnswers(newAns);
      if (idx + 1 >= total) {
        // 全部回答完才能完成
        if (newAns.every(a => a !== null)) {
          onComplete(newAns);
          return;
        }
        // 找到下一个未答的题
        const nextUn = newAns.findIndex(a => a === null);
        setIdx(nextUn === -1 ? idx : nextUn);
      } else {
        setIdx(idx + 1);
      }
      setPressed(null);
      setTransitioning(false);
    }, 600);
  };

  const goBack = () => {
    if (transitioning || idx === 0) return;
    setDirection('back');
    setTransitioning(true);
    setTimeout(() => {
      setIdx(idx - 1);
      // 把上一题的选项回填到 pressed，让用户看到自己之前选的
      setPressed(answers[idx - 1]);
      setTransitioning(false);
    }, 400);
  };

  return (
    <div style={{
      width: '100%', height: '100%', background: PAPER,
      display: 'flex', flexDirection: 'column',
      paddingTop: 60, position: 'relative', overflow: 'hidden',
    }}>
      {/* 顶部 */}
      <div style={{ padding: '0 28px 0', display: 'flex',
                    alignItems: 'center', justifyContent: 'space-between' }}>
        <button
          onClick={goBack}
          disabled={idx === 0 || transitioning}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'none', border: 'none', padding: '4px 0',
            cursor: idx === 0 ? 'default' : 'pointer',
            opacity: idx === 0 ? 0.25 : 0.7,
            transition: 'opacity 0.3s',
            fontFamily: fontBody, fontSize: 12, color: INK,
            letterSpacing: '0.18em',
          }}>
          <svg width="16" height="16" viewBox="0 0 22 22" fill="none">
            <path d="M14 5L7 11l7 6" stroke={INK} strokeWidth="1.4"
                  strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>上一题</span>
        </button>
        <div style={{
          fontFamily: fontSans, fontSize: 11, color: INK_MUTED,
          letterSpacing: '0.2em',
        }}>{String(idx + 1).padStart(2, '0')} / {total}</div>
      </div>

      {/* 进度条 */}
      <div style={{ padding: '14px 28px 0' }}>
        <div style={{
          width: '100%', height: 1, background: 'rgba(26,31,38,0.1)', position: 'relative',
        }}>
          <div style={{
            position: 'absolute', left: 0, top: 0, height: '100%',
            width: `${progress}%`,
            background: INK, transition: 'width 0.6s ease-out',
          }}/>
        </div>
      </div>

      {/* 题目区 */}
      <div style={{
        flex: 1, padding: '0 32px', display: 'flex',
        flexDirection: 'column', justifyContent: 'center',
        opacity: transitioning ? 0 : 1,
        transform: transitioning ? 'translateY(-12px)' : 'translateY(0)',
        transition: 'all 0.5s ease-out',
      }} key={idx}>
        {/* 题号印 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <div style={{
            width: 28, height: 28,
            border: `1px solid ${VERMILION}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: VERMILION, fontFamily: fontBrush, fontSize: 14,
          }}>{idx + 1}</div>
          <div style={{
            fontFamily: fontSans, fontSize: 11, color: INK_MUTED,
            letterSpacing: '0.3em',
          }}>第 {['一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六'][idx]} 问</div>
        </div>

        <h2 style={{
          fontFamily: fontBody, fontSize: 21, color: INK,
          fontWeight: 500, lineHeight: 1.7, margin: 0,
          letterSpacing: '0.04em',
          animation: 'inkIn 0.7s ease-out',
        }}>{q.q}</h2>

        <div style={{ height: 48 }}/>

        {/* 选项 A */}
        <Option label="A" text={q.a.text}
                onClick={() => choose('a')}
                pressed={currentChoice === 'a'} />
        <div style={{ height: 16 }}/>
        <Option label="B" text={q.b.text}
                onClick={() => choose('b')}
                pressed={currentChoice === 'b'} />
      </div>

      {/* 底部留白 */}
      <div style={{ height: 60 }}/>
    </div>
  );
}

function Option({ label, text, onClick, pressed }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button onClick={onClick}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
      width: '100%', minHeight: 76, background: pressed ? PAPER_DEEP : PAPER,
      border: `1px solid ${pressed ? VERMILION : 'rgba(26,31,38,0.12)'}`,
      borderRadius: 4, padding: '18px 20px 18px 24px',
      display: 'flex', alignItems: 'center', gap: 16,
      cursor: 'pointer', textAlign: 'left',
      transition: 'all 0.3s ease',
      position: 'relative',
      boxShadow: hover && !pressed ? '0 2px 12px rgba(26,31,38,0.06)' : 'none',
    }}>
      {pressed && (
        <div style={{
          position: 'absolute', left: -4, top: '50%', transform: 'translateY(-50%)',
          width: 8, height: 8, borderRadius: '50%', background: VERMILION,
          animation: 'dot 0.3s ease-out',
        }}/>
      )}
      <span style={{
        fontFamily: fontBrush, fontSize: 26, color: pressed ? VERMILION : INK_MUTED,
        opacity: pressed ? 1 : 0.5, lineHeight: 1, transition: 'all 0.3s',
        flexShrink: 0, width: 24,
      }}>{label}</span>
      <span style={{
        fontFamily: fontBody, fontSize: 15, color: INK_2,
        lineHeight: 1.6, letterSpacing: '0.02em', flex: 1,
      }}>{text}</span>
    </button>
  );
}

// ─────────────────────────────────────────────
// 加载页
// ─────────────────────────────────────────────
function LoadingScreen({ onDone }) {
  const [step, setStep] = React.useState(0);
  const messages = [
    '正在为你寻找最契合的雅器',
    '解析你的四象维度',
    '比对十六雅器谱系',
  ];

  React.useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 1400);
    const t2 = setTimeout(() => setStep(2), 2600);
    const t3 = setTimeout(() => onDone(), 3800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  // 墨点散落
  const dots = React.useMemo(() => Array.from({ length: 28 }, (_, i) => ({
    x: Math.random() * 100, y: Math.random() * 100,
    size: Math.random() * 4 + 1, delay: Math.random() * 2,
  })), []);

  return (
    <div style={{
      width: '100%', height: '100%', background: PAPER,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* 墨点散落 */}
      {dots.map((d, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${d.x}%`, top: `${d.y}%`,
          width: d.size, height: d.size, borderRadius: '50%',
          background: INK, opacity: 0,
          animation: `dotDrift 3s ease-out ${d.delay}s forwards`,
        }}/>
      ))}

      {/* 中央水墨晕染 */}
      <div style={{
        width: 120, height: 120, position: 'relative',
        marginBottom: 48,
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(circle, rgba(26,31,38,0.85) 0%, rgba(26,31,38,0.4) 30%, transparent 65%)',
          animation: 'pulse 2.4s ease-in-out infinite',
          borderRadius: '50%',
        }}/>
        <div style={{
          position: 'absolute', inset: '20%',
          background: 'radial-gradient(circle, rgba(168,46,30,0.5) 0%, transparent 60%)',
          animation: 'pulse 2.4s ease-in-out 0.4s infinite',
          borderRadius: '50%',
        }}/>
      </div>

      <div style={{
        fontFamily: fontBody, fontSize: 16, color: INK,
        letterSpacing: '0.15em', marginBottom: 14, textAlign: 'center',
        minHeight: 24,
      }} key={step}>
        <span style={{ animation: 'inkIn 0.6s ease-out' }}>{messages[step]}</span>
      </div>

      <div style={{ display: 'flex', gap: 6 }}>
        {[0,1,2].map(i => (
          <div key={i} style={{
            width: 4, height: 4, background: INK, borderRadius: '50%',
            opacity: 0.3, animation: `dotPulse 1.4s ease-in-out ${i*0.2}s infinite`,
          }}/>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { QuizScreen, LoadingScreen });
