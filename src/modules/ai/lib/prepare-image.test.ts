import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { IMAGE_MAX_BYTES, ImageError, looksLikeHeic, prepareImage } from './prepare-image';

const decode = vi.fn();
const drawImage = vi.fn();
let encodedSize = 1000;
let canvases: HTMLCanvasElement[] = [];

beforeEach(() => {
  encodedSize = 1000;
  canvases = [];
  decode.mockReset();
  drawImage.mockReset();
  vi.stubGlobal('createImageBitmap', decode);
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(function (
    this: HTMLCanvasElement,
  ) {
    canvases.push(this);
    return { fillRect: vi.fn(), drawImage, fillStyle: '' } as unknown as CanvasRenderingContext2D;
  } as never);
  vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation((done, type) =>
    done(new Blob([new Uint8Array(encodedSize)], { type: type ?? 'image/png' })),
  );
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const bitmap = (width: number, height: number) => ({ width, height, close: vi.fn() });
const file = (bytes: string, type = '') => new Blob([bytes], { type });

describe('prepareImage', () => {
  it('scales a big photo down to 2048 on its longer side, as a JPEG', async () => {
    const image = bitmap(4032, 3024);
    decode.mockResolvedValue(image);
    const out = await prepareImage(file('x', 'image/jpeg'));
    expect(decode).toHaveBeenCalledWith(expect.any(Blob), { imageOrientation: 'from-image' });
    expect([canvases[0]!.width, canvases[0]!.height]).toEqual([2048, 1536]);
    expect(drawImage).toHaveBeenCalledWith(image, 0, 0, 2048, 1536);
    expect(out.type).toBe('image/jpeg');
    expect(image.close).toHaveBeenCalled();
  });

  it('re-encodes a small photo too (no EXIF, no location), keeping its size', async () => {
    decode.mockResolvedValue(bitmap(800, 1200));
    const out = await prepareImage(file('x', 'image/png'));
    expect([canvases[0]!.width, canvases[0]!.height]).toEqual([800, 1200]);
    expect(out.type).toBe('image/jpeg');
  });

  it('tells a HEIC this browser cannot open apart from a file that is no picture', async () => {
    decode.mockRejectedValue(new Error('decode'));
    await expect(prepareImage(file('x', 'image/heic'))).rejects.toEqual(new ImageError('heic'));
    await expect(prepareImage(file('not a picture', 'text/plain'))).rejects.toEqual(
      new ImageError('unsupported'),
    );
  });

  it('refuses a result over the server limit', async () => {
    decode.mockResolvedValue(bitmap(2000, 2000));
    encodedSize = IMAGE_MAX_BYTES + 1;
    await expect(prepareImage(file('x', 'image/jpeg'))).rejects.toEqual(new ImageError('tooLarge'));
  });
});

describe('looksLikeHeic', () => {
  it('knows a HEIC by its type, or by its ftyp brand when the type is empty', async () => {
    expect(await looksLikeHeic(file('', 'image/heif'))).toBe(true);
    expect(await looksLikeHeic(file('\0\0\0\x18ftypheic....'))).toBe(true);
    expect(await looksLikeHeic(file('\0\0\0\x18ftypisom....'))).toBe(false);
    expect(await looksLikeHeic(file('\xff\xd8\xff\xe0', 'image/jpeg'))).toBe(false);
  });
});
