const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

export function getFlowerImageUrl(
  producto: {
    imagen_public_id?: string | null;
    imagen_url?: string | null;
  },
  options?: { width?: number; height?: number }
): string {
  const ref = producto.imagen_public_id || producto.imagen_url;

  if (!ref) {
    return '/images/placeholder-flor.jpg';
  }

  if (ref.startsWith('http://') || ref.startsWith('https://')) {
    return ref;
  }

  if (!cloudName) {
    return ref;
  }

  const transforms = [
    'f_auto',
    'q_auto',
    'c_fill',
    'g_auto',
    options?.width ? `w_${options.width}` : null,
    options?.height ? `h_${options.height}` : null,
  ]
    .filter(Boolean)
    .join(',');

  return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms}/${ref}`;
}
