import { motion } from "framer-motion";

const START_AMOUNT = 5000;

const investments = [
  { emoji: "🎮", name: "Gaming" },
  { emoji: "⚡", name: "Energy" },
  { emoji: "🏦", name: "Banking" },
  { emoji: "🍕", name: "Food" },
  { emoji: "💵", name: "Cash" },
];

const managerNotes = {
  "Safe Sara": "Safe Sara made careful choices and kept things steady.",
  "Balanced Ben": "Balanced Ben mixed safe and risky investments.",
  "Risky Ravi": "Risky Ravi took bigger risks for bigger rewards.",
};

export default function PortfolioScreen({ money, manager, next }) {
  const change = money - START_AMOUNT;
  const isProfit = change >= 0;
  const barPercent = Math.min(100, Math.max(15, (money / 6500) * 100));

  const managerNote =
    manager?.name && managerNotes[manager.name]
      ? managerNotes[manager.name]
      : "Your fund manager helped guide your team's investments.";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl shadow-xl shadow-slate-200/80 p-6 sm:p-10 w-full max-w-2xl"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-2">
          Your Fund Report 📊
        </h1>
        <p className="text-slate-500 text-base sm:text-lg">
          Let&apos;s see how your team investment performed!
        </p>
      </motion.div>

      {/* Hero card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, type: "spring" }}
        className={`rounded-2xl p-6 sm:p-8 mb-6 border-2 text-center ${
          isProfit
            ? "bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200"
            : "bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200"
        }`}
      >
        <p className="text-sm font-semibold text-slate-500 mb-1">
          Current Fund Value
        </p>
        <motion.p
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="text-4xl sm:text-5xl font-extrabold text-slate-800 mb-4"
        >
          ₹{money.toLocaleString("en-IN")}
        </motion.p>

        <div className="flex justify-center gap-6 text-sm sm:text-base mb-4">
          <div>
            <p className="text-slate-400 text-xs">Started</p>
            <p className="font-bold text-slate-600">
              ₹{START_AMOUNT.toLocaleString("en-IN")}
            </p>
          </div>
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            className="w-px bg-slate-200"
          />
          <div>
            <p className="text-slate-400 text-xs">Now</p>
            <p className="font-bold text-slate-800">
              ₹{money.toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`text-lg sm:text-xl font-bold mb-4 ${
            isProfit ? "text-emerald-600" : "text-amber-600"
          }`}
        >
          {isProfit ? "+" : ""}₹{Math.abs(change).toLocaleString("en-IN")}{" "}
          {isProfit ? "profit 🎉" : "change 😬"}
        </motion.p>

        {/* Performance bar */}
        <div className="text-left">
          <p className="text-xs font-semibold text-slate-500 mb-2">
            Performance
          </p>
          <motion.div className="h-3 bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${barPercent}%` }}
              transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
              className={`h-full rounded-full ${
                isProfit ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
          </motion.div>
          <div className="flex justify-between text-xs text-slate-400 mt-1">
            <span>₹5,000</span>
            <span>₹6,500+</span>
          </div>
        </div>
      </motion.div>

      {/* Portfolio investments */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mb-6"
      >
        <h2 className="font-bold text-lg text-slate-800 mb-3 text-center">
          Where Your Money Went
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-3 mb-3">
          {investments.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.06 }}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center shadow-sm"
            >
              <span className="text-2xl sm:text-3xl block mb-1">
                {item.emoji}
              </span>
              <span className="text-xs font-semibold text-slate-600">
                {item.name}
              </span>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-sm text-slate-500 mb-2">
          Your money was spread across different investments.
        </p>
        <p className="text-center text-sm font-semibold text-indigo-600 bg-indigo-50 rounded-xl px-3 py-2">
          This is called{" "}
          <span className="font-extrabold">diversification</span> — it helps
          reduce risk.
        </p>
      </motion.div>

      {/* Manager reflection */}
      {manager && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-2xl p-5 mb-6 border border-violet-100 flex gap-4 items-center"
        >
          <span className="text-4xl sm:text-5xl shrink-0">{manager.emoji}</span>
          <motion.div className="text-left">
            <p className="font-bold text-violet-800 mb-1">{manager.name}</p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {managerNote}
            </p>
          </motion.div>
        </motion.div>
      )}

      {/* Continue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={next}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg py-4 rounded-2xl shadow-lg shadow-blue-200 transition-colors"
      >
        See Final Results →
      </motion.button>
    </motion.div>
  );
}
