
import { motion } from "framer-motion";
import { FileText, LoaderCircle, CheckCircle2 } from "lucide-react";

export default function GenerationProgress({ progress, stage }) {
  const uploadComplete = progress >= 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
          <FileText size={20} />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900">
            Processing your resume
          </h3>
          <p className="text-sm text-gray-500">{stage}</p>
        </div>
      </div>

      <div className="mt-7">
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-gray-500">Upload progress</span>
          <span className="font-semibold text-violet-700">{progress}%</span>
        </div>

        <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-xl bg-gray-50 p-4">
        {uploadComplete ? (
          <LoaderCircle className="animate-spin text-violet-600" size={20} />
        ) : (
          <LoaderCircle className="animate-spin text-violet-600" size={20} />
        )}

        <div>
          <p className="text-sm font-medium text-gray-700">
            {uploadComplete
              ? "File received. Waiting for PDF extraction..."
              : "Uploading your PDF"}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Please keep this page open.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
