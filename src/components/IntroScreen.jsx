import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const kids = [
  { emoji: "👦", color: "from-sky-400 to-blue-500" },
  { emoji: "👧", color: "from-pink-400 to-rose-500" },
  { emoji: "🧒", color: "from-amber-400 to-orange-500" },
  { emoji: "👦", color: "from-emerald-400 to-teal-500" },
  { emoji: "👧", color: "from-violet-400 to-purple-500" },
];

export default function IntroScreen({ next }) {
  const [showAloneFeedback, setShowAloneFeedback] = useState(false);
  const [highlightPool, setHighlightPool] = useState(false);

  const handleAlone = () => {
    setShowAloneFeedback(true);
    setHighlightPool(false);
  };

  const handlePool = () => {
    next();
  };

  const handleTryPooling = () => {
    setShowAloneFeedback(false);
    setHighlightPool(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl shadow-xl shadow-slate-200/80 p-6 sm:p-10 w-full max-w-2xl"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <motion.h1
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-3"
        >
          Welcome to FundQuest 🚀
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-slate-500 text-base sm:text-lg leading-relaxed max-w-md mx-auto"
        >
          You and your friends each have{" "}
          <span className="font-bold text-emerald-600">₹1000</span> to grow your
          money.
        </motion.p>
      </div>

      {/* Kids with money cards */}
      <motion.div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8">
        {kids.map((kid, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 + i * 0.08 }}
            className="flex flex-col items-center"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                repeat: Infinity,
                duration: 2.2 + i * 0.15,
                ease: "easeInOut",
              }}
              className="text-4xl sm:text-5xl mb-2"
            >
              {kid.emoji}
            </motion.div>
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{
                repeat: Infinity,
                duration: 2.5 + i * 0.12,
                ease: "easeInOut",
                delay: 0.3,
              }}
              className={`bg-gradient-to-br ${kid.color} text-white text-xs sm:text-sm font-bold px-3 py-1.5 rounded-xl shadow-md`}
            >
              ₹1000
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Story card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-br from-indigo-50 to-sky-50 rounded-2xl p-5 sm:p-6 mb-6 border border-indigo-100"
      >
        <p className="text-center text-lg sm:text-xl font-bold text-slate-700">
          Should everyone invest alone or team up?
        </p>
      </motion.div>

      {/* Choice buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="grid sm:grid-cols-2 gap-4"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAlone}
          disabled={showAloneFeedback}
          className="text-left p-5 rounded-2xl border-2 border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-slate-100 transition-colors disabled:opacity-60"
        >
          <span className="block text-lg sm:text-xl font-bold text-slate-700 mb-1">
            Invest Alone 😐
          </span>
          <span className="text-sm text-slate-500">
            Everyone invests separately.
          </span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handlePool}
          animate={
            highlightPool
              ? {
                  scale: [1, 1.04, 1],
                  boxShadow: [
                    "0 0 0 0 rgba(16, 185, 129, 0)",
                    "0 0 0 8px rgba(16, 185, 129, 0.3)",
                    "0 0 0 0 rgba(16, 185, 129, 0)",
                  ],
                }
              : {}
          }
          transition={
            highlightPool
              ? { repeat: Infinity, duration: 1.5 }
              : {}
          }
          className={`text-left p-5 rounded-2xl border-2 transition-colors ${
            highlightPool
              ? "border-emerald-400 bg-emerald-50 ring-2 ring-emerald-200"
              : "border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 hover:border-emerald-300 hover:from-emerald-100 hover:to-teal-100"
          }`}
        >
          <span className="block text-lg sm:text-xl font-bold text-emerald-800 mb-1">
            Pool Money Together 🤝
          </span>
          <span className="text-sm text-emerald-600">
            Combine money and invest as a team.
          </span>
        </motion.button>
      </motion.div>

      {/* Alone feedback popup */}
      <AnimatePresence>
        {showAloneFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="mt-6 p-5 sm:p-6 rounded-2xl bg-amber-50 border-2 border-amber-200 text-center"
          >
            <p className="text-slate-700 font-semibold text-base sm:text-lg mb-2">
              Oh no 😟 One friend lost money because they invested in only one
              place.
            </p>
            <p className="text-amber-800 font-bold text-lg sm:text-xl mb-5">
              Maybe teamwork is smarter!
            </p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleTryPooling}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-emerald-200 transition-colors"
            >
              Try Pooling Money
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
