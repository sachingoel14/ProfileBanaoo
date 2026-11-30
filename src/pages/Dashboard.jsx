
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import BackendStatus from "../components/BackendStatus";
import { uploadResume } from "../services/api";
import {
  Sparkles,
  Globe,
  ShieldCheck,
  Zap,
  FileText,
  RefreshCw,
  ArrowRight,
  Palette,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import UploadCard from "../components/UploadCard";
import GenerationProgress from "../components/GenerationProgress";
import ProfilePreview from "../components/ProfilePreview";

export default function Dashboard() {
  const navigate = useNavigate();

  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState("");
  const [resumeData, setResumeData] = useState(null);
  const [uploadError, setUploadError] = useState("");

  const generatePortfolio = async (file) => {
    setIsGenerating(true);
    setProgress(0);
    setStage("Uploading resume...");
    setResumeData(null);
    setUploadError("");

    try {
      const result = await uploadResume(file, (percentage) => {
        setProgress(percentage);
        setStage(`Uploading resume... ${percentage}%`);
      });

      console.log("FULL RESPONSE JSON:", JSON.stringify(result, null, 2));

      console.log("Profile ID candidates:", {
        id: result.data?.id,
        profileId: result.data?.profileId,
        nestedId: result.data?.profile?.id,
        nestedProfileId: result.data?.profile?.profileId,
      });

      if (!result?.success || !result?.data) {
        throw new Error("Resume analysis failed. No profile data returned.");
      }

      setStage("AI analysis completed successfully");
      setProgress(100);
      setResumeData(result.data);
    } catch (error) {
      console.error("Resume generation error:", error);

      setUploadError(
        error.response?.data?.message ||
          error.message ||
          "Resume upload failed."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const openPortfolioBuilder = () => {
    const profileId = resumeData?.profileId;

    console.log("Profile ID:", profileId);

    if (!profileId) {
      setUploadError("Profile ID is missing. Please upload your resume again.");
      return;
    }

    navigate(`/builder/${profileId}`);
  };

  const resetDashboard = () => {
    setResumeData(null);
    setProgress(0);
    setStage("");
    setUploadError("");
    setIsGenerating(false);
  };

  return (
    <div className="flex min-h-screen bg-[#f8f9fc]">
      <Sidebar />

      <main className="min-w-0 flex-1 px-5 py-6 sm:px-8 lg:px-12">
        {/* Top navigation */}
        <header className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-400">
              WORKSPACE / DASHBOARD
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <BackendStatus />
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-xs font-semibold text-white">
              U
            </div>
          </div>
        </header>

        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#19132e] via-[#30205d] to-[#4c36a6] px-6 py-9 text-white sm:px-10 sm:py-12"
        >
          <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-purple-400/20 blur-3xl" />
          <div className="absolute -bottom-32 right-40 h-60 w-60 rounded-full bg-indigo-400/20 blur-3xl" />

          <div className="relative max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
              <Sparkles size={14} />
              <span className="text-xs font-medium">
                AI-powered portfolio builder
              </span>
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Your career deserves
              <br />
              a better spotlight.
            </h1>

            <p className="mt-4 max-w-md text-sm leading-6 text-purple-100/80 sm:text-base">
              Turn your resume into a beautiful, personalized portfolio website
              that helps opportunities find you.
            </p>

            <div className="mt-6 flex flex-wrap gap-5 text-xs text-purple-100/80">
              <span className="flex items-center gap-2">
                <ShieldCheck size={15} /> Secure resume processing
              </span>

              <span className="flex items-center gap-2">
                <Zap size={15} /> AI-powered personalization
              </span>
            </div>
          </div>
        </motion.section>

        {/* Main dashboard */}
        <section className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
          {/* Left column */}
          <div className="min-w-0">
            {!isGenerating && !resumeData ? (
              <UploadCard
                onGenerate={generatePortfolio}
                isGenerating={isGenerating}
              />
            ) : isGenerating ? (
              <GenerationProgress progress={progress} stage={stage} />
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
              >
                {/* Upload success summary */}
                <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-600">
                      <FileText size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h2 className="font-semibold text-gray-900">
                        Resume analyzed successfully
                      </h2>

                      <p className="mt-1 text-sm text-gray-500">
                        Your resume has been analyzed by AI and converted into a
                        structured professional profile.
                      </p>

                      {resumeData.resume?.originalName && (
                        <p className="mt-2 truncate text-xs text-gray-400">
                          {resumeData.resume.originalName}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Resume statistics */}
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-gray-50 p-3">
                      <p className="text-xs text-gray-400">PDF pages</p>
                      <p className="mt-1 text-xl font-semibold text-gray-800">
                        {resumeData.resume?.pageCount ?? "—"}
                      </p>
                    </div>

                    <div className="rounded-xl bg-gray-50 p-3">
                      <p className="text-xs text-gray-400">File size</p>
                      <p className="mt-1 text-xl font-semibold text-gray-800">
                        {resumeData.resume?.size
                          ? `${(resumeData.resume.size / 1024).toFixed(1)} KB`
                          : "—"}
                      </p>
                    </div>
                  </div>

                  {/* Main action */}
                  <button
                    type="button"
                    onClick={openPortfolioBuilder}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:brightness-110"
                  >
                    <Palette size={17} />
                    View & Build Portfolio
                    <ArrowRight size={17} />
                  </button>

                  {/* Upload another resume */}
                  <button
                    onClick={resetDashboard}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                  >
                    <RefreshCw size={15} />
                    Upload another resume
                  </button>
                </div>

                {/* AI profile preview */}
                <ProfilePreview data={resumeData.profile} />
              </motion.div>
            )}

            {/* Upload error */}
            {uploadError && (
              <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                {uploadError}
              </div>
            )}
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Portfolio status */}
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-gray-900">Portfolio status</h2>

                <span
                  className={`rounded-full px-3 py-1 text-xs ${
                    resumeData
                      ? "bg-green-50 text-green-600"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {resumeData ? "Profile Ready" : "Not started"}
                </span>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                  <Globe size={21} />
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-800">
                    Personal website
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    {resumeData
                      ? "AI profile generated successfully"
                      : "Upload a resume to begin"}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-gray-100 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Profile processing</span>

                  <span className="font-medium text-gray-700">
                    {resumeData ? "100%" : isGenerating ? `${progress}%` : "0%"}
                  </span>
                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-100">
                  <motion.div
                    animate={{
                      width: resumeData
                        ? "100%"
                        : isGenerating
                          ? `${progress}%`
                          : "0%",
                    }}
                    transition={{ duration: 0.4 }}
                    className="h-full rounded-full bg-violet-500"
                  />
                </div>
              </div>
            </div>

            {/* What's coming next */}
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                <Sparkles size={19} />
              </div>

              <h3 className="mt-4 font-semibold text-gray-900">
                What's coming next?
              </h3>

              <ul className="mt-4 space-y-3 text-sm text-gray-500">
                {[
                  "AI-powered resume improvement",
                  "Personalized portfolio themes",
                  "AI chatbot for your portfolio",
                  "Portfolio analytics",
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-0.5 text-violet-500">✦</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <footer className="py-8 text-center text-xs text-gray-400">
          Made for ambitious professionals · ProfileAI
        </footer>
      </main>
    </div>
  );
}
