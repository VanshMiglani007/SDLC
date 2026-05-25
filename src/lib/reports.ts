import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export async function buildPdfReport(title: string, sections: string[]) {
  const pdfDoc = await PDFDocument.create();
  let page = pdfDoc.addPage([612, 792]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let cursorY = 740;
  page.drawText(title, {
    x: 50,
    y: cursorY,
    size: 20,
    font: fontBold,
    color: rgb(0.15, 0.2, 0.3),
  });

  cursorY -= 30;
  sections.forEach((section) => {
    const lines = section.split("\n");
    lines.forEach((line) => {
      if (cursorY < 60) {
        cursorY = 740;
        page = pdfDoc.addPage([612, 792]);
      }
      page.drawText(line, {
        x: 50,
        y: cursorY,
        size: 11,
        font,
        color: rgb(0.2, 0.2, 0.2),
      });
      cursorY -= 16;
    });
    cursorY -= 12;
  });

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}

export function buildCsvReport(rows: Array<Record<string, string | number>>) {
  if (rows.length === 0) {
    return "";
  }

  const headers = Object.keys(rows[0]);
  const escapeValue = (value: string | number) => {
    const text = String(value).replace(/"/g, '""');
    return `"${text}"`;
  };

  const lines = [headers.join(",")];
  rows.forEach((row) => {
    lines.push(headers.map((header) => escapeValue(row[header] ?? "")).join(","));
  });

  return lines.join("\n");
}
