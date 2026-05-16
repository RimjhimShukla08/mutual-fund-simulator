import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const events = [
  {
    emoji: "🎮",
    title: "Gaming Boom",
    text: "Gaming companies are growing fast!",
    tip: "Some investments go up while others go down.",
    isPositive: true,
  },
  {
    emoji: "⛽",
    title: "Fuel Prices Rise",
    text: "Energy investments are struggling.",
    tip: "Good thing mutual funds spread money across many investments.",
    isPositive: false,
  },
  {
    emoji: "📈",
    title: "Market Recovery",
    text: "The market is improving!",
    tip: "Some investments go up while others go down.",
    isPositive: true,
  },
];

const effectsByManager = {
  "Safe Sara": [150, -50, 100],
  "Balanced Ben": [300, -100, 250],
  "Risky Ravi": [500, -300, 450],
};

const defaultEffects = [300, -100, 250];

export default function EventScreen({ money, setMoney, next, manager }) {
  const [index, setIndex] = useState(0);
  const [displayMoney, setDisplayMoney] = useState(money);
  const [lastChange, setLastChange] = useState(null);

  const managerName = manager?.name ?? "Balanced Ben";
  const effects = effectsByManager[managerName] ?? defaultEffects;
  const currentEvent = events[index];
  const effect = effects[index];
  const isLastEvent = index === events.length - 1;

  const handleContinue = () => {
    setLastChange(effect);
    setMoney((prev) => {
      const newMoney = prev + effect;
      setDisplayMoney(newMoney);
      return newMoney;
    });

    if (isLastEvent) {
      setTimeout(() => next(), 400);
    } else {
      setTimeout(() => {
        setIndex(index + 1);
        setLastChange(null);
      }, 500);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl shadow-xl shadow-slate-200/80 p-6 sm:p-10 w-full max-w-2xl"
    >
      {/* Header */}
      <motion.div className="text-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-1">
          Market Adventure 📊
        </h1>
        {manager && (
          <p className="text-sm text-slate-500">
            Managing with {manager.emoji} {manager.name}
          </p>
        )}
      </motion.div>

      {/* Progress */}
      <div className="mb-6">
        <motion.div className="flex justify-between text-sm font-semibold text-slate-500 mb-2">
          <span>Event {index + 1} of {events.length}</span>
          <span>
            {index + 1}/{events.length}
          </span>
        </motion.div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-blue-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((index + 1) / events.length) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      {/* Fund value */}
      <motion.div
        layout
        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-4 sm:p-5 mb-6 border border-blue-100 text-center"
      >
        <p className="text-sm font-semibold text-slate-500 mb-1">Your Fund Value</p>
        <motion.p
          key={displayMoney}
          initial={{
            scale: 1.15,
            color: lastChange !== null && lastChange < 0 ? "#dc2626" : "#059669",
          }}
          animate={{ scale: 1, color: "#1e40af" }}
          transition={{ duration: 0.4 }}
          className="text-3xl sm:text-4xl font-extrabold text-blue-700"
        >
          ₹{displayMoney.toLocaleString("en-IN")}
        </motion.p>
        <AnimatePresence>
          {lastChange !== null && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`text-lg font-bold mt-1 ${
                lastChange >= 0 ? "text-emerald-600" : "text-red-500"
              }`}
            >
              {lastChange >= 0 ? "+" : ""}₹{lastChange}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Event card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.35 }}
          className={`rounded-2xl p-6 sm:p-8 mb-6 border-2 text-center ${
            currentEvent.isPositive
              ? "bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200"
              : "bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200"
          }`}
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-5xl sm:text-6xl mb-4"
          >
            {currentEvent.emoji}
          </motion.div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-2">
            {currentEvent.title}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mb-4">
            {currentEvent.text}
          </p>

          {/* Preview change */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`inline-block font-bold text-lg px-4 py-2 rounded-xl ${
              effect >= 0
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-600"
            }`}
          >
            {effect >= 0 ? "📈 Gain" : "📉 Loss"}: {effect >= 0 ? "+" : ""}₹
            {Math.abs(effect)}
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Educational tip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-violet-50 border border-violet-100 rounded-xl p-4 mb-6 flex gap-3 items-start"
      >
        <span className="text-2xl shrink-0">💡</span>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-left">
          {currentEvent.tip}
        </p>
      </motion.div>

      {/* Continue */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleContinue}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg py-4 rounded-2xl shadow-lg shadow-blue-200 transition-colors"
      >
        {isLastEvent ? "See My Portfolio →" : "Continue →"}
      </motion.button>
    </motion.div>
  );
}
