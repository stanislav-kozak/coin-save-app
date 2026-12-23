/** Photos per message, as the server accepts them. */
export const IMAGES_MAX = 3;
/** The server's limit per photo. */
export const IMAGE_MAX_BYTES = 5 * 1024 * 1024;
/** The longer side is scaled down to this: enough to read a receipt, small enough to send fast. */
export const IMAGE_MAX_SIDE = 2048;
const JPEG_QUALITY = 0.85;

/**
 * What the file picker offers. JPEG first: Safari on iOS then hands a HEIC photo over as a JPEG
 * (it converts to the first type listed).
 */
export const IMAGE_ACCEPT =
  'image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif,.heic,.heif';

/** `unsupported`: not a picture we can read. `heic`: a HEIC this browser can't decode. */
export type ImageProblem = 'unsupported' | 'heic' | 'tooLarge';

export class ImageError extends Error {
  constructor(readonly problem: ImageProblem) {
    super(problem);
  }
}

const HEIC_BRANDS = new Set(['heic', 'heix', 'hevc', 'hevx', 'heim', 'heis', 'mif1', 'msf1']);

/** A HEIC/HEIF by its type, or by its `ftyp` box when the type is empty (some file pickers). */
export async function looksLikeHeic(file: Blob): Promise<boolean> {
  if (/^image\/hei[cf]/.test(file.type)) return true;
  const head = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const text = String.fromCharCode(...head);
  return text.slice(4, 8) === 'ftyp' && HEIC_BRANDS.has(text.slice(8, 12));
}

const decode = (blob: Blob) => createImageBitmap(blob, { imageOrientation: 'from-image' });

function toJpeg(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new ImageError('unsupported'))),
      'image/jpeg',
      JPEG_QUALITY,
    ),
  );
}

/**
 * A photo ready to send: a JPEG no larger than {@link IMAGE_MAX_SIDE} on its longer side. Always
 * re-encoded, even when already small: that drops the EXIF data, the location with it.
 *
 * Safari decodes HEIC itself; elsewhere a HEIC is refused with `heic` so the user can save it as a
 * JPEG.
 */
export async function prepareImage(file: Blob): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await decode(file);
  } catch {
    throw new ImageError((await looksLikeHeic(file)) ? 'heic' : 'unsupported');
  }
  try {
    const scale = Math.min(1, IMAGE_MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new ImageError('unsupported');
    // A transparent PNG would turn black in a JPEG: put it on white, like paper.
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const jpeg = await toJpeg(canvas);
    if (jpeg.size > IMAGE_MAX_BYTES) throw new ImageError('tooLarge');
    return jpeg;
  } finally {
    bitmap.close();
  }
}
