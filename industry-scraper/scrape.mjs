import config from './config.mjs';
import fetch, { FetchError } from './fetch.mjs';
import { api } from './constants.mjs';

class Scraper {
  constructor() {
    this.session = null;
  }

  async login(email = config.email, password = config.password) {
    const response = await fetch(api.login, {
      method: 'POST',
      body: JSON.stringify({
        email,
        password,
      }),
    });

    let session = response.headers.get('set-cookie');
    if (session) {
      session = session.split(';')[0];
      this.session = session;
    } else {
      console.log('Cookie header not found:', response.headers);
    }
  }

  async categories() {
    const response = await fetch(api.category, {
      method: 'GET',
      headers: {
        cookie: this.session,
      },
    });
    const data = await response.json();
    return data;
  }
}

export default Scraper;
