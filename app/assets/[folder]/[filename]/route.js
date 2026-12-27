import { readFile } from "fs/promises";
import path from "path";

const ALLOWED_FOLDERS = new Set(["marca", "maquetas"]);

const MIME_TYPES = {
  ".svg": "image/svg+xml; charset=utf-8",
  ".png": "image/png",
};

export async function GET(_request, { params }) {
  const { folder, filename } = await params;

  if (!ALLOWED_FOLDERS.has(folder)) {
    return new Response("Not found", { status: 404 });
  }

  const decodedName = decodeURIComponent(filename);
  if (
    !decodedName ||
    decodedName.includes("..") ||
    decodedName.includes("/") ||
    decodedName.includes("\\")
  ) {
    return new Response("Invalid path", { status: 400 });
  }

  const ext = path.extname(decodedName).toLowerCase();
  const contentType = MIME_TYPES[ext];
  if (!contentType) {
    return new Response("Unsupported file type", { status: 415 });
  }

  const filePath = path.join(process.cwd(), folder, decodedName);

  try {
    const data = await readFile(filePath);
    return new Response(data, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
