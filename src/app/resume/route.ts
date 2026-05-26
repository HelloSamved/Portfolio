import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";

export async function GET() {
  const resumePath = join(process.cwd(), "public", "Resume.pdf");
  const resume = await readFile(resumePath);

  return new Response(resume, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Samved-Jain-Resume.pdf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
