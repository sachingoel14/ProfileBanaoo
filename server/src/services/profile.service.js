
import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// server/data/profiles
const PROFILES_DIR = path.resolve(__dirname, "../../data/profiles");

async function ensureProfilesDirectory() {
  await fs.mkdir(PROFILES_DIR, { recursive: true });
}

export async function saveProfile(profileData) {
  await ensureProfilesDirectory();

  const id = randomUUID();

  const record = {
    id,
    createdAt: new Date().toISOString(),
    resume: profileData.resume,
    profile: profileData.profile,
  };

  const filePath = path.join(PROFILES_DIR, `${id}.json`);
  const tempPath = `${filePath}.tmp`;

  try {
    // Write to a temporary file first
    await fs.writeFile(tempPath, JSON.stringify(record, null, 2), "utf8");

    // Rename temp file to final file (atomic on the same filesystem)
    await fs.rename(tempPath, filePath);

    console.log(`[Profile Storage] Profile saved: ${id}`);

    return record;
  } catch (error) {
    // Remove temp file if saving fails
    await fs.rm(tempPath, { force: true });
    throw error;
  }
}

export async function getProfileById(id) {
  await ensureProfilesDirectory();

  // Validate UUID to prevent path traversal
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    return null;
  }

  const filePath = path.join(PROFILES_DIR, `${id}.json`);

  try {
    const fileContent = await fs.readFile(filePath, "utf8");
    return JSON.parse(fileContent);
  } catch (error) {
    if (error.code === "ENOENT") {
      return null;
    }

    throw error;
  }
}

export async function getAllProfiles() {
  await ensureProfilesDirectory();

  const files = await fs.readdir(PROFILES_DIR);

  const profileFiles = files.filter((file) =>
    file.endsWith(".json")
  );

  const profiles = await Promise.all(
    profileFiles.map(async (file) => {
      const filePath = path.join(PROFILES_DIR, file);
      const content = await fs.readFile(filePath, "utf8");
      return JSON.parse(content);
    })
  );

  // Newest profiles first
  return profiles.sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
}
