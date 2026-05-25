import { NextResponse } from "next/server";
import { buildCsvReport, buildPdfReport } from "@/lib/reports";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    title: string;
    sections: string[];
    format: "pdf" | "csv";
  };

  if (!body?.format || !body?.title) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (body.format === "csv") {
    const csv = buildCsvReport(
      body.sections.map((section, index) => ({
        id: index + 1,
        content: section,
      }))
    );

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="${body.title}.csv"`,
      },
    });
  }

  const pdfBytes = await buildPdfReport(body.title, body.sections ?? []);
  const pdfBuffer = Buffer.from(pdfBytes);

  return new NextResponse(pdfBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${body.title}.pdf"`,
    },
  });
}
