import React, { useState } from 'react';
import { X, HelpCircle, CheckCircle2, AlertCircle, ArrowRight, RotateCcw, Trophy } from 'lucide-react';
import { HISTORY_QUIZ_DATA } from '../data/indonesianTimelineData';

interface HistoryQuizModalProps {
  onClose: () => void;
}

export const HistoryQuizModal: React.FC<HistoryQuizModalProps> = ({ onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuiz = HISTORY_QUIZ_DATA[currentIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null || isAnswerSubmitted) return;
    setIsAnswerSubmitted(true);
    if (selectedAnswer === currentQuiz.jawabanBenar) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < HISTORY_QUIZ_DATA.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerSubmitted(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-stone-950/70 backdrop-blur-xs">
      <div 
        className="relative w-full max-w-xl bg-[#FCFAF6] border border-stone-300 rounded-2xl shadow-xl overflow-hidden my-6 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-200 bg-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-900 font-semibold">
            <HelpCircle className="w-4 h-4 text-amber-800" />
            <span>Uji Pengetahuan: Sejarah & Keberlakuan Regulasi RI</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-800 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {!isFinished ? (
            <div>
              {/* Progress */}
              <div className="flex items-center justify-between text-xs font-mono text-stone-500 mb-4">
                <span>Soal {currentIndex + 1} dari {HISTORY_QUIZ_DATA.length}</span>
                <span className="font-semibold text-stone-800">Skor: {score}</span>
              </div>

              {/* Question */}
              <h3 className="text-lg sm:text-xl font-serif font-bold text-stone-900 mb-6 leading-snug">
                {currentQuiz.pertanyaan}
              </h3>

              {/* Options */}
              <div className="space-y-3">
                {currentQuiz.pilihan.map((pilihan, idx) => {
                  let buttonStyle = 'border-stone-300 bg-white hover:bg-stone-50 text-stone-800';
                  
                  if (isAnswerSubmitted) {
                    if (idx === currentQuiz.jawabanBenar) {
                      buttonStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                    } else if (idx === selectedAnswer) {
                      buttonStyle = 'border-red-400 bg-red-50 text-red-950 line-through';
                    } else {
                      buttonStyle = 'border-stone-200 bg-stone-50 text-stone-400 opacity-60';
                    }
                  } else if (selectedAnswer === idx) {
                    buttonStyle = 'border-amber-900 bg-amber-50 text-amber-950 font-medium';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswerSubmitted}
                      className={`w-full p-3.5 text-left text-sm rounded-xl border transition-all cursor-pointer flex items-center justify-between ${buttonStyle}`}
                    >
                      <span>{pilihan}</span>
                      {isAnswerSubmitted && idx === currentQuiz.jawabanBenar && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {isAnswerSubmitted && idx === selectedAnswer && idx !== currentQuiz.jawabanBenar && (
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation note when submitted */}
              {isAnswerSubmitted && (
                <div className="mt-5 p-4 bg-stone-100 border border-stone-200 rounded-xl text-xs text-stone-700 leading-relaxed font-sans">
                  <span className="font-mono font-bold text-stone-900 block mb-1">
                    Catatan Sejarah:
                  </span>
                  {currentQuiz.penjelasan}
                </div>
              )}

              {/* Action */}
              <div className="mt-6 flex justify-end gap-3">
                {!isAnswerSubmitted ? (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedAnswer === null}
                    className="px-5 py-2 text-xs font-semibold text-white bg-stone-900 rounded-lg hover:bg-stone-800 transition-colors disabled:opacity-40 cursor-pointer"
                  >
                    Kirim Jawaban
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="px-5 py-2 text-xs font-semibold text-white bg-amber-900 rounded-lg hover:bg-amber-800 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{currentIndex < HISTORY_QUIZ_DATA.length - 1 ? 'Soal Berikutnya' : 'Lihat Hasil Akhir'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Finished View */
            <div className="text-center py-6">
              <Trophy className="w-12 h-12 mx-auto text-amber-700 mb-3" />
              <h3 className="text-2xl font-serif font-bold text-stone-900">
                Kuis Selesai!
              </h3>
              <p className="text-sm text-stone-600 mt-1">
                Anda berhasil menjawab <span className="font-bold text-amber-900">{score}</span> dari {HISTORY_QUIZ_DATA.length} pertanyaan dengan benar.
              </p>

              <div className="mt-8 flex justify-center gap-3">
                <button
                  onClick={handleRestart}
                  className="px-4 py-2 text-xs font-semibold text-stone-800 bg-white border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ulangi Kuis</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-white bg-stone-900 rounded-lg hover:bg-stone-800 transition-colors"
                >
                  Tutup
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
