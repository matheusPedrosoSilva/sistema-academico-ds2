import pool from "../config/database.js";

function mapearAluno(registro){
    if(!registro){
        return null;
    }
    return{
        id: registro.id,
        nome: registro.nome,
        ra: registro.ra,
        email: registro.email,
        turma: registro.turma,
        curso: registro.curso,
        ativo: Boolean(registro.ativo)
    };
}

const AlunoRepository={
    async listar(){
        const sql = `select id, ra, nome, email, curso, turma, ativo from alunos order by id`;
        const [registro] = await pool.execute(sql);
        return registro.map(mapearAluno);
    },

    async buscarPorId(id){
        const sql = `select id, ra, nome, email, curso, turma, ativo from alunos where id = ? limit 1`;
        const [registro] = await pool.execute(sql,[id]);
        return mapearAluno(registro[0])
    },

    async buscarPorRa(ra, idIgnorado = null){
        let sql;
        let valores;
        if(idIgnorado === null){
            sql = `select id, ra, nome, email, curso, turma, ativo from alunos where ra = ? limit 1`;
            valores=[ra];
        } else {
            sql = `select id, ra, nome, email, curso, turma, ativo from alunos where ra = ? and id <> ? limit 1`;
            valores=[ra, idIgnorado];
        }
        const [registro] = await pool.execute(sql, valores);
        return mapearAluno(registro[0])
    },

    async cadastrar(dados){
        const sql = `INSERT INTO alunos( ra, nome, email, curso, turma, ativo) values ( ?, ?, ?, ? ,? ,TRUE)`;
        const valores = [
            dados.ra,
            dados.nome,             
            dados.email, 
            dados.curso,             
            dados.turma,
        ];
        const [resultado] = await pool.execute(sql, valores);
        return AlunoRepository.buscarPorId(resultado.insertId);
    },
    
    async atualizar(id, dados){
        const sql = `update alunos set ra = ?, nome = ?, email = ?, curso = ?, turma = ? where id = ?`;
        const valores = [
            dados.ra,
            dados.nome,             
            dados.email, 
            dados.curso,             
            dados.turma,
            id
        ];
        await pool.execute(sql, valores);
        return AlunoRepository.buscarPorId(id);
    },

    async remover(id){
        const sql = `delete from alunos where id = ?`;
        const[resultado] = await pool.execute(sql, [id]);
        return resultado.affectedRows;
    }
};

export default AlunoRepository;