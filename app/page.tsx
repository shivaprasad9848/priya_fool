"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [floatingHearts, setFloatingHearts] = useState<Array<{id: number, left: number}>>([]);

  const questions = [
    { text: "Priya Darshini 😊, do you think I am your bestie?" },
    { text: "Be honest Priya Darshini… am I your favorite person? 😌" },
    { text: "Priya Darshini, would you choose me over chocolate? 🍫😏" },
    { text: "Do you agree that I am the most caring friend you have? 😇" },
    { text: "Priya Darshini, do you miss me when I don’t text you? 📱💬" },
    { text: "If I disappear for a day, will you search for me? 🥺" },
    { text: "Priya Darshini, do you think I am a little bit crazy? 😂" },
    { text: "Would you share your food with me without hesitation? 🍕👀" },
    { text: "Priya Darshini, do you trust me 100%? 🤝" },
    { text: "Final one… will you always keep me as your bestie? 💖" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = { id: Date.now(), left: Math.random() * 100 };
      setFloatingHearts(prev => [...prev, newHeart]);
      setTimeout(() => {
        setFloatingHearts(prev => prev.filter(h => h.id !== newHeart.id));
      }, 3000);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Custom handler to allow 'Yes' to NOT advance for the 'crazy' question
  const handleAnswer = (isYes: boolean) => {
    // The index of the 'crazy' question
    const crazyIdx = questions.findIndex(q => q.text.includes('little bit crazy'));
    if (
      currentQuestion === crazyIdx &&
      isYes
    ) {
      // Do nothing if 'Yes' is clicked on the crazy question
      return;
    }
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setShowResult(true);
      }, 2000);
    }
  };

  const handleNoHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const randomX = (Math.random() - 0.5) * 100;
    const randomY = (Math.random() - 0.5) * 100;
    button.style.transform = `translate(${randomX}px, ${randomY}px)`;
  };

  const handleNoReset = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    button.style.transform = "translate(0, 0)";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-amber-50 to-pink-50 p-4 relative overflow-hidden">
      {/* Floating Hearts Background */}
      {floatingHearts.map(heart => (
        <div
          key={heart.id}
          className="absolute text-rose-300 animate-float"
          style={{ left: `${heart.left}%`, bottom: 0 }}
        >
          ❤️
        </div>
      ))}

      {/* Result Screen */}
      {showResult && (
        <div className="animate-fadeIn fixed inset-0 flex items-center justify-center bg-gradient-to-b from-black/50 to-black/30 z-50 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-white via-rose-50 to-pink-50 rounded-3xl shadow-2xl p-8 md:p-12 text-center max-w-md animate-scaleIn border-2 border-rose-200">
            <div className="text-6xl mb-4 animate-bounce">💕</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              Awww Priya Darshini… so sweet 😌
            </h1>
            <p className="text-lg text-gray-700 mb-6 font-semibold">
              But still… 😂 APRIL FOOL 🤣🐒
            </p>
            <div className="mb-6 animate-spin-slow flex justify-center">
              <img
                src="/monkey-laught.png"
                alt="Laughing Monkey"
                className="w-32 h-32 object-contain rounded-full border-4 border-amber-300 shadow-lg bg-white"
                style={{ animation: 'spinSlow 3s linear infinite' }}
              />
            </div>
            <div className="mb-6 animate-spin-slow flex justify-center">
              <img
                src="/monkey-laught.png"
                alt="Laughing Monkey"
                className="w-32 h-32 object-contain rounded-full border-4 border-amber-300 shadow-lg bg-white"
                style={{ animation: 'spinSlow 3s linear infinite' }}
              />
            </div>
            <p className="text-2xl font-bold text-rose-600 mb-8">Got you, beautiful! 😘</p>
            <button
              onClick={() => {
                setShowResult(false);
                setCurrentQuestion(0);
              }}
              className="px-8 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full font-bold hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              Play Again 🎉
            </button>
          </div>
        </div>
      )}

      {/* Loading Screen */}
      {isLoading && (
        <div className="animate-fadeIn fixed inset-0 flex items-center justify-center bg-gradient-to-b from-black/50 to-black/30 z-50 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-white via-rose-50 to-pink-50 rounded-3xl shadow-2xl p-12 text-center border-2 border-rose-200 animate-scaleIn">
            <div className="flex justify-center mb-6">
              <div className="animate-spin text-5xl">💕</div>
            </div>
            <p className="text-xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              Analyzing your heart...
            </p>
            <div className="flex gap-3 justify-center mt-6">
              <div className="w-3 h-3 bg-rose-400 rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
              <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
            </div>
          </div>
        </div>
      )}

      {/* Main Question Card */}
      <div className="animate-fadeIn w-full max-w-2xl relative z-10">
        <div className="bg-gradient-to-br from-white via-rose-50 to-pink-50 rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-rose-200 relative">
          {/* Decorative Hearts */}
          <div className="absolute -top-4 -left-4 text-3xl opacity-40">💕</div>
          <div className="absolute -bottom-4 -right-4 text-3xl opacity-40">💕</div>

          {/* Progress Bar */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm font-semibold text-rose-700">
                💌 Question {currentQuestion + 1}/{questions.length}
              </p>
              <p className="text-sm font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
              </p>
            </div>
            <div className="w-full bg-rose-100 rounded-full h-3">
              <div
                className="bg-linear-to-r from-rose-400 via-pink-400 to-amber-300 h-3 rounded-full transition-all duration-500 shadow-lg"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center leading-relaxed">
              {questions[currentQuestion].text}
            </h2>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 md:gap-6">
            <button
              onClick={() => handleAnswer(true)}
              className="flex-1 py-4 px-4 bg-linear-to-r from-rose-500 to-rose-600 text-white font-bold rounded-2xl text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 hover:from-rose-400 hover:to-rose-500"
            >
              Yes 💕
            </button>
            <button
              onMouseEnter={handleNoHover}
              onMouseLeave={handleNoReset}
              onClick={() => handleAnswer(false)}
              className="flex-1 py-4 px-4 bg-linear-to-r from-amber-400 to-amber-500 text-white font-bold rounded-2xl text-lg hover:shadow-2xl transition-transform duration-100 active:scale-95 hover:from-amber-300 hover:to-amber-400"
            >
              No 😊
            </button>
          </div>
        </div>

        {/* Decorative Footer removed as requested */}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes spinSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes float {
          0% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          50% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(-100vh) scale(0.5) rotate(360deg);
          }
        }

        @keyframes heartBeat {
          0%, 100% {
            transform: scale(1);
          }
          25% {
            transform: scale(1.1);
          }
          50% {
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in;
        }

        .animate-scaleIn {
          animation: scaleIn 0.5s ease-out;
        }

        .animate-spin-slow {
          animation: spinSlow 3s linear infinite;
        }

        .animate-float {
          animation: float 3s ease-in forwards;
        }

        .animate-heart-beat {
          animation: heartBeat 0.8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
