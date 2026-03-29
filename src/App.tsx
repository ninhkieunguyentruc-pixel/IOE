import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { quizData, Question } from './data/quizData';
import { CheckCircle2, XCircle, RotateCcw, Trophy, ChevronRight, Info, Languages } from 'lucide-react';

export default function App() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(index);
    if (index === quizData[current].c) {
      setScore(prev => prev + 1);
    }
    setShowExplanation(true);

    // Auto next after 2 seconds if not the last question
    setTimeout(() => {
      handleNext();
    }, 2500);
  };

  const handleNext = () => {
    if (current < quizData.length - 1) {
      setCurrent(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
    }
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsFinished(false);
    setShowExplanation(false);
  };

  const currentQuestion = quizData[current];
  const progress = ((current + 1) / quizData.length) * 100;

  if (isFinished) {
    return (
      <div className="min-h-screen bg-slate-50/50 flex items-center justify-center p-4 font-sans">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white w-full max-w-md p-8 rounded-3xl shadow-xl text-center border border-gray-100"
        >
          <div className="mb-6 flex justify-center">
            <div className="bg-yellow-100 p-4 rounded-full">
              <Trophy className="w-12 h-12 text-yellow-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Hoàn thành!</h2>
          <p className="text-gray-500 mb-8 text-lg">Bạn đã trả lời đúng:</p>
          
          <div className="text-6xl font-black text-blue-600 mb-8">
            {score}<span className="text-2xl text-gray-300 font-normal"> / {quizData.length}</span>
          </div>

          <button 
            onClick={restart}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
          >
            <RotateCcw className="w-5 h-5" />
            Làm lại
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 px-2">
          <h1 className="text-2xl font-black text-blue-900 tracking-tighter">IOE FULL</h1>
          <div className="bg-white px-4 py-1 rounded-full text-sm font-bold text-blue-600 shadow-xs border border-blue-100">
            Câu {current + 1} / {quizData.length}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white/50 h-2 rounded-full mb-8 overflow-hidden border border-white/20">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-blue-500 rounded-full"
          />
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-gray-50"
          >
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-8 leading-relaxed">
              {currentQuestion.q}
            </h3>

            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.a.map((option, index) => {
                const isCorrect = index === currentQuestion.c;
                const isSelected = index === selectedAnswer;
                
                let buttonClass = "w-full p-4 rounded-2xl text-left font-semibold transition-all border-2 flex items-center justify-between ";
                
                if (selectedAnswer === null) {
                  buttonClass += "bg-gray-50 border-transparent hover:border-blue-200 hover:bg-blue-50 text-gray-700";
                } else {
                  if (isCorrect) {
                    buttonClass += "bg-green-50 border-green-500 text-green-700";
                  } else if (isSelected) {
                    buttonClass += "bg-red-50 border-red-500 text-red-700";
                  } else {
                    buttonClass += "bg-gray-50 border-transparent opacity-50 text-gray-400";
                  }
                }

                return (
                  <button 
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={selectedAnswer !== null}
                    className={buttonClass}
                  >
                    <span>{option}</span>
                    {selectedAnswer !== null && isCorrect && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                    {selectedAnswer !== null && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-600" />}
                  </button>
                );
              })}
            </div>

            {/* Explanation Section */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-8 pt-6 border-t border-gray-100"
                >
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 bg-blue-50/50 p-4 rounded-2xl">
                      <Info className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">Giải thích</p>
                        <p className="text-blue-900 font-medium">{currentQuestion.ex}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 bg-pink-50/50 p-4 rounded-2xl">
                      <Languages className="w-5 h-5 text-pink-500 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-pink-400 uppercase tracking-wider mb-1">Nghĩa tiếng Việt</p>
                        <p className="text-pink-900 font-medium italic">{currentQuestion.vi}</p>
                      </div>
                    </div>
                  </div>
                  
                  <button 
                    onClick={handleNext}
                    className="mt-6 w-full flex items-center justify-center gap-2 text-blue-600 font-bold hover:text-blue-700 transition-colors"
                  >
                    Tiếp theo <ChevronRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        {/* Footer Score */}
        <div className="mt-6 text-center text-gray-400 text-sm font-medium">
          Điểm hiện tại: <span className="text-blue-500 font-bold">{score}</span>
        </div>
      </div>
    </div>
  );
}
