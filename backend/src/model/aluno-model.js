const AlunoModel = {
    normalizarTexto(valor){
        if(valor === null || valor === undefined){
            return "";
        }
        return String(valor).trim();
    },

    validarEmail(email){
        return email.includes("@")&&email.includes(".");
    },

    converterId(id){
        const idNumerico = Number(id);
        if(!Number.isInteger(idNumerico) || idNumerico <= 0){
            return null;
        }
        return idNumerico;
    },
    validarDados(dados,idIgnorado = null){
        const alunoValidado = {
            ra: AlunoModel.normalizarTexto(dados?.ra),
            nome: AlunoModel.normalizarTexto(dados?.nome),
            email: AlunoModel.normalizarTexto(dados?.email).toLowerCase(),
            curso: AlunoModel.normalizarTexto(dados?.curso),
            turma: AlunoModel.normalizarTexto(dados?.turma),
        };
        if(
        alunoValidado.ra === "" ||
        alunoValidado.nome === "" ||
        alunoValidado.email === "" ||
        alunoValidado.curso === "" ||
        alunoValidado.turma === "" 
        ){
            return {
                sucesso: false,
                status: 400,
                mensagem: "Todos os campos são obrigatórios."
            };
        }
        if(!AlunoModel.validarEmail(alunoValidado.email)){
            return {
                sucesso: false,
                status: 400,
                mensagem: "Informe um e-mail válido."
            };
        }
        
        return{
            sucesso: true,
            dados: alunoValidado
        };
    }, 
};

export default AlunoModel;