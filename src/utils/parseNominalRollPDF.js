import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";

// Set worker - must be done before any getDocument() call
// Use CDN for reliability (matches pdfjs-dist v5.x)
GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@5.4.624/build/pdf.worker.mjs`;

/**
 * Extract raw text from PDF file
 */
async function extractTextFromPDF(file) {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await getDocument(arrayBuffer).promise;
  const numPages = pdf.numPages;
  let fullText = "";

  for (let i = 1; i <= numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent({ includeMarkedContent: true });
    const pageText = textContent.items
      .map((item) => (item.hasEOL ? item.str + "\n" : item.str))
      .join("");
    fullText += pageText + "\n";
  }

  return fullText;
}

/**
 * Parse nominal roll PDF text into structured data
 * Handles format like:
 * College : BLOSSOM ARTS & SCIENCE COLLEGE...
 * Exam Name: 11/2025--AZ1112025-CBCSS
 * Paper Details :COMMUNICATIVE ARABIC--(ARB1A07(2)) / 2019
 * Exam Date :08-01-2026 09:30 AM
 * SI.No | Reg.No | Name | D.O.B | Sign | Remarks
 * 1 | BLAXBCM054 | DILSHAD BANNA N | 28-11-2005 | | |
 */
export function parseNominalRollText(text) {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  let collegeName = "";
  let examName = "";
  let paper = "";
  let examDate = "";
  let examTime = "09:30 AM";
  const students = [];

  // Regex patterns for header extraction
  const collegeMatch = text.match(/College\s*:\s*(.+?)(?=Exam Name|$)/is);
  if (collegeMatch) collegeName = collegeMatch[1].trim();

  const examNameMatch = text.match(/Exam\s*Name\s*:\s*(.+?)(?=Paper|Exam Date|$)/is);
  if (examNameMatch) examName = examNameMatch[1].trim();

  const paperMatch = text.match(/Paper\s*Details?\s*:\s*(.+?)(?=Exam Date|SI\.No|Reg\.No|$)/is);
  if (paperMatch) paper = paperMatch[1].trim();

  const dateMatch = text.match(/Exam\s*Date\s*:\s*(\d{1,2}-\d{1,2}-\d{4})\s*(\d{1,2}:\d{2}\s*[AP]M)?/i);
  if (dateMatch) {
    examDate = dateMatch[1];
    if (dateMatch[2]) examTime = dateMatch[2].trim();
    // Convert DD-MM-YYYY to YYYY-MM-DD for date input
    const [d, m, y] = examDate.split("-");
    examDate = `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }

  // Find table rows - Reg.No must contain letters and digits, so plain names
  // like "MOHAMMED" are never treated as register numbers.
  const regNoPattern = /^(?=.*[A-Z])(?=.*\d)[A-Z0-9]{8,20}$/;
  const dobPattern = /\d{1,2}-\d{1,2}-\d{4}/;

  // Only skip a line if it looks like the actual header row (has Reg.No / Sl.No and column headers),
  // not just any line containing "N" or "No" (which would wrongly skip "DILSHAD BANNA N" row).
  const isHeaderRow = (parts) => {
    const lineLower = parts.join(" ").toLowerCase();
    const hasRegNo = /reg\.?\s*no|sl\.?\s*no|si\.?\s*no/i.test(lineLower);
    const hasNameCol = /\bname\b/i.test(lineLower);
    const hasDobCol = /d\.?\s*o\.?\s*b/i.test(lineLower);
    return parts.length >= 3 && (hasRegNo || hasNameCol) && (hasNameCol || hasDobCol || hasRegNo);
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Split by 2+ spaces or tab; also try single-space split if we get only one part (PDFs often use single spaces)
    let parts = line.split(/\s{2,}|\t/).map((p) => p.trim()).filter(Boolean);
    if (parts.length <= 1 && line.trim()) {
      parts = line.trim().split(/\s+/).filter(Boolean);
    }

    if (parts.length === 0) continue;

    // Skip only lines that look like the table header row, not data with "N" etc.
    if (isHeaderRow(parts)) continue;

    // Look for Reg.No pattern in parts (e.g. BLAXBCM054, BLAWBCM121)
    const regNoIdx = parts.findIndex((p) => regNoPattern.test(p) && p.length >= 8 && p.length <= 20);
    if (regNoIdx >= 0) {
      const regNo = parts[regNoIdx];
      const afterRegNo = parts.slice(regNoIdx + 1);
      const dobIdx = afterRegNo.findIndex((p) => dobPattern.test(p));
      const nameParts = dobIdx >= 0 ? afterRegNo.slice(0, dobIdx) : afterRegNo;
      const name = nameParts.join(" ").trim();

      // Always capture any detected register number, even if the name parsing
      // is imperfect (e.g. split across lines). We'll fill name with an
      // empty string if we can't reliably parse it here, instead of dropping
      // the entire record.
      if (!students.some((s) => s.registerNumber === regNo)) {
        students.push({
          registerNumber: regNo,
          name: !/^\d+$/.test(name) ? name : "",
        });
      }
    }

    // Alternative: whole line regex for "number RegNo Name DOB" (space or tab separated)
    const lineMatch = line.match(/^\d+\s+((?=.*\d)[A-Za-z0-9]{8,20})\s+(.+?)(?:\s+\d{1,2}-\d{1,2}-\d{4})/);
    if (lineMatch) {
      const regNo = lineMatch[1].toUpperCase();
      const name = lineMatch[2].trim();
      if (regNoPattern.test(regNo) && !students.some((s) => s.registerNumber === regNo)) {
        students.push({ registerNumber: regNo, name: name || "" });
      }
    }
  }

  // Deduplicate by register number
  const seen = new Set();
  const uniqueStudents = students.filter((s) => {
    if (seen.has(s.registerNumber)) return false;
    seen.add(s.registerNumber);
    return true;
  });

  return {
    collegeName: collegeName || "College",
    examName: examName || "Exam",
    paper,
    examDate: examDate || new Date().toISOString().split("T")[0],
    examTime,
    scheme: examName.toLowerCase().includes("cucbcss") ? "CUCBCSS" : examName.toLowerCase().includes("fyugp") ? "FYUGP" : "CBCSS",
    students: uniqueStudents,
  };
}

/**
 * Parse PDF file and return structured nominal roll data
 */
export async function parseNominalRollPDF(file) {
  const text = await extractTextFromPDF(file);
  return parseNominalRollText(text);
}
