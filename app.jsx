// app.jsx — 主壳：phase 路由（隐私 → 开场 → 答题 → 加载 → 结果）

function App() {
  const [phase, setPhase] = React.useState('privacy'); // privacy → opening → quiz → loading → result
  const [result, setResult] = React.useState(null);
  const [shareKind, setShareKind] = React.useState(null);

  // URL 参数：?type=10 直接跳到结果，?invite=A 显示邀请文案，?fast=1 跳过加载页
  const params = React.useMemo(() => new URLSearchParams(window.location.search), []);
  const forceType = params.get('type');
  const inviter = params.get('invite');
  const fast = params.get('fast') === '1';

  React.useEffect(() => {
    if (forceType && TYPES[forceType]) {
      setResult({ type: TYPES[forceType], dims: null });
      setPhase('result');
    }
  }, [forceType]);

  const handleAgree = () => setPhase('opening');
  const handleBegin = () => setPhase('quiz');
  const handleQuizDone = (answers) => {
    const r = scoreToType(answers);
    setResult(r);
    setPhase(fast ? 'result' : 'loading');
  };
  const handleLoaded = () => setPhase('result');
  const handleRestart = () => {
    setResult(null);
    setShareKind(null);
    setPhase('opening');
  };

  return (
    <div className="app-shell">
      <div className="app-screen">
        {phase === 'privacy' && (
          <React.Fragment>
            <OpeningScreen onStart={() => {}} inviter={inviter} />
            <PrivacySheet onAgree={handleAgree} />
          </React.Fragment>
        )}
        {phase === 'opening' && <OpeningScreen onStart={handleBegin} inviter={inviter} />}
        {phase === 'quiz' && <QuizScreen onComplete={handleQuizDone} />}
        {phase === 'loading' && <LoadingScreen onDone={handleLoaded} />}
        {phase === 'result' && result && (
          <ResultScreen
            result={result}
            onRestart={handleRestart}
            onShare={setShareKind}
            posterVariant="centered"
          />
        )}
        {shareKind && result && (
          <ShareSheet kind={shareKind} type={result.type} onClose={() => setShareKind(null)} />
        )}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
