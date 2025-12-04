export function encodeSearchParams(query: URLSearchParams) {
  if (typeof window === 'undefined' || typeof window.btoa !== 'function') {
    return encodeURIComponent(Buffer.from(query.toString()).toString('base64'));
  }
  return encodeURIComponent(window.btoa(query.toString()));
}

export function decodeSearchParams(urlBase64: string) {
  if (typeof window === 'undefined' || typeof window.atob !== 'function') {
    return new URLSearchParams(
      Buffer.from(decodeURIComponent(urlBase64), 'base64').toString(),
    );
  }

  return new URLSearchParams(window.atob(decodeURIComponent(urlBase64)));
}
