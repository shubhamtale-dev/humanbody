import React, { useState } from "react";
import { HelpCircle, Award, RotateCcw, CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";

interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: "Which organ serves as the main control center of the body, processing all thoughts, memories, and sensory feedback?",
    options: ["Heart", "Lungs", "Brain", "Liver"],
    answerIndex: 2,
    explanation: "The brain is the central hub of the nervous system, managing both voluntary actions (like walking) and automatic functions (like breathing)."
  },
  {
    question: "Which muscular organ beats about 100,000 times a day to pump oxygen-rich blood throughout your body?",
    options: ["Liver", "Heart", "Stomach", "Kidneys"],
    answerIndex: 1,
    explanation: "The heart is a vital pump of the circulatory system, delivering oxygen and nutrients to every single tissue cell."
  },
  {
    question: "What are the primary organs of the respiratory system that pull in oxygen and release carbon dioxide?",
    options: ["Lungs", "Pancreas", "Bladder", "Large Intestine"],
    answerIndex: 0,
    explanation: "The lungs exchange gases across microscopic air sacs called alveoli, extracting oxygen from inhaled air and dumping cellular waste carbon dioxide."
  },
  {
    question: "Which internal organ is famous for its incredible ability to completely regenerate itself from just a quarter of its original size?",
    options: ["Stomach", "Liver", "Small Intestine", "Brain"],
    answerIndex: 1,
    explanation: "The liver has massive regenerative power, regrowing to normal volume to perform its hundreds of tasks like filtration and bile production."
  },
  {
    question: "Which organ functions as a temporary food blender and acid bath, digesting protein with strong hydrochloric acid?",
    options: ["Stomach", "Pancreas", "Kidneys", "Bladder"],
    answerIndex: 0,
    explanation: "The stomach uses digestive juices and churning muscle motion to break down food into a liquid mixture called chyme."
  },
  {
    question: "Which pair of bean-shaped organs clean all the blood in your body 40 times a day and excrete waste products as urine?",
    options: ["Lungs", "Kidneys", "Small Intestine", "Liver"],
    answerIndex: 1,
    explanation: "The kidneys filter liquid waste, regulating hydration, blood pressure, and red blood cells in the process."
  },
  {
    question: "Which double-function gland releases enzymes to digest food and produces the hormone insulin to manage blood sugar levels?",
    options: ["Pancreas", "Brain", "Stomach", "Large Intestine"],
    answerIndex: 0,
    explanation: "The pancreas is essential for sugar control. Failing to produce enough insulin results in high blood sugar levels, causing diabetes."
  },
  {
    question: "In which long, folded section of the digestive tract does 90% of chemical digestion and nutrient absorption occur?",
    options: ["Large Intestine", "Stomach", "Small Intestine", "Liver"],
    answerIndex: 2,
    explanation: "The small intestine uses tiny finger-like structures called villi to expand its surface area and absorb nutrients directly into the blood."
  },
  {
    question: "Which organ is responsible for absorbing remaining water, synthesizing vitamin K, and housing trillions of healthy gut bacteria?",
    options: ["Small Intestine", "Large Intestine", "Kidneys", "Heart"],
    answerIndex: 1,
    explanation: "The large intestine (or colon) compacts indigestible food remains, processes liquid, and hosts the critical gut microbiome."
  },
  {
    question: "Which elastic, hollow pelvic organ expands to store urine sent from the kidneys until it is convenient to excrete?",
    options: ["Bladder", "Stomach", "Liver", "Pancreas"],
    answerIndex: 0,
    explanation: "The bladder is lined with transitional tissue that stretches like a balloon to store up to 500ml of urine safely."
  }
];

interface QuizSectionProps {
  theme: "dark" | "light";
}

