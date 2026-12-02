import "dotenv/config";
import mysql from 'mysql2/promise';

//definicao dos parametros para acessar o banco
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT),
    waitForConnections: true,
    queueLimit: 0
});

//testa a conexao com o MySQL
export async function testarConexao() {
  await pool.query("SELECT 1")
}

export default pool;