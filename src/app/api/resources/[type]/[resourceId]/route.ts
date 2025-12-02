import { getImage } from '@/model/products';
import { NextRequest } from 'next/server';

const IMG_EXTENSIONS = ['png', 'jpg', 'jpeg', 'gif', 'webp'];

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ type: string; resourceId: string }> },
) {
  const { type, resourceId } = await context.params;

  if (IMG_EXTENSIONS.includes(type)) {
    try {
      const image = getImage(resourceId, type);
      return new Response(image, {
        headers: {
          'Content-Type': `image/${type}`,
        },
      });
    } catch {
      console.warn(`Failed to load image ${resourceId}.${type}`);
    }
  }

  return new Response('Not Found', { status: 404 });
}
