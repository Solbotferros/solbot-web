/**
 * Comprueba los archivos que llegan por el formulario leyendo su contenido real.
 * El nombre, la extensión y el tipo que declara quien envía no son de fiar: se ignoran.
 *
 * Devuelve solo los bytes que forman parte de la imagen (sin nada añadido detrás ni textos
 * incrustados), o null si el archivo no es una imagen JPG, PNG, WebP o HEIC.
 */
export interface SafeImage {
  bytes: Buffer;
  extension: 'jpg' | 'png' | 'webp' | 'heic';
  contentType: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/heic';
}

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const PNG_CHUNKS_TO_KEEP = new Set(
  'IHDR PLTE IDAT IEND tRNS gAMA cHRM sRGB iCCP sBIT bKGD pHYs eXIf'.split(' '),
);

const HEIC_BRANDS = new Set(['heic', 'heix', 'heim', 'heis', 'hevc', 'hevx', 'hevm', 'hevs']);

const HEIC_BOXES = new Set(['ftyp', 'meta', 'mdat', 'moov', 'free', 'skip', 'uuid']);

const ascii = (data: Buffer, start: number, end: number) => data.toString('latin1', start, end);

function readJpeg(data: Buffer): Buffer | null {
  if (data.length < 4 || data[0] !== 0xff || data[1] !== 0xd8) return null;

  const parts = [data.subarray(0, 2)];
  let position = 2;
  let hasFrame = false;
  let hasScan = false;

  while (position + 1 < data.length) {
    if (data[position] !== 0xff) return null;

    const marker = data[position + 1];

    // Relleno permitido entre bloques
    if (marker === 0xff) {
      position += 1;
      continue;
    }

    // Fin de la imagen: lo que haya detrás se descarta
    if (marker === 0xd9) {
      parts.push(data.subarray(position, position + 2));
      return hasFrame && hasScan ? Buffer.concat(parts) : null;
    }

    if (position + 4 > data.length) break;

    const length = data.readUInt16BE(position + 2);
    let end = position + 2 + length;
    if (length < 2 || end > data.length) break;

    const isFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);

    if (isFrame) {
      if (length < 8 || data.readUInt16BE(position + 7) === 0) return null;
      hasFrame = true;
    }

    if (marker === 0xda) {
      if (!hasFrame) return null;
      hasScan = true;

      // Datos de la imagen: terminan en el siguiente marcador real
      while (end < data.length) {
        const next = data[end + 1];
        const isMarker =
          data[end] === 0xff && next !== 0x00 && next !== 0xff && !(next >= 0xd0 && next <= 0xd7);
        if (isMarker) break;
        end += 1;
      }
    }

    // De los bloques de información solo se guardan JFIF, EXIF (orientación), color y Adobe
    const isMetadata = (marker >= 0xe0 && marker <= 0xef) || marker === 0xfe;
    if (!isMetadata || [0xe0, 0xe1, 0xe2, 0xee].includes(marker)) {
      parts.push(data.subarray(position, end));
    }

    position = end;
  }

  // Foto cortada al enviarse: se acepta si ya había empezado la imagen y se cierra bien
  return hasScan ? Buffer.concat([...parts, Buffer.from([0xff, 0xd9])]) : null;
}

function readPng(data: Buffer): Buffer | null {
  if (!data.subarray(0, 8).equals(PNG_SIGNATURE)) return null;

  const parts = [data.subarray(0, 8)];
  let position = 8;
  let hasImage = false;

  while (position + 12 <= data.length) {
    const type = ascii(data, position + 4, position + 8);
    const end = position + 12 + data.readUInt32BE(position);

    if (end > data.length || (position === 8 && type !== 'IHDR')) return null;
    if (PNG_CHUNKS_TO_KEEP.has(type)) parts.push(data.subarray(position, end));
    if (type === 'IDAT') hasImage = true;
    if (type === 'IEND') return hasImage ? Buffer.concat(parts) : null;

    position = end;
  }

  return null;
}

function readWebp(data: Buffer): Buffer | null {
  if (data.length < 20 || ascii(data, 0, 4) !== 'RIFF' || ascii(data, 8, 12) !== 'WEBP') {
    return null;
  }

  const end = data.readUInt32LE(4) + 8;
  if (end < 20 || end > data.length) return null;

  let position = 12;
  let hasImage = false;

  while (position + 8 <= end) {
    const type = ascii(data, position, position + 4);
    const size = data.readUInt32LE(position + 4);
    if (position + 8 + size > end) return null;
    if (['VP8 ', 'VP8L', 'ANMF'].includes(type)) hasImage = true;
    position += 8 + size + (size % 2);
  }

  return hasImage ? data.subarray(0, end) : null;
}

function readHeic(data: Buffer): Buffer | null {
  if (data.length < 16 || ascii(data, 4, 8) !== 'ftyp') return null;

  const headerEnd = data.readUInt32BE(0);
  if (headerEnd < 16 || headerEnd > data.length) return null;

  const brands = [ascii(data, 8, 12)];
  for (let i = 16; i + 4 <= headerEnd; i += 4) brands.push(ascii(data, i, i + 4));
  if (!brands.some((brand) => HEIC_BRANDS.has(brand))) return null;

  let position = 0;
  let hasMeta = false;
  let hasData = false;

  while (position + 8 <= data.length) {
    const type = ascii(data, position + 4, position + 8);
    if (!HEIC_BOXES.has(type)) break;

    let size = data.readUInt32BE(position);
    if (size === 0) size = data.length - position;
    else if (size === 1) {
      if (position + 16 > data.length) return null;
      size = Number(data.readBigUInt64BE(position + 8));
    }

    if (size < 8 || position + size > data.length) return null;
    if (type === 'meta') hasMeta = true;
    if (type === 'mdat') hasData = true;
    position += size;
  }

  return hasMeta && hasData ? data.subarray(0, position) : null;
}

export function getSafeImage(data: Buffer): SafeImage | null {
  const jpeg = readJpeg(data);
  if (jpeg) return { bytes: jpeg, extension: 'jpg', contentType: 'image/jpeg' };

  const png = readPng(data);
  if (png) return { bytes: png, extension: 'png', contentType: 'image/png' };

  const webp = readWebp(data);
  if (webp) return { bytes: webp, extension: 'webp', contentType: 'image/webp' };

  const heic = readHeic(data);
  if (heic) return { bytes: heic, extension: 'heic', contentType: 'image/heic' };

  return null;
}
