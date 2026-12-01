import "dotenv/config";
import mysql from 'mysql2/promise';


//definicao dos parametros para acessar o banco
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: process.env.DB_CONNECTION_LIMIT
});

//testa a conexao com o MySQL
export async function testarConexao() {
  let conn;
  try {
    conn = await pool.getConnection();
    await conn.ping();
    return true;
  } catch (err) {
    return false;
  } finally {
    if (conn) conn.release();
  }
}


export default pool;