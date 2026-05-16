import { motion } from "framer-motion";

export default function ProgressBar({ currentStep }) {
  const totalSteps = 6;
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="fixed top-0 left-0 w-full z-50 px-4 py-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-slate-200 rounded-full h-3 overflow-hidden shadow-inner">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        <div className="flex justify-between mt-2 text-xs sm:text-sm text-slate-500 font-medium px-1">
          <span>Start</span>
          <span>Pooling</span>
          <span>Manager</span>
          <span>Market</span>
          <span>Report</span>
          <span>Finish</span>
        </div>
      </div>
    </div>
  );
}