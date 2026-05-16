import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const kids = ["👦", "👧", "🧒", "👦", "👧"];
const TARGET = 5000;

export default function PoolingScreen({ next }) {
  const [fundTotal, setFundTotal] = useState(0);
  const [showCoins, setShowCoins] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowCoins(true), 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showCoins) return;

    let current = 0;
    const steps = 40;
    const increment = TARGET / steps;

    const interval = setInterval(() => {
      current += increment;
      if (current >= TARGET) {
        setFundTotal(TARGET);
        clearInterval(interval);
      } else {
        setFundTotal(Math.round(current));
      }
    }, 60);

    return () => clearInterval(interval);
  }, [showCoins]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl shadow-xl shadow-slate-200/80 p-6 sm:p-10 w-full max-w-2xl"
    >
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-3">
          Let&apos;s Team Up! 🤝
        </h1>
        <p className="text-slate-500 text-base sm:text-lg leading-relaxed max-w-md mx-auto">
          Everyone puts their money together into one big fund.
        </p>
      </motion.div>

      {/* Kids + animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="relative mb-6"
      >
        {/* Kids row */}
        <motion.div className="flex justify-center gap-3 sm:gap-5 mb-4">
          {kids.map((emoji, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="flex flex-col items-center"
            >
              <motion.span
                animate={{ y: [0, -4, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 2 + i * 0.15,
                  ease: "easeInOut",
                }}
                className="text-3xl sm:text-4xl"
              >
                {emoji}
              </motion.span>
              <span className="mt-1 text-xs sm:text-sm font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-lg">
                ₹1000
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Flying coins */}
        {showCoins &&
          kids.map((_, i) => (
            <motion.span
              key={`coin-${i}`}
              initial={{ opacity: 1, y: 0, x: 0, scale: 1 }}
              animate={{ opacity: 0, y: 72, scale: 0.5 }}
              transition={{
                duration: 1.2,
                delay: i * 0.15,
                ease: "easeIn",
              }}
              className="absolute text-xl sm:text-2xl"
              style={{
                left: `${12 + i * 19}%`,
                top: "3.5rem",
              }}
            >
              🪙
            </motion.span>
          ))}

        {/* Fund jar */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          className="mx-auto w-44 sm:w-52"
        >
          <motion.div
            animate={
              fundTotal >= TARGET
                ? { scale: [1, 1.06, 1] }
                : {}
            }
            transition={
              fundTotal >= TARGET
                ? { repeat: Infinity, duration: 2 }
                : {}
            }
            className="bg-gradient-to-b from-amber-100 to-amber-200 border-2 border-amber-300 rounded-3xl p-5 sm:p-6 text-center shadow-lg shadow-amber-100"
          >
            <div className="text-4xl sm:text-5xl mb-2">🫙</div>
            <p className="text-xs sm:text-sm font-semibold text-amber-800 mb-1">
              Team Fund
            </p>
            <motion.p
              key={fundTotal}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              className="text-2xl sm:text-3xl font-extrabold text-amber-900"
            >
              ₹{fundTotal.toLocaleString("en-IN")}
            </motion.p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Learning card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-2xl p-5 sm:p-6 mb-6 border border-indigo-100 text-center"
      >
        <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
          When people combine money to invest together, it is called a{" "}
          <span className="font-extrabold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-lg">
            Mutual Fund
          </span>{" "}
          ✨
        </p>
      </motion.div>

      {/* Continue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={next}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg py-4 rounded-2xl shadow-lg shadow-blue-200 transition-colors"
      >
        Choose a Fund Manager →
      </motion.button>
    </motion.div>
  );
}
