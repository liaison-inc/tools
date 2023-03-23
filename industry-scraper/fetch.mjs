import config from './config.mjs';

class FetchError extends Error {
  constructor(msg) {
    super(msg);
    this.message = this.message.toString();
  }
}

async function fetchWithDefault(url, opts) {
  const options = {
    ...opts,
    headers: {
      ...opts.headers,
      'user-agent': config.userAgent,
      'content-type': 'application/json',
      origin: config.origin,
    },
  };
  const response = await fetch(url, options);
  if (!response.ok) {
    throw FetchError('Failed to fetch', response);
  }
  return response;
}

export { fetchWithDefault as default, FetchError };
