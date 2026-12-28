import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Award, CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import { PageTransition } from '../../components/PageTransition';
import { SectionHeading } from '../../components/SectionHeading';
import { QUIZ_QUESTIONS } from '../../data/quiz';
import { useLearningProgress } from '../../hooks/useLearningProgress';
import { SkillLevel } from '../../types/cricket';

export function QuizPage() {
  const [level, setLevel] = useState<SkillLevel>('beginner');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  const { markModuleVisited, saveQuizScore, toggleModuleCompleted, progress } =
    useLearningProgress();

  const isCompleted = progress.completedModules.includes('quiz');

  useEffect(() => {
    markModuleVisited('quiz', 'Cricket Quiz', '/learn/quiz');
  }, [markModuleVisited]);

  useEffect(() => {
    if (finished) return;
    const t = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [finished]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const questions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => q.level === level),
    [level]
  );

  const currentQ = questions[currentIdx];
  const selectedOption = currentQ ? answers[currentQ.id] : undefined;
  const isAnswered = selectedOption !== undefined;

  const score = useMemo(
    () =>
      questions.reduce((acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc), 0),
    [questions, answers]
  );

  const handleSelectOption = (optIdx: number) => {
    if (!currentQ || isAnswered) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
  };

  const handleLevelChange = (newLevel: SkillLevel) => {
    setLevel(newLevel);
    setCurrentIdx(0);
    setAnswers({});
    setFinished(false);
    setElapsedSec(0);
  };

  const handleFinish = () => {
    setFinished(true);
    saveQuizScore(level, score, questions.length);
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setAnswers({});
    setFinished(false);
    setElapsedSec(0);
  };

  const progressPct = Math.round(((currentIdx + 1) / questions.length) * 100);

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            to="/learn"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00FF87] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Learning Hub</span>
          </Link>

          <button
            onClick={() => toggleModuleCompleted('quiz')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-mono transition-colors ${
              isCompleted
                ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                : 'glass-card border-white/15 text-slate-300 hover:border-[#00FF87]/50'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Module Completed' : 'Mark as Completed'}</span>
          </button>
        </div>

        <SectionHeading
          eyebrow="Interactive Cricket Quiz"
          title="Test Your Cricket Knowledge"
          description="52 curated questions across Beginner, Intermediate, and Advanced tiers—with instant explanations."
        />

        {/* Level Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {(['beginner', 'intermediate', 'advanced'] as SkillLevel[]).map((lvl) => {
              const count = QUIZ_QUESTIONS.filter((q) => q.level === lvl).length;
              const label = lvl === 'advanced' ? 'Expert' : lvl;
              return (
                <button
                  key={lvl}
                  onClick={() => handleLevelChange(lvl)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${
                    level === lvl
                      ? 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]'
                      : 'glass-card border-white/10 text-slate-300 hover:border-white/25'
                  }`}
                >
                  {label} ({count})
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card border border-white/10 font-mono text-xs text-[#F5C451]">
            <Clock className="w-4 h-4" />
            <span>{formatTimer(elapsedSec)}</span>
          </div>
        </div>

        {finished ? (
          <div className="glass-card rounded-3xl p-8 sm:p-10 text-center border border-[#F5C451]/35">
            <Award className="w-14 h-14 text-[#F5C451] mx-auto mb-4" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#00FF87]">
              {level} Level Complete
            </span>
            <h2 className="font-display text-4xl font-black text-white mt-2">
              {score} / {questions.length} Correct
            </h2>
            <p className="text-slate-300 mt-3 max-w-md mx-auto">
              Accuracy: {Math.round((score / questions.length) * 100)}%. Your score has been saved to your KnowCrics Learning Dashboard!
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00FF87] text-[#04070D] font-display font-bold text-sm hover:bg-emerald-300"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restart {level} Quiz</span>
              </button>
              <Link
                to="/learn"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-card border border-white/20 text-white font-display font-semibold text-sm hover:border-[#F5C451]"
              >
                <span>View Learning Dashboard</span>
              </Link>
            </div>
          </div>
        ) : (
          currentQ && (
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/15">
              {/* Progress & Score */}
              <div className="flex items-center justify-between text-xs font-mono mb-3">
                <span className="text-slate-400">
                  Question {currentIdx + 1} of {questions.length} • {currentQ.topic}
                </span>
                <span className="text-[#00FF87] font-bold">Score: {score}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden mb-6">
                <div
                  className="h-full bg-[#00FF87] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-6">
                {currentQ.question}
              </h2>

              <div className="space-y-3">
                {currentQ.options.map((opt, idx) => {
                  const isCorrect = idx === currentQ.correctIndex;
                  const isPicked = idx === selectedOption;
                  let btnStyle = 'bg-white/[0.03] border-white/10 text-slate-200 hover:border-white/30';
                  if (isAnswered) {
                    if (isCorrect) {
                      btnStyle = 'bg-[#00FF87]/15 border-[#00FF87] text-[#00FF87]';
                    } else if (isPicked) {
                      btnStyle = 'bg-red-500/15 border-red-500 text-red-300';
                    } else {
                      btnStyle = 'bg-white/[0.02] border-white/5 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left px-5 py-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${btnStyle}`}
                    >
                      <span className="text-sm sm:text-base">{opt}</span>
                      {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                      {isAnswered && isPicked && !isCorrect && (
                        <XCircle className="w-5 h-5 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mt-6 rounded-2xl bg-[#F5C451]/10 border border-[#F5C451]/30 p-4 text-sm text-slate-200">
                  <strong className="text-[#F5C451]">Explanation:</strong> {currentQ.explanation}
                </div>
              )}

              {/* Navigation */}
              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <button
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 rounded-xl border border-white/15 text-xs font-mono text-slate-300 disabled:opacity-40 hover:border-white/30"
                >
                  Previous
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleRestart}
                    className="px-4 py-2 rounded-xl border border-white/15 text-xs font-mono text-slate-400 hover:text-white"
                  >
                    Restart
                  </button>
                  {currentIdx < questions.length - 1 ? (
                    <button
                      onClick={() => setCurrentIdx((i) => i + 1)}
                      className="px-5 py-2 rounded-xl bg-[#00FF87] text-[#04070D] font-mono text-xs font-bold hover:bg-emerald-300"
                    >
                      Next Question
                    </button>
                  ) : (
                    <button
                      onClick={handleFinish}
                      className="px-5 py-2 rounded-xl bg-[#F5C451] text-[#04070D] font-mono text-xs font-bold hover:bg-amber-300"
                    >
                      Finish & Save Score
                    </button>
                  )}
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </PageTransition>
  );
}