export const QuizSection: React.FC<QuizSectionProps> = ({ theme }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleOptionClick = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedOpt(optIdx);
    setIsAnswered(true);

    if (optIdx === currentQuestion.answerIndex) {
      setScore((prev) => prev + 10);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
      // Trigger confetti on finish if high score
      if (score >= 70) {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
      }
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  // Determine medical rank title based on score
  const getMedicalRank = (scoreVal: number) => {
    if (scoreVal === 100) return "Chief Medical Director 🎓";
    if (scoreVal >= 80) return "Master Anatomist 🔬";
    if (scoreVal >= 50) return "Resident Surgeon 🩺";
    return "Medical Intern 📋";
  };

  if (quizFinished) {
    const passed = score >= 70;
    return (
      <div className="w-full max-w-2xl mx-auto py-10 px-4">
        <div
          className={`p-8 rounded-3xl border text-center relative overflow-hidden transition-all duration-300 ${
            theme === "dark"
              ? "bg-slate-900/60 border-teal-500/20 text-white"
              : "bg-white/80 border-slate-200 text-slate-900"
          } backdrop-blur-md`}
        >
          {/* Cyber scanner glow */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 via-cyan-400 to-indigo-500" />
          
          <Award className={`h-16 w-16 mx-auto mb-4 animate-bounce ${
            theme === "dark" ? "text-teal-400" : "text-blue-600"
          }`} />

          <h2 className="text-3xl font-extrabold tracking-tight mb-2">Quiz Completed!</h2>
          <p className={`text-sm mb-6 ${theme === "dark" ? "text-gray-400" : "text-slate-500"}`}>
            Telemetry records updated. Performance diagnostic score below.
          </p>

          {/* Score Circle */}
          <div className="flex justify-center mb-6">
            <div className={`w-36 h-36 rounded-full flex flex-col items-center justify-center border-4 ${
              passed
                ? theme === "dark" ? "border-teal-400 bg-teal-500/5 shadow-[0_0_20px_rgba(20,184,166,0.2)]" : "border-blue-500 bg-blue-50"
                : theme === "dark" ? "border-red-500 bg-red-500/5" : "border-amber-500 bg-amber-50"
            }`}>
              <span className="text-4xl font-black font-mono tracking-tight">{score}</span>
              <span className="text-[10px] uppercase font-bold text-gray-500 font-mono">Pts Earned</span>
            </div>
          </div>

          <div className="space-y-2 mb-8">
            <div className="text-lg font-bold">
              Rank: <span className={theme === "dark" ? "text-teal-400" : "text-blue-600"}>{getMedicalRank(score)}</span>
            </div>
            <p className={`text-xs ${theme === "dark" ? "text-gray-400" : "text-slate-500"}`}>
              You correctly answered {score / 10} out of {QUIZ_QUESTIONS.length} questions.
            </p>
          </div>

          <button
            onClick={handleRestart}
            className={`inline-flex items-center space-x-2 px-6 py-3 rounded-xl border font-bold text-xs font-mono tracking-wider uppercase transition-all duration-300 ${
              theme === "dark"
                ? "bg-teal-500/10 border-teal-500/30 text-teal-400 hover:bg-teal-500/20 shadow-[0_0_15px_rgba(20,184,166,0.1)]"
                : "bg-blue-600 border-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/10"
            }`}
          >
            <RotateCcw className="h-4 w-4" />
            <span>Restart Diagnostics</span>
          </button>
        </div>
      </div>
    );
  }

  const progressPercent = ((currentIdx) / QUIZ_QUESTIONS.length) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto py-6 px-4">
      {/* Progress telemetry header */}
      <div className="flex items-center justify-between mb-2 px-1">
        <span className={`text-[10px] font-mono tracking-widest uppercase ${
          theme === "dark" ? "text-teal-500" : "text-blue-600"
        }`}>
          Diagnostics Unit: {currentIdx + 1} / {QUIZ_QUESTIONS.length}
        </span>
        <span className={`text-[10px] font-mono tracking-widest uppercase ${
          theme === "dark" ? "text-gray-400" : "text-slate-500"
        }`}>
          Score: {score} Pts
        </span>
      </div>

      {/* Progress tracker bar */}
      <div className={`w-full h-1.5 rounded-full overflow-hidden mb-6 border ${
        theme === "dark" ? "bg-slate-900 border-teal-500/15" : "bg-slate-200 border-slate-300"
      }`}>
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            theme === "dark" ? "bg-teal-400 shadow-[0_0_8px_rgba(20,184,166,0.4)]" : "bg-blue-600"
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Core Question Card */}
      <div
        className={`p-6 md:p-8 rounded-3xl border transition-all duration-300 ${
          theme === "dark"
            ? "bg-slate-900/50 border-teal-500/25 text-white"
            : "bg-white border-slate-200 text-slate-900"
        } backdrop-blur-md`}
      >
        <div className="flex items-start space-x-3 mb-6">
          <HelpCircle className={`h-6 w-6 mt-0.5 flex-shrink-0 ${
            theme === "dark" ? "text-teal-400" : "text-blue-600"
          }`} />
          <h3 className="text-base md:text-lg font-bold leading-normal font-sans">
            {currentQuestion.question}
          </h3>
        </div>

        {/* Options list */}
        <div className="space-y-2.5 mb-6">
          {currentQuestion.options.map((opt, optIdx) => {
            let optionStyles = "";
            let Icon = null;

            if (isAnswered) {
              if (optIdx === currentQuestion.answerIndex) {
                // Correct option
                optionStyles = theme === "dark"
                  ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.1)]"
                  : "bg-emerald-50 border-emerald-300 text-emerald-800";
                Icon = <CheckCircle2 className="h-4.5 w-4.5 flex-shrink-0 text-emerald-500" />;
              } else if (optIdx === selectedOpt) {
                // User selected incorrect option
                optionStyles = theme === "dark"
                  ? "bg-red-500/10 border-red-500/50 text-red-400"
                  : "bg-red-50 border-red-300 text-red-800";
                Icon = <XCircle className="h-4.5 w-4.5 flex-shrink-0 text-red-500" />;
              } else {
                // Unselected incorrect options
                optionStyles = theme === "dark"
                  ? "bg-slate-950/20 border-gray-900 text-gray-500 opacity-60"
                  : "bg-slate-50/50 border-slate-100 text-slate-400 opacity-60";
              }
            } else {
              // Idle selectable options
              optionStyles = theme === "dark"
                ? "bg-slate-900 border-gray-800 hover:border-teal-500/40 hover:bg-slate-800/40 text-gray-200"
                : "bg-slate-50 border-slate-200 hover:border-blue-400 hover:bg-slate-100 text-slate-700";
            }

            return (
              <button
                key={optIdx}
                disabled={isAnswered}
                onClick={() => handleOptionClick(optIdx)}
                className={`w-full flex items-center justify-between p-4 rounded-xl border text-left text-sm font-semibold transition-all duration-300 ${optionStyles}`}
              >
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-xs opacity-60">
                    {String.fromCharCode(65 + optIdx)}.
                  </span>
                  <span>{opt}</span>
                </div>
                {Icon}
              </button>
            );
          })}
        </div>

        {/* Explanation Card */}
        {isAnswered && (
          <div
            className={`p-4 rounded-xl border mb-6 animate-in fade-in slide-in-from-top-2 duration-300 ${
              theme === "dark"
                ? "bg-slate-950/60 border-teal-500/10 text-gray-300"
                : "bg-slate-50 border-slate-200 text-slate-600"
            }`}
          >
            <p className="text-[11px] font-bold font-mono uppercase tracking-wider mb-1 text-gray-500">
              Diagnostic Explanation:
            </p>
            <p className="text-xs leading-relaxed">{currentQuestion.explanation}</p>
          </div>
        )}

        {/* Next Question Control */}
        {isAnswered && (
          <button
            onClick={handleNext}
            className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-bold text-xs font-mono tracking-wider uppercase transition-all duration-300 ${
              theme === "dark"
                ? "bg-teal-500/10 border border-teal-500/30 text-teal-400 hover:bg-teal-500/25"
                : "bg-blue-600 text-white hover:bg-blue-700 shadow-md"
            }`}
          >
            <span>
              {currentIdx + 1 === QUIZ_QUESTIONS.length ? "Finish Diagnostic" : "Next Question"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
