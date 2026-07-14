const LOCAL_BASE_URL = 'http://localhost:4321';
const PRODUCTION_ORIGIN = 'https://nguyennlt.com';

export function resolvePlaywrightBaseUrl(value?: string): string {
  if (!value) return LOCAL_BASE_URL;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error('PLAYWRIGHT_BASE_URL must be a valid absolute URL');
  }

  const exactProductionOrigin =
    url.origin === PRODUCTION_ORIGIN &&
    url.protocol === 'https:' &&
    url.username === '' &&
    url.password === '' &&
    url.port === '' &&
    url.pathname === '/' &&
    url.search === '' &&
    url.hash === '';

  if (!exactProductionOrigin) {
    throw new Error(`PLAYWRIGHT_BASE_URL must be exactly ${PRODUCTION_ORIGIN}`);
  }

  return url.origin;
}
