/**
 * Downscales and re-encodes a photo as a JPEG data URL so it fits inside EmailJS's
 * attachment allowance (Personal plan: 500 KB total per request). Phone photos are
 * typically 3–8 MB, so sending them untouched would be rejected.
 *
 * Steps down dimensions/quality until the encoded file is under `maxBytes`.
 */
export async function compressImage(
  file: File,
  { maxDimension = 1280, maxBytes = 150_000 }: { maxDimension?: number; maxBytes?: number } = {},
): Promise<string> {
  const bitmap = await loadImage(file);
  let dimension = maxDimension;
  let quality = 0.75;

  for (let attempt = 0; attempt < 8; attempt++) {
    const scale = Math.min(1, dimension / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is not supported in this browser");
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL("image/jpeg", quality);
    // base64 encodes 3 bytes as 4 chars, so decoded size ≈ 3/4 of the payload length.
    const bytes = Math.ceil((dataUrl.length - dataUrl.indexOf(",") - 1) * 0.75);
    if (bytes <= maxBytes) return dataUrl;

    if (quality > 0.5) quality -= 0.1;
    else dimension = Math.round(dimension * 0.8);
  }
  throw new Error(`Could not compress ${file.name} small enough to send`);
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`${file.name} is not an image this browser can read`));
    };
    img.src = url;
  });
}
