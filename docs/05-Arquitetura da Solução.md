# Arquitetura da Solução

<span style="color:red">Pré-requisitos: <a href="3-Projeto de Interface.md"> Projeto de Interface</a></span>

Definição de como o software é estruturado em termos dos componentes que fazem parte da solução e do ambiente de hospedagem da aplicação.

![Arquitetura da Solução](img/02-mob-arch.png)

## Diagrama de Classes

O diagrama de classes ilustra graficamente como será a estrutura do software, e como cada uma das classes da sua estrutura estarão interligadas. Essas classes servem de modelo para materializar os objetos que executarão na memória.

As referências abaixo irão auxiliá-lo na geração do artefato “Diagrama de Classes”.

> - [Diagramas de Classes - Documentação da IBM](https://www.ibm.com/docs/pt-br/rational-soft-arch/9.6.1?topic=diagrams-class)
> - [O que é um diagrama de classe UML? | Lucidchart](https://www.lucidchart.com/pages/pt/o-que-e-diagrama-de-classe-uml)

## Modelo ER

O Modelo ER representa através de um diagrama como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa.]

As referências abaixo irão auxiliá-lo na geração do artefato “Modelo ER”.

> - [Como fazer um diagrama entidade relacionamento | Lucidchart](https://www.lucidchart.com/pages/pt/como-fazer-um-diagrama-entidade-relacionamento)

## Esquema Relacional

```
-- Criação do Banco de Dados
CREATE DATABASE IF NOT EXISTS prontuario_pet;
USE prontuario_pet;

-- 1. Tabela de Usuários (Tutor e Veterinário)
CREATE TABLE usuarios (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    senha_hash TEXT NOT NULL,
    perfil ENUM('tutor', 'veterinario') NOT NULL,
    telefone VARCHAR(20),
    crmv VARCHAR(20), -- RF-07
    criado_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE=InnoDB;

-- 2. Tabela de Pets (HU-02, HU-11)
CREATE TABLE pets (
    id INT NOT NULL AUTO_INCREMENT,
    tutor_id INT NOT NULL,
    nome VARCHAR(100) NOT NULL,
    foto_url TEXT,
    peso_kg DECIMAL(5,2),
    microchip VARCHAR(50),
    data_nascimento DATE,
    especie VARCHAR(50) NOT NULL,
    raca VARCHAR(50),
    criado_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_pet_tutor FOREIGN KEY (tutor_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 3. Compartilhamento de Perfil (HU-09, HU-18)
CREATE TABLE compartilhamentos (
    id INT NOT NULL AUTO_INCREMENT,
    pet_id INT NOT NULL,
    veterinario_id INT NOT NULL,
    data_compartilhamento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY (pet_id, veterinario_id),
    CONSTRAINT fk_comp_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    CONSTRAINT fk_comp_vet FOREIGN KEY (veterinario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. Vacinas (HU-03, HU-12)
CREATE TABLE vacinas (
    id INT NOT NULL AUTO_INCREMENT,
    pet_id INT NOT NULL,
    veterinario_id INT,
    tipo VARCHAR(100) NOT NULL,
    data_aplicacao DATE NOT NULL,
    data_proxima_dose DATE,
    comprovante_url TEXT,
    alerta_reforco TINYINT(1) DEFAULT 1,
    observacoes TEXT,
    PRIMARY KEY (id),
    CONSTRAINT fk_vacina_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    CONSTRAINT fk_vacina_vet FOREIGN KEY (veterinario_id) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 5. Tratamentos e Prescrições (HU-13)
CREATE TABLE tratamentos (
    id INT NOT NULL AUTO_INCREMENT,
    pet_id INT NOT NULL,
    veterinario_id INT NOT NULL,
    medicamento VARCHAR(100) NOT NULL,
    dose VARCHAR(50) NOT NULL,
    frequencia_horas INT,
    data_inicio DATE NOT NULL,
    data_fim DATE,
    ativo TINYINT(1) DEFAULT 1,
    PRIMARY KEY (id),
    CONSTRAINT fk_trat_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    CONSTRAINT fk_trat_vet FOREIGN KEY (veterinario_id) REFERENCES usuarios(id)
) ENGINE=InnoDB;

-- Administração de Doses (HU-04)
CREATE TABLE doses_administradas (
    id INT NOT NULL AUTO_INCREMENT,
    tratamento_id INT NOT NULL,
    data_hora_confirmacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    observacao TEXT,
    PRIMARY KEY (id),
    CONSTRAINT fk_dose_trat FOREIGN KEY (tratamento_id) REFERENCES tratamentos(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. Documentos Clínicos (HU-05, HU-14)
CREATE TABLE documentos (
    id INT NOT NULL AUTO_INCREMENT,
    pet_id INT NOT NULL,
    usuario_id INT NOT NULL,
    titulo VARCHAR(150) NOT NULL,
    tipo_doc VARCHAR(50),
    arquivo_url TEXT NOT NULL,
    data_upload TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_doc_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    CONSTRAINT fk_doc_user FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
) ENGINE=InnoDB;

-- 7. Eventos Médicos (HU-06, HU-15)
CREATE TABLE eventos_medicos (
    id INT NOT NULL AUTO_INCREMENT,
    pet_id INT NOT NULL,
    veterinario_id INT,
    tipo ENUM('consulta', 'cirurgia', 'internacao', 'outro') NOT NULL,
    descricao TEXT,
    data_evento DATETIME NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_evento_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 8. Registro Diário (HU-07, HU-16)
CREATE TABLE diario_pet (
    id INT NOT NULL AUTO_INCREMENT,
    pet_id INT NOT NULL,
    Registro TEXT,
    data_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_diario_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 9. Eventos de Rotina (HU-08, HU-17)
CREATE TABLE eventos_rotina (
    id INT NOT NULL AUTO_INCREMENT,
    pet_id INT NOT NULL,
    servico VARCHAR(100) NOT NULL,
    data_hora DATETIME NOT NULL,
    recorrente TINYINT(1) DEFAULT 0,
    intervalo_dias INT,
    PRIMARY KEY (id),
    CONSTRAINT fk_rotina_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 10. Contatos de Referência (HU-09)
CREATE TABLE contatos_referencia (
    id INT NOT NULL AUTO_INCREMENT,
    tutor_id INT NOT NULL,
    nome_contato VARCHAR(150) NOT NULL,
    telefone VARCHAR(20),
    clinica_vinculada VARCHAR(150),
    PRIMARY KEY (id),
    CONSTRAINT fk_contato_tutor FOREIGN KEY (tutor_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB;
```

## Modelo Físico

Entregar um arquivo banco.sql contendo os scripts de criação das tabelas do banco de dados. Este arquivo deverá ser incluído dentro da pasta src\bd.

## Tecnologias Utilizadas

Descreva aqui qual(is) tecnologias você vai usar para resolver o seu problema, ou seja, implementar a sua solução. Liste todas as tecnologias envolvidas, linguagens a serem utilizadas, serviços web, frameworks, bibliotecas, IDEs de desenvolvimento, e ferramentas.

Apresente também uma figura explicando como as tecnologias estão relacionadas ou como uma interação do usuário com o sistema vai ser conduzida, por onde ela passa até retornar uma resposta ao usuário.

## Hospedagem

Explique como a hospedagem e o lançamento da plataforma foi feita.

> **Links Úteis**:
>
> - [Website com GitHub Pages](https://pages.github.com/)
> - [Programação colaborativa com Repl.it](https://repl.it/)
> - [Getting Started with Heroku](https://devcenter.heroku.com/start)
> - [Publicando Seu Site No Heroku](http://pythonclub.com.br/publicando-seu-hello-world-no-heroku.html)

## Qualidade de Software

Conceituar qualidade de fato é uma tarefa complexa, mas ela pode ser vista como um método gerencial que através de procedimentos disseminados por toda a organização, busca garantir um produto final que satisfaça às expectativas dos stakeholders.

No contexto de desenvolvimento de software, qualidade pode ser entendida como um conjunto de características a serem satisfeitas, de modo que o produto de software atenda às necessidades de seus usuários. Entretanto, tal nível de satisfação nem sempre é alcançado de forma espontânea, devendo ser continuamente construído. Assim, a qualidade do produto depende fortemente do seu respectivo processo de desenvolvimento.

A norma internacional ISO/IEC 25010, que é uma atualização da ISO/IEC 9126, define oito características e 30 subcaracterísticas de qualidade para produtos de software.
Com base nessas características e nas respectivas sub-características, identifique as sub-características que sua equipe utilizará como base para nortear o desenvolvimento do projeto de software considerando-se alguns aspectos simples de qualidade. Justifique as subcaracterísticas escolhidas pelo time e elenque as métricas que permitirão a equipe avaliar os objetos de interesse.

> **Links Úteis**:
>
> - [ISO/IEC 25010:2011 - Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — System and software quality models](https://www.iso.org/standard/35733.html/)
> - [Análise sobre a ISO 9126 – NBR 13596](https://www.tiespecialistas.com.br/analise-sobre-iso-9126-nbr-13596/)
> - [Qualidade de Software - Engenharia de Software 29](https://www.devmedia.com.br/qualidade-de-software-engenharia-de-software-29/18209/)
