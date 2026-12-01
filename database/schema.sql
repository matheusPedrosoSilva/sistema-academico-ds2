CREATE DATABASE IF NOT EXISTS db_sistema_academico CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE db_sistema_academico;

CREATE TABLE IF NOT EXISTS alunos(
    id int UNSIGNED not null AUTO_INCREMENT,
    ra VARCHAR(20) not null unique,
    nome varchar (150) not null,
    email varchar(150) not null,
    curso varchar(100) not null,
    turma varchar(50) not null,
    ativo boolean not null DEFAULT true,

    criado_em TIMESTAMP not null default CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP not null default CURRENT_TIMESTAMP,
    primary key(id)
);



