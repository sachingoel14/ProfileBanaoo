
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { UploadCloud, FileText, X, Sparkles } from "lucide-react";

export default function UploadCard({ onGenerate, isGenerating }) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const validateFile = (selectedFile) => {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setError("Please upload a PDF file.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      return;
    }

    setError("");
    setFile(selectedFile);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    const droppedFile = event.dataTransfer.files?.[0];
    validateFile(droppedFile);
  };

  const handleGenerate = () => {
    if (!file || isGenerating) return;
    onGenerate(file);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Create your portfolio
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Upload your resume and let AI transform it into your personal website.
        </p>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex min-h-[240px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
          isDragging
            ? "border-violet-500 bg-violet-50"
            : "border-gray-200 bg-gray-50/70 hover:border-violet-300"
        }`}
      >
        {file ? (
          <div className="w-full max-w-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
              <FileText size={25} />
            </div>

            <h3 className="mt-4 truncate font-medium text-gray-800">
              {file.name}
            </h3>

            <p className="mt-1 text-sm text-gray-400">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>

            <button
              onClick={() => {
                setFile(null);
                setError("");
              }}
              className="mt-3 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-red-500"
            >
              <X size={14} />
              Remove file
            </button>
          </div>
        ) : (
          <>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
              <UploadCloud size={25} />
            </div>

            <h3 className="mt-4 font-medium text-gray-800">
              Drag & drop your resume here
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              PDF files only · Maximum size 5 MB
            </p>

            <button
              onClick={() => inputRef.current?.click()}
              className="mt-5 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:border-violet-300 hover:text-violet-700"
            >
              Browse files
            </button>
          </>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          hidden
          onChange={(e) => {
            validateFile(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>

      {error && (
        <p className="mt-3 text-sm text-red-500">{error}</p>
      )}

      <button
        onClick={handleGenerate}
        disabled={!file || isGenerating}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
      >
        <Sparkles size={17} />
        Generate my portfolio
      </button>
    </motion.div>
  );
}
