const { Client } = require('pg');

const client = new Client({
  host: 'localhost',
  user: 'postgres',
  password: 'YAHUANA2012',
  database: 'tienda_ropa',
  port: 5432
});

async function conectarDB() {
  try {
    await client.connect();
    console.log('Conexión a PostgreSQL exitosa');
  } catch (error) {
    console.error('Error de conexión:', error.message);
  } finally {
    await client.end();
  }
}

conectarDB();
