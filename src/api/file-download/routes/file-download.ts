import { Pool } from 'pg';

const pool = new Pool({
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432'),
  database: process.env.DATABASE_NAME || 'vucem-strapi',
  user: process.env.DATABASE_USERNAME || 'postgres',
  password: process.env.DATABASE_PASSWORD,
});

export default {
  routes: [
    {
      method: 'GET',
      path: '/files/:id',
      handler: 'file-download.download',
      config: {
        auth: false,
      },
    },
  ],
};
