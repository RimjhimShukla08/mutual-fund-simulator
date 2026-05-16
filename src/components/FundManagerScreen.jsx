import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const managers = [
  {
    name: "Safe Sara",
    emoji: "🛡️",
    desc: "I like safe investments.",
    traits: ["Stable companies", "Lower risk", "Smaller rewards"],
    ring: "ring-emerald-400",
    border: "border-emerald-200",
    bg: "from-emerald-50 to-teal-50",
    selectedBg: "from-emerald-100 to-teal-100",
  },
  {
    name: "Balanced Ben",
    emoji: "⚖️",
    desc: "I mix safe and risky investments.",
    traits: ["Balanced choices", "Medium risk", "Steady growth"],
    ring: "ring-blue-400",
    border: "border-blue-200",
    bg: "from-blue-50 to-indigo-50",
    selectedBg: "from-blue-100 to-indigo-100",
  },
  {
    name: "Risky Ravi",
    emoji: "🚀",
    desc: "I take big risks for bigger rewards!",
    traits: ["High growth chance", "Bigger ups and downs", "Riskier choices"],
    ring: "ring-orange-400",
    border: "border-orange-200",
    bg: "from-orange-50 to-amber-50",
    selectedBg: "from-orange-100 to-amber-100",
  },
];

export default function FundManagerScreen({ setManager, next }) {
  const [selected, setSelected] = useState(null);

  const handleInvest = () => {
    if (!selected) return;
    setManager(selected);
    next();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl shadow-xl shadow-slate-200/80 p-6 sm:p-10 w-full max-w-4xl"
    >
      {/* Header */}
      <div className="text-center mb-6">
        <motion.h1
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-3"
        >
          Choose Your Fund Manager 🧠
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-slate-500 text-base sm:text-lg leading-relaxed max-w-lg mx-auto"
        >
          When lots of people put money together, someone helps decide where to
          invest it.
        </motion.p>
      </div>

      {/* Explanation card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-2xl p-5 sm:p-6 mb-8 border border-violet-100"
      >
        <div className="flex items-start gap-3 sm:gap-4">
          <span className="text-3xl sm:text-4xl shrink-0">🎯</span>
          <motion.div>
            <h2 className="font-bold text-lg sm:text-xl text-violet-800 mb-2">
              What is a Fund Manager?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              A fund manager is like the{" "}
              <span className="font-bold text-violet-600">team captain</span> for
              money. They decide where everyone&apos;s money should be invested.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Manager cards */}
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        {managers.map((manager, i) => {
          const isSelected = selected?.name === manager.name;

          return (
            <motion.button
              key={manager.name}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelected(manager)}
              className={`text-left p-5 rounded-2xl border-2 transition-all bg-gradient-to-br ${
                isSelected
                  ? `${manager.selectedBg} ${manager.border} ring-4 ${manager.ring} shadow-lg`
                  : `${manager.bg} ${manager.border} hover:shadow-md`
              }`}
            >
             <motion.div className="text-5xl mb-3 text-center">{manager.emoji}</motion.div>
              <h3 className="font-bold text-lg text-slate-800 text-center mb-1">
                {manager.name}
              </h3>
              <p className="text-sm text-slate-500 text-center mb-4 italic">
                &ldquo;{manager.desc}&rdquo;
              </p>
              <ul className="space-y-1.5">
                {manager.traits.map((trait) => (
                  <li
                    key={trait}
                    className="text-xs sm:text-sm text-slate-600 flex items-center gap-2"
                  >
                    <span className="text-emerald-500 font-bold">✓</span>
                    {trait}
                  </li>
                ))}
              </ul>
            </motion.button>
          );
        })}
      </div>

      {/* Confirmation bubble */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            className="flex justify-center mb-6"
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="relative bg-slate-800 text-white font-bold px-5 py-3 rounded-2xl shadow-lg text-center text-sm sm:text-base"
            >
              You picked {selected.name}! {selected.emoji}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-800 rotate-45" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Continue button */}
      <motion.button
        whileHover={selected ? { scale: 1.02 } : {}}
        whileTap={selected ? { scale: 0.98 } : {}}
        onClick={handleInvest}
        disabled={!selected}
        className={`w-full font-bold text-lg py-4 rounded-2xl transition-colors ${
          selected
            ? "bg-blue-500 hover:bg-blue-600 text-white shadow-lg shadow-blue-200 cursor-pointer"
            : "bg-slate-200 text-slate-400 cursor-not-allowed"
        }`}
      >
        Let&apos;s Invest →
      </motion.button>
    </motion.div>
  );
}
