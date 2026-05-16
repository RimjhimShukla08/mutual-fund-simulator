import { motion } from "framer-motion";

const kids = ["👦", "👧", "🧒", "👦", "👧"];

const learnings = [
  { emoji: "🤝", text: "People pool money together" },
  { emoji: "🧠", text: "Fund managers help decide investments" },
  {
    emoji: "📦",
    text: "Money is spread across many investments to reduce risk",
  },
];

export default function ResultScreen({ money, manager, onPlayAgain }) {
  const sharePerKid = Math.round(money / 5);

  const handlePlayAgain = () => {
    if (onPlayAgain) {
      onPlayAgain();
    } else {
      window.location.reload();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl shadow-xl shadow-slate-200/80 p-6 sm:p-10 w-full max-w-2xl"
    >
      {/* Celebration header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="text-center mb-8"
      >
        <motion.h1
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-3 leading-tight"
        >
          Your Mutual Fund Adventure is Complete! 🎉
        </motion.h1>
        <p className="text-slate-500 text-base sm:text-lg leading-relaxed max-w-md mx-auto">
          You and your friends invested together and learned how mutual funds
          work.
        </p>
      </motion.div>

      {/* Fund jar + final value */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-b from-amber-100 to-amber-200 border-2 border-amber-300 rounded-3xl p-6 sm:p-8 mb-6 text-center shadow-lg shadow-amber-100"
      >
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [0, 2, -2, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="text-6xl sm:text-7xl mb-3"
        >
          🫙
        </motion.div>
        <p className="text-sm font-semibold text-amber-800 mb-1">
          Final Fund Value
        </p>
        <motion.p
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, type: "spring" }}
          className="text-4xl sm:text-5xl font-extrabold text-amber-900"
        >
          ₹{money.toLocaleString("en-IN")}
        </motion.p>

        {manager && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4 inline-flex items-center gap-2 bg-white/70 px-4 py-2 rounded-xl"
          >
            <span className="text-sm text-slate-500">Managed by:</span>
            <span className="text-xl">{manager.emoji}</span>
            <span className="font-bold text-slate-700">{manager.name}</span>
          </motion.div>
        )}
      </motion.div>

      {/* Friends share */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mb-6"
      >
        <p className="text-center text-sm font-semibold text-slate-500 mb-3">
          Each friend gets an equal share
        </p>
        <motion.div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {kids.map((emoji, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              className="flex flex-col items-center bg-slate-50 rounded-xl px-3 py-2 border border-slate-100"
            >
              <span className="text-2xl sm:text-3xl">{emoji}</span>
              <span className="text-sm font-bold text-emerald-600 mt-1">
                ₹{sharePerKid.toLocaleString("en-IN")}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Learning recap */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-2xl p-5 sm:p-6 mb-6 border border-indigo-100"
      >
        <h2 className="font-extrabold text-lg sm:text-xl text-indigo-800 mb-4 text-center">
          What Did You Learn?
        </h2>
        <ul className="space-y-3">
          {learnings.map((item, i) => (
            <motion.li
              key={item.text}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55 + i * 0.1 }}
              className="flex items-start gap-3 text-slate-700 text-sm sm:text-base"
            >
              <span className="text-xl shrink-0">{item.emoji}</span>
              <span>{item.text}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, type: "spring" }}
        className="bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-amber-200 rounded-2xl p-5 sm:p-6 mb-6 text-center"
      >
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          className="text-5xl mb-2"
        >
          🏅
        </motion.div>
        <p className="font-extrabold text-xl text-amber-800 mb-1">
          Mutual Fund Master
        </p>
        <p className="text-amber-700 text-sm sm:text-base">
          You&apos;re getting smarter with money!
        </p>
      </motion.div>

      {/* Play again */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handlePlayAgain}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg py-4 rounded-2xl shadow-lg shadow-blue-200 transition-colors"
      >
        Play Again
      </motion.button>
    </motion.div>
  );
}
