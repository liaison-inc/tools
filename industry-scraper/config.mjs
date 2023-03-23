import * as dotenv from 'dotenv';
dotenv.config();
const config = {
  email: process.env['EMAIL'],
  password: process.env['PASSWORD'],
  origin: process.env['API_ORIGIN'],
  userAgent:
    process.env['USER_AGENT'] ||
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/111.0.0.0 Safari/537.36',
};

export default config;
