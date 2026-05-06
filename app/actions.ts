"use server";

import { put, list } from "@vercel/blob";

export type ActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

const CSV_FILENAME = "submissions.csv";
const CSV_HEADER = "timestamp,phone,opt_out\n";

export async function submitPhone(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const phone = (formData.get("phone") as string | null)?.trim();
  const optOut = true;

  if (!phone) {
    return { status: "error", message: "Phone number is required." };
  }

  const timestamp = new Date().toISOString();
  const newRow = `${timestamp},${phone},${optOut}\n`;

  try {
    // Fetch existing CSV content if it exists
    let existingContent = CSV_HEADER;

    const { blobs } = await list({ prefix: CSV_FILENAME });
    const existing = blobs.find((b) => b.pathname === CSV_FILENAME);
    if (existing) {
      const res = await fetch(existing.url);
      if (res.ok) existingContent = await res.text();
    }

    const updatedContent = existingContent + newRow;

    await put(CSV_FILENAME, updatedContent, {
      access: "public",
      contentType: "text/csv",
      addRandomSuffix: false,
      allowOverwrite: true,
    });

    return { status: "success", message: "You have been opted out." };
  } catch (err) {
    console.error("CSV write error:", err);
    return { status: "error", message: "Failed to save. Please try again." };
  }
}
