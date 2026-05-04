import mysql from 'mysql2/promise';

const dbConfig = {
  host: process.env.DB_HOST || 'BaseDeDatos',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Admin1234',
  database: process.env.DB_NAME || 'test',
  port: process.env.DB_PORT || 3306,
};

export async function connectToDatabase() {
  try {
    const connection = await mysql.createConnection(dbConfig);
    console.log('Conexión a MySQL exitosa');
    return connection;
  } catch (error) {
    console.error('Error conectando a MySQL:', error);
    throw error;
  }
}
