import { list } from "@vercel/blob";

const CSV_FILENAME = "submissions.csv";
const CSV_HEADER = "timestamp,phone,opt_out\n";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  if (token !== process.env.DOWNLOAD_SECRET) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { blobs } = await list({ prefix: CSV_FILENAME });
  const existing = blobs.find((b) => b.pathname === CSV_FILENAME);

  let content = CSV_HEADER;
  if (existing) {
    const res = await fetch(existing.url);
    if (res.ok) content = await res.text();
  }

  return new Response(content, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename="submissions.csv"`,
    },
  });
}
