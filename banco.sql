-- banco.sql
-- Cria o banco "universidade" com a tabela simples "aluno".
-- Execute no MariaDB/MySQL:  sudo mysql < banco.sql

CREATE DATABASE IF NOT EXISTS universidade;
USE universidade;

CREATE TABLE IF NOT EXISTS aluno (
  matricula INT NOT NULL AUTO_INCREMENT,
  nome      VARCHAR(100) NOT NULL,
  curso     VARCHAR(80)  NOT NULL,
  email     VARCHAR(100),
  PRIMARY KEY (matricula)
);

INSERT INTO aluno (nome, curso, email) VALUES
  ('Ana Souza',      'Análise e Desenvolvimento de Sistemas', 'ana@email.com'),
  ('Bruno Lima',     'Ciência da Computação',                 'bruno@email.com'),
  ('Carla Mendes',   'Engenharia de Software',                'carla@email.com'),
  ('Diego Oliveira', 'Sistemas de Informação',                'diego@email.com'),
  ('Elisa Rocha',    'Análise e Desenvolvimento de Sistemas', 'elisa@email.com');

-- Usuário próprio da aplicação (no Linux o root do MySQL/MariaDB só entra com sudo).
-- Troque a senha abaixo antes de executar e use a mesma no arquivo .env.
CREATE USER IF NOT EXISTS 'apicrud'@'localhost' IDENTIFIED BY 'troque_esta_senha';
GRANT ALL PRIVILEGES ON universidade.* TO 'apicrud'@'localhost';
FLUSH PRIVILEGES;
