import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import cdanStudyPhoto from '../assets/images/cdan_adaptive_study_1797507430903.jpg';
import { BRAND, DIAGNOSTIC_QUESTIONS, Language } from '../data/naboriData';

interface CdanInteractiveProps {
  lang: Language;
}

export function CdanInteractive({ lang }: CdanInteractiveProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [imgError, setImgError] = useState(false);

  const currentQuestion = DIAGNOSTIC_QUESTIONS[currentIdx];
  const selectedOption = answers[currentQuestion.id];
  const hasAnsweredCurrent = selectedOption !== undefined;
  const totalAnswered = Object.keys(answers).length;
  const totalCorrect = DIAGNOSTIC_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  const handleSelectOption = (optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIdx(0);
  };

  return (
    <section id="cdan" className="border-b border-slate-200/80 bg-[#FAFBFD] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Stage: CDAN Platform & Ecosystem Overview */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[#254EDB]">
                {lang === 'es'
                  ? 'Ecosistema de Aprendizaje Adaptativo'
                  : 'Adaptive Learning Ecosystem'}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F2347] [text-wrap:balance]">
                {lang === 'es'
                  ? 'CDAN: Diagnóstico inteligente para College Board y SAT'
                  : 'CDAN: Adaptive prep for College Board & SAT'}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {lang === 'es'
                  ? 'Centro de Destrezas para el Aprendizaje NABORI. Identifica fortalezas por tema, practica sin límites con retroalimentación inmediata y refuerza cada sesión 1 a 1.'
                  : 'NABORI’s Skills Learning Center identifies topic-level gaps, delivers instant feedback, and connects directly with 1-on-1 coaching sessions.'}
              </p>

              <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
                {!imgError ? (
                  <img
                    src={cdanStudyPhoto}
                    alt={
                      lang === 'es'
                        ? 'Cuaderno de estudio matemático y tableta con gráficas de funciones'
                        : 'Study notebook and tablet displaying mathematical function graphs'
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="aspect-video w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-video items-center justify-center bg-slate-100 text-sm text-slate-500">
                    CDAN · Mathlab · PAA Prep
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={BRAND.ecosystem[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F2347] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E3A6E]"
              >
                {lang === 'es' ? 'Abrir plataforma CDAN' : 'Launch CDAN Platform'}
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
              <a
                href={BRAND.ecosystem[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#254EDB] whitespace-nowrap shrink-0 hover:underline"
              >
                {lang === 'es' ? 'Ir a PAA Prep' : 'Open PAA Prep'}
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Deck: Interactive 4-Question Diagnostic Sample */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F2347]">
                      {lang === 'es'
                        ? 'Muestra Interactiva de Práctica (4 ítems)'
                        : 'Interactive Practice Preview (4 items)'}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {currentQuestion.category[lang]}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 font-mono text-xs text-slate-600 tabular-nums">
                    <span>
                      {lang === 'es' ? 'Aciertos' : 'Score'}: {totalCorrect}/{DIAGNOSTIC_QUESTIONS.length}
                    </span>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex cursor-pointer items-center gap-1 font-sans text-xs font-semibold text-slate-600 hover:text-[#0F2347]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      {lang === 'es' ? 'Reiniciar' : 'Reset'}
                    </button>
                  </div>
                </div>

                {/* Question Step Tabs */}
                <div className="mt-5 flex items-center gap-1.5">
                  {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
                    const qAns = answers[q.id];
                    const isCurrent = idx === currentIdx;
                    let stateStyle = 'border-slate-200 bg-white text-slate-600 hover:border-slate-300';
                    if (isCurrent) {
                      stateStyle = 'border-[#254EDB] bg-[#254EDB] text-white';
                    } else if (qAns !== undefined) {
                      stateStyle =
                        qAns === q.correctIndex
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          : 'border-rose-200 bg-rose-50 text-rose-800';
                    }
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`min-h-[36px] flex-1 cursor-pointer rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors duration-150 ${stateStyle}`}
                      >
                        0{idx + 1}
                      </button>
                    );
                  })}
                </div>

                {/* Question Prompt */}
                <p className="mt-6 font-display text-lg font-semibold leading-snug text-[#0F2347]">
                  {currentQuestion.prompt[lang]}
                </p>

                {/* Options */}
                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {currentQuestion.options[lang].map((optionText, optIdx) => {
                    const isSelected = selectedOption === optIdx;
                    const isCorrectOption = optIdx === currentQuestion.correctIndex;

                    let optionStyle =
                      'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50';
                    if (hasAnsweredCurrent) {
                      if (isCorrectOption) {
                        optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                      } else if (isSelected && !isCorrectOption) {
                        optionStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                      } else {
                        optionStyle = 'border-slate-200 bg-slate-50/50 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={optionText}
                        type="button"
                        onClick={() => handleSelectOption(optIdx)}
                        className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors duration-150 ${optionStyle}`}
                      >
                        <span>{optionText}</span>
                        {hasAnsweredCurrent && isCorrectOption && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#047857]" />
                        )}
                        {hasAnsweredCurrent && isSelected && !isCorrectOption && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Immediate Pedagogical Explanation */}
                {hasAnsweredCurrent && (
                  <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-semibold text-[#0F2347]">
                      {selectedOption === currentQuestion.correctIndex
                        ? lang === 'es'
                          ? 'Correcto · Explicación paso a paso'
                          : 'Correct · Step-by-step explanation'
                        : lang === 'es'
                          ? 'Revisión · Explicación paso a paso'
                          : 'Review · Step-by-step explanation'}
                    </p>
                    <p className="mt-1 text-sm text-slate-700">
                      {currentQuestion.explanation[lang]}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
                <span className="text-xs text-slate-500">
                  {totalAnswered === DIAGNOSTIC_QUESTIONS.length
                    ? lang === 'es'
                      ? `Muestra completada: ${totalCorrect} de ${DIAGNOSTIC_QUESTIONS.length} correctas.`
                      : `Preview complete: ${totalCorrect} of ${DIAGNOSTIC_QUESTIONS.length} correct.`
                    : lang === 'es'
                      ? 'Selecciona una opción para ver la explicación inmediata.'
                      : 'Select an option to view the instant explanation.'}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="min-h-[38px] cursor-pointer rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {lang === 'es' ? 'Anterior' : 'Previous'}
                  </button>
                  <button
                    type="button"
                    disabled={currentIdx === DIAGNOSTIC_QUESTIONS.length - 1}
                    onClick={() =>
                      setCurrentIdx((i) => Math.min(DIAGNOSTIC_QUESTIONS.length - 1, i + 1))
                    }
                    className="min-h-[38px] cursor-pointer rounded-lg bg-[#0F2347] px-3 py-1.5 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {lang === 'es' ? 'Siguiente' : 'Next'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
