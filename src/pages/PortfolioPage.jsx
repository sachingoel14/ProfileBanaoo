import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, LoaderCircle } from "lucide-react";
import { getProfile } from "../services/api";
import { getPortfolioTemplate } from "../portfolios/templates";

function extractProfile(response) {
  const payload = response?.data ?? response;

  // API response can contain a saved record:
  // { id, resume, profile: { profile, skills, experience, ... } }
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

  if (record?.skills || record?.experience || record?.projects) {
    return record;
  }

  return null;
}

export default function PortfolioPage() {
  const { profileId, templateId } = useParams();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setLoading(true);
        setError("");

        const response = await getProfile(profileId);
        const parsedProfile = extractProfile(response);

        if (!parsedProfile) {
          throw new Error("Profile data is missing or invalid.");
        }

        if (active) {
          setProfile(parsedProfile);
        }
      } catch (err) {
        if (active) {
          setError(
            err?.response?.data?.message ||
              err?.message ||
              "Failed to load portfolio."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [profileId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <LoaderCircle className="w-8 h-8 animate-spin text-blue-400" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-6">
        <div className="text-center max-w-lg">
          <h1 className="text-2xl font-bold mb-3">Portfolio unavailable</h1>
          <p className="text-gray-400 mb-6">{error}</p>

          <button
            onClick={() => navigate(`/builder/${profileId}`)}
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition"
          >
            Back to Builder
          </button>
        </div>
      </div>
    );
  }

  const template = getPortfolioTemplate(templateId || "developer");

  if (!template) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-3">Template not found</h1>
          <p className="text-gray-400 mb-6">
            The portfolio template "{templateId}" does not exist.
          </p>
          <button
            onClick={() => navigate(`/builder/${profileId}`)}
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500"
          >
            Choose another template
          </button>
        </div>
      </div>
    );
  }

  const TemplateComponent = template.component;

  return (
    <div className="min-h-screen">
      <TemplateComponent profile={profile} />
    </div>
  );
}