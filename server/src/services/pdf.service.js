
import pdfParse from "pdf-parse";

export async function extractPDFText(fileBuffer) {
  const result = await pdfParse(fileBuffer);

  const extractedText = result.text
    .replace(/\r/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return {
    text: extractedText,
    metadata: {
      pageCount: result.numpages,
      pdfInfo: result.info || {},
    },
  };
}
