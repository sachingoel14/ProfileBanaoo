
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProfile } from "../services/api";
import { getPortfolioTemplate } from "../portfolios/templates";

const templates = [
  {
    id: "developer",
    name: "Developer",
    description: "Dark, modern, technical portfolio.",
    accent: "#34d399",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean, elegant, content-focused portfolio.",
    accent: "#d6b98c",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Bold, expressive and colorful portfolio.",
    accent: "#e879f9",
  },
];

function extractProfile(response) {
  const payload = response?.data ?? response;
  const record = payload?.data ?? payload;

  if (record?.profile?.profile) {
    return record.profile;
  }

  if (
    record?.profile &&
    (record.profile.skills ||
      record.profile.experience ||
      record.profile.projects)
  ) {
    return record.profile;
  }

  if (
    record?.skills ||
    record?.experience ||
    record?.projects ||
    record?.education
  ) {
    return record;
  }

  return null;
}

export default function PortfolioBuilder() {
  const { profileId } = useParams();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState("developer");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [fullscreen, setFullscreen] = useState(false);

  // Publishing states
  const [publishedLink, setPublishedLink] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        setLoading(true);
        setError("");

        const response = await getProfile(profileId);
        const extracted = extractProfile(response);

        if (!extracted) {
          throw new Error("Unable to read your saved profile.");
        }

        if (active) {
          setProfile(extracted);
        }
      } catch (err) {
        console.error("Builder profile error:", err);

        if (active) {
          setError(
            err?.response?.data?.message ||
              err.message ||
              "Failed to load profile."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [profileId]);

  const templateInfo = templates.find(
    (item) => item.id === selectedTemplate
  );

  const templateDefinition = getPortfolioTemplate(selectedTemplate);
  const PreviewComponent = templateDefinition?.component;

  const personal = profile?.profile || {};
  const name = personal.name || "Your Name";

  const openFullPortfolio = () => {
    navigate(`/portfolio/${profileId}/${selectedTemplate}`);
  };

  // Generate the portfolio link
  const publishPortfolio = () => {
    const portfolioUrl = `${window.location.origin}/portfolio/${profileId}/${selectedTemplate}`;

    setPublishedLink(portfolioUrl);
    setCopied(false);
  };

  // Copy portfolio link
  const copyPortfolioLink = async () => {
    try {
      await navigator.clipboard.writeText(publishedLink);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch (err) {
      console.error("Copy failed:", err);
      alert("Unable to copy link. Please copy it manually.");
    }
  };

  // Open generated portfolio in new tab
  const openPublishedPortfolio = () => {
    window.open(publishedLink, "_blank", "noopener,noreferrer");
  };

  // Reset link whenever template changes
  const changeTemplate = (templateId) => {
    setSelectedTemplate(templateId);
    setPublishedLink("");
    setCopied(false);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090b] text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-violet-500" />
          <p className="text-sm text-gray-400">
            Loading portfolio studio...
          </p>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090b] px-6 text-white">
        <div className="max-w-md rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center">
          <h2 className="text-xl font-semibold">Profile unavailable</h2>
          <p className="mt-3 text-sm text-gray-400">
            {error || "We could not load your resume profile."}
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 rounded-lg bg-white px-5 py-3 text-sm font-medium text-black"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const previewContent = (
    <div
      className={`overflow-auto bg-white ${
        previewDevice === "mobile"
          ? "mx-auto w-[390px] max-w-full rounded-[28px] border-[6px] border-[#202024] shadow-2xl"
          : "w-full"
      }`}
      style={{
        height: fullscreen
          ? "calc(100vh - 100px)"
          : "calc(100vh - 220px)",
      }}
    >
      {PreviewComponent ? (
        <PreviewComponent profile={profile} />
      ) : (
        <div className="p-10 text-center text-black">
          Template not found.
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090b]/95 backdrop-blur-xl">
        <div className="flex h-[72px] items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-gray-400 hover:bg-white/5 hover:text-white"
            >
              ←
            </button>

            <div>
              <h1 className="font-bold">
                Profile<span className="text-violet-400">AI</span>
              </h1>
              <p className="text-xs text-gray-500">Live Portfolio Studio</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden text-xs text-gray-500 md:block">
              Editing portfolio for {name}
            </span>

            <button
              onClick={openFullPortfolio}
              className="rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-semibold hover:bg-violet-400"
            >
              Open Full Portfolio ↗
            </button>
          </div>
        </div>
      </header>

      {/* Main workspace */}
      <div className="grid min-h-[calc(100vh-72px)] grid-cols-1 xl:grid-cols-[340px_minmax(0,1fr)]">
        {/* Left editor */}
        <aside className="border-b border-white/10 bg-[#0e0e11] p-5 xl:border-b-0 xl:border-r xl:p-6">
          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
              Portfolio Editor
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              Design your site
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Switch templates and see your real portfolio update instantly.
            </p>
          </div>

          {/* Profile summary */}
          <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 text-lg font-bold">
                {name.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0">
                <h3 className="truncate font-semibold">{name}</h3>

                <p className="line-clamp-1 text-xs text-gray-400">
                  {personal.headline || "Professional Portfolio"}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-gray-500">
              <span>{profile.projects?.length || 0} Projects</span>
              <span>{profile.experience?.length || 0} Experiences</span>
            </div>
          </div>

          {/* Template picker */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold">Templates</h3>
              <span className="text-xs text-gray-500">3 available</span>
            </div>

            <div className="space-y-3">
              {templates.map((template) => {
                const selected = selectedTemplate === template.id;

                return (
                  <button
                    key={template.id}
                    onClick={() => changeTemplate(template.id)}
                    className={`w-full rounded-xl border p-4 text-left transition ${
                      selected
                        ? "border-violet-500/60 bg-violet-500/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="h-10 w-10 shrink-0 rounded-lg"
                        style={{
                          background: `linear-gradient(135deg, ${template.accent}55, ${template.accent}15)`,
                          border: `1px solid ${template.accent}40`,
                        }}
                      />

                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-semibold">
                          {template.name}
                        </h4>

                        <p className="mt-1 text-xs leading-5 text-gray-500">
                          {template.description}
                        </p>
                      </div>

                      <div
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                          selected
                            ? "border-violet-400 bg-violet-500 text-white"
                            : "border-white/20 text-transparent"
                        }`}
                      >
                        ✓
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected template info */}
          <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: templateInfo?.accent }}
              />

              <span className="text-sm font-medium">
                {templateInfo?.name} template active
              </span>
            </div>

            <p className="mt-2 text-xs leading-5 text-gray-500">
              Changes are applied immediately in the preview panel.
            </p>
          </div>

          {/* Publish Portfolio */}
          <div className="mt-6 rounded-2xl border border-violet-500/20 bg-violet-500/[0.05] p-4">
            <div className="flex items-center gap-2">
              <span className="text-lg">🚀</span>
              <h3 className="font-semibold">Publish Portfolio</h3>
            </div>

            <p className="mt-2 text-xs leading-5 text-gray-400">
              Generate a shareable link for your {templateInfo?.name} portfolio.
            </p>

            <button
              onClick={publishPortfolio}
              className="mt-4 w-full rounded-xl bg-violet-500 py-3 text-sm font-semibold transition hover:bg-violet-400"
            >
              Generate Portfolio Link
            </button>

            {publishedLink && (
              <div className="mt-4 rounded-xl border border-white/10 bg-black/30 p-3">
                <div className="mb-2 flex items-center gap-2 text-xs text-emerald-400">
                  <span>✓</span>
                  Portfolio link ready
                </div>

                <div className="break-all rounded-lg bg-black/40 p-3 text-xs leading-5 text-gray-300">
                  {publishedLink}
                </div>

                <button
                  onClick={copyPortfolioLink}
                  className="mt-3 w-full rounded-lg border border-white/10 py-2.5 text-sm font-medium transition hover:bg-white/5"
                >
                  {copied ? "✓ Copied!" : "📋 Copy Link"}
                </button>

                <button
                  onClick={openPublishedPortfolio}
                  className="mt-2 w-full rounded-lg bg-emerald-500 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-400"
                >
                  Open Portfolio ↗
                </button>
              </div>
            )}
          </div>

          {/* Navigation */}
          <button
            onClick={openFullPortfolio}
            className="mt-6 w-full rounded-xl bg-violet-500 py-3 text-sm font-semibold transition hover:bg-violet-400"
          >
            Open Full Website ↗
          </button>

          <button
            onClick={() => navigate("/")}
            className="mt-3 w-full rounded-xl border border-white/10 py-3 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
          >
            ← Back to Dashboard
          </button>
        </aside>

        {/* Preview area */}
        <section className="min-w-0 bg-[#151518] p-4 md:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-semibold">Live Preview</h2>

              <p className="mt-1 text-xs text-gray-500">
                Real portfolio rendering · {templateInfo?.name}
              </p>
            </div>

            {/* Device controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPreviewDevice("desktop")}
                className={`rounded-lg px-4 py-2 text-xs font-medium transition ${
                  previewDevice === "desktop"
                    ? "bg-white text-black"
                    : "border border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                Desktop
              </button>

              <button
                onClick={() => setPreviewDevice("mobile")}
                className={`rounded-lg px-4 py-2 text-xs font-medium transition ${
                  previewDevice === "mobile"
                    ? "bg-white text-black"
                    : "border border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                Mobile
              </button>

              <button
                onClick={() => setFullscreen(!fullscreen)}
                className="rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-gray-400 transition hover:text-white"
              >
                {fullscreen ? "Exit Focus" : "Focus Preview"}
              </button>
            </div>
          </div>

          {/* Preview browser frame */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#202024] shadow-2xl">
            {/* Browser bar */}
            <div className="flex h-11 items-center gap-2 border-b border-white/5 px-4">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />

              <div className="ml-4 flex-1 rounded-md bg-black/20 px-3 py-1 text-center text-[11px] text-gray-500">
                profileai.local/{selectedTemplate}
              </div>
            </div>

            <div className="overflow-auto p-3 md:p-4">
              {previewContent}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
            <p>
              Previewing{" "}
              <span className="text-gray-300">
                {templateInfo?.name}
              </span>
            </p>

            <button
              onClick={openFullPortfolio}
              className="text-violet-400 transition hover:text-violet-300"
            >
              Open standalone preview ↗
            </button>
          </div>
        </section>
      </div>

      {/* Fullscreen preview overlay */}
      {fullscreen && (
        <div className="fixed inset-0 z-[100] overflow-auto bg-[#09090b] p-4 md:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Focus Preview</h2>

              <p className="text-xs text-gray-500">
                {templateInfo?.name} template
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() =>
                  setPreviewDevice(
                    previewDevice === "desktop" ? "mobile" : "desktop"
                  )
                }
                className="rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300"
              >
                Switch to {previewDevice === "desktop" ? "Mobile" : "Desktop"}
              </button>

              <button
                onClick={() => setFullscreen(false)}
                className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black"
              >
                Close Preview ✕
              </button>
            </div>
          </div>

          <div className="mx-auto max-w-[1600px]">
            {previewContent}
          </div>
        </div>
      )}
    </div>
  );
}
