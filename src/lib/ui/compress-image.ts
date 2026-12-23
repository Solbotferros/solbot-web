/**
 * Reduce una foto en el navegador antes de enviarla. Una foto de móvil de 4–8 MB queda por debajo
 * de `maxBytes` sin perder detalle útil para presupuestar. Al redibujarla también se eliminan los
 * datos ocultos de la foto (por ejemplo, la ubicación GPS).
 *
 * Si el navegador no puede abrir el archivo (p. ej. HEIC fuera de Safari), devuelve el original.
 */
const STEPS = [
  { maxSide: 2000, quality: 0.82 },
  { maxSide: 2000, quality: 0.7 },
  { maxSide: 1600, quality: 0.7 },
  { maxSide: 1280, quality: 0.6 },
];

const loadImage = (url: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Image cannot be decoded'));
    image.src = url;
  });

export async function compressImage(file: File, maxBytes: number): Promise<File> {
  if (file.size <= maxBytes) return file;

  const url = URL.createObjectURL(file);

  try {
    const image = await loadImage(url);
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return file;

    let smallest: Blob | null = null;

    for (const { maxSide, quality } of STEPS) {
      const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));

      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));

      // Fondo blanco para las imágenes con transparencia (JPG no la admite)
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/jpeg', quality),
      );

      if (blob && (!smallest || blob.size < smallest.size)) smallest = blob;
      if (smallest && smallest.size <= maxBytes) break;
    }

    if (!smallest || smallest.size >= file.size) return file;

    return new File([smallest], `${file.name.replace(/\.[^.]+$/, '')}.jpg`, {
      type: 'image/jpeg',
      lastModified: file.lastModified,
    });
  } catch {
    return file;
  } finally {
    URL.revokeObjectURL(url);
  }
}
