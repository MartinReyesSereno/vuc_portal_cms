import { Pool } from 'pg';

const pool = new Pool({
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432'),
  database: process.env.DATABASE_NAME || 'vucem-strapi',
  user: process.env.DATABASE_USERNAME || 'postgres',
  password: process.env.DATABASE_PASSWORD,
});

export default {
  async download(ctx) {
    try {
      const { id } = ctx.params;

      // Consultar archivo desde PostgreSQL
      const query = 'SELECT name, mime, data FROM files_bytea WHERE id = $1';
      const result = await pool.query(query, [id]);

      if (result.rows.length === 0) {
        return ctx.notFound('File not found');
      }

      const file = result.rows[0];

      // Configurar headers para descarga
      ctx.set('Content-Type', file.mime);
      ctx.set('Content-Disposition', `inline; filename="${file.name}"`);
      
      // Enviar el buffer BYTEA
      ctx.body = file.data;
    } catch (error) {
      console.error('Error downloading file:', error);
      ctx.internalServerError('Error downloading file');
    }
  },
};
