"use client";
import React, { useState, useEffect } from 'react';

interface Question {
  question: string;
  options: string[];
  correct: number;
  fact: string;
}

const Quiz: React.FC = () => {
  const masterQuestions: Question[] = [
    {
      question: "Apa julukan kehormatan yang diberikan rakyat Aceh kepada Cut Nyak Dien?",
      options: ["Ibu Pertiwi", "Srikandi Aceh", "Ratu Jihad", "Mawar Rencong"],
      correct: 2,
      fact: "Belanda menjuluki beliau 'De Koningin van Atjeh' (Ratu Aceh) karena keberaniannya memimpin gerilya."
    },
    {
      question: "Di kota manakah Teuku Umar gugur dalam pertempuran?",
      options: ["Banda Aceh", "Meulaboh", "Sigli", "Lhokseumawe"],
      correct: 1,
      fact: "Teuku Umar gugur pada 11 Februari 1899 akibat serangan mendadak Belanda di Pantai Meulaboh."
    },
    {
      question: "Di kota mana Cut Nyak Dien diasingkan hingga akhir hayatnya?",
      options: ["Sumedang", "Yogyakarta", "Makassar", "Boven Digoel"],
      correct: 0,
      fact: "Beliau diasingkan ke Sumedang agar tidak bisa lagi memberikan pengaruh perlawanan kepada rakyat Aceh."
    },
    {
      question: "Apa nama senjata tradisional yang menjadi simbol jati diri pejuang Aceh?",
      options: ["Keris", "Kujang", "Rencong", "Mandau"],
      correct: 2,
      fact: "Rencong adalah senjata suci bagi rakyat Aceh yang melambangkan keberanian dan harga diri."
    },
    {
      question: "Siapa panglima Belanda yang tewas di Masjid Raya Baiturrahman?",
      options: ["J.H.R. Kohler", "Van Heutsz", "Snouck Hurgronje", "Van der Wijck"],
      correct: 0,
      fact: "Jenderal Kohler tewas tertembak oleh pejuang Aceh di halaman Masjid Raya Baiturrahman tahun 1873."
    }
  ];

  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // Fungsi pengacak yang aman
  const initializeQuiz = () => {
    const randomized = [...masterQuestions]
      .sort(() => Math.random() - 0.5)
      .map(q => {
        const correctText = q.options[q.correct];
        const shuffledOpts = [...q.options].sort(() => Math.random() - 0.5);
        return {
          ...q,
          options: shuffledOpts,
          correct: shuffledOpts.indexOf(correctText)
        };
      });
    setShuffledQuestions(randomized);
    setCurrentStep(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowResult(false);
  };

  useEffect(() => {
    initializeQuiz();
  }, []);

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === shuffledQuestions[currentStep].correct) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentStep < shuffledQuestions.length - 1) {
      setCurrentStep(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  if (shuffledQuestions.length === 0) return <div className="text-center py-20">Memuat Kuis...</div>;

  return (
    <section className="py-24 px-6 fade-in-section transition-all duration-1000">
      <div className="max-w-4xl mx-auto bg-[#f0e1c5] rounded-[3rem] p-8 md:p-16 shadow-2xl border border-[#322214]/5">
        
        {!showResult ? (
          <div className="space-y-8">
            <div className="flex justify-between items-end border-b border-[#d2c4bb] pb-6">
              <div>
                <span className="text-[#78583e] font-bold uppercase tracking-widest text-xs">Uji Wawasan Sejarah</span>
                <h2 className="text-3xl md:text-4xl font-headline text-[#322214] mt-2 italic">Arsip Interaktif</h2>
              </div>
              <div className="text-right">
                <span className="text-2xl font-headline text-[#322214]">{currentStep + 1} / {shuffledQuestions.length}</span>
              </div>
            </div>

            <h3 className="text-2xl font-headline text-[#322214] leading-snug">
              {shuffledQuestions[currentStep].question}
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {shuffledQuestions[currentStep].options.map((option, idx) => {
                const isCorrect = idx === shuffledQuestions[currentStep].correct;
                const isWrong = selectedOption === idx && !isCorrect;
                return (
                  <button
                    key={`${currentStep}-${idx}`}
                    onClick={() => handleAnswer(idx)}
                    disabled={isAnswered}
                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 flex justify-between items-center
                      ${!isAnswered ? 'border-[#d2c4bb] hover:border-[#322214] hover:bg-white' : ''}
                      ${isAnswered && isCorrect ? 'border-green-600 bg-green-50' : ''}
                      ${isAnswered && isWrong ? 'border-red-400 bg-red-50' : ''}
                    `}
                  >
                    <span className="font-medium">{option}</span>
                    {isAnswered && isCorrect && <span className="material-symbols-outlined text-green-600">check_circle</span>}
                    {isAnswered && isWrong && <span className="material-symbols-outlined text-red-500">cancel</span>}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="mt-8 p-6 bg-white/60 rounded-3xl border border-[#d2c4bb] animate-in fade-in slide-in-from-bottom-4 duration-500">
                <p className="text-sm text-[#4e453e] italic mb-6">
                  <strong>Fakta:</strong> {shuffledQuestions[currentStep].fact}
                </p>
                <button
                  onClick={nextQuestion}
                  className="w-full bg-[#322214] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all"
                >
                  {currentStep === shuffledQuestions.length - 1 ? 'Lihat Hasil Akhir' : 'Lanjut ke Soal Berikut'}
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-10 space-y-8 animate-in fade-in zoom-in duration-700">
            <div className="w-40 h-40 bg-[#322214] rounded-full flex items-center justify-center text-white mx-auto shadow-2xl">
              <div className="text-center">
                <span className="text-5xl font-headline font-bold block">{score}</span>
                <span className="text-xs uppercase tracking-widest opacity-60">Benar</span>
              </div>
            </div>
            <h2 className="text-4xl font-headline text-[#322214] italic">Tantangan Selesai!</h2>
            <p className="text-[#4e453e] italic text-lg leading-relaxed">
              Anda berhasil menjawab {score} soal dengan benar.
            </p>
            <button
              onClick={initializeQuiz}
              className="px-10 py-4 border-2 border-[#322214] text-[#322214] rounded-xl font-bold hover:bg-[#322214] hover:text-white transition-all flex items-center gap-2 mx-auto"
            >
              <span className="material-symbols-outlined">restart_alt</span>
              Ulangi & Acak Lagi
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Quiz;