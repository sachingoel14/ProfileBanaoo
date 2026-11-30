
import fs from "fs/promises";

export async function isPDFFile(filePath) {
  const handle = await fs.open(filePath, "r");

  try {
    const buffer = Buffer.alloc(5);
    const { bytesRead } = await handle.read(buffer, 0, 5, 0);

    return bytesRead === 5 && buffer.toString("ascii") === "%PDF-";
  } finally {
    await handle.close();
  }
}

export async function deleteFile(filePath) {
  if (!filePath) return;

  try {
    await fs.unlink(filePath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("File cleanup failed:", error.message);
    }
  }
}
