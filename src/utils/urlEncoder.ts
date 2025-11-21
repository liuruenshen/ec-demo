export function encodeUrl(url: string | string[]) {
  const urlList = Array.isArray(url) ? url : [url];

  const bufferObj = Buffer.from(JSON.stringify(urlList), 'utf-8');
  return encodeURIComponent(bufferObj.toString('base64'));
}

export function decodeUrl(encodedUrl: string) {
  try {
    const decodedStr = Buffer.from(
      decodeURIComponent(encodedUrl),
      'base64',
    ).toString('utf-8');

    return JSON.parse(decodedStr) as string[];
  } catch {
    return [];
  }
}
